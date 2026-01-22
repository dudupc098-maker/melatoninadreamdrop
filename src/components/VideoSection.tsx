import { PlayCircle } from 'lucide-react';

export function VideoSection() {
  return (
    <section id="video" className="-mt-16 md:-mt-20 relative z-10">
      <div className="container mx-auto px-4 flex justify-center">
        <div 
          className="relative w-full max-w-[320px] mx-auto rounded-2xl overflow-hidden border-2 border-primary/30 shadow-2xl shadow-primary/50 bg-card animate-fade-in-up"
          style={{ 
            aspectRatio: '9 / 16',
            animationDelay: '0.8s'
           }}
        >
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center text-white p-4">
              <PlayCircle className="h-16 w-16 text-primary mx-auto opacity-70 transition-transform hover:scale-110" />
              <p className="mt-4 font-semibold text-lg">Assista ao vídeo</p>
              <p className="text-sm text-muted-foreground">(1080x1920px)</p>
            </div>
          </div>
          {/* 
            You can replace the placeholder above with your video element. For example:
            <video
              controls
              className="w-full h-full object-cover"
              poster="https://picsum.photos/seed/sleep/320/569"
            >
              <source src="/your-video.mp4" type="video/mp4" />
              Your browser does not support the video tag.
            </video>
          */}
        </div>
      </div>
    </section>
  );
}
