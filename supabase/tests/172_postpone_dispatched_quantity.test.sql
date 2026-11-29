begin;
select plan(13);

insert into auth.users (id, email) values
  ('e5500000-0000-4000-8000-000000000001', 'res20-q-admin@arenal.local'),
  ('e5500000-0000-4000-8000-000000000002', 'res20-q-operaciones@arenal.local'),
  ('e5500000-0000-4000-8000-000000000003', 'res20-q-reservas@arenal.local');

insert into workers (id, username, full_name, personal_email, base_role) values
  ('e5500000-0000-4000-8000-000000000001', 'res20-q-admin', 'RES20 Admin', 'res20-q-admin@correo.com', 'operaciones');
insert into workers (id, username, full_name, base_role) values
  ('e5500000-0000-4000-8000-000000000002', 'res20-q-operaciones', 'RES20 Operaciones', 'operaciones'),
  ('e5500000-0000-4000-8000-000000000003', 'res20-q-reservas', 'RES20 Reservas', 'reservas');

insert into equipment_categories
  (id, name, status, tracking_mode, is_reservable, units_are_interchangeable, default_duration_minutes,
   consumes_fuel, has_motor, usage_metric, created_by, updated_by)
values
  ('e5500000-0000-4000-8000-000000000101', 'RES20 Moto by quantity', 'active', 'by_unit', true, true, 60,
   true, true, 'engine_hours', 'e5500000-0000-4000-8000-000000000001', 'e5500000-0000-4000-8000-000000000001'),
  ('e5500000-0000-4000-8000-000000000102', 'RES20 Boat by unit', 'active', 'by_unit', true, false, 60,
   true, true, 'engine_hours', 'e5500000-0000-4000-8000-000000000001', 'e5500000-0000-4000-8000-000000000001');

insert into equipment_units (id, category_id, code, status, created_by, updated_by)
select ('e5500000-0000-4000-8000-0000000002' || lpad(n::text, 2, '0'))::uuid,
       case when n <= 6 then 'e5500000-0000-4000-8000-000000000101'::uuid
            else 'e5500000-0000-4000-8000-000000000102'::uuid end,
       'RES20-Q-' || n, 'available',
       'e5500000-0000-4000-8000-000000000001', 'e5500000-0000-4000-8000-000000000001'
from generate_series(1, 7) as n;

update equipment_units set fuel_max = 4, fuel_level = 4, usage_total = 10
 where code like 'RES20-Q-%';

insert into reservations
  (id, customer_name, people_count, type, starts_at, duration_minutes, status, created_by, updated_by)
select ('e5500000-0000-4000-8000-00000000030' || n)::uuid, 'RES20 Quantity ' || n, 2, 'rental',
       now() - interval '20 minutes', 120, 'scheduled',
       'e5500000-0000-4000-8000-000000000001', 'e5500000-0000-4000-8000-000000000001'
from generate_series(1, 3) as n;

insert into reservation_items (reservation_id, category_id, quantity, created_by, updated_by)
select ('e5500000-0000-4000-8000-00000000030' || n)::uuid, 'e5500000-0000-4000-8000-000000000101', 2,
       'e5500000-0000-4000-8000-000000000001', 'e5500000-0000-4000-8000-000000000001'
from generate_series(1, 3) as n;

insert into reservation_items (reservation_id, unit_id, created_by, updated_by)
values ('e5500000-0000-4000-8000-000000000301', 'e5500000-0000-4000-8000-000000000207',
        'e5500000-0000-4000-8000-000000000001', 'e5500000-0000-4000-8000-000000000001');

create function pg_temp.dispatch(p_reservation integer, p_category integer, p_units integer[])
returns uuid language sql as $$
  select dispatch_reservation_group(
    ('e5500000-0000-4000-8000-00000000030' || p_reservation)::uuid,
    ('e5500000-0000-4000-8000-00000000010' || p_category)::uuid,
    now() - interval '15 minutes', now() + interval '45 minutes',
    array(select ('e5500000-0000-4000-8000-00000000020' || u)::uuid from unnest(p_units) as u),
    '[]'::jsonb, 7::smallint)
$$;

