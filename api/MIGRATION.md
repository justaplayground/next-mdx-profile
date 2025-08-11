# Migration Guide: Next.js API Routes to Express Service

This guide explains how to migrate from the existing Next.js API routes to the new Express.js API service.

## Current API Usage

The project currently uses these API endpoints:

### Axios Calls (in `src/helpers/api.ts`)

- `POST /api/reactions/:slug` - Add reactions
- `POST /api/shares/:slug` - Record shares
- `POST /api/views/:slug` - Record views

### SWR/Fetch Calls (in hooks)

- `GET /api/content` - Get all content metadata
- `GET /api/content/:slug` - Get specific content metadata
- `GET /api/content/latest` - Get latest posts
- `GET /api/activity` - Get content activity

## Migration Steps

### 1. Start the Express API Service

```bash
cd api
pnpm install
pnpm prisma generate
pnpm dev
```

The service will run on `http://localhost:3001`

### 2. Update API Base URL

Create a configuration file `src/config/api.ts`:

```typescript
export const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001';

export const API_ENDPOINTS = {
  reactions: (slug: string) => `${API_BASE_URL}/api/reactions/${slug}`,
  shares: (slug: string) => `${API_BASE_URL}/api/shares/${slug}`,
  views: (slug: string) => `${API_BASE_URL}/api/views/${slug}`,
  content: (slug?: string) =>
    slug
      ? `${API_BASE_URL}/api/content/${slug}`
      : `${API_BASE_URL}/api/content`,
  contentLatest: `${API_BASE_URL}/api/content/latest`,
  activity: `${API_BASE_URL}/api/activity`,
} as const;
```

### 3. Update API Helper Functions

Modify `src/helpers/api.ts`:

```typescript
import { ContentType, ReactionType, ShareType } from '@prisma/client';
import axios from 'axios';

import { TApiResponse } from '@/types';
import { API_ENDPOINTS } from '@/config/api';

export const postReaction = async ({
  slug,
  contentType,
  contentTitle,
  type,
  count,
  section,
}: {
  slug: string;
  contentType: ContentType;
  contentTitle: string;
  type: ReactionType;
  count: number;
  section: string;
}) => {
  try {
    await axios.post<TApiResponse>(API_ENDPOINTS.reactions(slug), {
      contentType,
      contentTitle,
      type,
      count,
      section,
    });
  } catch (err) {
    //
  }
};

export const postShare = async ({
  slug,
  contentType,
  contentTitle,
  type,
}: {
  slug: string;
  contentType: ContentType;
  contentTitle: string;
  type: ShareType;
}) => {
  try {
    await axios.post<TApiResponse>(API_ENDPOINTS.shares(slug), {
      contentType,
      contentTitle,
      type,
    });
  } catch (err) {
    //
  }
};

export const postView = async ({
  slug,
  contentType,
  contentTitle,
}: {
  slug: string;
  contentType: ContentType;
  contentTitle: string;
}) => {
  try {
    await axios.post<TApiResponse>(API_ENDPOINTS.views(slug), {
      contentType,
      contentTitle,
    });
  } catch (err) {
    //
  }
};
```

### 4. Update SWR Hooks

Modify the hooks to use the new API endpoints:

```typescript
// src/hooks/useContentMeta.ts
import { API_ENDPOINTS } from '@/config/api';

export default function useContentMeta() {
  const {
    data,
    error: isError,
    isLoading,
  } = useSWR<Record<string, TContentMeta>>(API_ENDPOINTS.content(), fetcher, {
    fallbackData: {},
  });

  return {
    isLoading,
    isError,
    data,
  };
}

// src/hooks/useContentActivity.ts
export default function useContentActivity() {
  const {
    data,
    error: isError,
    isLoading,
  } = useSWR<TContentActivity[]>(API_ENDPOINTS.activity, fetcher, {
    fallbackData: [],
  });

  return {
    isLoading,
    isError,
    data,
  };
}

// src/hooks/useNewPosts.ts
export default function useNewPosts() {
  const {
    data,
    error: isError,
    isLoading,
  } = useSWR<
    {
      slug: string;
      title: string;
      createdAt: string;
    }[]
  >(API_ENDPOINTS.contentLatest, fetcher, {
    fallbackData: [],
  });

  return {
    isLoading,
    isError,
    data,
  };
}

// src/hooks/useInsight.ts
const { isLoading, data, mutate } = useSWR<TContentMetaDetail>(
  API_ENDPOINTS.content(slug),
  fetcher,
  {
    fallbackData: INITIAL_VALUE,
  }
);
```

### 5. Environment Configuration

Add to your `.env.local`:

```bash
NEXT_PUBLIC_API_URL=http://localhost:3001
```

For production, set this to your deployed API service URL.

### 6. Remove Next.js API Routes

Once the migration is complete and tested, you can remove:

- `src/pages/api/activity/index.ts`
- `src/pages/api/content/[slug].ts`
- `src/pages/api/content/index.ts`
- `src/pages/api/content/latest.ts`
- `src/pages/api/reactions/[slug].ts`
- `src/pages/api/shares/[slug].ts`
- `src/pages/api/views/[slug].ts`

## Benefits of Migration

1. **Separation of Concerns**: API logic separated from frontend
2. **Scalability**: API can be deployed independently
3. **Performance**: Dedicated API server with optimized middleware
4. **Maintenance**: Easier to maintain and update API logic
5. **Testing**: API can be tested independently
6. **Deployment**: Can deploy API to different infrastructure

## Testing the Migration

1. Start both services (Next.js app and Express API)
2. Test all functionality (reactions, shares, views)
3. Verify data is being stored correctly
4. Check that rate limiting works
5. Ensure session management functions properly

## Rollback Plan

If issues arise, you can quickly rollback by:

1. Reverting the API helper changes
2. Restarting the Next.js app
3. The original API routes will continue to work

## Production Deployment

For production:

1. Deploy the Express API service to your preferred hosting
2. Update `NEXT_PUBLIC_API_URL` to point to production
3. Ensure CORS is configured for your domain
4. Set up proper environment variables
5. Configure database connection
