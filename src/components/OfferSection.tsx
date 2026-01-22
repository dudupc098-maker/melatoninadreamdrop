import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"

const offers = [
  {
    title: "COMPRE 1 POTE",
    duration: "1 mês",
    price: "R$ 79,90",
    installments: "ou até 12x de R$ 6,66",
    isMostSold: false,
    isMostEconomic: false,
    badge: null,
    badgeClass: ''
  },
  {
    title: "COMPRE 2 LEVE 3",
    duration: "3 meses",
    price: "R$ 159,00",
    installments: "ou até 12x de R$ 13,25",
    isMostSold: true,
    isMostEconomic: false,
    badge: "⭐ MAIS VENDIDO",
    badgeClass: 'bg-yellow-400 text-black'
  },
  {
    title: "COMPRE 3 LEVE 5",
    duration: "5 meses",
    price: "R$ 239,00",
    installments: "ou até 12x de R$ 19,92",
    isMostSold: false,
    isMostEconomic: true,
    badge: "⭐ MAIS ECONÔMICO",
    badgeClass: 'bg-accent text-accent-foreground'
  },
];

export function OfferSection() {
  return (
    <section id="offers" className="py-12 md:py-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-2 font-headline">Escolha seu Kit Ideal</h2>
          <p className="text-lg text-primary">Frete grátis a partir de 2 unidades!</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {offers.map((offer, index) => (
            <Card
              key={index}
              className={cn(
                "bg-card text-card-foreground border-2 border-primary/30 flex flex-col transition-transform duration-300 hover:scale-105 hover:border-primary",
                offer.isMostSold && "border-primary scale-105 shadow-2xl shadow-primary/40 relative",
                "opacity-0 animate-fade-in"
              )}
              style={{ animationDelay: `${index * 200}ms` }}
            >
              {offer.badge && (
                <Badge className={cn("absolute -top-4 left-1/2 -translate-x-1/2 font-bold text-sm py-1 px-3", offer.badgeClass)}>{offer.badge}</Badge>
              )}
              <CardHeader className="text-center pt-10">
                <CardTitle className="text-2xl font-bold text-white">{offer.title}</CardTitle>
                <p className="text-muted-foreground">{offer.duration} de duração</p>
              </CardHeader>
              <CardContent className="flex flex-col flex-grow justify-between text-center p-6 pt-0">
                <div className="mb-6">
                  <p className="text-4xl font-extrabold text-white mb-1">{offer.price}</p>
                  <p className="text-muted-foreground">{offer.installments}</p>
                </div>
                <Button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-bold py-6 text-lg">COMPRAR AGORA</Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
