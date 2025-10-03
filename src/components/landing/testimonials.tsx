import Image from 'next/image';
import { Card, CardContent } from '@/components/ui/card';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const testimonials = [
  {
    id: 'testimonial-1',
    quote: '¡El mejor catering que hemos tenido! La comida fue espectacular y el servicio impecable. Cada detalle fue perfecto.',
    name: 'Ana García',
    company: 'Boda García & Pérez',
  },
  {
    id: 'testimonial-2',
    quote: 'Gourmet Events elevó nuestro evento corporativo a otro nivel. Nuestros clientes quedaron encantados con la calidad y presentación.',
    name: 'Carlos Rodríguez',
    company: 'CEO de TechCorp',
  },
  {
    id: 'testimonial-3',
    quote: 'Profesionalidad, sabor y una presentación exquisita. Totalmente recomendados para cualquier fiesta privada. ¡Repetiremos!',
    name: 'Sofía Martínez',
    company: 'Fiesta de Aniversario',
  },
];

export function Testimonials() {
  return (
    <section id="testimonials" className="py-16 sm:py-24 bg-secondary">
      <div className="container">
        <div className="text-center mb-12">
          <h2 className="font-headline text-3xl font-bold md:text-4xl">Lo que Dicen Nuestros Clientes</h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
            Nos enorgullece crear experiencias memorables para nuestros clientes.
          </p>
        </div>
        <Carousel
          opts={{
            align: 'start',
            loop: true,
          }}
          className="w-full max-w-4xl mx-auto"
        >
          <CarouselContent>
            {testimonials.map((testimonial, index) => {
              const image = PlaceHolderImages.find((img) => img.id === testimonial.id);
              return (
                <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/3">
                  <div className="p-1 h-full">
                    <Card className="h-full flex flex-col justify-between bg-background shadow-lg">
                      <CardContent className="p-6 flex-grow">
                        <blockquote className="text-lg italic border-l-4 border-primary pl-4">
                          "{testimonial.quote}"
                        </blockquote>
                      </CardContent>
                      <div className="flex items-center gap-4 p-6 pt-0">
                        {image && (
                          <Image
                            src={image.imageUrl}
                            alt={testimonial.company}
                            width={40}
                            height={40}
                            className="rounded-full"
                            data-ai-hint={image.imageHint}
                          />
                        )}
                        <div>
                          <p className="font-semibold">{testimonial.name}</p>
                          <p className="text-sm text-muted-foreground">{testimonial.company}</p>
                        </div>
                      </div>
                    </Card>
                  </div>
                </CarouselItem>
              );
            })}
          </CarouselContent>
          <CarouselPrevious />
          <CarouselNext />
        </Carousel>
      </div>
    </section>
  );
}
