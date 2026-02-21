import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { AlertTriangle, ArrowRight, XCircle } from 'lucide-react';
import type { Metadata } from 'next';
import Image from 'next/image';

export const metadata: Metadata = {
  title: 'Sua Última Chance - Oferta Especial',
  description: 'Uma oportunidade única para melhorar seu sono.',
};

const ebooks = [
  {
    title: 'Protocolo 21 Noites Sem Insônia',
    price: '29,90',
    image: 'https://cakto-upsell.b-cdn.net/uploads/e4c6aa3b-a8e6-4c70-989f-6ae51876c106.png',
  },
  {
    title: '10 Chás Naturais Para Dormir Mais Rápido',
    price: '14,90',
    image: 'https://cakto-upsell.b-cdn.net/uploads/cd235efa-8ce7-4453-8e30-32bf5444f95a.png',
  },
  {
    title: '7 Hábitos Naturais Para Dormir Profundamente',
    price: '12,90',
    image: 'https://cakto-upsell.b-cdn.net/uploads/098b52a8-2515-4cae-9ab8-78fa27849ac0.png',
  },
  {
    title: 'O Erro Noturno Que Está Sabotando Seu Sono',
    price: '9,30',
    image: 'https://cakto-upsell.b-cdn.net/uploads/0d612406-6aee-43b0-ad15-b0fd062c507f.png',
  },
];

