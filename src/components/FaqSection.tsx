import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { Button } from "@/components/ui/button";

const faqs = [
    {
        question: "A melatonina é segura?",
        answer: "Sim, o produto é aprovado pela Anvisa e segue rigorosamente os padrões de segurança."
    },
    {
        question: "Em quanto tempo vejo resultados?",
        answer: "Muitas pessoas relatam melhora já na primeira noite, mas os resultados podem variar."
    },
    {
        question: "Posso usar todos os dias?",
        answer: "Sim, o uso diário é seguro conforme orientação do produto."
    },
    {
        question: "E se eu não gostar?",
        answer: "Você tem 60 dias de garantia total para solicitar reembolso."
    }
];

export function FaqSection() {
    return (
        <section id="faq" className="py-12 md:py-20">
            <div className="container mx-auto px-4 max-w-3xl">
                <h2 className="text-3xl md:text-4xl font-bold text-center text-white mb-8 font-headline">Perguntas Frequentes</h2>
                <Accordion type="single" collapsible className="w-full space-y-4">
                    {faqs.map((faq, index) => (
                        <AccordionItem value={`item-${index}`} key={index} className="bg-card border border-primary/20 rounded-lg px-6">
                            <AccordionTrigger className="text-lg text-left hover:no-underline text-white font-semibold">
                                {faq.question}
                            </AccordionTrigger>
                            <AccordionContent className="text-base text-white/80 pb-4">
                                {faq.answer}
                            </AccordionContent>
                        </AccordionItem>
                    ))}
                </Accordion>
                <div className="mt-12 flex justify-center">
                    <div className="w-full max-w-lg">
                        <a href="/downsell" className="w-full block">
                            <Button
                              size="lg"
                              className="w-full h-16 text-lg md:text-xl font-bold uppercase text-white rounded-full bg-gradient-to-r from-[#C62828] to-[#FF3B3B] hover:scale-105 transition-transform duration-300 ease-in-out"
                            >
                              REJEITAR OFERTA EXCLUSIVA 😔
                            </Button>
                        </a>
                    </div>
                </div>
            </div>
        </section>
    )
}
