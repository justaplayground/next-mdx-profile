import { Router } from 'express';
import { z } from 'zod';

import { getSessionId } from '@/helpers/session';
import {
  getAllContentMeta,
  getContentMeta,
  getReactions,
  getReactionsBy,
  getSectionMeta,
} from '@/lib/meta';

import type { TContentMetaDetail } from '@/types';

const router = Router();

// GET /api/content - Get all content metadata
router.get('/', async (req, res) => {
  try {
    const result = await getAllContentMeta();
    res.status(200).json(result);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Internal Server Error' });
  }
});

// GET /api/content/latest - Get latest posts
router.get('/latest', async (req, res) => {
  try {
    const { getNewPosts } = await import('@/lib/meta');
    const newPosts = await getNewPosts();
    res.status(200).json(newPosts);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Internal Server Error' });
  }
});

// GET /api/content/:slug - Get specific content metadata
router.get('/:slug', async (req, res) => {
  try {
    const slug = z.string().parse(req.params.slug);
    const sessionId = getSessionId(req);

    const meta = await getContentMeta(slug);
    const metaSection = await getSectionMeta(slug);
    const reactionsDetail = await getReactions(slug);
    const reactionsDetailUser = await getReactionsBy(slug, sessionId);

    const reactionsSum =
      reactionsDetail.CLAPPING +
      reactionsDetail.THINKING +
      reactionsDetail.AMAZED;

    const response: TContentMetaDetail = {
      meta: {
        shares: meta.shares,
        views: meta.views,
        reactions: reactionsSum,
        reactionsDetail,
      },
      metaUser: {
        reactionsDetail: reactionsDetailUser,
      },
      metaSection,
    };

    res.status(200).json(response);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Internal Server Error' });
  }
});

export default router;
