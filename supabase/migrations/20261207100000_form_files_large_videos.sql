/*
  # Forms: videos up to 500 MB

  The form-files bucket accepts files up to 500 MB (Supabase Pro). Big files go up in resumable
  pieces. Supabase's own limit (Project Settings → Storage → Upload file size limit) must also be
  at least 500 MB. Safe to run more than once.
*/

UPDATE storage.buckets SET file_size_limit = 524288000 WHERE id = 'form-files';
