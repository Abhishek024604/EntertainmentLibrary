import mongoose from 'mongoose';
import dotenv from 'dotenv';
import connectDB from '../config/db';
import Creator from '../models/Creator';
import Video from '../models/Video';
import Storybook from '../models/Storybook';

dotenv.config({ override: true });

const creatorsData = [
  {
    name: "Luna the Storyteller",
    bio: "Luna weaves magical bedtime stories and fairy tales that spark imagination in little dreamers everywhere.",
    avatar: "https://interim-apricot-newt-ac165924cf.fimo.site/uploads/2026/04/15/avatar-luna.png?w=224&q=85&fit=cover&f=auto&dpr=2",
    bgColor: "from-indigo-100 to-purple-100",
  },
  {
    name: "Oliver the Animator",
    bio: "Oliver brings colors to life with his amazing animations and creative art adventures for kids!",
    avatar: "https://interim-apricot-newt-ac165924cf.fimo.site/uploads/2026/04/15/avatar-oliver.png?w=224&q=85&fit=cover&f=auto&dpr=2",
    bgColor: "from-amber-100 to-rose-100",
  },
  {
    name: "Mika the Music Maker",
    bio: "Mika fills the world with joyful songs and dances that get little feet moving and tiny hands clapping!",
    avatar: "https://interim-apricot-newt-ac165924cf.fimo.site/uploads/2026/04/15/avatar-mika.png?w=224&q=85&fit=cover&f=auto&dpr=2",
    bgColor: "from-emerald-100 to-teal-100",
  }
];

const videosDataTemplate = [
  { title: "Bunny's Forest Adventure", creatorName: "Luna the Storyteller", category: "Adventure", videoUrl: "https://example.com/video1.mp4", thumbnailUrl: "https://interim-apricot-newt-ac165924cf.fimo.site/uploads/2026/04/15/thumb-bunny-forest.png?w=600&q=85&fit=cover&f=auto&dpr=2" },
  { title: "Count With Friends", creatorName: "Oliver the Animator", category: "Learning", videoUrl: "https://example.com/video2.mp4", thumbnailUrl: "https://interim-apricot-newt-ac165924cf.fimo.site/uploads/2026/04/15/thumb-count-friends.png?w=600&q=85&fit=cover&f=auto&dpr=2" },
  { title: "Sleepy Moon Stories", creatorName: "Luna the Storyteller", category: "Bedtime", videoUrl: "https://example.com/video3.mp4", thumbnailUrl: "https://interim-apricot-newt-ac165924cf.fimo.site/uploads/2026/04/15/thumb-sleepy-moon.png?w=600&q=85&fit=cover&f=auto&dpr=2" },
  { title: "Dance Party!", creatorName: "Mika the Music Maker", category: "Music", videoUrl: "https://example.com/video4.mp4", thumbnailUrl: "https://interim-apricot-newt-ac165924cf.fimo.site/uploads/2026/04/15/thumb-dance-party.png?w=600&q=85&fit=cover&f=auto&dpr=2" },
  { title: "Underwater Explorers", creatorName: "Oliver the Animator", category: "Adventure", videoUrl: "https://example.com/video5.mp4", thumbnailUrl: "https://interim-apricot-newt-ac165924cf.fimo.site/uploads/2026/04/15/thumb-underwater.png?w=600&q=85&fit=cover&f=auto&dpr=2" },
  { title: "Rainbow Painters", creatorName: "Oliver the Animator", category: "Creative", videoUrl: "https://example.com/video6.mp4", thumbnailUrl: "https://interim-apricot-newt-ac165924cf.fimo.site/uploads/2026/04/15/thumb-rainbow-painters.png?w=600&q=85&fit=cover&f=auto&dpr=2" },
  { title: "Space Buddies", creatorName: "Mika the Music Maker", category: "Adventure", videoUrl: "https://example.com/video7.mp4", thumbnailUrl: "https://interim-apricot-newt-ac165924cf.fimo.site/uploads/2026/04/15/thumb-space-buddies.png?w=600&q=85&fit=cover&f=auto&dpr=2" }
];

const booksDataTemplate = [
  { title: "The Brave Little Star", author: "Luna the Storyteller", pages: 24, category: "Fairy Tale", coverUrl: "https://interim-apricot-newt-ac165924cf.fimo.site/uploads/2026/04/15/book-brave-star.png?w=400&q=85&fit=cover&f=auto&dpr=2" },
  { title: "Ocean Friends", author: "Oliver the Animator", pages: 18, category: "Adventure", coverUrl: "https://interim-apricot-newt-ac165924cf.fimo.site/uploads/2026/04/15/book-ocean-friends.png?w=400&q=85&fit=cover&f=auto&dpr=2" },
  { title: "The Rainbow Garden", author: "Luna the Storyteller", pages: 20, category: "Nature", coverUrl: "https://interim-apricot-newt-ac165924cf.fimo.site/uploads/2026/04/15/book-rainbow-garden.png?w=400&q=85&fit=cover&f=auto&dpr=2" },
  { title: "Dinosaur Breakfast", author: "Oliver the Animator", pages: 16, category: "Funny", coverUrl: "https://interim-apricot-newt-ac165924cf.fimo.site/uploads/2026/04/15/book-dino-breakfast.png?w=400&q=85&fit=cover&f=auto&dpr=2" },
  { title: "Cloud Hopping", author: "Mika the Music Maker", pages: 22, category: "Fantasy", coverUrl: "https://interim-apricot-newt-ac165924cf.fimo.site/uploads/2026/04/15/book-cloud-hopping.png?w=400&q=85&fit=cover&f=auto&dpr=2" },
  { title: "The Kindness Robot", author: "Luna the Storyteller", pages: 20, category: "Life Lessons", coverUrl: "https://interim-apricot-newt-ac165924cf.fimo.site/uploads/2026/04/15/book-kindness-robot.png?w=400&q=85&fit=cover&f=auto&dpr=2" }
];

const seedDatabase = async () => {
  try {
    console.log('MONGO_URI is:', process.env.MONGO_URI);
    await connectDB();

    console.log('Clearing old data...');
    await Creator.deleteMany();
    await Video.deleteMany();
    await Storybook.deleteMany();

    console.log('Inserting creators...');
    const createdCreators = await Creator.insertMany(creatorsData);
    
    // Create a map of name -> _id
    const creatorMap: { [key: string]: mongoose.Types.ObjectId } = {};
    createdCreators.forEach(c => {
      creatorMap[c.name] = c._id as mongoose.Types.ObjectId;
    });

    console.log('Inserting videos...');
    const videosWithCreators = videosDataTemplate.map(v => ({
      title: v.title,
      category: v.category,
      videoUrl: v.videoUrl,
      thumbnailUrl: v.thumbnailUrl,
      creatorId: creatorMap[v.creatorName]
    }));
    await Video.insertMany(videosWithCreators);

    console.log('Inserting storybooks...');
    const booksWithCreators = booksDataTemplate.map(b => ({
      title: b.title,
      pages: b.pages,
      category: b.category,
      coverUrl: b.coverUrl,
      creatorId: creatorMap[b.author]
    }));
    await Storybook.insertMany(booksWithCreators);

    console.log('Database seeded successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

seedDatabase();
