import { Request, Response } from 'express';
import Creator from '../models/Creator';

export const getCreators = async (req: Request, res: Response) => {
  try {
    const creators = await Creator.find();
    res.json(creators);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

export const createCreator = async (req: Request, res: Response) => {
  try {
    const newCreator = new Creator(req.body);
    const savedCreator = await newCreator.save();
    res.status(201).json(savedCreator);
  } catch (error: any) {
    res.status(400).json({ message: error.message });
  }
};
