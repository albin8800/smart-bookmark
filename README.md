# Smart Bookmark App

Live Demo: https://smart-bookmark-snowy.vercel.app/
GitHub Repo: https://github.com/albin8800/smart-bookmark  

---

## Overview

This is a Smart Bookmark Manager built using Next.js App Router, Supabase, and Tailwind CSS.

Users can sign in with Google, add bookmarks, delete bookmarks, and see updates in real-time across multiple tabs.

Each user's bookmarks are private and secured using Supabase Row Level Security.

---

## Tech Stack

- Next.js (App Router)
- Supabase
  - Authentication (Google OAuth)
  - PostgreSQL Database
  - Realtime subscriptions
- Tailwind CSS
- Vercel (Deployment)

---

## Features

- Google OAuth login (no email/password)
- Add bookmarks (title + URL)
- Delete bookmarks
- Private bookmarks per user
- Real-time updates across multiple tabs
- Secure database using Row Level Security
- Fully deployed and production-ready

---

## Database Schema

Table: bookmarks

- id (uuid, primary key)
- user_id (uuid, references auth.users)
- title (text)
- url (text)
- created_at (timestamp)

---

## Security (Row Level Security)

Policies ensure users can only access their own bookmarks:

- SELECT: auth.uid() = user_id
- INSERT: auth.uid() = user_id
- DELETE: auth.uid() = user_id

---

## Realtime Implementation

Supabase Realtime subscriptions are used to listen for INSERT and DELETE events.

This allows bookmarks to appear instantly across multiple tabs without refreshing the page.

---

## Problems Faced and Solutions

### Problem: Realtime INSERT events not appearing across tabs

Cause:
Supabase Realtime requires authenticated session and proper RLS policies.

Solution:
- Ensured browser client uses authenticated session
- Configured correct Row Level Security policies
- Used optimistic UI updates for same-tab updates
- Subscribed to postgres_changes events properly

---

### Problem: Logout redirect error on production

Cause:
Incorrect redirect handling in logout route.

Solution:
Implemented proper Supabase signOut and Next.js redirect handling.


