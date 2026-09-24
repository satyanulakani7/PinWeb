import { Router } from 'express';
import { resolveController, downloadController, healthController } from '../controllers/api-controller.js';

const router = Router();

/** POST /api/pinterest/resolve — Resolve a Pinterest URL */
router.post('/pinterest/resolve', resolveController);

/** GET /api/download/:id — Download resolved media */
router.get('/download/:id', downloadController);

/** GET /api/health — Health check */
router.get('/health', healthController);

export default router;
