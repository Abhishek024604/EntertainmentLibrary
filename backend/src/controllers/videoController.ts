import { Request, Response } from 'express';
import Video from '../models/Video';

export const getVideos = async (req: Request, res: Response) => {
  try {
    const category = req.query.category as string;
    const query = category && category !== 'All' ? { category } : {};
    const videos = await Video.find(query).populate('creatorId', 'name avatar');
    res.json(videos);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

export const createVideo = async (req: Request, res: Response) => {
  try {
    const newVideo = new Video(req.body);
    const savedVideo = await newVideo.save();
    res.status(201).json(savedVideo);
  } catch (error: any) {
    res.status(400).json({ message: error.message });
  }
};
