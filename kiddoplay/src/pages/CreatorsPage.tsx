import CreatorsList from '../components/creators/CreatorsList';

export default function CreatorsPage() {
  return (
    <>
      <section className="pt-20 pb-8 px-6 text-center bg-gradient-to-b from-emerald-50 to-teal-50">
        <div>
          <span className="text-5xl mb-3 block">⭐</span>
          <h1 className="font-[Fredoka] text-4xl md:text-6xl text-emerald-900">Our Amazing Creators</h1>
          <p className="mt-3 text-lg md:text-xl text-emerald-700/70 max-w-xl mx-auto">Meet the talented people behind your favorite content!</p>
        </div>
      </section>
      <CreatorsList />
    </>
  );
}
