create function private.restore_released_quantity_items(
  p_reservation_id uuid
) returns void
language plpgsql security definer set search_path = public, pg_temp
as $$
declare
  v_booking record;
begin
  perform require_reservations_access();
  perform 1 from reservations where id = p_reservation_id and status = 'scheduled' for update;
  if not found or exists (
    select 1 from reservation_items
     where reservation_id = p_reservation_id and dispatch_id is not null
  ) then
    raise exception 'Only released reservations can restore quantities';
  end if;

  for v_booking in
    select category.id as category_id,
           sum(coalesce(item.quantity, 1))::integer as quantity,
           array_agg(item.id order by (item.unit_id is not null), item.created_at, item.id) as item_ids
      from reservation_items item
      left join equipment_units unit on unit.id = item.unit_id
      join equipment_categories category on category.id = coalesce(unit.category_id, item.category_id)
     where item.reservation_id = p_reservation_id
       and item.extra_id is null
       and category.units_are_interchangeable
     group by category.id
    having bool_or(item.unit_id is not null)
  loop
    delete from reservation_items where id = any (v_booking.item_ids[2:]);
    update reservation_items
       set unit_id = null,
           category_id = v_booking.category_id,
           quantity = v_booking.quantity,
           updated_by = auth.uid()
     where id = v_booking.item_ids[1];
  end loop;
end;
$$;

revoke all on function private.restore_released_quantity_items(uuid) from public, anon;
grant execute on function private.restore_released_quantity_items(uuid) to authenticated;

create or replace function private.release_dispatched_reservation(
  p_reservation_id uuid,
  p_postponement_id uuid,
  p_readings jsonb
) returns void
language plpgsql security invoker set search_path = public
as $$
begin
  perform 1 from reservations where id = p_reservation_id and status = 'scheduled' for update;
  if not found then
    raise exception 'Only scheduled reservations can be released';
  end if;

  perform private.record_postponement_readings(p_reservation_id, p_postponement_id, p_readings);

  update reservation_dispatches
     set closed_at = now()
   where reservation_id = p_reservation_id
     and closed_at is null;

  update reservation_items
     set dispatch_id = null,
         fuel_out = null,
         usage_out = null,
         fuel_in = null,
         usage_in = null
   where reservation_id = p_reservation_id
     and dispatch_id is not null;

  perform private.restore_released_quantity_items(p_reservation_id);
end;
$$;
