import { useState, useEffect } from 'react';
import { getVideos } from '../../services/api';

export default function VideoGrid() {
  const [videos, setVideos] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState('All');

  useEffect(() => {
    const fetchVideos = async () => {
      setLoading(true);
      try {
        const data = await getVideos(activeCategory);
        setVideos(data);
      } catch (error) {
        console.error("Failed to fetch videos:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchVideos();
  }, [activeCategory]);

  return (
    <section className="py-16 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-wrap gap-3 justify-center mb-10">
          {['All', 'Adventure', 'Learning', 'Bedtime', 'Music', 'Creative'].map(cat => (
            <button 
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`squish font-[Fredoka] px-5 py-2 rounded-full text-sm transition-all shadow-sm ${
                activeCategory === cat 
                  ? 'bg-indigo-500 text-white shadow-indigo-200' 
                  : 'bg-white text-indigo-700 hover:bg-indigo-100'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
        
        {loading ? (
          <div className="flex justify-center items-center py-20">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-500"></div>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
            {videos.map(video => (
              <div key={video._id} className="squish rounded-3xl bg-white shadow-md hover:shadow-xl overflow-hidden transition-shadow group cursor-pointer">
                <div className="relative aspect-video overflow-hidden">
                  <img 
                    alt={video.title} 
                    width="600" 
                    height="340" 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" 
                    src={video.thumbnailUrl} 
                    style={{ objectFit: 'cover' }} 
                  />
                  <div className="absolute inset-0 bg-black/5 group-hover:bg-black/0 transition-colors"></div>
                </div>
                <div className="p-5">
                  <h3 className="font-[Fredoka] text-lg text-indigo-900 truncate">{video.title}</h3>
                  <div className="flex items-center justify-between mt-3">
                    <span className="text-sm text-indigo-600/70">{video.creatorId?.name}</span>
                    <span className="text-xs bg-indigo-100 text-indigo-700 px-3 py-1 rounded-full font-medium">{video.category}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
