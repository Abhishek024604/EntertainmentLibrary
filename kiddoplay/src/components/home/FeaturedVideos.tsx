

import { useState, useEffect } from 'react';
import { getVideos } from '../../services/api';

export default function FeaturedVideos() {
  const [videos, setVideos] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchVideos = async () => {
      try {
        const data = await getVideos();
        setVideos(data.slice(0, 3)); // Only show top 3 on home
      } catch (error) {
        console.error("Failed to fetch videos:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchVideos();
  }, []);
  return (
    <section className="py-20 px-6 bg-gradient-to-b from-indigo-50 to-purple-50">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="font-[Fredoka] text-4xl md:text-5xl text-indigo-900">The Cinema Tent</h2>
          <span className="inline-block mt-2 text-3xl">🎬</span>
          <p className="mt-3 text-lg text-indigo-700/70">Watch our latest adventures!</p>
        </div>
        
        {loading ? (
          <div className="flex justify-center items-center py-20">
            <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-indigo-500"></div>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {videos.map(video => (
              <div key={video._id} className="squish rounded-3xl bg-white shadow-md hover:shadow-xl overflow-hidden transition-shadow cursor-pointer group">
                <div className="relative aspect-video overflow-hidden">
                  <img 
                    alt={video.title} 
                    width="600" 
                    height="340" 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" 
                    src={video.thumbnailUrl} 
                    style={{ objectFit: 'cover' }} 
                  />
                  <div className="absolute inset-0 bg-black/10 group-hover:bg-black/0 transition-colors"></div>
                </div>
                <div className="p-5">
                  <h3 className="font-[Fredoka] text-lg text-indigo-900 truncate">{video.title}</h3>
                  <div className="flex items-center justify-between mt-2">
                    <span className="text-sm text-indigo-600/70">{video.creatorId?.name}</span>
                    <span className="text-xs bg-indigo-100 text-indigo-700 px-3 py-1 rounded-full font-medium">{video.category}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
        
        <div className="text-center mt-12">
          <a className="squish inline-flex items-center gap-2 font-[Fredoka] text-lg text-indigo-700 hover:text-indigo-900 transition-colors" href="/videos">
            <span>See All Videos</span>
            <span>→</span>
          </a>
        </div>
      </div>
    </section>
  );
}
