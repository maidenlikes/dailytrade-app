-- Storage buckets for avatars (public) and trade screenshots (private).
-- Path convention everywhere: <user_id>/<filename> — enforced by the policies below.

insert into storage.buckets (id, name, public)
values ('avatars', 'avatars', true);

insert into storage.buckets (id, name, public)
values ('trade-screenshots', 'trade-screenshots', false);

create policy "avatar_own_folder_all" on storage.objects
  for all
  using (bucket_id = 'avatars' and (storage.foldername(name))[1] = auth.uid()::text)
  with check (bucket_id = 'avatars' and (storage.foldername(name))[1] = auth.uid()::text);

create policy "avatar_public_read" on storage.objects
  for select
  using (bucket_id = 'avatars');

create policy "screenshots_own_folder_all" on storage.objects
  for all
  using (bucket_id = 'trade-screenshots' and (storage.foldername(name))[1] = auth.uid()::text)
  with check (bucket_id = 'trade-screenshots' and (storage.foldername(name))[1] = auth.uid()::text);
