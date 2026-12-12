# Event invitation website configuration

New routes: `/event-invite/<token>` and `/event-share/<token>`, with optional `?lang=ro`.

Set server-side hosting environment variables:

- `SUPABASE_URL`: the matching Supabase environment URL.
- `SUPABASE_ANON_KEY`: its public API key (never the service-role key).
- `ANDROID_APP_SHA256_FINGERPRINTS`: comma-separated SHA-256 certificate fingerprints from Play Console **App signing**, plus other signing certificates only if those builds should handle production links. Use the app-signing certificate, not just the upload certificate.

The preview RPC exposes only the event name/date to someone holding a valid link. Without API configuration or during an outage, the page still provides installation and account-matching instructions. Invalid UUIDs show an unavailable state. Pages are excluded from indexing, use no-referrer, and do not cache event previews.

`/.well-known/apple-app-site-association` already exists and covers the website paths for `VH5LS26Q72.com.faveitapp`; its existing web credentials and activity-continuation settings are preserved. Verify the released application's signing entitlement matches. The Next.js headers configuration sets its JSON MIME type.

`/.well-known/assetlinks.json` returns 503 until valid Android fingerprints are configured, rather than serving an incorrect association. Verify both association files on the actual HTTPS domain and install new native builds containing the updated Android intent filter. An already installed binary does not gain this filter from a JavaScript update.

New users can return to the email/message after installing. Email invitations also appear in Events → Invited after registering with the invited address. The site does not promise automatic deferred deep linking through either store.

Release order: reviewed database migration → website routes and associations + Edge Function secrets/function → new client → end-to-end device verification → refreshed marketing screenshots and public launch copy.
