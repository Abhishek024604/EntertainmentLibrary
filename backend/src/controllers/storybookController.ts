import { Request, Response } from 'express';
import Storybook from '../models/Storybook';

export const getStorybooks = async (req: Request, res: Response) => {
  try {
    const category = req.query.category as string;
    const query = category && category !== 'All' ? { category } : {};
    const storybooks = await Storybook.find(query).populate('creatorId', 'name avatar');
    res.json(storybooks);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

export const getStorybookById = async (req: Request, res: Response) => {
  try {
    const storybook = await Storybook.findById(req.params.id).populate('creatorId', 'name avatar');
    if (!storybook) {
      return res.status(404).json({ message: 'Storybook not found' });
    }
    res.json(storybook);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

export const createStorybook = async (req: Request, res: Response) => {
  try {
    const newStorybook = new Storybook(req.body);
    const savedStorybook = await newStorybook.save();
    res.status(201).json(savedStorybook);
  } catch (error: any) {
    res.status(400).json({ message: error.message });
  }
};
