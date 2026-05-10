import { Router } from 'express';
import { getVideos, createVideo } from '../controllers/videoController';

const router = Router();

router.get('/', getVideos);
router.post('/', createVideo);

export default router;
