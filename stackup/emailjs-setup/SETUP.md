# ✅ EmailJS Setup — 5-Minute Guide

This file walks you through activating the contact form so every submission
lands directly in **stackupwebagency@gmail.com** with a beautiful branded email.

---

## Step 1 — Create a free EmailJS account

Go to → https://www.emailjs.com  
Sign up with your Gmail account (stackupwebagency@gmail.com).

---

## Step 2 — Add Gmail as an Email Service

1. Inside EmailJS dashboard → **Email Services** → **Add New Service**
2. Choose **Gmail**
3. Click **Connect Account** → authorize your Gmail
4. Give it any name (e.g. "StackUp Gmail")
5. Click **Create Service**
6. 📋 **Copy the Service ID** (looks like `service_abc1234`)

---

## Step 3 — Create an Email Template

1. Dashboard → **Email Templates** → **Create New Template**
2. Set **Subject** to:
   ```
   📩 New Inquiry from {{from_name}} — StackUp Website
   ```
3. Switch to **HTML** mode (tab at top of the editor)
4. **Delete everything** in the editor
5. Open `emailjs-setup/email-template.html` from your project folder
6. Copy its entire content and paste into the EmailJS HTML editor
7. Set **To Email** field → `stackupwebagency@gmail.com`
8. Set **From Name** field → `StackUp Web Agency`
9. Click **Save**
10. 📋 **Copy the Template ID** (looks like `template_xyz7890`)

---

## Step 4 — Get your Public Key

1. Dashboard → top-right avatar → **Account**
2. Go to the **API Keys** tab
3. 📋 **Copy your Public Key** (looks like `abcDEFghiJKLmno123`)

---

## Step 5 — Plug in the 3 keys

Open `src/components/Contact.tsx` and replace lines 10–12:

```ts
const EMAILJS_SERVICE_ID  = 'YOUR_SERVICE_ID';   // ← paste Service ID here
const EMAILJS_TEMPLATE_ID = 'YOUR_TEMPLATE_ID';  // ← paste Template ID here
const EMAILJS_PUBLIC_KEY  = 'YOUR_PUBLIC_KEY';   // ← paste Public Key here
```

---

## Step 6 — Build & Deploy

```bash
npm run build
```

Then deploy the `dist/` folder to Netlify / Vercel / GitHub Pages as usual.

---

## That's it! 🎉

When a visitor fills the form and hits **Send Message**:
- They see a spinner → success animation ✅
- You receive a professional branded email instantly at stackupwebagency@gmail.com
- The reply button in the email lets you reply directly to them

> **Free tier**: EmailJS gives you 200 free emails/month — plenty for an agency inquiry form.
