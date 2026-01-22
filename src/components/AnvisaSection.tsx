import Image from 'next/image';

export function AnvisaSection() {
  return (
    <section id="anvisa" className="py-12 md:py-20 bg-card/50 mt-12 md:mt-20">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto flex flex-col md:flex-row items-center gap-8 md:gap-12">
          <div className="flex-shrink-0 opacity-0 animate-fade-in-right">
            <Image
              src="https://nutraadslife.com.br/wp-content/uploads/2025/05/4-de-mai.-de-2025-15_09_39.png"
              alt="Selo de Aprovado pela ANVISA"
              width={160}
              height={160}
              className="w-32 h-32 md:w-40 md:h-40"
            />
          </div>
          <div className="text-center md:text-left opacity-0 animate-fade-in-left">
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-4 font-headline">
              SEGURANÇA E QUALIDADE APROVADAS PELA ANVISA.
            </h2>
            <p className="text-base text-white/80">
              O Melaton Gummies é um suplemento 100% legalizado, com registro na Anvisa (Agência Nacional de Vigilância Sanitária), comprovando que sua fórmula atende aos mais altos padrões de segurança, pureza e eficácia.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
