import Link from 'next/link';
import { Banknote } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-card border-t">
      <div className="container mx-auto py-8 px-4 md:px-6 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <Banknote className="h-6 w-6 text-primary" />
          <p className="text-lg font-bold">PesoPal</p>
        </div>
        <p className="text-sm text-muted-foreground">
          © {new Date().getFullYear()} PesoPal. Todos los derechos reservados.
        </p>
        <div className="flex gap-4">
          <Link href="#" className="text-sm text-muted-foreground hover:text-foreground">
            Términos
          </Link>
          <Link href="#" className="text-sm text-muted-foreground hover:text-foreground">
            Privacidad
          </Link>
        </div>
      </div>
    </footer>
  );
}
