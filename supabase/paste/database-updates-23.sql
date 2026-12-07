-- ONE FILE TO PASTE into Supabase → SQL Editor → Run.
-- Videos in forms (7 December 2026): File Upload fields can take up to 50 MB. Run database-updates-22.sql
-- first. Safe to run more than once.
-- Made from supabase/migrations/20261207090000_form_files_videos.sql; don't edit here.

/*
  # Forms: short videos in File Upload fields

  A File Upload field can now take files up to 50 MB (a one-minute phone video), when the form's
  builder allows it; other fields stay at 10 MB. The form-files bucket accepts up to 50 MB.
  Supabase's own upload limit (Storage → Settings) must also be at least 50 MB (the default).
  Safe to run more than once.
*/

UPDATE storage.buckets SET file_size_limit = 52428800 WHERE id = 'form-files';
