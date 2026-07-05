# Setup Guide

## Quick Start

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Set Up Environment Variables**
   Create a `.env` file with:
   ```env
   DATABASE_URL="postgresql://user:password@localhost:5432/car_selling?schema=public"
   NEXTAUTH_URL="http://localhost:3000"
   NEXTAUTH_SECRET="generate-with-openssl-rand-base64-32"
   NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME="your-cloud-name"
   CLOUDINARY_API_KEY="your-api-key"
   CLOUDINARY_API_SECRET="your-api-secret"
   ```

3. **Set Up Database**
   ```bash
   # Generate Prisma client
   npm run db:generate
   
   # Create database and run migrations
   npm run db:migrate
   
   # Seed with admin user
   npm run db:seed
   ```

4. **Start Development Server**
   ```bash
   npm run dev
   ```

5. **Access the Application**
   - Public site: http://localhost:3000
   - Admin panel: http://localhost:3000/admin/login
   - Default admin: admin@carmongolia.com / admin123

## Database Setup

### Option 1: Local PostgreSQL
1. Install PostgreSQL
2. Create database: `createdb car_selling`
3. Update DATABASE_URL in `.env`

### Option 2: Cloud Database (Recommended)
- **Supabase**: Free tier available
- **Railway**: Easy setup
- **Neon**: Serverless PostgreSQL

## Cloudinary Setup

1. Sign up at https://cloudinary.com
2. Get your credentials from the dashboard
3. Add to `.env`:
   - `NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME`
   - `CLOUDINARY_API_KEY`
   - `CLOUDINARY_API_SECRET`

## Troubleshooting

### Prisma Issues
- Make sure PostgreSQL is running
- Check DATABASE_URL format
- Run `npm run db:generate` after schema changes

### Image Upload Issues
- Verify Cloudinary credentials
- Check CORS settings in Cloudinary
- Ensure API keys have upload permissions

### Authentication Issues
- Generate a secure NEXTAUTH_SECRET
- Check NEXTAUTH_URL matches your domain
- Clear browser cookies if login fails

## Production Deployment

1. Set environment variables in your hosting platform
2. Run migrations: `npm run db:migrate`
3. Build: `npm run build`
4. Start: `npm start`

Recommended platforms:
- **Vercel** (easiest for Next.js)
- **Netlify**
- **Railway** (includes database)

