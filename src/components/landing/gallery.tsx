import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export function Gallery() {
  const galleryImages = PlaceHolderImages.filter((img) => img.id.startsWith('gallery-'));

  return (
    <section id="gallery" className="py-16 sm:py-24">
      <div className="container">
        <div className="text-center mb-12">
          <h2 className="font-headline text-3xl font-bold md:text-4xl">Galería de Eventos</h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
            Vea la elegancia y el detalle que aportamos a cada ocasión.
          </p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {galleryImages.map((image, index) => (
            <div key={index} className="overflow-hidden rounded-lg shadow-lg aspect-square">
              <Image
                src={image.imageUrl}
                alt={image.description}
                width={500}
                height={500}
                className="w-full h-full object-cover transition-transform duration-300 ease-in-out hover:scale-105"
                data-ai-hint={image.imageHint}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
