import { Sparkles, Film, BookOpen, Star, Rocket } from 'lucide-react';
import CreatorApplicationForm from '../components/creatorPortal/CreatorApplicationForm';

export default function BecomeCreatorPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-gradient-to-b from-primary/10 via-background to-background px-4 py-16 md:py-24">
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute -top-10 -right-10 h-64 w-64 rounded-full bg-secondary/10 blur-3xl"></div>
          <div className="absolute -bottom-10 -left-10 h-48 w-48 rounded-full bg-accent/15 blur-3xl"></div>
        </div>
        
        <div className="relative mx-auto max-w-3xl text-center">
          <div>
            <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-2 text-sm font-semibold text-primary">
              <Sparkles className="h-4 w-4" />
              <span>Join the fun!</span>
            </div>
            <h1 className="font-[Fredoka] text-4xl font-bold text-foreground md:text-5xl lg:text-6xl">
              <span>Become a Creator</span>
            </h1>
            <p className="mt-4 text-lg text-muted-foreground md:text-xl">
              <span>Share your amazing videos and storybooks with kids around the world!</span>
            </p>
          </div>
        </div>
      </section>

      <section className="px-4 py-12 md:py-16">
        <div className="mx-auto grid max-w-4xl grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="flex flex-col items-center gap-3 rounded-3xl bg-card p-6 text-center shadow-sm">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-secondary/20 text-secondary">
              <Film className="h-6 w-6" />
            </div>
            <p className="text-sm font-semibold text-foreground">
              <span>Upload videos to the Cinema Tent</span>
            </p>
          </div>
          
          <div className="flex flex-col items-center gap-3 rounded-3xl bg-card p-6 text-center shadow-sm">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-accent/30 text-accent-foreground">
              <BookOpen className="h-6 w-6" />
            </div>
            <p className="text-sm font-semibold text-foreground">
              <span>Publish storybooks on the Magic Bookshelf</span>
            </p>
          </div>
          
          <div className="flex flex-col items-center gap-3 rounded-3xl bg-card p-6 text-center shadow-sm">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-muted text-muted-foreground">
              <Star className="h-6 w-6" />
            </div>
            <p className="text-sm font-semibold text-foreground">
              <span>Get featured on the homepage</span>
            </p>
          </div>
          
          <div className="flex flex-col items-center gap-3 rounded-3xl bg-card p-6 text-center shadow-sm">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/15 text-primary">
              <Rocket className="h-6 w-6" />
            </div>
            <p className="text-sm font-semibold text-foreground">
              <span>Reach thousands of little readers and viewers</span>
            </p>
          </div>
        </div>
      </section>

      <section className="px-4 pb-20">
        <div className="mx-auto max-w-2xl">
          <div className="rounded-3xl bg-card p-6 shadow-lg md:p-10">
            <div className="mb-8 text-center">
              <h2 className="font-[Fredoka] text-2xl font-bold text-foreground">
                <span>Apply to be a Creator</span>
              </h2>
              <p className="mt-2 text-sm text-muted-foreground">
                <span>Fill out the form and we'll get back to you!</span>
              </p>
            </div>
            <CreatorApplicationForm />
          </div>
        </div>
      </section>
    </>
  );
}
