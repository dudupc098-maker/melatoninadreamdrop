import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export function VideoSection() {
  const videoPlaceholder = PlaceHolderImages.find(img => img.id === 'video-placeholder');

  return (
    <section id="video" className="py-12 md:py-16">
      <div className="container mx-auto px-4 flex justify-center">
        <div className="w-full max-w-md rounded-lg overflow-hidden shadow-2xl shadow-primary/20 opacity-0 animate-fade-in" style={{animationDelay: '0.5s'}}>
          {videoPlaceholder ? (
             <Image
                src={videoPlaceholder.imageUrl}
                alt="Vídeo sobre Melaton Gummies"
                width={400}
                height={700}
                className="w-full h-auto"
                data-ai-hint={videoPlaceholder.imageHint}
              />
          ) : (
            <div className="aspect-[9/16] bg-muted flex items-center justify-center">
              <p className="text-muted-foreground">Seu vídeo aqui</p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
