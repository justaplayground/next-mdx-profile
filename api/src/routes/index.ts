import { Router } from 'express';

import activityRoutes from './activity';
import contentRoutes from './content';
import reactionRoutes from './reactions';
import shareRoutes from './shares';
import viewRoutes from './views';

const router = Router();

// Mount all routes
router.use('/activity', activityRoutes);
router.use('/content', contentRoutes);
router.use('/reactions', reactionRoutes);
router.use('/shares', shareRoutes);
router.use('/views', viewRoutes);

export default router;
