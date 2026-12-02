# Digitora Supabase Form Integration

The project inquiry form submits directly to `public.leads`. Existing fields map to `full_name`, `email`, `business`, `service`, `budget`, `timeline`, `project_description`, and `additional_information`.

## Deploy
Replace `contact.html` and `pages.js` in the existing site and add `supabase-config.js`. Keep all other files unchanged.

## Test
1. Open the deployed `/contact.html`.
2. Submit a test enquiry.
3. In Supabase Table Editor, inspect `public.leads` and confirm the row appears.
4. If it fails, inspect browser DevTools Console and Network for `/rest/v1/leads`.

Keep RLS enabled. The publishable key is intended for browser use; never put a secret/service_role key in frontend code.
