import { createClient } from '@supabase/supabase-js'
import dotenv from 'dotenv'
dotenv.config()
const supabaseUrl = 'http://localhost:8000'
const supabaseKey = process.env.SUPABASE_KEY
const supabase = createClient(supabaseUrl, supabaseKey)

export class SpotModel {
  constructor(id, name, lat, lng, images, description, rating) {
    this.id = id;
    this.name = name;
    this.lat = lat;
    this.lng = lng;
    this.images = images;
    this.description = description;
    this.rating = rating;
  }
  
}