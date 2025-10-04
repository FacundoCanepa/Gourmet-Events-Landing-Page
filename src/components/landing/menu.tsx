import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Button } from '../ui/button';
import { ArrowRight } from 'lucide-react';
import { CustomButton } from '../ui/custom-button';

const menuItems = [
  {
    id: 'menu-1',
    name: 'Solomillo Wellington',
    description: 'Tierno solomillo de ternera envuelto en hojaldre crujiente con paté y duxelles de champiñones.',
  },
  {
    id: 'menu-2',
    name: 'Tartar de Atún Rojo',
    description: 'Atún fresco marinado con aguacate cremoso, salsa de soja y un toque de cítricos vibrantes.',
  },
  {
    id: 'menu-3',
    name: 'Risotto de Hongos y Trufa',
    description: 'Cremoso risotto Arborio con una mezcla de hongos silvestres y finalizado con aceite de trufa negra.',
  },
  {
    id: 'menu-4',
    name: 'Tarta de Queso Vasca',
    description: "La famosa tarta de queso 'quemada' con un interior increíblemente cremoso y un exterior caramelizado.",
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
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {menuItems.map((item) => {
            const image = PlaceHolderImages.find((img) => img.id === item.id);
            return (
              <div key={item.id} className="menu-card-v2">
                <div className="menu-card-v2__hero">
                  {image && (
                    <Image
                      src={image.imageUrl}
                      alt={item.name}
                      fill
                      className="object-cover"
                      data-ai-hint={image.imageHint}
                    />
                  )}
                </div>
                <div className="menu-card-v2__content">
                  <h3 className="menu-card-v2__title">{item.name}</h3>
                  <p className="menu-card-v2__description">{item.description}</p>
                  <div className="menu-card-v2__footer">
                    <CustomButton as="a" href="#contact">
                      <span>Solicitar</span>
                      <ArrowRight className="h-4 w-4" />
                    </CustomButton>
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
