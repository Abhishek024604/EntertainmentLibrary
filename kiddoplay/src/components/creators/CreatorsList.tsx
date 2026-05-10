import { useState, useEffect } from 'react';
import { getCreators } from '../../services/api';

export default function CreatorsList() {
  const [creators, setCreators] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCreators = async () => {
      try {
        const data = await getCreators();
        setCreators(data);
      } catch (error) {
        console.error("Failed to fetch creators:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchCreators();
  }, []);

  return (
    <section className="py-16 px-6">
      <div className="max-w-5xl mx-auto">
        {loading ? (
          <div className="flex justify-center items-center py-20">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-500"></div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {creators.map(creator => (
              <div key={creator._id} className={`squish rounded-3xl bg-gradient-to-br ${creator.bgColor} p-8 text-center shadow-md hover:shadow-xl transition-shadow`}>
                <div className="w-28 h-28 mx-auto rounded-full overflow-hidden ring-4 ring-white shadow-lg mb-4">
                  <img 
                    alt={creator.name} 
                    width="224" 
                    height="224" 
                    className="w-full h-full object-cover" 
                    src={creator.avatar} 
                    style={{ objectFit: 'cover' }} 
                  />
                </div>
                <h3 className="font-[Fredoka] text-xl text-gray-900">{creator.name}</h3>
                <p className="mt-2 text-sm text-gray-700/70 leading-relaxed">{creator.bio}</p>
                
                <div className="flex justify-center gap-5 mt-5">
                  <div className="bg-white/80 rounded-2xl px-4 py-2 shadow-sm">
                    <span className="text-xl">🎬</span>
                    <p className="font-[Fredoka] text-lg text-indigo-700">{creator.stats?.videos || 0}</p>
                    <span className="text-xs text-gray-500">Videos</span>
                  </div>
                  <div className="bg-white/80 rounded-2xl px-4 py-2 shadow-sm">
                    <span className="text-xl">📚</span>
                    <p className="font-[Fredoka] text-lg text-amber-700">{creator.stats?.books || 0}</p>
                    <span className="text-xs text-gray-500">Books</span>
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
