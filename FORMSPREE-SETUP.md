# Formspree Contact Form Setup

## Overview

Your contact form now uses **Formspree** - a simple service that handles form submissions and sends them directly to your email. No PHP, no database, no complexity!

## Setup (3 minutes)

### Step 1: Create Formspree Account

1. Go to https://formspree.io
2. Click **Sign Up** (top right)
3. Enter your email and create a password
4. Verify your email

### Step 2: Create a Form

1. After signing up, click **New Form**
2. Enter your domain: `veyamera.com`
3. Enter the email where you want to receive submissions
4. Click **Create Form**
5. You'll see your **Form ID** (looks like: `f1234567890`)

### Step 3: Update Your Contact Form

1. Open `src/pages/contact.astro`
2. Find this line: `const formspreeId = 'YOUR_FORMSPREE_ID';`
3. Replace `YOUR_FORMSPREE_ID` with your actual form ID from step 2

**Example:**
```javascript
const formspreeId = 'f1234567890';
```

### Step 4: Deploy

```bash
npm run release
```

That's it! 🎉

---

## How It Works

1. User fills out the contact form
2. Clicks "Send Enquiry"
3. Form submits to Formspree
4. Email lands in your inbox
5. User gets an automatic confirmation
6. User is redirected to a success page

---

## Features Included

✅ **Free Tier**
- 50 submissions per month
- Email notifications
- Automatic confirmation emails to users
- File upload support (optional)

✅ **Paid Tier** (if you need more)
- Unlimited submissions ($25/month)
- Custom redirect URLs
- Advanced features

---

## Customization

### Custom Redirect After Submit

Add this to your form in `src/pages/contact.astro`:

```html
<input type="hidden" name="_next" value="https://www.veyamera.com/thank-you/" />
```

### Spam Protection

Formspree includes built-in spam filtering. The honeypot field (hidden "website" field) also helps.

---

## Support

**Formspree help:** https://formspree.io/help

**Common issues:**
- **Form not working?** Check that you replaced `YOUR_FORMSPREE_ID` with your actual ID
- **Not receiving emails?** Check spam folder, verify email in Formspree dashboard
- **Need more submissions?** Upgrade to paid plan in Formspree dashboard

---

## Comparison

| Feature | Formspree | Previous PHP |
|---------|-----------|--------------|
| Setup Time | 3 minutes | 30+ minutes |
| Maintenance | None | Database updates |
| Cost | Free tier | Free |
| Reliability | 99.9% uptime | Depends on hosting |
| Support | 24/7 | DIY |
| Complexity | Simple | Complex |
