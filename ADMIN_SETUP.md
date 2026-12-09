# Abel Look Admin Dashboard Setup Guide

## 1. Create a Supabase Project
1. Go to [supabase.com](https://supabase.com) and create a new project.
2. Open **SQL Editor** in your Supabase dashboard and run the entire contents of `supabase/migrations/001_cms_schema.sql`.
   - This creates all 9 CMS tables, enables Row-Level Security (RLS), and creates the `site-media` public storage bucket.

## 2. Create Your Admin Account
1. In Supabase, go to **Authentication -> Users -> Add User**.
2. Enter your admin email and a strong password.

## 3. Configure Environment Variables
Add these two variables to your `.env` file (locally) and to your hosting provider (Netlify / Cloudflare Pages):

```env
VITE_SUPABASE_URL=https://your-project-id.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-public-key
```

## 4. Seed Initial Content & Start Managing
1. Visit `/admin` on your site and sign in with your admin email and password.
2. On the **Overview** tab, click **Seed Initial Content to Database** to populate your database with all existing website content.
3. Edit pages, upload images in **Media Library**, preview drafts with **Preview Draft**, and click **Publish Changes** to push updates live.
