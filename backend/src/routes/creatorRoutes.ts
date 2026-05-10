import { Router } from 'express';
import { getCreators, createCreator } from '../controllers/creatorController';

const router = Router();

router.get('/', getCreators);
router.post('/', createCreator);

export default router;
