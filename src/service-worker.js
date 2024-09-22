/// <reference types="@sveltejs/kit" />
/// <reference lib="webworker" />
console.log('Service worker is running');

const sw = /** @type {ServiceWorkerGlobalScope} */ (/** @type {unknown} */ (self));

import {build, files, version} from '$service-worker';

console.log({build, files, version});

const CACHE = `cache${version}`;

const DB_NAME = `postDB${version}`;
const STORE_NAME = `requestStore${version}`;

const ASSETS = [...build, ...files];

self.addEventListener('install', (event) => {
	// Create a new cache and add all files to it
	async function addFilesToCache() {
		const cache = await caches.open(CACHE);
		await cache.addAll(ASSETS);
	}
    event.waitUntil(addFilesToCache());
});

self.addEventListener('activate', (event) => {
	// Remove previous cached data from disk
	async function deleteOldCaches() {
		for (const key of await caches.keys()) {
			if (key !== CACHE) await caches.delete(key);
		}
	}
	event.waitUntil(deleteOldCaches());
});

navigator.connection.onchange = async (e) => {
	if (navigator.onLine) {
		await syncRequests();
	} else {
		console.log('Device is offline')
	}
}

self.addEventListener('fetch', (event) => {
	if (event.request.method === 'POST'){
		async function respond() {
			const res = await handlePostRequest(event.request)
			if(res){
				return res;
			}
		}
		event.respondWith(respond());
	} else if (event.request.method === 'DELETE') {
		console.log('DELETE request');
		async function respond() {
			const res = await handleDeleteRequest(event.request);
			if(res){	
				return res;
			}
		}
		event.respondWith(respond());
	} else {
		async function respond() {
			const url = new URL(event.request.url);
			const cache = await caches.open(CACHE);

			// `build`/`files` can always be served from the cache
			if (ASSETS.includes(url.pathname)) {
				const response = await cache.match(url.pathname);

				if (response) {
					return response;
				}
			}
			// for everything else, try the network first, but
			// fall back to the cache if we're offline
			try {
				const response = await fetch(event.request);

				// if we're offline, fetch can return a value that is not a Response
				// instead of throwing - and we can't pass this non-Response to respondWith
				if (!(response instanceof Response)) {
					throw new Error('invalid response from fetch');
				}

				if (response.status === 200) {
					cache.put(event.request, response.clone());
				}

				return response;
			} catch (err) {
				const response = await cache.match(event.request);

				if (response) {
					return response;
				}

				// if there's no cache, then just error out
				// as there is nothing we can do to respond to this request
				throw err;
			}
		}

		event.respondWith(respond());
	}
});

self.addEventListener('message', (event) => {
    if (event.data && event.data.type === 'SKIP_WAITING') {
        self.skipWaiting();
    }
});

self.addEventListener('sync', (event) => {
	if (event.tag === 'sync-post-requests') {
	  	event.waitUntil(syncPostRequests());
	} else {
		console.log('Unknown sync event', event.tag);
	}
});
  
// Handle POST requests and store them if offline
async function handlePostRequest(request) {
	const clonedRequest = request.clone();  // Tippfehler: 'clonedReuquest' -> 'clonedRequest'
	try {
	  const response = await fetch(request);
	  if (!response.ok) throw new Error('Network response was not ok');
	  return response;
	} catch (error) {
	  // Store the request for later sync if it fails
	  try {
	    await storeFailedRequest(clonedRequest);  // Verwende await hier, um sicherzustellen, dass es abgeschlossen wird
	    console.log('Request stored for sync');
	    return new Response('Request stored for sync', { status: 202 });
	  } catch (storeError) {
	    console.error('Failed to store request:', storeError);
	    return new Response('Failed to store request', { status: 500 });
	  }
	}
}

async function handleDeleteRequest(request) {
	const db = await openDatabase();
	const transaction = db.transaction([STORE_NAME], 'readwrite');
	const store = transaction.objectStore(STORE_NAME);
	try {
		await storeFailedRequest(request.clone());
		console.log('Request stored for sync');
		return new Response('Request stored for sync', { status: 202 });
	} catch (error) {
		console.error('Failed to store request:', error);
		throw error;
	}
}
  
