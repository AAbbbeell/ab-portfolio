# Admin Panel Guide

## ⚠️ IMPORTANT: First Time Setup

Before using the admin panel, you MUST run these SQL scripts in your Supabase dashboard:

### Step 1: Enable Admin Access
1. Go to **Supabase Dashboard** → **SQL Editor**
2. Copy and paste the SQL from `supabase/migrations/enable_admin_access.sql`
3. Click **Run**

**What this does:** Enables the admin panel to create/update/delete portfolio items by updating Row Level Security policies.

**Without this step:** You'll get "Permission denied" or "row-level security policy" errors when trying to save.

### Step 2: Enable Image Uploads
1. In the same **SQL Editor**
2. Copy and paste the SQL from `supabase/migrations/create_storage_bucket.sql`
3. Click **Run**

**What this does:** Creates a Supabase Storage bucket for drag-and-drop image uploads.

**Without this step:** Image uploads will fail with storage errors.

---

## Accessing the Admin Panel

Navigate to `/admin` to access the portfolio management interface.

Example: `http://localhost:5173/admin`

## Features

### 📋 View All Projects
- See all portfolio items in a list view
- Quick overview of title, category, year, and duration
- Tags displayed for each project

### ➕ Add New Project
Click the "Add New Project" button to open the form with three tabs:

#### Basic Info Tab
- **Title**
- **Category** - Choose from: Branding, UI/UX Design, Web Design, Illustration, Print Design, Flyer Design
- **Description** - Brief project description
- **Tags** - Comma-separated keywords (e.g., "design, branding, modern")
- **Main Image** - Drag & drop your main project image
- **Gallery Images** - Drag & drop multiple images for project gallery

#### Details Tab
- **Client** - Client name
- **Year** - Project year
- **Duration** - How long the project took (e.g., "3 months")
- **Tools** - Comma-separated tools used (e.g., "Figma, Photoshop")
- **Full Description** - Detailed project description
- **Live URL** - Link to live project
- **Case Study URL** - Link to detailed case study

#### Case Study Tab
- **Challenge** - Description of the main challenge
- **Solution** - How you solved the challenge
- **Results** - Project outcomes (one per line)

### ✏️ Edit Project
Click the edit button (pencil icon) on any project card to modify its details.

### 🗑️ Delete Project
Click the delete button (trash icon) to remove a project. You'll be asked to confirm before deletion.

## Image Management

### 🎯 Drag & Drop Image Upload (Recommended)

The admin panel now features drag-and-drop image uploads! No need to manually type URLs.

**Features:**
- **Drag files** directly into upload areas OR **click to browse**
- **Instant preview** of uploaded images
- **Automatic storage** in Supabase Storage
- **Public CDN URLs** generated automatically
- **Remove images** by hovering and clicking X button

**Upload Areas:**
1. **Main Image** - Single image for project hero/thumbnail
2. **Gallery Images** - Multiple images for project gallery (up to 10)

**First Time Setup:**
1. Go to Supabase Dashboard → SQL Editor
2. Run `supabase/migrations/create_storage_bucket.sql`
3. This creates the 'portfolio-images' storage bucket

**Usage:**
- Simply drag your image files into the designated areas
- Supported formats: JPG, PNG, GIF, WebP
- Recommended size: Under 5MB per image
- Images upload automatically and URLs are stored

📖 For detailed guide, see [IMAGE_UPLOAD_GUIDE.md](IMAGE_UPLOAD_GUIDE.md)

### Manual Image URLs (Alternative)
If you prefer to use external image URLs (like from a CDN):
- Paste the full URL directly: `https://example.com/image.jpg`
- Or use local paths: `/images/projects/your-image.jpg`

## Tips

1. **Flexible Forms**: All fields are optional - fill in what's relevant for each project
2. **Comma Separation**: For tags, images, tools - separate items with commas
3. **Line Breaks**: For results - put each result on a new line
4. **Auto-Save**: Changes save immediately to Supabase database
5. **Real-Time Updates**: Portfolio pages update automatically after changes

## Security Note

⚠️ **Important**: This admin panel has no authentication currently. To add authentication:

1. Go to Supabase dashboard → Authentication
2. Enable email/password authentication
3. Wrap the Admin component with an auth check
4. Add login page

Example protection (to be implemented):
```tsx
// In Admin.tsx
import { supabase } from '@/integrations/supabase/client';
import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

// Add this at the top of Admin component:
const navigate = useNavigate();

useEffect(() => {
  supabase.auth.getSession().then(({ data: { session } }) => {
    if (!session) {
      navigate('/login');
    }
  });
}, []);
```

## Database Schema

Projects are stored with the following structure:
- `id` - Auto-generated unique ID
- `title`, `category`, `description` - Basic info
- `tags[]`, `images[]`, `tools[]`, `results[]` - Arrays
- `year`, `duration`, `client` - Project metadata
- `full_description` - Detailed description
- `challenge`, `solution` - Case study content
- `live_url`, `case_study_url` - External links
- `published` - Visibility flag (always true from admin)
- `order_index` - Display order (auto-set)
- `created_at`, `updated_at` - Timestamps

## Troubleshooting

### "Failed to save item"
- Check your Supabase connection in `.env`
- Ensure database table exists (run migration SQL)
- Verify form data is valid

### "Failed to delete item"
- Check Row Level Security policies in Supabase
- Ensure you have permission to delete

### Changes not appearing
- Clear browser cache
- Check if `published` is set to true
- Verify data in Supabase Table Editor
