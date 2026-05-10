
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import PageLayout from './components/shared/PageLayout';
import Navbar from './components/shared/Navbar';
import Footer from './components/shared/Footer';
import HomePage from './pages/HomePage';
import VideosPage from './pages/VideosPage';
import StorybooksPage from './pages/StorybooksPage';
import CreatorsPage from './pages/CreatorsPage';
import BecomeCreatorPage from './pages/BecomeCreatorPage';
import StorybookReaderPage from './pages/StorybookReaderPage';

function App() {
  return (
    <BrowserRouter>
      <PageLayout>
        <Navbar />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/videos" element={<VideosPage />} />
          <Route path="/storybooks" element={<StorybooksPage />} />
          <Route path="/storybooks/:id" element={<StorybookReaderPage />} />
          <Route path="/creators" element={<CreatorsPage />} />
          <Route path="/become-a-creator" element={<BecomeCreatorPage />} />
        </Routes>
        <Footer />
      </PageLayout>
    </BrowserRouter>
  );
}

export default App;
