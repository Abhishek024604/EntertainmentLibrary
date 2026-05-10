import { Router } from 'express';
import { getStorybooks, getStorybookById, createStorybook } from '../controllers/storybookController';

const router = Router();

router.get('/', getStorybooks);
router.get('/:id', getStorybookById);
router.post('/', createStorybook);

export default router;
