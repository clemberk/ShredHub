import { json } from '@sveltejs/kit'
import { supabase } from '../supabaseClient.js'

export async function GET() {
    let { data, error } = await supabase.storage.from('images').list()
    if(data == null && error != null) {
        return json(error.message, {status: 500})
    } else {
        return json(data)
    }
}

export async function POST({request, cookies}) {
    const imageData = await request.formData()
    const image = imageData.get('image')
    const blob = new Blob([image])

    let { data, error } = await supabase.storage.from('spots').upload(`${Date.now()}.png`, blob , {
        cacheControl: '3600',
        upsert: false
      })
      if (error) {
        console.error('Error uploading file:', error);
        return json({ error: 'Failed to upload file' }, { status: 500 });
      }
      return json({ message: 'File uploaded successfully', filePath: data?.fullPath });
}