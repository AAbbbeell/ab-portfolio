# Image Upload Setup Guide

## 🎉 Drag & Drop Image Upload Added!

Your admin panel now supports drag-and-drop image uploads directly to Supabase Storage.

## Setup Required (One-Time, 2 minutes)

### Step 1: Create Storage Bucket

1. Go to **Supabase Dashboard**: https://supabase.com/dashboard
2. Select your project: `wmtucbenobkaovgpjsmk`
3. Go to **SQL Editor** (left sidebar)
4. Copy and paste the SQL from: `supabase/migrations/create_storage_bucket.sql`
5. Click **Run**

This creates:
- ✅ `portfolio-images` storage bucket
- ✅ Public read access for all images
- ✅ Upload/update/delete permissions

### Step 2: Test the Upload

1. Go to `/admin` in your browser
2. Click "Add New Project"
3. In the "Basic Info" tab, you'll see two upload areas:
   - **Main Image** - Single image upload
   - **Gallery Images** - Multiple images upload

## How to Use

### Single Image Upload (Main Image)
- **Drag & Drop**: Drag an image file onto the upload area
- **Click to Browse**: Click the upload area to select a file
- **Preview**: See the uploaded image immediately
- **Remove**: Hover over the image and click the X button

### Multiple Images Upload (Gallery)
- **Drag & Drop**: Drag multiple images onto the upload area
- **Click to Browse**: Click to select multiple files
- **Preview Grid**: See all uploaded images in a grid
- **Remove**: Hover over any image and click the X to remove it

## Features

✅ **Drag & Drop** - Drag images from your computer
✅ **Click to Upload** - Traditional file picker also available
✅ **Multiple Files** - Gallery supports bulk uploads
✅ **Image Preview** - See images before saving
✅ **Progress Indicator** - Loading spinner during upload
✅ **Auto Storage** - Images saved to Supabase Storage
✅ **Public URLs** - Automatically generates public URLs
✅ **Remove Images** - Easy deletion with hover buttons

## Image Storage Details

- **Location**: Supabase Storage → `portfolio-images` bucket
- **Folders**: `projects/`, `testimonials/`, `about/`, `services/`
- **Naming**: Auto-generated unique names (timestamp + random)
- **URL Format**: `https://wmtucbenobkaovgpjsmk.supabase.co/storage/v1/object/public/portfolio-images/projects/...`

## Supported Formats

- PNG
- JPG/JPEG
- GIF
- WebP
- SVG

## File Size Limits

- Default Supabase limit: **50MB per file**
- Recommended: Keep images under **5MB** for best performance
- Use image compression tools before uploading large files

## Troubleshooting

### "Upload failed" error
1. Check you ran the storage bucket SQL (Step 1)
2. Verify your internet connection
3. Check file is a valid image format
4. Ensure file size is under 50MB

### Images not showing
1. Check Supabase dashboard → Storage → `portfolio-images` bucket exists
2. Verify bucket policies are set (Step 1)
3. Check browser console for errors

### Can't delete images
- Currently, deleting images from the form only removes the URL reference
- Images remain in Supabase Storage
- To fully delete: Go to Supabase Dashboard → Storage → Browse files

## Next Steps

### Optional Enhancements

1. **Image Compression**
   - Add client-side image compression before upload
   - Reduce file sizes automatically

2. **Image Editing**
   - Crop/resize images in the upload dialog
   - Add filters or adjustments

3. **Trash Management**
   - Implement image deletion from storage
   - Clean up unused images periodically

4. **CDN Integration**
   - Enable Supabase CDN for faster image delivery
   - Add custom domain for images

## Security Note

⚠️ **Current Setup**: Anyone can upload images (no authentication required for development)

**For Production**:
1. Enable Supabase Authentication
2. Update storage policies to require auth.uid()
3. Add user permissions checks

Example secure policy:
```sql
CREATE POLICY "Authenticated uploads only"
ON storage.objects FOR INSERT
WITH CHECK (
  bucket_id = 'portfolio-images' AND
  auth.role() = 'authenticated'
);
```

## Benefits

✅ No manual file copying to public folder
✅ Automatic CDN delivery via Supabase
✅ Images persist across deployments
✅ Easy to share image URLs
✅ Professional image management
✅ Better user experience in admin panel
