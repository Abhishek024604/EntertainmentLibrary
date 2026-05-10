# KiddoPlay - Entertainment Library 🚀

KiddoPlay is a full-stack, interactive digital entertainment platform designed specifically for kids. It offers a rich, engaging experience featuring multi-page storybooks, educational and entertaining videos, and a dedicated creator portal where creative minds can apply to become content contributors.

## 🌟 Features

### 📖 Interactive Storybooks
- **Immersive Reading Experience**: Multi-page, interactive storybook reader.
- **Rich Media**: Beautifully illustrated books with captivating covers and pages.
- **Library Grid**: Easy-to-navigate bookshelf for kids to browse and discover new stories.

### 🎥 Video Hub
- **Curated Content**: A dedicated section for entertaining and educational kids' videos.
- **Featured Spotlights**: Highlighted content to keep young users engaged.

### 👩‍🎨 Creator Portal
- **Creator Profiles**: Explore and discover talented creators contributing to the platform.
- **Become a Creator**: A streamlined application process allowing talented individuals to submit their portfolios and join the KiddoPlay creator community.

## 🛠️ Tech Stack

This project is structured as a monorepo containing both the frontend client and the backend server.

### Frontend (`/kiddoplay`)
- **Framework**: React 18 + Vite
- **Language**: TypeScript
- **Styling**: Vanilla CSS / Modules
- **Icons**: Lucide React
- **Routing**: React Router DOM

### Backend (`/backend`)
- **Runtime**: Node.js
- **Framework**: Express.js
- **Language**: TypeScript
- **Database**: MongoDB (via Mongoose)
- **File Storage**: Cloudinary Integration (for media/book uploads)

## 📂 Project Structure

```text
EntertainmentLibrary/
├── kiddoplay/              # Frontend React application
│   ├── public/             # Static assets (images, icons)
│   ├── src/
│   │   ├── components/     # Reusable UI components
│   │   ├── pages/          # Application routes/pages
│   │   ├── services/       # API integration services
│   │   └── assets/         # App-specific assets
│   └── ...
├── backend/                # Backend Express server
│   ├── src/
│   │   ├── config/         # DB & Cloudinary configuration
│   │   ├── controllers/    # Route controllers (Storybooks, Videos, Creators)
│   │   ├── models/         # Mongoose schemas
│   │   ├── routes/         # Express API routes
│   │   └── scripts/        # Database seeding scripts
│   └── ...
└── README.md
```

## 🚀 Getting Started

### Prerequisites
Make sure you have the following installed on your machine:
- [Node.js](https://nodejs.org/) (v18 or higher recommended)
- [MongoDB](https://www.mongodb.com/) (Local instance or Atlas URI)

### 1. Clone the repository
```bash
git clone https://github.com/Abhishek024604/EntertainmentLibrary.git
cd EntertainmentLibrary
```

### 2. Backend Setup
```bash
cd backend
npm install

# Create a .env file based on environment requirements:
# PORT=5000
# MONGODB_URI=your_mongodb_connection_string
# CLOUDINARY_CLOUD_NAME=your_cloud_name
# CLOUDINARY_API_KEY=your_api_key
# CLOUDINARY_API_SECRET=your_api_secret

# Seed the database with initial data (optional)
npm run seed

# Start the development server
npm run dev
```

### 3. Frontend Setup
Open a new terminal window:
```bash
cd kiddoplay
npm install

# Start the Vite development server
npm run dev
```

The frontend will typically be accessible at `http://localhost:5173` and the backend at `http://localhost:5000`.

## 🤝 Contributing
Contributions, issues, and feature requests are welcome! Feel free to check the [issues page](../../issues).

## 📝 License
This project is [MIT](https://choosealicense.com/licenses/mit/) licensed.
