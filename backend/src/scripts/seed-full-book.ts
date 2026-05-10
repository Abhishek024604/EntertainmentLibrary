import mongoose from 'mongoose';
import dotenv from 'dotenv';
import connectDB from '../config/db';
import Creator from '../models/Creator';
import Storybook from '../models/Storybook';

dotenv.config({ override: true });

const seedGeminiBooks = async () => {
  try {
    await connectDB();
    
    const creators = await Creator.find();
    if (creators.length === 0) {
      console.log('No creators found. Run seed script first.');
      process.exit(1);
    }
    const creatorId = creators[0]._id;

    console.log('Inserting full Gemini storybook...');
    
    const newBook = new Storybook({
      title: "Pip's Starlight Adventure",
      pages: 4,
      category: "Adventure",
      coverUrl: "/books/pip1.png",
      creatorId: creatorId,
      contentPages: [
        {
          pageNumber: 1,
          imageUrl: "/books/pip1.png",
          text: "Once upon a time, a little round robot named Pip was wandering through a vibrant, magical forest when he discovered a glowing, shiny star resting on a giant mushroom."
        },
        {
          pageNumber: 2,
          imageUrl: "/books/pip2.png",
          text: "Pip knew the star belonged in the sky, so he decided to build a tiny, colorful spaceship out of shiny metal scraps and blinking lights in his cozy forest workshop."
        },
        {
          pageNumber: 3,
          imageUrl: "/books/pip3.png",
          text: "With a WHOOSH, the tiny spaceship zoomed up into the sky, leaving a rainbow trail behind it as Pip and the glowing star looked out the window."
        },
        {
          pageNumber: 4,
          imageUrl: "/books/pip4.png",
          text: "The star was finally back home! Pip floated happily in space alongside friendly smiling planets, proud to be the first robot astronaut."
        }
      ]
    });
    
    await newBook.save();

    console.log('Full storybook added successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding full book:', error);
    process.exit(1);
  }
};

seedGeminiBooks();
