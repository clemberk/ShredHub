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


self.addEventListener('fetch', (event) => {
	// ignore POST requests etc
	if (event.request.method === 'POST'){
		async function respond() {
			const res = await handlePostRequest(event.request)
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

self.addEventListener('sync', (event) => {
	if (event.tag === 'sync-post-requests') {
	  event.waitUntil(syncPostRequests());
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
	    
	    if ('sync' in self.registration) {
	      await self.registration.sync.register('sync-post-requests');
	    }
	    
	    return new Response('Request stored for sync', { status: 202 });
	  } catch (storeError) {
	    console.error('Failed to store request:', storeError);
	    return new Response('Failed to store request', { status: 500 });
	  }
	}
}

  
async function storeFailedRequest(request) {
	const db = await openDatabase();
  
	let body;
	let isBinary = false;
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
		isBinary = true;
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
  async function syncPostRequests() {
	const db = await openDatabase();
	const transaction = db.transaction([STORE_NAME], 'readonly');
	const store = transaction.objectStore(STORE_NAME);
	const allRequests = await store.getAll();
  
	// Iterate through stored requests and resend each
	for (const req of allRequests) {
	  const { url, method, body, headers, isBinary } = req;
  
	  try {
		const options = {
		  method,
		  headers: new Headers(headers),
		  body: isBinary ? body : JSON.stringify(body),
		};
  
		// Send the stored request
		const response = await fetch(url, options);
  
		if (response.ok) {
		  // If successful, remove the request from IndexedDB
		  const deleteTransaction = db.transaction([STORE_NAME], 'readwrite');
		  const deleteStore = deleteTransaction.objectStore(STORE_NAME);
		  deleteStore.delete(req.timestamp);
		}
	  } catch (error) {
		console.error('Failed to sync request:', error);
	  }
	}
  }

self.addEventListener('message', (event) => {
    if (event.data && event.data.type === 'SKIP_WAITING') {
        self.skipWaiting();
    }
});
