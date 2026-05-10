import { Request, Response } from 'express';
import CreatorApplication from '../models/CreatorApplication';

export const getApplications = async (req: Request, res: Response) => {
  try {
    const applications = await CreatorApplication.find();
    res.json(applications);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

export const createApplication = async (req: Request, res: Response) => {
  try {
    // If a file was uploaded via multer-storage-cloudinary, the URL is in req.file.path
    const avatarUrl = req.file ? req.file.path : undefined;
    
    const newApp = new CreatorApplication({
      ...req.body,
      avatarUrl,
    });
    
    const savedApp = await newApp.save();
    res.status(201).json(savedApp);
  } catch (error: any) {
    res.status(400).json({ message: error.message });
  }
};
