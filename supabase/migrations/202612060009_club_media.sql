-- The embedded test database has no Storage service.
do $$
begin
  if to_regclass('storage.buckets') is null then return; end if;
  insert into storage.buckets(id,name,public,file_size_limit,allowed_mime_types)
    values('club-public-media','club-public-media',true,20971520,array['image/webp','image/jpeg','image/png','image/avif','video/mp4','video/webm'])
    on conflict(id) do nothing;
  execute $policy$
    create policy club_media_owner_upload on storage.objects for insert to authenticated
    with check (bucket_id='club-public-media' and public.gym_role(
      case when split_part(name,'/',1) ~ '^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$'
      then split_part(name,'/',1)::uuid else null end)='owner')
  $policy$;
end $$;
