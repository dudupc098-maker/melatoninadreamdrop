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
      src: "https://nutraadslife.com.br/wp-content/uploads/2025/11/Melatonina-DreamDrop-1-1024x1024.webp",
      alt: "1 pote de DreamDrop",
      hint: "product bottle"
    },
    oldPrice: "297,00",
    price: "127,00",
    installments: "PARCELE EM ATÉ 12X",
    shipping: "Frete Grátis para todo o Brasil",
    ctaText: "Comprar agora",
    isMostSold: false,
    badge: null,
    checkoutUrl: "https://ev.braip.com/ref?pl=pla810ro&ck=chew4z75&af=afiyd1q1mo"
  },
  {
    title: "COMPRE 2 LEVE 3",
    duration: "DURAÇÃO DE 3 MESES",
    secondarySeal: null,
    image: { 
      src: "https://nutraadslife.com.br/wp-content/uploads/2025/11/01-1024x1024.webp",
      alt: "3 potes de DreamDrop",
      hint: "product bottles"
    },
    oldPrice: "597,00",
    price: "227,00",
    installments: "PARCELE EM ATÉ 12X",
    shipping: "Frete Grátis para todo o Brasil",
    ctaText: "Comprar agora",
    isMostSold: true,
    badge: "MAIS VENDIDO",
    checkoutUrl: "https://ev.braip.com/ref?pl=plaqozyx&ck=chew4z75&af=afiyd1q1mo"
  },
  {
    title: "COMPRE 3 LEVE 5",
    duration: "DURAÇÃO DE 5 MESES",
    secondarySeal: null,
    image: { 
      src: "https://nutraadslife.com.br/wp-content/uploads/2025/11/02-1024x1024.webp",
      alt: "5 potes de DreamDrop",
      hint: "product bottles"
    },
    oldPrice: "997,00",
    price: "397,00",
    installments: "PARCELE EM ATÉ 12X",
    shipping: "Frete Grátis para todo o Brasil",
    ctaText: "Comprar agora",
    isMostSold: false,
    badge: "MAIS ECONÔMICO",
    checkoutUrl: "https://ev.braip.com/ref?pl=pla1qpzn&ck=chew4z75&af=afiyd1q1mo"
  },
];

export function OfferSection() {
  return (
    <section id="offers" className="py-12 md:py-20 bg-gradient-to-r from-purple-900 to-purple-600">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-yellow-400 mb-2 font-headline">Escolha seu kit ideal</h2>
          <p className="text-lg text-white">Frete Grátis para <strong>todo o Brasil</strong>!</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-6xl mx-auto items-start">
          {offers.map((offer, index) => (
            <Card
              key={index}
              className={cn(
                "bg-white text-gray-900 border flex flex-col transition-transform duration-300 hover:scale-105 rounded-3xl overflow-hidden shadow-lg",
                offer.isMostSold ? "border-yellow-400 scale-105 shadow-2xl shadow-yellow-400/20 relative" : "border-gray-200",
                "opacity-0 animate-fade-in"
              )}
              style={{ animationDelay: `${index * 200}ms` }}
            >
              <CardHeader className="text-center pt-8 px-4">
                <CardTitle className="text-2xl font-extrabold text-gray-800 uppercase">{offer.title}</CardTitle>
                <div className="flex flex-col items-center justify-center gap-2 text-sm font-semibold mt-2">
                    <Badge className="bg-primary text-primary-foreground border-transparent">
                        <Calendar className="w-4 h-4 mr-2" />
                        <span>{offer.duration}</span>
                    </Badge>
                    {offer.badge && (
                      <Badge className="bg-yellow-400 text-purple-900 border-transparent uppercase">
                        {offer.badge}
                      </Badge>
                    )}
                    {offer.secondarySeal && (
                        <Badge className="bg-primary text-primary-foreground border-transparent">{offer.secondarySeal}</Badge>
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
                  <p className="text-2xl font-bold text-destructive line-through decoration-destructive decoration-2 mb-2">
                    R$ {offer.oldPrice}
                  </p>
                  <p className="text-sm text-gray-500 uppercase tracking-tighter">POR APENAS:</p>
                  <p className="text-6xl font-extrabold text-[#22c55e] my-1">
                    <span className="text-3xl align-top mr-1">R$</span>{offer.price}
                  </p>
                  <p className="text-sm text-gray-500 font-semibold">{offer.installments}</p>
                </div>

                <a href={offer.checkoutUrl} className="w-full">
                  <Button className="w-full bg-gradient-to-r from-green-700 to-green-600 hover:from-green-800 hover:to-green-700 text-white font-bold py-7 text-xl rounded-full uppercase shadow-lg hover:scale-105 transition-transform duration-300">
                    {offer.ctaText}
                  </Button>
                </a>

                <div className="text-xs text-gray-500 space-y-2 mt-6 border-t border-gray-200 pt-4 w-full">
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
              <div className="bg-gray-50 p-3 mt-auto">
                 <div className="flex items-center justify-center gap-2 text-xs font-semibold text-gray-700">
                    <Truck size={16} className={cn(offer.shipping.includes("Grátis") ? "text-primary" : "text-gray-400")} />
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