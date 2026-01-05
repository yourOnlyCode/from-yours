# From Yours - Setup Guide

## 🚀 Quick Start

### Step 1: Install Dependencies

```bash
cd from-yours
npm install
```

### Step 2: Set Up Supabase

1. Go to [supabase.com](https://supabase.com) and create a new project
2. Get your project URL and anon key from Settings > API
3. Add to `.env`:
   ```
   NEXT_PUBLIC_SUPABASE_URL=your-project-url
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
   SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
   ```
4. Get your PostgreSQL connection string from Settings > Database
5. Add to `.env`:
   ```
   DATABASE_URL=postgresql://...
   ```

### Step 3: Set Up Database

```bash
npx prisma generate
npx prisma db push
```

### Step 4: Set Up Vercel Blob (for media uploads)

1. Go to [vercel.com](https://vercel.com) and create a project
2. Go to Storage > Create Database > Blob
3. Copy the token and add to `.env`:
   ```
   BLOB_READ_WRITE_TOKEN=your-blob-token
   ```

### Step 5: Set Up Resend (for emails)

1. Go to [resend.com](https://resend.com) and sign up
2. Get your API key from API Keys
3. Add to `.env`:
   ```
   RESEND_API_KEY=your-resend-key
   ```

### Step 6: Set Up Stripe (for payments)

1. Go to [stripe.com](https://stripe.com) and create an account
2. Get your keys from Developers > API keys
3. Add to `.env`:
   ```
   STRIPE_SECRET_KEY=your-stripe-secret
   NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=your-stripe-publishable
   ```

### Step 7: Run Development Server

```bash
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000)

## 📋 What's Built

✅ Project structure with Next.js 14 App Router
✅ Tailwind CSS with warm color theme (oranges, yellows, blues, reds)
✅ Shadcn/ui components (Button, Input, Select, Textarea, Label)
✅ Database schema with Prisma (User, Card, Subscription models)
✅ Card creation form with file uploads
✅ API routes for card creation and file uploads
✅ Supabase integration for auth & database
✅ Vercel Blob integration for media storage

## 🎯 Next Steps to Complete MVP

### 1. Preview & Payment Flow
- Create `/app/preview/[cardId]/page.tsx`
- Show card preview
- Add payment gate (Stripe Checkout)
- Email input for non-authenticated users

### 2. Card Templates
- Design 3-4 templates per intent (12-16 total)
- Create template components in `/components/templates/`
- Implement template rendering logic

### 3. Public Card View
- Create `/app/c/[uniqueUrl]/page.tsx`
- Render card with selected template
- Display media and message

### 4. Authentication
- Implement magic link auth with Supabase
- Add auth context/provider
- Protect user dashboard

### 5. Stripe Integration
- Create Stripe Checkout sessions
- Handle webhooks for payment confirmation
- Implement subscription logic

### 6. Email Sending
- Create email templates with React Email
- Send card via Resend after payment
- Include unique URL in email

### 7. User Dashboard (Optional for MVP)
- View sent cards
- Manage subscription
- Card history

## 💡 AI Feature Ideas (Optional)

Add these after MVP:

- **Message Suggestions**: Generate 3 personalized messages based on intent
- **Subject Line Generator**: AI-powered email subject lines
- **Image Alt Text**: Automatic accessibility descriptions

Cost: ~$0.01-0.05 per card with GPT-4o-mini (profitable at $2.99)

## 🎨 Design Notes

- Primary colors: Orange (#FF6B35), Yellow (#F7B801), Blue (#0496FF), Red (#E63946)
- Warm, playful, professional aesthetic
- Minimal, content-focused templates
- Smooth animations with Framer Motion (add later)

## 📦 Additional Packages to Consider

```bash
npm install framer-motion          # Animations
npm install react-email @react-email/components  # Email templates
npm install @stripe/stripe-js      # Stripe client
npm install date-fns               # Date formatting
```

## 🐛 Troubleshooting

**Prisma errors**: Make sure DATABASE_URL is set correctly
**Upload errors**: Verify BLOB_READ_WRITE_TOKEN is valid
**Build errors**: Run `npm install` again and check Node version (18+)

## 📝 Environment Variables Checklist

- [ ] DATABASE_URL
- [ ] NEXT_PUBLIC_SUPABASE_URL
- [ ] NEXT_PUBLIC_SUPABASE_ANON_KEY
- [ ] SUPABASE_SERVICE_ROLE_KEY
- [ ] BLOB_READ_WRITE_TOKEN
- [ ] RESEND_API_KEY
- [ ] STRIPE_SECRET_KEY
- [ ] NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY
- [ ] NEXT_PUBLIC_APP_URL (set to http://localhost:3000 for dev)
