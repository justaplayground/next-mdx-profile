# API Service

Express.js API service for the next-mdx-profile project.

## Features

- **Content Management**: Handle views, shares, and reactions for content
- **Session Management**: Track user sessions using IP-based hashing
- **Rate Limiting**: Built-in limits for reactions, shares, and views per session
- **Database Integration**: MongoDB with Prisma ORM
- **Type Safety**: Full TypeScript support

## API Endpoints

### Content

- `GET /api/content` - Get all content metadata
- `GET /api/content/latest` - Get latest posts
- `GET /api/content/:slug` - Get specific content metadata

### Activity

- `GET /api/activity` - Get content activity (last 24 hours)

### Reactions

- `POST /api/reactions/:slug` - Add reaction to content

### Shares

- `POST /api/shares/:slug` - Record content share

### Views

- `POST /api/views/:slug` - Record content view

### Health

- `GET /health` - Health check endpoint

## Environment Variables

Create a `.env` file based on `env.example`:

```bash
# Database
DATABASE_URL="mongodb://localhost:27017/next-mdx-profile"

# Security
SALT_IP_ADDRESS="your-salt-here"

# Server
PORT=3001
NODE_ENV="development"
```

## Installation

```bash
# Install dependencies
pnpm install

# Generate Prisma client
pnpm prisma generate

# Run database migrations (if needed)
pnpm prisma db push
```

## Development

```bash
# Start development server
pnpm dev

# Build for production
pnpm build

# Start production server
pnpm start
```

## Database Schema

The service uses the same Prisma schema as the main project:

- **ContentMeta**: Main content information
- **View**: Track content views per session
- **Share**: Track content shares per session
- **Reaction**: Track content reactions per session

## Session Management

Sessions are identified using a hash of the user's IP address combined with a salt. This preserves privacy while allowing per-session rate limiting.

## Rate Limits

- **Reactions**: 15 per session per content
- **Shares**: 10 per session per content
- **Views**: 20 per session per content

## Integration

To use this API service with the main project, update the API calls in `src/helpers/api.ts` to point to the new service URL:

```typescript
// Before (Next.js API routes)
await axios.post<TApiResponse>(`/api/reactions/${slug}`, { ... });

// After (Express API service)
await axios.post<TApiResponse>(`http://localhost:3001/api/reactions/${slug}`, { ... });
```
