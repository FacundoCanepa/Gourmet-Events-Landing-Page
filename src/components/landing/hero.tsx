import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export function Hero() {
  const heroImage = PlaceHolderImages.find((img) => img.id === 'hero');

  return (
    <section className="relative h-[80dvh] w-full">
      {heroImage && (
        <Image
          src={heroImage.imageUrl}
          alt={heroImage.description}
          fill
          className="object-cover"
          priority
          data-ai-hint={heroImage.imageHint}
        />
      )}
      <div className="absolute inset-0 bg-black/50" />
      <div className="relative z-10 flex h-full flex-col items-center justify-center text-center text-white">
        <div className="container">
          <h1 className="font-headline text-4xl font-bold md:text-6xl lg:text-7xl">
            Experimente un Catering Gourmet para sus Eventos
          </h1>
          <p className="mt-4 max-w-3xl mx-auto text-lg md:text-xl text-white/90">
            Menús deliciosos, frescos y personalizados para bodas, eventos corporativos y fiestas privadas.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row justify-center gap-4">
            <Button size="lg" asChild>
              <a href="#contact">Solicitar un Presupuesto</a>
            </Button>
            <Button size="lg" variant="secondary" asChild>
              <a href="#menu">Ver Menú</a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
