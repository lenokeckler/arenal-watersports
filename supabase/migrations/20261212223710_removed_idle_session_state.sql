create or replace function public.current_session_state() returns text
language sql stable security definer set search_path = '' as $$
  select case
    when public.session_is_live() then 'live'
    when exists (
      select 1
      from auth.sessions s
      where s.id = public.current_session_id()
        and s.user_id = auth.uid()
        and public.session_idle_expired(public.session_last_activity(s.id, s.created_at), now())
    ) then 'idle'
    when exists (
      select 1
      from public.session_activity a
      where a.session_id = public.current_session_id()
        and a.user_id = auth.uid()
        and public.session_idle_expired(a.last_activity_at, now())
        and not exists (select 1 from auth.sessions s where s.id = a.session_id)
    ) then 'idle'
    else 'ended'
  end;
$$;
