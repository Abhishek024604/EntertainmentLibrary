

import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getStorybooks } from '../../services/api';

export default function FeaturedBooks() {
  const [books, setBooks] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBooks = async () => {
      try {
        const data = await getStorybooks();
        setBooks(data.slice(0, 3)); // Only show top 3 on home
      } catch (error) {
        console.error("Failed to fetch books:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchBooks();
  }, []);
  return (
    <section className="py-20 px-6 bg-gradient-to-b from-amber-50 to-rose-50">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="font-[Fredoka] text-4xl md:text-5xl text-amber-900">The Magic Bookshelf</h2>
          <span className="inline-block mt-2 text-3xl">📖</span>
          <p className="mt-3 text-lg text-amber-700/70">Discover wonderful stories!</p>
        </div>
        
        {loading ? (
          <div className="flex justify-center items-center py-20">
            <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-amber-500"></div>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-6">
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
                    <h3 className="font-[Fredoka] text-lg text-amber-900 truncate">{book.title}</h3>
                    <p className="text-sm text-amber-700/60 mt-1">{book.creatorId?.name}</p>
                    <div className="mt-2 flex items-center gap-1 text-amber-500 text-sm">
                      <span>📄</span>
                      <span>{book.pages}</span>
                      <span className="text-amber-600/50">pages</span>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
        
        <div className="text-center mt-12">
          <a className="squish inline-flex items-center gap-2 font-[Fredoka] text-lg text-amber-700 hover:text-amber-900 transition-colors" href="/storybooks">
            <span>Explore All Books</span>
            <span>→</span>
          </a>
        </div>
      </div>
    </section>
  );
}
