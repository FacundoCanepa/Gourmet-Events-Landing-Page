import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Heart, Briefcase, GlassWater } from 'lucide-react';

const services = [
  {
    icon: <Heart className="h-10 w-10 text-primary" />,
    title: 'Bodas',
    description: 'Creamos experiencias culinarias inolvidables para el día más importante de su vida.',
    price: 'Desde 90€/persona',
  },
  {
    icon: <Briefcase className="h-10 w-10 text-primary" />,
    title: 'Eventos Corporativos',
    description: 'Impresione a sus clientes y colegas con un catering profesional y de alta calidad.',
    price: 'Consultar precios',
  },
  {
    icon: <GlassWater className="h-10 w-10 text-primary" />,
    title: 'Fiestas Privadas',
    description: 'Desde reuniones íntimas hasta grandes celebraciones, llevamos el sabor gourmet a su evento.',
    price: 'Desde 60€/persona',
  },
];

export function Services() {
  return (
    <section id="services" className="py-16 sm:py-24 bg-secondary">
      <div className="container">
        <div className="text-center mb-12">
          <h2 className="font-headline text-3xl font-bold md:text-4xl">Nuestros Servicios de Catering</h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
            Ofrecemos soluciones a medida para cada tipo de evento.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {services.map((service) => (
            <Card key={service.title} className="flex flex-col text-center items-center bg-background shadow-lg hover:shadow-xl transition-shadow">
              <CardHeader>
                {service.icon}
                <CardTitle className="mt-4 font-headline text-2xl">{service.title}</CardTitle>
              </CardHeader>
              <CardContent className="flex-grow">
                <CardDescription className="text-base">{service.description}</CardDescription>
              </CardContent>
              <CardFooter>
                <p className="font-semibold text-primary">{service.price}</p>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
