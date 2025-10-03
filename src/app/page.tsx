import { Header } from '@/components/landing/header';
import { Hero } from '@/components/landing/hero';
import { Services } from '@/components/landing/services';
import { Menu } from '@/components/landing/menu';
import { Testimonials } from '@/components/landing/testimonials';
import { Gallery } from '@/components/landing/gallery';
import { ConsultationCta } from '@/components/landing/consultation-cta';
import { Footer } from '@/components/landing/footer';

export default function Home() {
  return (
    <div className="flex min-h-dvh flex-col bg-background">
      <Header />
      <main className="flex-1">
        <Hero />
        <Services />
        <Menu />
        <Testimonials />
        <Gallery />
        <ConsultationCta />
      </main>
      <Footer />
    </div>
  );
}
