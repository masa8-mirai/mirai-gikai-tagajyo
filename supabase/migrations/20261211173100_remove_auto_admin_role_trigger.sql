-- フォーク版では本家ドメインへの自動admin付与を行わない
DROP TRIGGER IF EXISTS on_auth_user_created_set_admin_role ON auth.users;
DROP FUNCTION IF EXISTS public.handle_google_workspace_admin_role();
DROP FUNCTION IF EXISTS public.apply_admin_role_if_eligible(uuid);
