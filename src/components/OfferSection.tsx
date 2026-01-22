import Image from 'next/image';
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"
import { ShieldCheck, Award, Lock, Truck, Calendar } from "lucide-react"

const offers = [
  {
    title: "COMPRE 1 POTE",
    duration: "DURAÇÃO DE 1 MÊS",
    secondarySeal: "Valor Individual",
    image: { 
      src: "https://picsum.photos/seed/product1/200/200",
      alt: "1 pote de Melaton Gummies",
      hint: "product bottle"
    },
    price: "79,90",
    installments: "PARCELE EM ATÉ 12X",
    shipping: "Kit sem Frete Grátis",
    ctaText: "Comprar agora",
    isMostSold: false,
    isMostEconomic: false,
    badge: null,
    badgeClass: ''
  },
  {
    title: "COMPRE 2 LEVE 3",
    duration: "DURAÇÃO DE 3 MESES",
    secondarySeal: null,
    image: { 
      src: "https://picsum.photos/seed/product3/300/200",
      alt: "3 potes de Melaton Gummies",
      hint: "product bottles"
    },
    price: "159,00",
    installments: null,
    shipping: "Frete Grátis para todo o Brasil",
    ctaText: "Comprar agora",
    isMostSold: true,
    isMostEconomic: false,
    badge: "MAIS VENDIDO",
    badgeClass: 'bg-yellow-400 text-black'
  },
  {
    title: "COMPRE 3 LEVE 5",
    duration: "DURAÇÃO DE 5 MESES",
    secondarySeal: null,
    image: { 
      src: "https://picsum.photos/seed/product5/400/200",
      alt: "5 potes de Melaton Gummies",
      hint: "product bottles"
    },
    price: "239,00",
    installments: null,
    shipping: "Frete Grátis para todo o Brasil",
    ctaText: "Comprar agora",
    isMostSold: false,
    isMostEconomic: true,
    badge: "MAIS ECONÔMICO",
    badgeClass: 'bg-yellow-400 text-black'
  },
];

export function OfferSection() {
  return (
    <section id="offers" className="py-12 md:py-20 bg-gradient-to-b from-primary/10 to-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-2 font-headline">Escolha seu Kit Ideal</h2>
          <p className="text-lg text-primary">Frete grátis a partir de 2 unidades!</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-6xl mx-auto items-start">
          {offers.map((offer, index) => (
            <Card
              key={index}
              className={cn(
                "bg-card text-card-foreground border-2 flex flex-col transition-transform duration-300 hover:scale-105 rounded-3xl overflow-hidden",
                offer.isMostSold ? "border-yellow-400 scale-105 shadow-2xl shadow-yellow-400/20 relative" : "border-primary/30 hover:border-primary",
                "opacity-0 animate-fade-in"
              )}
              style={{ animationDelay: `${index * 200}ms` }}
            >
              {offer.badge && (
                <Badge className={cn("absolute -top-0.5 left-1/2 -translate-x-1/2 -translate-y-1/2 font-bold text-sm py-1 px-4 rounded-full z-10", offer.badgeClass)}>{offer.badge}</Badge>
              )}
              <CardHeader className="text-center pt-8 px-4">
                <CardTitle className="text-2xl font-extrabold text-white uppercase">{offer.title}</CardTitle>
                <div className="flex flex-col items-center justify-center gap-2 text-sm font-semibold mt-2">
                    <div className="flex items-center gap-2 text-primary">
                        <Calendar className="w-4 h-4" />
                        <span>{offer.duration}</span>
                    </div>
                    {offer.secondarySeal && (
                        <Badge variant="secondary" className="text-xs">{offer.secondarySeal}</Badge>
                    )}
                </div>
              </CardHeader>
              <CardContent className="flex flex-col flex-grow items-center text-center p-6 pt-2">
                <div className="relative w-full h-40 mb-4">
                   <Image
                    src={offer.image.src}
                    alt={offer.image.alt}
                    fill
                    className="object-contain"
                    data-ai-hint={offer.image.hint}
                  />
                </div>
                
                <div className="mb-6 w-full">
                  <p className="text-sm text-white/80">POR APENAS:</p>
                  <p className="text-5xl font-extrabold text-white my-1">
                    <span className="text-3xl align-top">R$</span>{offer.price}
                  </p>
                  {offer.installments && <p className="text-sm text-white/80 font-semibold">{offer.installments}</p>}
                </div>

                <Button className="w-full bg-gradient-to-r from-green-600 to-green-500 hover:from-green-700 hover:to-green-600 text-white font-bold py-7 text-xl rounded-full uppercase shadow-lg hover:scale-105 transition-transform duration-300">
                  {offer.ctaText}
                </Button>

                <div className="text-xs text-white/70 space-y-2 mt-6 border-t border-primary/20 pt-4 w-full">
                    <div className="flex items-center justify-center gap-2">
                        <ShieldCheck size={14} /> <span>Compra Segura</span>
                    </div>
                     <div className="flex items-center justify-center gap-2">
                        <Award size={14} /> <span>Satisfação Garantida</span>
                    </div>
                     <div className="flex items-center justify-center gap-2">
                        <Lock size={14} /> <span>Privacidade Protegida</span>
                    </div>
                </div>
              </CardContent>
              <div className="bg-card/50 p-3 mt-auto">
                 <div className="flex items-center justify-center gap-2 text-xs font-semibold text-white/90">
                    <Truck size={16} className={cn(offer.shipping.includes("Grátis") ? "text-primary" : "text-white/50")} />
                    <span>{offer.shipping}</span>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
