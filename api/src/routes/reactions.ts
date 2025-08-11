import { Router } from 'express';
import { z } from 'zod';
import { ContentType, ReactionType } from '@prisma/client';

import { getSessionId } from '@/helpers/session';
import { getReactionsBy, setReaction } from '@/lib/meta';

import { MAX_REACTIONS_PER_SESSION } from '@/constants/app';

const router = Router();

router.post('/:slug', async (req, res) => {
  try {
    const slug = z.string().parse(req.params.slug);
    const sessionId = getSessionId(req);

    const contentType = z.nativeEnum(ContentType).parse(req.body.contentType);
    const contentTitle = z.string().parse(req.body.contentTitle);
    const type = z.nativeEnum(ReactionType).parse(req.body.type);
    const count = z.number().parse(req.body.count || 1);
    const section = z.string().nullish().parse(req.body.section);

    // get current user reactions count
    const reactionsDetailUser = await getReactionsBy(slug, sessionId);
    const currentCount = reactionsDetailUser[type];

    if (currentCount < MAX_REACTIONS_PER_SESSION) {
      // ensure that the count is not 0 and has not exceeded the maximum limit
      const quota = Math.min(
        Math.max(1, count),
        MAX_REACTIONS_PER_SESSION - currentCount
      );

      await setReaction({
        slug,
        contentType,
        contentTitle,
        sessionId,
        type,
        count: quota,
        section,
      });

      res.status(200).json({ message: 'Success' });
    } else {
      res.status(403).json({ message: 'Max limit reached' });
    }
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Internal Server Error' });
  }
});

export default router;
