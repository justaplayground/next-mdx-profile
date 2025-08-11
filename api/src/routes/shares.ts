import { Router } from 'express';
import { z } from 'zod';
import { ContentType, ShareType } from '@prisma/client';

import { getSessionId } from '@/helpers/session';
import { getSharesBy, setShare } from '@/lib/meta';

import { MAX_SHARES_PER_SESSION } from '@/constants/app';

const router = Router();

router.post('/:slug', async (req, res) => {
  try {
    const slug = z.string().parse(req.params.slug);
    const sessionId = getSessionId(req);

    const contentType = z.nativeEnum(ContentType).parse(req.body.contentType);
    const contentTitle = z.string().parse(req.body.contentTitle);
    const type = z.nativeEnum(ShareType).parse(req.body.type);
    const currentShares = await getSharesBy(slug, sessionId);

    if (currentShares < MAX_SHARES_PER_SESSION) {
      await setShare({
        slug,
        contentType,
        contentTitle,
        sessionId,
        type,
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
