import { PlayCircle } from 'lucide-react';

export function VideoSection() {
  return (
    <section id="video" className="-mt-16 md:-mt-20 relative z-10">
      <div className="container mx-auto px-4 flex justify-center">
        <div 
          className="relative w-full max-w-[320px] mx-auto rounded-2xl overflow-hidden border-2 border-primary/30 shadow-2xl shadow-primary/50 bg-black animate-fade-in-up"
          style={{ 
            aspectRatio: '9 / 16',
            animationDelay: '0.8s'
           }}
        >
          <iframe
            className="absolute inset-0 w-full h-full"
            src="https://www.youtube.com/embed/IfmhwlMzocY?autoplay=0&rel=0&showinfo=0"
            title="Apresentação DreamDrop"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
          ></iframe>
        </div>
      </div>
    </section>
  );
}
