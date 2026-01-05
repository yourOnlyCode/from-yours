# From Yours - Project Overview

## 🎯 Product Vision

**From Yours** is a professional greeting card platform that enables colleagues and friends to send meaningful, beautifully designed digital cards for:
- 🎉 Congratulations
- 💚 Get Well Soon
- 🙏 Thank You
- 🌍 Postcards from Travels

## 💰 Monetization Strategy

1. **Pay Per Card**: $2.99 per card (no commitment)
2. **Premium**: $5.99/month (unlimited cards)
3. **Enterprise**: Custom pricing with SSO

Payment gate appears just before sending the card.

## 🎨 Design Philosophy

- **Colors**: Warm primary colors (orange, yellow, blue, red) with subtle accents
- **Style**: Simple, cutting-edge, slightly cutesy
- **UX**: Playful, readable, concise - gets to the point quickly
- **Components**: Shadcn/ui for consistency and speed

## 🔄 User Flow

1. **Landing Page** → Click "Create Your Card"
2. **Card Builder** → Fill form (recipient, intent, template, media, message)
3. **Preview** → See card preview
4. **Payment Gate** → Pay $2.99 or subscribe
5. **Email Input** → Provide email (if not authenticated)
6. **Send** → Card sent via email with unique URL
7. **Recipient** → Opens email, clicks link, views beautiful card

## 🏗️ Technical Architecture

### Frontend
- Next.js 14 (App Router)
- TypeScript
- Tailwind CSS
- Shadcn/ui components
- Zod validation

### Backend
- Next.js API Routes
- Prisma ORM
- PostgreSQL (Supabase)

### Services
- **Auth**: Supabase (magic links)
- **Storage**: Vercel Blob (media uploads)
- **Email**: Resend (card delivery)
- **Payments**: Stripe (checkout & subscriptions)

## 📊 Database Schema

### User
- id, email, createdAt
- Relationships: cards[], subscription

### Card
- id, recipientName, recipientEmail
- intent, template, message
- mediaUrls[], uniqueUrl
- paid, sent, sentAt
- Relationships: user

### Subscription
- id, userId, status
- stripeCustomerId, stripeSubscriptionId
- Relationships: user

## 🎨 Card Templates

Each intent has 3-4 templates:

**Congratulations**
- Celebration
- Achievement
- Milestone

**Get Well**
- Healing Vibes
- Feel Better
- Warm Wishes

**Thank You**
- Grateful
- Appreciation
- Thanks

**Postcard**
- Travel
- Adventure
- Greetings From

## 🤖 AI Features (Optional)

Cost-effective AI enhancements:
- Message suggestions (~$0.01 per generation)
- Subject line generation
- Image alt text for accessibility

Total AI cost: $0.01-0.05 per card (profitable at $2.99)

## 📁 Project Structure

```
from-yours/
├── app/
│   ├── page.tsx              # Landing page
│   ├── create/page.tsx       # Card builder form
│   ├── preview/[id]/         # Preview & payment
│   ├── c/[url]/              # Public card view
│   └── api/
│       ├── cards/            # Card CRUD
│       ├── upload/           # File uploads
│       ├── checkout/         # Stripe checkout
│       └── webhooks/         # Stripe webhooks
├── components/
│   ├── ui/                   # Shadcn components
│   └── templates/            # Card templates
├── lib/
│   ├── prisma.ts            # Database client
│   ├── supabase.ts          # Auth client
│   ├── validations.ts       # Zod schemas
│   └── utils.ts             # Helpers
└── prisma/
    └── schema.prisma        # Database schema
```

## ✅ Current Status

**Completed:**
- ✅ Project scaffolding
- ✅ Database schema
- ✅ Card creation form
- ✅ File upload API
- ✅ Card creation API
- ✅ Shadcn UI components
- ✅ Warm color theme

**Next Steps:**
- [ ] Preview page with payment
- [ ] Stripe integration
- [ ] Card templates
- [ ] Public card view
- [ ] Magic link auth
- [ ] Email sending
- [ ] Deploy to Vercel

## 🚀 Launch Checklist

### Pre-Launch
- [ ] Design all 12-16 templates
- [ ] Set up production database
- [ ] Configure Stripe products
- [ ] Set up custom domain
- [ ] Create email templates
- [ ] Test payment flow end-to-end
- [ ] Add analytics (Vercel Analytics)

### Launch
- [ ] Deploy to Vercel
- [ ] Set up monitoring
- [ ] Create landing page copy
- [ ] Prepare social media assets
- [ ] Soft launch to friends/colleagues

### Post-Launch
- [ ] Gather feedback
- [ ] Add user dashboard
- [ ] Implement AI features
- [ ] Add more templates
- [ ] Enterprise features (SSO)

## 📈 Success Metrics

- Cards created
- Conversion rate (preview → paid)
- Premium subscription rate
- User retention
- Average revenue per user (ARPU)

## 🎯 Competitive Advantages

1. **Professional Focus**: Not too casual, perfect for workplace
2. **Frictionless**: No account needed to create first card
3. **Beautiful**: Modern, warm design with quality templates
4. **Flexible Pricing**: Pay-per-use or subscription
5. **Fast**: Quick creation and sending process
