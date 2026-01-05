# From Yours

A professional greeting card platform for sending congratulations, well wishes, thank yous, and postcards.

## Tech Stack

- **Next.js 14** - React framework with App Router
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **Shadcn/ui** - UI components
- **Prisma** - Database ORM
- **Supabase** - PostgreSQL database & Auth
- **Vercel Blob** - Media storage
- **Resend** - Email delivery
- **Stripe** - Payments
- **Zod** - Validation

## Getting Started

### 1. Install Dependencies

```bash
npm install
```

### 2. Set Up Environment Variables

Copy `.env.example` to `.env` and fill in your credentials:

```bash
cp .env.example .env
```

### 3. Set Up Database

```bash
npx prisma generate
npx prisma db push
```

### 4. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Project Structure

```
from-yours/
├── app/
│   ├── api/          # API routes
│   ├── create/       # Card creation flow
│   ├── preview/      # Card preview & payment
│   └── c/            # Public card view
├── components/
│   └── ui/           # Shadcn components
├── lib/              # Utilities & clients
└── prisma/           # Database schema
```

## Features

- 🎨 Beautiful card templates (4 intents × 3-4 templates each)
- 📧 Passwordless magic link authentication
- 💳 Flexible pricing: Pay-per-card ($2.99) or Premium ($5.99/mo)
- 🖼️ Media uploads with Vercel Blob
- 🔗 Unique shareable URLs for each card
- 📱 Responsive design with warm, playful colors

## Monetization

- **Pay Per Card**: $2.99 per card
- **Premium**: $5.99/month unlimited cards
- **Enterprise**: Custom pricing with SSO

## Next Steps

1. Set up Supabase project and add credentials
2. Set up Vercel Blob storage
3. Set up Resend for email delivery
4. Set up Stripe for payments
5. Design card templates
6. Implement preview & payment flow
7. Add magic link authentication
8. Deploy to Vercel

## License

Proprietary
