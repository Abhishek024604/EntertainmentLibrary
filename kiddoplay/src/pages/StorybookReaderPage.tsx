import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getStorybookById } from '../services/api';
import { ChevronLeft, ChevronRight, BookOpen, ArrowLeft } from 'lucide-react';

export default function StorybookReaderPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [book, setBook] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [currentPageIndex, setCurrentPageIndex] = useState(0);

  useEffect(() => {
    const fetchBook = async () => {
      try {
        if (id) {
          const data = await getStorybookById(id);
          setBook(data);
        }
      } catch (error) {
        console.error("Failed to fetch storybook:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchBook();
  }, [id]);

  if (loading) {
    return (
      <div className="flex justify-center items-center py-40">
        <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-amber-500"></div>
      </div>
    );
  }

  if (!book) {
    return (
      <div className="text-center py-40 px-6">
        <h2 className="font-[Fredoka] text-3xl text-amber-900 mb-4">Oops! Book not found.</h2>
        <button onClick={() => navigate('/storybooks')} className="px-6 py-3 bg-amber-500 text-white rounded-full font-semibold hover:bg-amber-600 transition-colors squish inline-block">
          Back to Bookshelf
        </button>
      </div>
    );
  }

  const pages = book.contentPages || [];
  const hasPages = pages.length > 0;
  const currentPage = hasPages ? pages[currentPageIndex] : null;

  return (
    <div className="min-h-screen bg-gradient-to-b from-amber-50 to-orange-50 pt-8 pb-20">
      <div className="max-w-5xl mx-auto px-4 md:px-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <button onClick={() => navigate(-1)} className="squish flex items-center gap-2 text-amber-700 hover:text-amber-900 font-medium bg-white/50 px-4 py-2 rounded-full border border-amber-200 backdrop-blur-sm">
            <ArrowLeft className="w-5 h-5" />
            <span>Back</span>
          </button>
          <div className="text-center hidden md:block">
            <h1 className="font-[Fredoka] text-2xl text-amber-900">{book.title}</h1>
            <p className="text-sm text-amber-700/80">By {book.creatorId?.name}</p>
          </div>
          <div className="flex items-center gap-2 text-amber-600 bg-white/50 px-4 py-2 rounded-full border border-amber-200 backdrop-blur-sm">
            <BookOpen className="w-5 h-5" />
            <span className="font-semibold">{hasPages ? `${currentPageIndex + 1} / ${pages.length}` : 'Cover'}</span>
          </div>
        </div>

        {/* Reader Container */}
        {!hasPages ? (
          <div className="bg-white rounded-[2rem] shadow-xl p-8 md:p-16 text-center border-4 border-amber-100 flex flex-col items-center">
            <img src={book.coverUrl} alt={book.title} className="w-64 h-80 object-cover rounded-xl shadow-md mb-8" />
            <h2 className="font-[Fredoka] text-3xl text-amber-900 mb-4">This book is coming soon!</h2>
            <p className="text-amber-700 text-lg">The pages for this story are still being written by our magical creators.</p>
          </div>
        ) : (
          <div className="bg-white rounded-[2.5rem] shadow-2xl overflow-hidden border-4 border-amber-100/50 relative flex flex-col md:flex-row min-h-[60vh]">
            
            {/* Image Side */}
            <div className="w-full md:w-1/2 relative bg-amber-50 border-r-2 border-dashed border-amber-200/50">
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent z-10 hidden md:block pointer-events-none"></div>
              <img 
                key={`img-${currentPageIndex}`}
                src={currentPage.imageUrl} 
                alt={`Page ${currentPageIndex + 1}`} 
                className="w-full h-full object-cover aspect-square md:aspect-auto animate-fade-in"
              />
            </div>

            {/* Text Side */}
            <div className="w-full md:w-1/2 p-8 md:p-12 flex flex-col justify-center items-center bg-[url('https://www.transparenttextures.com/patterns/cream-paper.png')] bg-amber-50/30">
              <p 
                key={`text-${currentPageIndex}`}
                className="font-[Fredoka] text-2xl md:text-3xl text-amber-900 leading-relaxed text-center animate-slide-up"
              >
                {currentPage.text}
              </p>
            </div>

            {/* Navigation Controls */}
            <div className="absolute inset-y-0 left-0 flex items-center p-4">
              <button 
                onClick={() => setCurrentPageIndex(prev => Math.max(0, prev - 1))}
                disabled={currentPageIndex === 0}
                className="squish w-14 h-14 bg-white/90 backdrop-blur-md rounded-full shadow-lg flex items-center justify-center text-amber-600 hover:text-amber-900 disabled:opacity-0 transition-all border border-amber-200"
              >
                <ChevronLeft className="w-8 h-8" />
              </button>
            </div>
            <div className="absolute inset-y-0 right-0 flex items-center p-4">
              <button 
                onClick={() => setCurrentPageIndex(prev => Math.min(pages.length - 1, prev + 1))}
                disabled={currentPageIndex === pages.length - 1}
                className="squish w-14 h-14 bg-white/90 backdrop-blur-md rounded-full shadow-lg flex items-center justify-center text-amber-600 hover:text-amber-900 disabled:opacity-0 transition-all border border-amber-200"
              >
                <ChevronRight className="w-8 h-8" />
              </button>
            </div>

          </div>
        )}

      </div>
    </div>
  );
}
