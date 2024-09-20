import { json } from '@sveltejs/kit'
import { supabase } from '../supabaseClient.js'

export async function GET() {
    let { data: spots, error } = await supabase.from('spots').select('*')
    if(spots == null && error != null) {
        return json(error.message, {status: 500})
    } else {
        return json(spots)
    }
}

  export async function POST({request, cookies}) {
    const { name, description, rainprotected, parkorstreet, rating, imagelink, lat, lng, obstacles, adress} = await request.json()

    let { data, error } = await supabase.from('spots').insert([
        { title: name, description: description, rainprotected: rainprotected, parkorstreet: parkorstreet, rating: rating, imagelink: imagelink, latitude: lat, longitude: lng, obstacles: obstacles, adress: adress }
    ])
    if(data == null && error != null) {
        return json(error.message, {status: 500})
    } else {
        return json("New Entry created", {status: 201})
    }
  }


