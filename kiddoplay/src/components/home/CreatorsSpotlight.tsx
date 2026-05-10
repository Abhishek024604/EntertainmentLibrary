

import { useState, useEffect } from 'react';
import { getCreators } from '../../services/api';

export default function CreatorsSpotlight() {
  const [creators, setCreators] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCreators = async () => {
      try {
        const data = await getCreators();
        setCreators(data.slice(0, 3)); // Only show top 3 on home
      } catch (error) {
        console.error("Failed to fetch creators:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchCreators();
  }, []);
  return (
    <section className="py-20 px-6 bg-gradient-to-b from-teal-50 to-sky-50">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="font-[Fredoka] text-4xl md:text-5xl text-teal-900">Meet Our Creators</h2>
          <span className="inline-block mt-2 text-3xl">✨</span>
        </div>
        
        {loading ? (
          <div className="flex justify-center items-center py-20">
            <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-teal-500"></div>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {creators.map(creator => (
              <div key={creator._id} className={`rounded-3xl bg-gradient-to-br ${creator.bgColor} p-8 text-center shadow-sm hover:shadow-md transition-shadow`}>
                <div className="mx-auto w-28 h-28 rounded-full overflow-hidden ring-4 ring-white shadow-md">
                  <img 
                    alt={creator.name} 
                    width="112" 
                    height="112" 
                    className="w-full h-full object-cover" 
                    src={creator.avatar} 
                    style={{ objectFit: 'cover' }} 
                  />
                </div>
                <h3 className="font-[Fredoka] text-xl text-gray-800 mt-5">{creator.name}</h3>
                <p className="text-sm text-gray-600 mt-2 leading-relaxed">{creator.bio}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
