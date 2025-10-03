import { Logo } from '@/components/logo';
import { Button } from '@/components/ui/button';
import { Instagram, Facebook, Twitter, Mail, Phone, MapPin } from 'lucide-react';

const socialLinks = [
  { icon: <Facebook className="h-5 w-5" />, href: '#' },
  { icon: <Instagram className="h-5 w-5" />, href: '#' },
  { icon: <Twitter className="h-5 w-5" />, href: '#' },
];

export function Footer() {
  return (
    <footer className="bg-background border-t">
      <div className="container py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <Logo />
            <p className="mt-4 max-w-xs text-muted-foreground">
              Catering de lujo para eventos inolvidables.
            </p>
          </div>
          <div>
            <h4 className="font-semibold text-foreground">Contacto</h4>
            <ul className="mt-4 space-y-2 text-muted-foreground">
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4" />
                <span>+34 123 456 789</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4" />
                <span>contacto@gourmetevents.es</span>
              </li>
              <li className="flex items-center gap-2">
                <MapPin className="h-4 w-4" />
                <span>Madrid, España</span>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-foreground">Síganos</h4>
            <div className="flex mt-4 space-x-4">
              {socialLinks.map((link, index) => (
                <Button key={index} variant="ghost" size="icon" asChild>
                  <a href={link.href} aria-label={`Social media link ${index + 1}`}>
                    {link.icon}
                  </a>
                </Button>
              ))}
            </div>
          </div>
        </div>
        <div className="mt-8 border-t pt-8 text-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} Gourmet Events. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  );
}