create function pg_temp.postpone(p_reservation integer, p_days integer)
returns uuid language sql as $$
  select postpone_reservation(jsonb_build_object(
    'reservation_id', r.id,
    'date', to_char((now() at time zone 'America/Costa_Rica') + make_interval(days => p_days), 'YYYY-MM-DD'),
    'time', '10:00',
    'cause', 'storm',
    'readings', (
      select coalesce(jsonb_agg(jsonb_build_object(
        'item_id', i.id, 'fuel_in', 2, 'usage_in', i.usage_out + 1)), '[]'::jsonb)
      from reservation_items i
      join reservation_dispatches d on d.id = i.dispatch_id
      where i.reservation_id = r.id and d.closed_at is null),
    'expected_updated_at', r.updated_at::text))
  from reservations r
  where r.id = ('e5500000-0000-4000-8000-00000000030' || p_reservation)::uuid
$$;

create function pg_temp.booking(p_reservation integer)
returns text language sql as $$
  select string_agg(
    coalesce('unit ' || u.code, c.name || ' x' || i.quantity)
      || case when i.dispatch_id is null then '' else ' out' end,
    ', ' order by coalesce('unit ' || u.code, c.name || ' x' || i.quantity))
  from reservation_items i
  left join equipment_units u on u.id = i.unit_id
  left join equipment_categories c on c.id = i.category_id
  where i.reservation_id = ('e5500000-0000-4000-8000-00000000030' || p_reservation)::uuid
$$;

set local role authenticated;
set local request.jwt.claims to '{"sub":"e5500000-0000-4000-8000-000000000002","role":"authenticated"}';

select pg_temp.dispatch(1, 1, array[1, 2]);
select pg_temp.dispatch(1, 2, array[7]);
select pg_temp.dispatch(2, 1, array[3]);
select pg_temp.dispatch(3, 1, array[4, 5]);

select throws_ok(
  $$ select private.restore_released_quantity_items('e5500000-0000-4000-8000-000000000301') $$,
  'P0001', 'Reservations access is required',
  'a worker without reservations access cannot restore a booking'
);

set local request.jwt.claims to '{"sub":"e5500000-0000-4000-8000-000000000003","role":"authenticated"}';

select throws_ok(
  $$ select private.restore_released_quantity_items('e5500000-0000-4000-8000-000000000301') $$,
  'P0001', 'Only released reservations can restore quantities',
  'a dispatched reservation keeps its units'
);

select lives_ok(
  $$ select pg_temp.postpone(1, 2) $$,
  'a fully dispatched quantity booking can be postponed'
);

select is(
  pg_temp.booking(1),
  'RES20 Moto by quantity x2, unit RES20-Q-7',
  'the quantity booking returns as one row and the hand-picked unit stays'
);

select is(
  (select count(*) from reservation_postponement_readings x
     join reservation_postponements p on p.id = x.postponement_id
    where p.reservation_id = 'e5500000-0000-4000-8000-000000000301'),
  3::bigint,
  'every dispatched unit keeps its postponement reading'
);

select lives_ok(
  $$ select pg_temp.postpone(2, 3) $$,
  'a partly dispatched quantity booking can be postponed'
);

select is(
  pg_temp.booking(2),
  'RES20 Moto by quantity x2',
  'the pending remainder and the dispatched unit merge back'
);

select lives_ok(
  $$ select pg_temp.postpone(3, 4) $$,
  'a second dispatched quantity booking can be postponed'
);

select lives_ok(
  $$ select update_reservation(jsonb_build_object(
       'reservation_id', r.id, 'people_count', 3, 'time', '10:00', 'duration_minutes', 120,
       'category_id', 'e5500000-0000-4000-8000-000000000101', 'quantity', 3,
       'expected_updated_at', r.updated_at::text))
     from reservations r where r.id = 'e5500000-0000-4000-8000-000000000303' $$,
  'the equipment of a postponed reservation can be changed again'
);

select is(
  pg_temp.booking(3),
  'RES20 Moto by quantity x3',
  'the changed booking stays as one quantity row'
);

set local request.jwt.claims to '{"sub":"e5500000-0000-4000-8000-000000000002","role":"authenticated"}';

select lives_ok(
  $$ select pg_temp.dispatch(1, 1, array[1, 6]) $$,
  'a postponed reservation can be dispatched again with other units'
);

select lives_ok(
  $$ select pg_temp.dispatch(1, 2, array[7]) $$,
  'its hand-picked unit can be dispatched again'
);

select is(
  pg_temp.booking(1),
  'unit RES20-Q-1 out, unit RES20-Q-6 out, unit RES20-Q-7 out',
  'the new dispatch assigns units from the restored quantity'
);

select * from finish();
rollback;
