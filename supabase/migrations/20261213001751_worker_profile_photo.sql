alter table public.workers
  add column avatar_path text,
  add constraint workers_avatar_path_check check (
    avatar_path is null
    or (
      avatar_path ~ '^[0-9a-f-]{36}/[0-9a-f-]{36}\.webp$'
      and split_part(avatar_path, '/', 1) = id::text
    )
  );

insert into storage.buckets
  (id, name, public, file_size_limit, allowed_mime_types)
values (
  'worker-avatars',
  'worker-avatars',
  false,
  1048576,
  array['image/webp']
)
on conflict (id) do nothing;

create policy worker_avatars_select on storage.objects
  for select to authenticated
  using (bucket_id = 'worker-avatars' and public.is_active_worker());
