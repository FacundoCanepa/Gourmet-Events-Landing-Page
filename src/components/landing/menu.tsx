import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { ArrowRight } from 'lucide-react';

const menuItems = [
  {
    id: 'menu-1',
    name: 'Solomillo Wellington',
    description: 'Tierno solomillo de ternera envuelto en hojaldre crujiente.',
  },
  {
    id: 'menu-2',
    name: 'Tartar de Atún Rojo',
    description: 'Atún fresco marinado con aguacate y cítricos vibrantes.',
  },
  {
    id: 'menu-3',
    name: 'Risotto de Hongos',
    description: 'Cremoso risotto con hongos silvestres y aceite de trufa.',
  },
  {
    id: 'menu-4',
    name: 'Tarta de Queso Vasca',
    description: 'La famosa tarta de queso con un interior cremoso.',
  },
];

export function Menu() {
  return (
    <section id="menu" className="py-16 sm:py-24">
      <div className="container">
        <div className="text-center mb-12">
          <h2 className="font-headline text-3xl font-bold md:text-4xl">Menú Destacado</h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
            Una muestra de nuestros platos más solicitados, elaborados con los mejores ingredientes.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4 justify-items-center">
          {menuItems.map((item) => {
            const image = PlaceHolderImages.find((img) => img.id === item.id);
            return (
              <div key={item.id} className="menu-card-v3-parent">
                <div className="menu-card-v3">
                  <div className="glass"></div>
                  {image && (
                    <div className="image-container">
                       <Image
                        src={image.imageUrl}
                        alt={item.name}
                        fill
                        className="image"
                        data-ai-hint={image.imageHint}
                      />
                    </div>
                  )}
                  <div className="content flex flex-col justify-end h-full">
                    <div>
                      <span className="title">{item.name}</span>
                      <span className="text mt-2">{item.description}</span>
                    </div>
                  </div>
                  <div className="bottom">
                      <a href="#contact" className="view-more">
                        <span>Solicitar</span>
                        <ArrowRight className="icon h-4 w-4" />
                      </a>
                    </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
