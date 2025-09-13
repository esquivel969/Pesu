import Header from '@/components/shared/header';
import Hero from '@/components/landing/hero';

export default function HomePage() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />
      <main className="flex-1">
        <Hero />
      </main>
    </div>
  );
}
