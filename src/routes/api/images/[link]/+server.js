import { json } from '@sveltejs/kit'
import { supabase } from '../../supabaseClient.js'

export async function GET({ params }) {
    const link = params.link
    let { data: image, error } = await supabase.storage.from('images').download(link)
    if(image == null && error != null) {
        return json(error.message, {status: 500})
    } else {
        return json(image)
    }
}