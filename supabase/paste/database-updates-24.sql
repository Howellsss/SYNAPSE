-- ONE FILE TO PASTE into Supabase → SQL Editor → Run.
-- Videos up to 500 MB in forms (7 December 2026). Run database-updates-23.sql first. Safe to run more than once.
-- Made from supabase/migrations/20261207100000_form_files_large_videos.sql; don't edit here.

/*
  # Forms: videos up to 500 MB

  The form-files bucket accepts files up to 500 MB (Supabase Pro). Big files go up in resumable
  pieces. Supabase's own limit (Project Settings → Storage → Upload file size limit) must also be
  at least 500 MB. Safe to run more than once.
*/

UPDATE storage.buckets SET file_size_limit = 524288000 WHERE id = 'form-files';
