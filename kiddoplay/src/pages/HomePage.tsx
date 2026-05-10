import HeroSection from '../components/home/HeroSection';
import FeaturedVideos from '../components/home/FeaturedVideos';
import FeaturedBooks from '../components/home/FeaturedBooks';
import CreatorsSpotlight from '../components/home/CreatorsSpotlight';

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <FeaturedVideos />
      <FeaturedBooks />
      <CreatorsSpotlight />
    </>
  );
}
