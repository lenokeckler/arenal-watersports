begin;
select plan(11);

insert into auth.users (id, email) values
  ('f0f0f0f0-0000-0000-0000-000000000001', 'photo-one@arenal.test'),
  ('f0f0f0f0-0000-0000-0000-000000000002', 'photo-two@arenal.test');

insert into public.workers (id, username, full_name, base_role, must_change_password) values
  ('f0f0f0f0-0000-0000-0000-000000000001', 'photo_one', 'Foto Uno', 'operaciones', false),
  ('f0f0f0f0-0000-0000-0000-000000000002', 'photo_two', 'Foto Dos', 'reservas', false);

insert into auth.sessions (id, user_id, created_at) values
  ('f1f1f1f1-0000-0000-0000-000000000001', 'f0f0f0f0-0000-0000-0000-000000000001', now());

insert into storage.objects (bucket_id, name) values
  ('worker-avatars', 'f0f0f0f0-0000-0000-0000-000000000002/aaaaaaaa-0000-0000-0000-000000000001.webp');

select is(
  (select public from storage.buckets where id = 'worker-avatars'),
  false,
  'el espacio de fotos de perfil es privado'
);
select is(
  (select allowed_mime_types from storage.buckets where id = 'worker-avatars'),
  array['image/webp'],
  'el espacio de fotos de perfil solo admite la imagen que crea el servidor'
);
select is(
  (select file_size_limit from storage.buckets where id = 'worker-avatars'),
  1048576::bigint,
  'el espacio de fotos de perfil limita el tamano'
);
select throws_ok(
  $$ update public.workers
     set avatar_path = 'f0f0f0f0-0000-0000-0000-000000000002/aaaaaaaa-0000-0000-0000-000000000001.webp'
     where id = 'f0f0f0f0-0000-0000-0000-000000000001' $$,
  '23514',
  null,
  'una cuenta no puede apuntar a la foto de otra persona ni desde el servidor'
);
select lives_ok(
  $$ update public.workers
     set avatar_path = 'f0f0f0f0-0000-0000-0000-000000000001/aaaaaaaa-0000-0000-0000-000000000002.webp'
     where id = 'f0f0f0f0-0000-0000-0000-000000000001' $$,
  'el servidor guarda una ruta dentro de la carpeta propia'
);

set local role authenticated;
set local request.jwt.claims to '{"sub":"f0f0f0f0-0000-0000-0000-000000000001","role":"authenticated","session_id":"f1f1f1f1-0000-0000-0000-000000000001"}';

select throws_ok(
  $$ update public.workers set avatar_path = null
     where id = 'f0f0f0f0-0000-0000-0000-000000000001' $$,
  '42501',
  null,
  'el trabajador no escribe la ruta de su foto por su cuenta'
);
select throws_ok(
  $$ insert into storage.objects (bucket_id, name)
     values ('worker-avatars', 'f0f0f0f0-0000-0000-0000-000000000001/aaaaaaaa-0000-0000-0000-000000000003.webp') $$,
  '42501',
  null,
  'el trabajador no sube archivos directamente'
);
select is_empty(
  $$ update storage.objects set name = name where bucket_id = 'worker-avatars' returning 1 $$,
  'el trabajador no reemplaza archivos directamente'
);
select ok(
  not exists (
    select 1 from pg_policies
    where schemaname = 'storage'
      and policyname like 'worker_avatars%'
      and cmd <> 'SELECT'
  ),
  'no hay reglas que permitan escribir o borrar fotos de perfil'
);
select is(
  (select count(*)::integer from storage.objects where bucket_id = 'worker-avatars'),
  1,
  'un trabajador activo ve las fotos del equipo'
);

set local request.jwt.claims to '{"sub":"f0f0f0f0-0000-0000-0000-000000000001","role":"authenticated","session_id":"f1f1f1f1-0000-0000-0000-000000000099"}';
select is(
  (select count(*)::integer from storage.objects where bucket_id = 'worker-avatars'),
  0,
  'una sesion cerrada no ve fotos de perfil'
);

reset role;
select * from finish();
rollback;
