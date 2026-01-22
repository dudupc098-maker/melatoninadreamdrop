import Image from 'next/image';

export function GuaranteeSection() {
  return (
    <section id="guarantee" className="py-12 md:py-20 bg-card/50">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto flex flex-col md:flex-row items-center gap-8 md:gap-12">
          <div className="text-center md:text-right opacity-0 animate-fade-in-right md:order-2">
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-4 font-headline">
              Garantia Total de 60 Dias — Risco Zero Para Você
            </h2>
            <p className="text-base text-white/80">
              Se em até 60 dias você não sentir melhora real na qualidade do seu sono, devolvemos 100% do valor investido — sem perguntas, sem burocracia.
            </p>
          </div>
          <div className="flex-shrink-0 opacity-0 animate-fade-in-left md:order-1">
            <Image
              src="https://nutraadslife.com.br/wp-content/uploads/2025/05/4-de-mai.-de-2025-15_09_39.png"
              alt="Selo de Garantia de 60 dias"
              width={160}
              height={160}
              className="w-32 h-32 md:w-40 md:h-40"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
