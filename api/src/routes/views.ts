import { Router } from 'express';
import { z } from 'zod';
import { ContentType } from '@prisma/client';

import { getSessionId } from '@/helpers/session';
import { getViewsBy, setView } from '@/lib/meta';

import { MAX_VIEWS_PER_SESSION } from '@/constants/app';

const router = Router();

router.post('/:slug', async (req, res) => {
  try {
    const slug = z.string().parse(req.params.slug);
    const sessionId = getSessionId(req);

    const contentType = z.nativeEnum(ContentType).parse(req.body.contentType);
    const contentTitle = z.string().parse(req.body.contentTitle);
    const currentViews = await getViewsBy(slug, sessionId);

    if (currentViews < MAX_VIEWS_PER_SESSION) {
      await setView({
        slug,
        contentType,
        contentTitle,
        sessionId,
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
