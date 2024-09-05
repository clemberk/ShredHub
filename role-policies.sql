-- Enable row-level security
ALTER table storage.objects enable row level security;

CREATE POLICY objects_select_policy ON storage.objects FOR SELECT 
  USING (auth.role() = 'anon');

CREATE policy objects_insert_policy ON storage.objects FOR INSERT 
  WITH CHECK (auth.role() = 'anon');

CREATE policy objects_update_policy ON storage.objects FOR UPDATE 
  USING (auth.role() = 'anon');

CREATE policy objects_delete_policy ON storage.objects FOR DELETE 
  USING (auth.role() = 'anon');