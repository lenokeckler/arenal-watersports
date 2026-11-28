begin;
select plan(6);

insert into auth.users (id, email) values
  ('11111111-1111-1111-1111-111111111111', 'admin@arenal.local'),
  ('33333333-3333-3333-3333-333333333333', 'celso@arenal.local');

insert into public.session_activity (session_id, user_id, last_activity_at) values
  ('eeeeeeee-0000-0000-0000-000000000001', '33333333-3333-3333-3333-333333333333', now() - interval '2 days'),
  ('eeeeeeee-0000-0000-0000-000000000002', '33333333-3333-3333-3333-333333333333', now()),
  ('eeeeeeee-0000-0000-0000-000000000003', '11111111-1111-1111-1111-111111111111', now() - interval '2 days');

set local role authenticated;

set local request.jwt.claims to '{"sub":"33333333-3333-3333-3333-333333333333","role":"authenticated","session_id":"eeeeeeee-0000-0000-0000-000000000001"}';
select is(
  public.current_session_state(),
  'idle',
  'una sesion borrada por inactividad se sigue reportando inactiva'
);
select is(
  public.touch_current_session_activity(),
  'idle',
  'registrar actividad en una sesion borrada por inactividad responde inactiva'
);
select is(
  public.current_session_seconds_left(),
  null,
  'una sesion borrada por inactividad no recupera tiempo'
);

set local request.jwt.claims to '{"sub":"33333333-3333-3333-3333-333333333333","role":"authenticated","session_id":"eeeeeeee-0000-0000-0000-000000000002"}';
select is(
  public.current_session_state(),
  'ended',
  'una sesion cerrada con actividad reciente se reporta terminada'
);

set local request.jwt.claims to '{"sub":"33333333-3333-3333-3333-333333333333","role":"authenticated","session_id":"eeeeeeee-0000-0000-0000-000000000003"}';
select is(
  public.current_session_state(),
  'ended',
  'la actividad vencida de otro usuario no se revela'
);

reset role;
select is(
  (select count(*)::integer from public.session_activity where session_id::text like 'eeeeeeee-%'),
  3,
  'consultar el estado no cambia la actividad registrada'
);

select * from finish();
rollback;
