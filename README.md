# Car Selling Website - Mongolia

A comprehensive car selling website built with Next.js, featuring an admin panel with shadcn/ui, PostgreSQL database, and Cloudinary image uploads.

## Features

### Public Website
- Browse car listings with search and filters
- View detailed car information with image galleries
- Contact sellers through inquiry forms
- Responsive design with modern UI
- Bilingual support (English/Mongolian)

### Admin Panel
- Secure authentication system
- Dashboard with statistics
- Complete CRUD operations for car listings
- Image upload and management via Cloudinary
- Inquiry management
- User management

## Tech Stack

- **Framework**: Next.js 16 (App Router)
- **UI Components**: shadcn/ui
- **Database**: PostgreSQL with Prisma ORM
- **Image Storage**: Cloudinary
- **Authentication**: NextAuth.js
- **Styling**: Tailwind CSS
- **Forms**: React Hook Form + Zod validation

## Getting Started

### Prerequisites

- Node.js 18+ 
- PostgreSQL database
- Cloudinary account

### Installation

1. Clone the repository and install dependencies:

```bash
npm install
```

2. Set up environment variables:

Create a `.env` file in the root directory:

```env
# Database
DATABASE_URL="postgresql://user:password@localhost:5432/car_selling?schema=public"

# NextAuth
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="your-secret-key-here-generate-with-openssl-rand-base64-32"

# Cloudinary
NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME="your-cloud-name"
CLOUDINARY_API_KEY="your-api-key"
CLOUDINARY_API_SECRET="your-api-secret"
```

3. Set up the database:

```bash
# Generate Prisma client
npm run db:generate

# Run migrations
npm run db:migrate

# Seed database with admin user
npm run db:seed
```

4. Start the development server:

```bash
npm run dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Default Admin Credentials

After running the seed script:
- **Email**: admin@carmongolia.com
- **Password**: admin123

**⚠️ Important**: Change the default password after first login!

## Admin Panel

Access the admin panel at `/admin/login`:
- Dashboard with statistics
- Car management (create, edit, delete)
- Inquiry management
- User management

## Project Structure

```
├── app/
│   ├── admin/          # Admin panel pages
│   ├── api/            # API routes
│   ├── cars/           # Public car pages
│   └── page.tsx        # Homepage
├── components/
│   ├── admin/          # Admin components
│   ├── ui/             # shadcn/ui components
│   └── ...             # Public components
├── lib/
│   ├── auth.ts         # NextAuth configuration
│   ├── cloudinary.ts   # Cloudinary utilities
│   └── prisma.ts       # Prisma client
└── prisma/
    ├── schema.prisma   # Database schema
    └── seed.ts         # Database seed script
```

## Database Schema

The application includes the following main models:
- **User**: Admin and regular users
- **Car**: Car listings with full details
- **CarImage**: Images associated with cars
- **Category**: Car categories (optional)
- **Inquiry**: Customer inquiries for cars

## API Routes

### Public API
- `GET /api/cars` - List cars with filters
- `GET /api/cars/[id]` - Get car details
- `POST /api/inquiries` - Submit inquiry

### Admin API
- `GET /api/admin/cars` - List all cars (admin)
- `POST /api/admin/cars` - Create car
- `PUT /api/admin/cars/[id]` - Update car
- `DELETE /api/admin/cars/[id]` - Delete car
- `POST /api/upload` - Upload image to Cloudinary

## Deployment

1. Set up a PostgreSQL database (e.g., Supabase, Railway, or Neon)
2. Configure environment variables in your hosting platform
3. Run migrations: `npm run db:migrate`
4. Build the application: `npm run build`
5. Deploy to Vercel, Netlify, or your preferred platform

## License

MIT
