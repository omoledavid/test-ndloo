# Deploy PWA to Vercel for Testing

## Quick Deploy to Vercel

1. **Install Vercel CLI**:
   ```bash
   npm i -g vercel
   ```

2. **Deploy**:
   ```bash
   vercel
   ```

3. **Your PWA will be live at**: `https://your-app.vercel.app`

## What You'll Get

✅ **Full PWA Experience**:
- Install prompt will appear
- Push notifications will work
- All PWA features enabled
- HTTPS automatically provided

✅ **Easy Testing**:
- Share the link with others
- Test on mobile devices
- Full production-like environment

## Alternative: Netlify

1. **Build the app**:
   ```bash
   npm run build
   ```

2. **Deploy to Netlify**:
   - Drag the `out` folder to netlify.com
   - Or connect your GitHub repo

## What Happens After Deploy

1. **Visit your deployed URL**
2. **Check the debug panel** - should show:
   - ✅ HTTPS: Yes
   - ✅ Before Install Fired: Yes
   - ✅ Install Prompt: Will appear

3. **Test PWA features**:
   - Install prompt should appear
   - "Add to Home Screen" option in browser menu
   - Offline functionality
   - Push notifications (if configured)

## Environment Variables for Production

Add these to your Vercel/Netlify environment variables:

```env
NEXT_PUBLIC_VAPID_PUBLIC_KEY=your_vapid_public_key
VAPID_PRIVATE_KEY=your_vapid_private_key
VAPID_EMAIL=your_email@example.com
```

## Quick Test

After deployment, visit:
- `https://your-app.vercel.app/pwa-test` - Test all PWA features
- Look for the install prompt
- Try installing the app
