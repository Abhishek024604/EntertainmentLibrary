import { Router } from 'express';
import { getApplications, createApplication } from '../controllers/applicationController';
import { upload } from '../config/cloudinary';

const router = Router();

router.get('/', getApplications);
// Use multer middleware to handle avatar upload to Cloudinary
router.post('/', upload.single('avatar'), createApplication);

export default router;
