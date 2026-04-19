# Authentication Setup Guide

This guide walks you through setting up Supabase Authentication for your portfolio admin panel.

## 📋 Overview

Your portfolio now includes:
- ✅ Login page at `/login`
- ✅ Protected admin dashboard at `/admin`
- ✅ Auth state management with `useAuth` hook
- ✅ Session persistence with `localStorage`
- ✅ Auto-logout and session refresh

## 🚀 Setup Instructions

### 1. Enable Authentication in Supabase

1. Go to your [Supabase Dashboard](https://app.supabase.com)
2. Select your project
3. Navigate to **Authentication** → **Providers**
4. Ensure **Email** provider is enabled (it should be by default)
5. Click on **Email** and configure:
   - Enable "Email/Password authentication"
   - Optional: Configure email templates for confirmations

### 2. Configure Authentication Settings

1. In Supabase, go to **Authentication** → **Policies**
2. Ensure these settings are correct:
   - **Enable email confirmations**: Choose based on your needs
     - Disable for quick testing (users can login immediately)
     - Enable for production (users must verify email)
   - **Enable password reset**: Enabled (recommended)

### 3. Create Your First Admin User

You have two options:

#### Option A: Manual Creation in Supabase Console (Easiest for Testing)

1. Go to **Authentication** → **Users**
2. Click **Add User**
3. Enter:
   - Email: `your@email.com`
   - Password: `SecurePassword123!`
   - Auto-generate password (optional)
4. Click **Create User**

#### Option B: Sign Up via Your App

1. Visit your portfolio at `/login`
2. Click "Need an account? Contact your administrator" (currently shows this message)
3. Modify the login page to enable signup OR create the user in Supabase manually

### 4. Test the Login

1. Navigate to `https://yourdomain.com/login`
2. Enter your email and password
3. You should be redirected to `/admin`
4. Your email appears in the header
5. Click **Logout** to test session clearing

## 🔐 Security Best Practices

### Row-Level Security (RLS)

Your admin operations are protected by Supabase RLS policies. The current setup allows any authenticated user to modify portfolio items.

**To restrict to specific users**, update your RLS policies:

```sql
-- Example: Only allow user with specific UUID to modify
ALTER POLICY "Allow authenticated users to modify portfolio items"
ON portfolio_items
USING (auth.uid() = 'YOUR_USER_UUID_HERE')
WITH CHECK (auth.uid() = 'YOUR_USER_UUID_HERE');
```

Get your User UUID:
1. Go to **Authentication** → **Users**
2. Click your user
3. Copy the **ID** value

### Password Requirements

Educate your admin users:
- ✅ Use strong passwords (12+ characters with mixed case, numbers, symbols)
- ✅ Never share login credentials
- ✅ Use unique passwords not used elsewhere
- ✅ Enable 2FA if available (Supabase Pro plan)

### Session Management

Your app automatically:
- Persists sessions in `localStorage`
- Refreshes tokens when needed
- Clears session on logout
- Redirects to login if token expires

**Production Tip**: For sensitive operations, you might want to:
- Add a re-authentication step
- Implement session timeout warnings
- Log authentication events

## 🌐 Environment Variables

Ensure these are set in your `.env` file:

```
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=your_anon_key
```

Get these from Supabase:
1. Project Settings → API
2. Copy "URL" and "anon public" key

## 🚨 Troubleshooting

### "Invalid email or password" error

**Solution**: 
- Verify user exists in Supabase (`Authentication` → `Users`)
- Check password is correct
- Confirm email confirmation is disabled (if testing locally)

### Redirect to login keeps happening

**Solution**:
- Clear browser `localStorage` (DevTools → Application → Storage)
- Check Supabase credentials in `.env`
- Verify session permissions in your browser

### Can't access admin after login

**Solution**:
- Check browser console for errors (F12)
- Verify Supabase `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` is correct
- Confirm user is created in Supabase
- Check RLS policies allow authenticated users

### Session expires too quickly

**Solution**:
- Supabase default session is 1 hour
- Auto-refresh is enabled in your app
- Login again if needed

## 📱 Making Sign-Up Available

Currently, the login page shows "Need an account? Contact your administrator."

To enable sign-up, modify [src/pages/Login.tsx](src/pages/Login.tsx):

1. Add a `signUp` state and function
2. Add a toggle or separate sign-up form
3. Update the message to include a sign-up link
4. Implement email confirmation flow

Example modification:
```typescript
const [isSigningUp, setIsSigningUp] = useState(false);

// Add this to the form
{isSigningUp ? (
  <Button onClick={() => setIsSigningUp(false)} variant="link">
    Already have an account? Sign in
  </Button>
) : (
  <Button onClick={() => setIsSigningUp(true)} variant="link">
    Need an account? Sign up
  </Button>
)}
```

## 📊 Monitoring

### View Login Activity

In Supabase:
1. Go to **Authentication** → **Users**
2. Each user shows last sign-in time
3. Click a user to see full activity logs

### Set Up Email Alerts

Configure in Supabase project settings to receive notifications for:
- Failed login attempts
- Unusual activity
- Security events

## 🔄 Session Persistence

Your app uses these mechanisms:

1. **localStorage**: Stores session token
2. **Auto-refresh**: Automatically refreshes token 1 min before expiry
3. **Re-persistence**: Token refreshes on every page load

No action needed - handled automatically!

## 🎯 Next Steps

1. ✅ Set up Supabase auth (this guide)
2. ✅ Create admin user
3. ✅ Test login/logout flow
4. ✅ Deploy to production
5. Consider:
   - Email verification (production)
   - Additional security features
   - Sign-up form
   - Password reset flow

## 📚 Resources

- [Supabase Auth Documentation](https://supabase.com/docs/guides/auth)
- [React Hooks Best Practices](https://react.dev/reference/react/hooks)
- [localStorage API](https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage)

## 💡 Tips

- Always test auth flows before deploying
- Use strong, unique passwords
- Regularly review user access
- Keep Supabase credentials secure
- Consider backup authentication methods

---

**Questions?** Check your Supabase documentation or review the implementation in [src/hooks/useAuth.ts](src/hooks/useAuth.ts) and [src/pages/Login.tsx](src/pages/Login.tsx).
