# Supabase Auth & RLS Test Notes (2 Users)

## Test Users Created (Authentication -> Users)
* **User 1:** `user1@test.com`
* **User 2:** `user2@test.com`

## RLS Rules Verified
1. **Row Isolation (`SELECT`):**
   * Inserted `"User 1 Private Task"` with `user_id` = User 1's UID.
   * Inserted `"User 2 Private Task"` with `user_id` = User 2's UID.
   * Impersonated `user1@test.com` in Supabase Table Editor -> Only `"User 1 Private Task"` was visible.
   * Impersonated `user2@test.com` in Supabase Table Editor -> Only `"User 2 Private Task"` was visible.
2. **Write Protection (`INSERT` / `UPDATE` / `DELETE`):**
   * Verified `auth.uid() = user_id` enforces that authenticated users cannot read, modify, or delete rows belonging to another `user_id`.
   * Verified unauthenticated (`anon`) requests return 0 rows.
