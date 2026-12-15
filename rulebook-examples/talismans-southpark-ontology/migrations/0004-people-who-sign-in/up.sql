-- 0004-people-who-sign-in: The two roles a person who signs in can have, and the first admin, so that sign-in has somebody to let in and a role to give whoever joins (a person's role is a link to app_roles).
-- Runs once per stage, in the publish's own transaction, after the table changes. Never edited after it has run.
INSERT INTO app_roles (app_role_id, title, description)
VALUES ('admin', 'Admin', 'Sees and changes everything, manages who may sign in.')
ON CONFLICT (app_role_id) DO NOTHING;
INSERT INTO app_roles (app_role_id, title, description)
VALUES ('member', 'Member', 'Uses the app.')
ON CONFLICT (app_role_id) DO NOTHING;
INSERT INTO app_users (app_user_id, email_address, display_name, app_role, is_active)
VALUES ('ej@effortlessapi.com', 'ej@effortlessapi.com', 'EJ', 'admin', TRUE)
ON CONFLICT (app_user_id) DO NOTHING;