async function storeFailedRequest(request) {
	const db = await openDatabase();
  
	let body;
	const contentType = request.headers.get('Content-Type');
  
	// Handle JSON requests
	if (contentType && contentType.includes('application/json')) {
	  	console.log('Handling JSON request');
	  	body = await request.clone().json();  // Clone and parse the request as JSON
	}
	// Handle multipart/form-data or binary data like images
	else if (contentType && contentType.includes('multipart/form-data')) {
	  	console.log('Handling form data request');
	  	const formData = await request.clone().formData();  // Clone and get form data
		body = formData.get('image');
	} 
	// Handle other types, such as plain text or binary
	else {
		console.log('Handling other types of request');
		body = await request.clone().text();  // Clone and read the body as text
	}

	const transaction = db.transaction([STORE_NAME], 'readwrite');
	const store = transaction.objectStore(STORE_NAME);

	try {
		return new Promise((resolve, reject) => {
			const addRequest = store.add({
				url: request.url,
				method: request.method,
				body: body,  // The body is now a serializable type like JSON, form data, or text
				headers: [...request.headers.entries()],
				timestamp: Date.now(),
			});
	
			addRequest.onsuccess = () => {
			console.log('Request stored successfully');
			resolve();
			};
	
			addRequest.onerror = (event) => {
			console.error('Failed to store request:', event.target.error);
			reject(event.target.error);
			};
		});
	} catch (error) {
	  console.error('Failed to store request:', error);
	  throw error;
	}
  }
  

  
  // Open IndexedDB to store requests
  async function openDatabase() {
	return new Promise((resolve, reject) => {
	  const request = indexedDB.open(DB_NAME, 1);
  
	  request.onupgradeneeded = (event) => {
		const db = event.target.result;
		db.createObjectStore(STORE_NAME, { autoIncrement: true });
	  };
  
	  request.onsuccess = () => {
		resolve(request.result);
	  };
  
	  request.onerror = () => {
		reject('Error opening database');
	  };
	});
  }
  
  // Sync stored requests when online
  async function syncRequests() {
	const db = await openDatabase();
	const transaction = db.transaction([STORE_NAME], 'readonly');
	const store = transaction.objectStore(STORE_NAME);
	const allRequests = await store.getAll();
	allRequests.onsuccess = async () => {
	  if (allRequests.result.length === 0) {
		console.log('No stored requests');
		return;
	  } else {
		console.log('Stored requests:', allRequests.result);
		let imageArray = [];
		let addressOfCurrentSpot = "";
		for (const request of allRequests.result) {
			const formData = new FormData();
			formData.append('image', request.body);
			if(request.url.includes('images')){
				try{
					const response = await fetch(request.url, {
						method: 'POST',
						body: formData,
					});
					const responseJson = await response.json();
					imageArray.push(responseJson.filePath);
				} catch (error) {
					console.error('Failed to fetch image:', error);
				}
			} else if (request.url.includes('reverse')){
				try{
					const response = await fetch(request.url, {
						method: 'POST',
						body: request.body,
						headers: {
							'Content-Type': 'application/json'
						}
					});
					const responseJson = await response.json();
					addressOfCurrentSpot = responseJson.display_name;
				} catch (error) {
					console.error('Failed to fetch address:', error);
					addressOfCurrentSpot = "Adress could not be converted";
				}
			} else if (request.url.includes('spots')){
				if (request.method === 'POST'){
					const bodyClone = await request.body;
					bodyClone.imagelink = imageArray.toString();
					bodyClone.adress = addressOfCurrentSpot;
					addressOfCurrentSpot = "";
					imageArray = [];
					try {
						await fetch(request.url, {
							method: 'POST',
							body: JSON.stringify(bodyClone),
							headers: {
								'Content-Type': 'application/json'
							}
						});
					} catch (error) {
						console.error('Failed to post spot:', error);
					}
				} else if (request.method === 'DELETE'){
					try {
						await fetch(request.url, {
							method: 'DELETE',
						});
					} catch (error) {
						console.error('Failed to delete spot:', error);
					}
				}
			}
		}
		const transaction = db.transaction([STORE_NAME], 'readwrite');
		const store = transaction.objectStore(STORE_NAME);
		const request = await store.clear();
		request.onsuccess = () => {
			console.log('Stored requests cleared');
		}
	  }
  	}
}
