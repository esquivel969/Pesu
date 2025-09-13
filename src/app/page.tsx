import Header from '@/components/shared/header';
import Hero from '@/components/landing/hero';
import Benefits from '@/components/landing/benefits';
import Footer from '@/components/shared/footer';

export default function HomePage() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />
      <main className="flex-1">
        <Hero />
        <Benefits />
      </main>
      <Footer />
    </div>
  );
}
