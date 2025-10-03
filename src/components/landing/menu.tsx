import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { PlaceHolderImages } from '@/lib/placeholder-images';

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
              <Card key={item.name} className="overflow-hidden shadow-lg hover:shadow-xl transition-shadow">
                {image && (
                  <div className="aspect-w-3 aspect-h-2">
                    <Image
                      src={image.imageUrl}
                      alt={item.name}
                      width={600}
                      height={400}
                      className="object-cover"
                      data-ai-hint={image.imageHint}
                    />
                  </div>
                )}
                <CardHeader>
                  <CardTitle className="font-headline text-xl">{item.name}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{item.description}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
