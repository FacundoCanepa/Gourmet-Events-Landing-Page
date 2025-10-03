import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ConsultationForm } from "./consultation-form";

export function ConsultationCta() {
  return (
    <section id="contact" className="py-16 sm:py-24 bg-secondary">
      <div className="container">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="text-center lg:text-left">
            <h2 className="font-headline text-3xl font-bold md:text-4xl">Hagamos su Evento Inolvidable</h2>
            <p className="mt-4 text-lg text-muted-foreground max-w-xl mx-auto lg:mx-0">
              ¿Listo para planificar su próximo evento? Póngase en contacto con nuestro equipo de expertos para obtener un presupuesto personalizado y sin compromiso. Estamos aquí para convertir su visión en realidad.
            </p>
          </div>
          <Card className="shadow-2xl bg-background">
            <CardHeader>
              <CardTitle className="font-headline text-2xl">Solicitar una Consulta</CardTitle>
              <CardDescription>Rellene el formulario y nos pondremos en contacto con usted en breve.</CardDescription>
            </CardHeader>
            <CardContent>
              <ConsultationForm />
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
