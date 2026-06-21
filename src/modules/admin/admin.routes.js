import express from 'express';
import { requireAuth } from '../../middlewares/auth.middleware.js';
import { requireRole } from '../../middlewares/role.middleware.js';
import {
    ban,
    deleteReview,
    flag,
    flaggedReviews,
    nepaliMovies,
    stats,
    updateRole,
    users
} from './admin.controller.js';

const router = express.Router();

router.get('/users', requireAuth, requireRole('super_admin'), users);
router.put('/users/:id/role', requireAuth, requireRole('super_admin'), updateRole);
router.delete('/users/:id', requireAuth, requireRole('super_admin'), ban);
router.get('/reviews/flagged', requireAuth, requireRole('moderator', 'super_admin'), flaggedReviews);
router.post('/reviews/:id/flag', requireAuth, requireRole('moderator', 'super_admin'), flag);
router.delete('/reviews/:id', requireAuth, requireRole('moderator', 'super_admin'), deleteReview);
router.get('/movies/nepali', requireAuth, requireRole('moderator', 'super_admin'), nepaliMovies);
router.get('/stats', requireAuth, requireRole('super_admin'), stats);

export default router;
