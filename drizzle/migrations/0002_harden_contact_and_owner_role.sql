-- Contact messages are now accepted only through the site's own server code, which validates them first.
DROP POLICY IF EXISTS "Anyone can send a message" ON public.contact_messages;
REVOKE INSERT ON public.contact_messages FROM anon;
REVOKE INSERT ON public.contact_messages FROM authenticated;
GRANT ALL ON public.contact_messages TO service_role;

ALTER TABLE public.contact_messages
  ADD CONSTRAINT contact_messages_name_len CHECK (char_length(name) BETWEEN 1 AND 100),
  ADD CONSTRAINT contact_messages_email_len CHECK (char_length(email) BETWEEN 3 AND 255),
  ADD CONSTRAINT contact_messages_subject_len CHECK (subject IS NULL OR char_length(subject) <= 150),
  ADD CONSTRAINT contact_messages_message_len CHECK (char_length(message) BETWEEN 10 AND 2000);

-- Owner editing rights are granted only after the owner email is confirmed.
CREATE OR REPLACE FUNCTION public.grant_owner_admin()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path TO 'public'
AS $function$
begin
  if lower(new.email) = 'haseebsafdardev@gmail.com' and new.email_confirmed_at is not null then
    insert into public.user_roles (user_id, role) values (new.id, 'admin')
    on conflict do nothing;
  end if;
  return new;
end;
$function$;

DROP TRIGGER IF EXISTS on_auth_user_created_grant_owner ON auth.users;
CREATE TRIGGER on_auth_user_created_grant_owner
  AFTER INSERT OR UPDATE OF email_confirmed_at ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.grant_owner_admin();

-- These helpers are only used inside access rules and the sign-up trigger, never called directly by visitors.
REVOKE EXECUTE ON FUNCTION public.grant_owner_admin() FROM PUBLIC, anon, authenticated;
REVOKE EXECUTE ON FUNCTION public.has_role(uuid, public.app_role) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.has_role(uuid, public.app_role) TO authenticated;