# Creative Wars - AI Music Battle Platform

A competitive platform where users submit AI-generated music tracks for themed challenges, vote on submissions with constructive critiques, and compete to become the top creator.

## Features

- **Themed Wars**: Admins create music creation challenges with specific themes and constraints
- **Submission System**: Users upload their AI-generated tracks (audio files)
- **Voting with Critiques**: Vote for submissions by providing 10-200 character constructive feedback
- **User Profiles**: Track submissions, votes received, and votes given
- **Admin Dashboard**: Create and manage wars, update status (Draft → Submissions Open → Voting Open → Completed)
- **Real-time Updates**: Vote counts automatically increment with database triggers

## Tech Stack

- **Frontend**: Next.js 14 (App Router), React, TypeScript, Tailwind CSS
- **Backend**: Supabase (PostgreSQL, Authentication, Storage, Row Level Security)
- **Deployment**: Vercel-ready

## Database Schema

- **profiles**: User profiles with admin flags
- **wars**: Challenge events with themes, constraints, and deadlines
- **submissions**: User-submitted tracks (one per user per war)
- **votes**: Votes with required critiques (one per user per submission)
- **Storage**: Public audio file storage bucket

## Getting Started

### 1. Prerequisites

- Node.js 18+ and npm
- A Supabase account and project

### 2. Environment Setup

Copy `.env.local.example` to `.env.local` and add your Supabase credentials:

```bash
cp .env.local.example .env.local
```

Fill in your Supabase project details:
```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
```

You can find these in your Supabase project settings under API.

### 3. Install Dependencies

```bash
npm install
```

### 4. Database Setup

The database schema has already been created in your Supabase project. The setup includes:
- 4 tables with proper relationships and constraints
- Row Level Security (RLS) policies for data protection
- Storage bucket for audio files
- Automatic vote count triggers
- Indexes for performance

### 5. Create Your First Admin User

1. Run the development server: `npm run dev`
2. Sign up for an account at `http://localhost:3000/auth/signup`
3. Go to your Supabase dashboard → Table Editor → profiles
4. Find your user and set `is_admin` to `true`
5. Refresh the app to see the Admin dashboard link

### 6. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see the application.

## Project Structure

```
/app
  /admin              # Admin dashboard for creating/managing wars
  /auth
    /login            # Login page
    /signup           # Signup page
  /wars/[id]          # War detail page with submissions and voting
  /profile/[username] # User profile pages
  layout.tsx          # Root layout with AuthProvider and Navigation
  page.tsx            # Home page with wars listing
  globals.css         # Global styles

/components
  Navigation.tsx      # Main navigation bar
  SubmissionUpload.tsx # Modal for uploading audio submissions
  VoteModal.tsx       # Modal for voting with critique

/contexts
  AuthContext.tsx     # Authentication context and hooks

/lib
  supabase.ts         # Supabase client initialization
  database.types.ts   # TypeScript types for database schema
```

## Key Features Explained

### War Status Flow

1. **Draft**: War is created but not visible to users
2. **Submissions Open**: Users can submit their tracks
3. **Voting Open**: Users can vote on submissions (no new submissions)
4. **Completed**: War is finished, results are final
5. **Wildcard**: Special status for unique war types

### Submission Rules

- One submission per user per war
- Only allowed when war status is "Submissions Open"
- Requires audio file upload to Supabase Storage
- Files stored in public bucket for easy playback

### Voting Rules

- Only allowed when war status is "Voting Open"
- Cannot vote for your own submission
- Must provide 10-200 character critique
- One vote per user per submission
- Vote count automatically increments via database trigger

### Admin Features

- Create new wars with themes and constraints
- Set submission and voting deadlines
- Change war status with one click
- View all wars and their current status

## Building for Production

```bash
npm run build
npm start
```

## Deployment

This project is configured for deployment on Vercel:

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Add your environment variables in Vercel dashboard
4. Deploy

## Future Enhancements

Some ideas for extending the platform:

- Winner selection and display on completed wars
- Leaderboards and user rankings
- Comment threads on submissions
- Email notifications for deadlines
- AI integration for track generation within the platform
- Genre/style tags for wars and submissions
- Playlist generation from submissions
- Social sharing features

## License

MIT

## Support

For issues or questions, please open an issue on GitHub.
