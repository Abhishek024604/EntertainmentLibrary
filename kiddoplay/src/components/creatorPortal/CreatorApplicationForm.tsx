import { useState } from 'react';
import { ChevronDown, Upload, Sparkles, CheckCircle2 } from 'lucide-react';
import { submitApplication } from '../../services/api';

export default function CreatorApplicationForm() {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    
    const formData = new FormData(e.currentTarget);
    
    try {
      await submitApplication(formData);
      setSuccess(true);
      e.currentTarget.reset();
    } catch (err: any) {
      setError(err.response?.data?.message || 'Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div className="flex flex-col items-center justify-center p-8 text-center space-y-4 bg-white rounded-3xl border border-primary/20">
        <CheckCircle2 className="w-16 h-16 text-primary" />
        <h3 className="font-[Fredoka] text-2xl text-primary">Application Submitted!</h3>
        <p className="text-gray-600">Thanks for applying. We'll review your details and get back to you soon.</p>
        <button 
          onClick={() => setSuccess(false)}
          className="mt-4 px-6 py-2 bg-primary/10 text-primary rounded-full hover:bg-primary/20 transition-colors font-medium"
        >
          Submit Another
        </button>
      </div>
    );
  }

  return (
    <form className="space-y-6" onSubmit={handleSubmit}>
      {error && (
        <div className="p-4 rounded-xl bg-destructive/10 border border-destructive/20 text-destructive text-sm font-medium">
          {error}
        </div>
      )}
      <div className="space-y-2">
        <label className="flex items-center gap-2 select-none font-[Fredoka] text-sm font-semibold" htmlFor="name">
          <span>Your Name</span>
          <span className="text-destructive">*</span>
        </label>
        <input 
          className="h-9 w-full border px-3 text-base outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 rounded-2xl border-border/60 bg-white py-3" 
          id="name" 
          placeholder="e.g. Luna the Storyteller" 
          name="name" 
        />
      </div>
      
      <div className="space-y-2">
        <label className="flex items-center gap-2 select-none font-[Fredoka] text-sm font-semibold" htmlFor="email">
          <span>Email Address</span>
          <span className="text-destructive">*</span>
        </label>
        <input 
          className="h-9 w-full border px-3 text-base outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 rounded-2xl border-border/60 bg-white py-3" 
          id="email" 
          placeholder="you@example.com" 
          type="email" 
          name="email" 
        />
      </div>

      <div className="space-y-2">
        <label className="flex items-center gap-2 select-none font-[Fredoka] text-sm font-semibold" htmlFor="bio">
          <span>Tell Us About Yourself</span>
          <span className="text-destructive">*</span>
        </label>
        <textarea 
          className="flex min-h-16 w-full border px-3 py-2 text-base outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 rounded-2xl border-border/60 bg-white resize-none" 
          id="bio" 
          name="bio" 
          rows={4} 
          placeholder="What kind of content do you create for kids?"
        ></textarea>
      </div>

      <div className="space-y-2 relative">
        <label className="flex items-center gap-2 select-none font-[Fredoka] text-sm font-semibold">
          <span>What Will You Create?</span>
          <span className="text-destructive">*</span>
        </label>
        <div className="relative w-fit">
          <select 
            className="w-full appearance-none bg-white border border-border/60 rounded-2xl px-3 py-2 pr-10 text-sm outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50"
            name="contentType"
            defaultValue=""
          >
            <option value="" disabled>Select one...</option>
            <option value="Videos">Videos</option>
            <option value="Storybooks">Storybooks</option>
            <option value="Both">Both</option>
          </select>
          <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 opacity-50 pointer-events-none" />
        </div>
      </div>

      <div className="space-y-2">
        <label className="flex items-center gap-2 select-none font-[Fredoka] text-sm font-semibold" htmlFor="portfolio">
          <span>Link to Your Work (optional)</span>
        </label>
        <input 
          className="h-9 w-full border px-3 text-base outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 rounded-2xl border-border/60 bg-white py-3" 
          id="portfolio" 
          placeholder="https://youtube.com/yourchannel" 
          name="portfolio" 
        />
      </div>

      <div className="space-y-2">
        <label className="flex items-center gap-2 select-none font-[Fredoka] text-sm font-semibold">
          <span>Profile Picture</span>
        </label>
        <label className="flex cursor-pointer flex-col items-center gap-3 rounded-2xl border-2 border-dashed border-border/60 bg-white p-6 transition-colors hover:border-primary/50 hover:bg-primary/5">
          <Upload className="h-8 w-8 text-muted-foreground" />
          <span className="text-sm text-muted-foreground">Click to upload an image</span>
          <input accept="image/*" className="hidden" type="file" name="avatar" />
        </label>
      </div>

      <button 
        disabled={loading}
        className="inline-flex items-center justify-center gap-2 outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 h-9 px-4 w-full rounded-2xl bg-gradient-to-r from-primary to-secondary py-6 text-lg font-bold text-white shadow-lg transition-all hover:shadow-xl squish border-0 disabled:opacity-70 disabled:cursor-not-allowed" 
        type="submit"
      >
        {loading ? (
          <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
        ) : (
          <>
            <Sparkles className="mr-2 h-5 w-5" />
            <span>Submit Application</span>
          </>
        )}
      </button>
    </form>
  );
}
