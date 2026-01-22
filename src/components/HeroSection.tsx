import { ArrowDownCircle } from 'lucide-react';

export function HeroSection() {
  return (
    <section id="hero" className="relative py-20 md:py-28 text-center text-white">
      <div className="container mx-auto px-4 relative z-10">
        <h1 className="text-4xl md:text-6xl font-extrabold mb-4 font-headline opacity-0 animate-fade-in-down" style={{animationDelay: '0.2s'}}>
          <span className="text-primary">Parabéns!</span> Se você chegou até aqui, você provou ser especial.
        </h1>
        <p className="text-lg md:text-xl text-primary-foreground/80 mb-8 max-w-3xl mx-auto opacity-0 animate-fade-in-up" style={{animationDelay: '0.4s'}}>
          Assista ao vídeo abaixo e descubra por que milhares de pessoas estão dormindo melhor já na primeira noite.
        </p>
        <ArrowDownCircle className="h-10 w-10 mx-auto text-primary animate-bounce" />
      </div>
    </section>
  );
}
