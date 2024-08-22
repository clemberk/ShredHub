import { json } from '@sveltejs/kit'
import { supabase } from '../supabaseClient.js'

export async function GET() {
    let { data: spots, error } = await supabase.from('comments').select('*')
    if(spots == null && error != null) {
        return json(error.message, {status: 500})
    } else {
        return json(spots)
    }
}

  export async function POST(name, lat, lng, images, description, rating) {
    let { data, error } = await supabase.from('comments').insert([
        { name: name, lat: lat, lng: lng, images: images, description: description, rating: rating }
    ])
    if(data == null && error != null) {
        return json(error.message, {status: 500})
    } else {
        return json("New Entry created", {status: 201})
    }
  }