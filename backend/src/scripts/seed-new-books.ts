import mongoose from 'mongoose';
import dotenv from 'dotenv';
import connectDB from '../config/db';
import Creator from '../models/Creator';
import Storybook from '../models/Storybook';

dotenv.config({ override: true });

const newBooksData = [
  { 
    title: "The Galactic Journey", 
    author: "Oliver the Animator", 
    pages: 32, 
    category: "Adventure", 
    coverUrl: "/books/galactic.png" 
  },
  { 
    title: "Mystery of the Enchanted Forest", 
    author: "Luna the Storyteller", 
    pages: 28, 
    category: "Fairy Tale", 
    coverUrl: "/books/forest.png" 
  },
  { 
    title: "The Little Chef's Big Dream", 
    author: "Mika the Music Maker", 
    pages: 24, 
    category: "Life Lessons", 
    coverUrl: "/books/chef.png" 
  }
];

const seedNewBooks = async () => {
  try {
    await connectDB();
    
    // Get creators mapping
    const creators = await Creator.find();
    const creatorMap: { [key: string]: mongoose.Types.ObjectId } = {};
    creators.forEach(c => {
      creatorMap[c.name] = c._id as mongoose.Types.ObjectId;
    });

    console.log('Inserting new AI generated storybooks...');
    const booksWithCreators = newBooksData.map(b => ({
      title: b.title,
      pages: b.pages,
      category: b.category,
      coverUrl: b.coverUrl,
      creatorId: creatorMap[b.author]
    }));
    
    await Storybook.insertMany(booksWithCreators);

    console.log('New storybooks added successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding new books:', error);
    process.exit(1);
  }
};

seedNewBooks();
