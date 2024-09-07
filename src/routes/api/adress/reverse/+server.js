export async function POST({request, cookies}) {
    const {lat, lon} = await request.json()

    let response = await fetch(`https://nominatim.openstreetmap.org/reverse?lat=${lat}&lon=${lon}&format=json`)
    if(response.body == null || !response.ok) {
        return new Response("Could not reverse geocode coordinates", {status: 500})
    } else {
        return new Response(response.body, {status: 200, headers: new Headers({
            "content-type": "application/json",
        })})
    }
  }