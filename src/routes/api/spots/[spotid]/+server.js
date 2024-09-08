import { json } from '@sveltejs/kit'
import { supabase } from '../../supabaseClient.js'

export async function GET({ params }) {
    const id = params.spotid
    if (isNaN(id) || id < 1) {
        return json("Invalid spot ID", {status: 400})
    }
    let { data: spot, error } = await supabase.from('spots').select('*').eq('id', id)
    if(spot == null && error != null) {
        return json(error, {status: 500})
    } else {
        return json(spot, {status: 200})
    }
  }

  export async function DELETE({params}) {
    const id  = await params.spotid
    if (isNaN(id) || id < 1) {
        return json("Invalid spot ID", {status: 400})
    }
    let { data, error } = await supabase.from('spots').delete().eq('id', id)
    if(data == null && error != null) {
        return json(error.message, {status: 500})
    } else {
        return new Response(null, {status: 204})
    }
    
  }