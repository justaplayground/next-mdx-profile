import { Router } from 'express';

import { getContentActivity } from '@/lib/meta';

import type { TContentActivity } from '@/types';

const router = Router();

router.get('/', async (req, res) => {
  try {
    const contentActivity = await getContentActivity();
    res.status(200).json(contentActivity);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Internal Server Error' });
  }
});

export default router;
