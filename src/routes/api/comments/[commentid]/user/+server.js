import { json } from '@sveltejs/kit'
import { supabase } from '../../../supabaseClient.js'

export async function GET({ params }) {
    const id = params.commentid
    if (isNaN(id) || id < 1) {
        return json("Invalid spot ID", {status: 400})
    }
    let { data: spot, error } = await supabase.from('comments').select('user').eq('id', id)
    if(spot == null && error != null) {
        return json(error, {status: 500})
    } else {
        return json(spot, {status: 200})
    }
  }