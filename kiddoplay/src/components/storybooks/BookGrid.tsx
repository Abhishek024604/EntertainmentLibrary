import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getStorybooks } from '../../services/api';

export default function BookGrid() {
  const [books, setBooks] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState('All');

  useEffect(() => {
    const fetchBooks = async () => {
      setLoading(true);
      try {
        const data = await getStorybooks(activeCategory);
        setBooks(data);
      } catch (error) {
        console.error("Failed to fetch books:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchBooks();
  }, [activeCategory]);

  return (
    <section className="py-16 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-wrap gap-3 justify-center mb-10">
          {['All', 'Fairy Tale', 'Adventure', 'Nature', 'Funny', 'Fantasy', 'Life Lessons'].map(cat => (
            <button 
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`squish font-[Fredoka] px-5 py-2 rounded-full text-sm transition-all shadow-sm ${
                activeCategory === cat 
                  ? 'bg-amber-500 text-white shadow-amber-200' 
                  : 'bg-white text-amber-700 hover:bg-amber-100'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
        
        {loading ? (
          <div className="flex justify-center items-center py-20">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-amber-500"></div>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
            {books.map(book => (
              <Link to={`/storybooks/${book._id}`} key={book._id} className="squish group block">
                <div className="rounded-3xl bg-white shadow-md hover:shadow-xl overflow-hidden transition-all duration-300 group-hover:-rotate-1 group-hover:scale-[1.03]">
                  <div className="aspect-[3/4] overflow-hidden">
                    <img 
                      alt={book.title} 
                      width="400" 
                      height="540" 
                      className="w-full h-full object-cover" 
                      src={book.coverUrl} 
                      style={{ objectFit: 'cover' }} 
                    />
                  </div>
                  <div className="p-4">
                    <h3 className="font-[Fredoka] text-base md:text-lg text-amber-900 truncate">{book.title}</h3>
                    <p className="text-sm text-amber-700/60 mt-1">{book.creatorId?.name}</p>
                    <div className="flex items-center justify-between mt-2">
                      <div className="flex items-center gap-1 text-amber-500 text-sm">
                        <span>📄</span>
                        <span>{book.pages}</span>
                        <span className="text-amber-600/50">pages</span>
                      </div>
                      <span className="text-xs bg-amber-100 text-amber-700 px-2 py-0.5 rounded-full font-medium">{book.category}</span>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
