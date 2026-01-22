import { AlertTriangle } from 'lucide-react';

export function UrgencyBar() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-yellow-400 text-black py-2 shadow-lg">
      <div className="container mx-auto px-4 flex items-center justify-center text-center">
        <AlertTriangle className="h-5 w-5 mr-2 animate-pulse flex-shrink-0" />
        <p className="font-bold text-xs sm:text-sm md:text-base">
          SE SAIR DESTA PÁGINA, A OFERTA SERÁ PERDIDA!
        </p>
      </div>
    </header>
  );
}