export default function DownsellPage() {
  return (
    <div className="flex flex-col bg-background text-white">
      <header className="fixed top-0 left-0 right-0 z-50 bg-yellow-400 text-black py-2 shadow-lg">
        <div className="container mx-auto px-4 flex items-center justify-center text-center">
          <AlertTriangle className="h-5 w-5 mr-2 animate-pulse flex-shrink-0" />
          <p className="font-bold text-xs sm:text-sm md:text-base">
            ATENÇÃO: ESTA É A SUA ÚLTIMA OPORTUNIDADE.
          </p>
        </div>
      </header>

      <main className="mt-12 flex-1 overflow-x-hidden md:mt-10">
        {/* Hero Section */}
        <section className="py-16 md:py-20 text-center">
          <div className="container mx-auto px-4 relative z-10">
            <h1 className="text-4xl md:text-5xl font-extrabold mb-4 font-headline opacity-0 animate-fade-in-down">
              <span className="text-primary">ESPERE!</span> Você realmente quer perder uma oportunidade única?!
            </h1>
            <p className="text-lg md:text-xl text-primary-foreground/80 mb-8 max-w-3xl mx-auto opacity-0 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
              Se você pensou <strong className="font-bold">“não quero cápsulas”</strong> ou <strong className="font-bold">“isso tá muito caro”</strong>, eu <strong className="text-yellow-400">REALMENTE</strong> entendo. Por isso esta é uma opção mais simples, digital e com preço reduzido, criada exatamente para esse momento.
            </p>
            <div className="mt-8 opacity-0 animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
                <a href="#kit-emergencia" className="w-full max-w-lg mx-auto block">
                <Button
                    size="lg"
                    className="w-full h-16 text-lg md:text-xl font-bold uppercase text-white rounded-full bg-gradient-to-r from-green-700 to-green-600 hover:from-green-800 hover:to-green-700 hover:scale-105 transition-transform duration-300 ease-in-out animate-pulse-subtle"
                >
                    QUERO ESSA ÚLTIMA OPORTUNIDADE!
                </Button>
                </a>
            </div>
          </div>
        </section>

        {/* Ebooks Section */}
        <section id="kit-emergencia" className="py-12 md:py-16 bg-card/50">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl md:text-4xl font-bold text-center text-white mb-2 font-headline">Apresento o <span className="text-purple-500">Kit de Emergência do Sono</span></h2>
            <p className="text-center text-lg text-white/80 mb-12">Sua solução 100% digital para noites de sono perfeitas, com acesso instantâneo.</p>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 max-w-6xl mx-auto">
              {ebooks.map((ebook, index) => (
                <Card
                  key={index}
                  className="bg-card border border-primary/20 rounded-xl flex flex-col text-center opacity-0 animate-fade-in-up overflow-hidden"
                  style={{ animationDelay: `${index * 150}ms` }}
                >
                  <div className="relative w-full aspect-[3/4]">
                    <Image
                      src={ebook.image}
                      alt={ebook.title}
                      fill
                      className="object-cover"
                      data-ai-hint="ebook cover"
                    />
                  </div>
                  <div className="p-4 flex flex-col flex-grow">
                    <CardHeader className="p-0">
                      <CardTitle className="text-base font-bold text-white min-h-[3rem] flex items-center justify-center md:text-lg">{ebook.title}</CardTitle>
                    </CardHeader>
                    <CardContent className="p-0 pt-2">
                       <p className="font-semibold text-yellow-400">
                         R$ {ebook.price}
                      </p>
                    </CardContent>
                  </div>
                </Card>
              ))}
            </div>
            <div className="mt-12 text-center opacity-0 animate-fade-in-up" style={{ animationDelay: '0.5s' }}>
              <p className="text-xl text-white/80">Valor Total do Kit que você ´´estaria´´ recebendo:</p>
              <p className="text-4xl font-extrabold text-yellow-400 my-2">R$67,00</p>
            </div>
          </div>
        </section>

        {/* Pricing & CTA Section */}
        <section id="oferta-final" className="py-16 md:py-24 bg-gradient-to-r from-purple-900 to-purple-600">
          <div className="container mx-auto px-4 text-center">
            <h3 className="text-2xl md:text-3xl font-bold text-yellow-400 mb-4 font-headline">OFERTA FINAL — ÚLTIMA OPORTUNIDADE!</h3>
            <p className="text-lg text-white mb-4">
              Você está a um passo de sair e perder um material que normalmente custa <span className="line-through text-destructive">R$67,00</span>. Hoje, somente nesta página, você pode acessar tudo por apenas <span className="font-bold text-[#22c55e]">R$19,90</span>.
            </p>
            <div className="flex justify-center items-center gap-4 my-8">
              <span className="text-3xl md:text-4xl text-white/50 line-through">R$67,00</span>
              <ArrowRight className="h-8 w-8 text-yellow-400" />
              <div className="bg-yellow-400 text-purple-900 font-extrabold p-4 rounded-lg">
                <span className="text-sm">SOMENTE NESTA PÁGINA:</span>
                <p className="text-5xl md:text-6xl text-[#22c55e]">R$19,90</p>
              </div>
            </div>
            
            <a href="https://pay.cakto.com.br/b3ixg5d_737333" className="w-full max-w-lg mx-auto block">
              <Button
                size="lg"
                className="w-full h-16 text-lg md:text-xl font-bold uppercase text-white rounded-full bg-gradient-to-r from-green-700 to-green-600 hover:from-green-800 hover:to-green-700 hover:scale-105 transition-transform duration-300 ease-in-out animate-pulse-subtle"
              >
                QUERO MEU KIT DE EMERGÊNCIA AGORA
              </Button>
            </a>
            <p className="text-sm text-white/70 mt-4">Download imediato após a confirmação do pagamento.</p>
          </div>
        </section>

        {/* Final Warning Section */}
        <section className="py-12">
            <div className="container mx-auto px-4 max-w-3xl">
                <div className="border-2 border-yellow-400/50 bg-yellow-400/10 rounded-lg p-6 text-center">
                    <XCircle className="h-12 w-12 text-yellow-400 mx-auto mb-4" />
                    <h4 className="text-xl md:text-2xl font-bold text-yellow-400 mb-2">Esta é Realmente a Última Oferta Disponível.</h4>
                    <p className="text-white/80">Ao sair ou fechar esta página, você não verá esta oportunidade novamente. A decisão é sua, e o tempo é agora. Não perca a chance de transformar suas noites por um valor simbólico.</p>
                </div>
            </div>
             <div className="mt-12 flex justify-center">
                    <div className="w-full max-w-lg px-4">
                       <a href="https://pay.cakto.com.br/b3ixg5d_737333" className="w-full">
                          <Button
                            size="lg"
                            className="w-full h-16 text-lg md:text-xl font-bold uppercase text-white rounded-full bg-gradient-to-r from-green-700 to-green-600 hover:from-green-800 hover:to-green-700 hover:scale-105 transition-transform duration-300 ease-in-out"
                          >
                            SIM, EU QUERO O KIT POR R$19,90
                          </Button>
                        </a>
                    </div>
                </div>
        </section>
      </main>
    </div>
  );
}
