import React, { useState, useEffect, useCallback, useRef } from 'react';
import { SLIDES } from './constants';
import SlideRenderer from './components/SlideRenderer';
import Navigation from './components/Navigation';
import type { SlideData } from './types';
import { EnterFullscreenIcon, ExitFullscreenIcon } from './components/Icons';

const App: React.FC = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [slides, setSlides] = useState<SlideData[]>(SLIDES);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const slideContainerRef = useRef<HTMLDivElement>(null);

  const goToNextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev < slides.length - 1 ? prev + 1 : prev));
  }, [slides.length]);

  const goToPrevSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev > 0 ? prev - 1 : prev));
  }, []);

  const handleImageUpload = useCallback((slideId: number, imageDataUrl: string) => {
    setSlides(prevSlides =>
      prevSlides.map(slide =>
        slide.id === slideId ? { ...slide, image: imageDataUrl } : slide
      )
    );
  }, []);

  const handleQrCodeImageUpload = useCallback((slideId: number, qrCodeIndex: number, imageDataUrl:string) => {
    setSlides(prevSlides =>
      prevSlides.map(slide => {
        if (slide.id === slideId && slide.qrCodes) {
          const newQrCodes = [...slide.qrCodes];
          newQrCodes[qrCodeIndex] = { ...newQrCodes[qrCodeIndex], image: imageDataUrl };
          return { ...slide, qrCodes: newQrCodes };
        }
        return slide;
      })
    );
  }, []);

  const toggleFullscreen = useCallback(() => {
    if (!slideContainerRef.current) return;

    if (!document.fullscreenElement) {
      slideContainerRef.current.requestFullscreen().catch(err => {
        alert(`Error attempting to enable full-screen mode: ${err.message} (${err.name})`);
      });
    } else {
      document.exitFullscreen();
    }
  }, []);

  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };

    document.addEventListener('fullscreenchange', handleFullscreenChange);
    return () => document.removeEventListener('fullscreenchange', handleFullscreenChange);
  }, []);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'ArrowRight') {
        goToNextSlide();
      } else if (event.key === 'ArrowLeft') {
        goToPrevSlide();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [goToNextSlide, goToPrevSlide]);

  return (
    <main className="bg-[#10101D] text-[#D1D1D1] min-h-screen flex flex-col items-center justify-center p-4 overflow-hidden relative font-sans">
      <div ref={slideContainerRef} className={`w-full max-w-6xl aspect-[16/9] relative shadow-2xl rounded-lg overflow-hidden flex items-center justify-center bg-gradient-to-br from-[#1A1A2E] to-[#110F1C] ${isFullscreen ? 'is-fullscreen' : ''}`}>
        <div key={currentSlide} className="w-full h-full animate-fade-in">
          <SlideRenderer
            slide={slides[currentSlide]}
            onImageUpload={handleImageUpload}
            onQrCodeImageUpload={handleQrCodeImageUpload}
          />
        </div>
         <button
          onClick={toggleFullscreen}
          className="absolute bottom-4 right-4 z-20 p-2 rounded-full bg-[#1A1A2E]/50 text-white hover:bg-[#4A4A5E]/80 transition-colors backdrop-blur-sm"
          aria-label={isFullscreen ? 'Exit fullscreen' : 'Enter fullscreen'}
        >
          {isFullscreen ? <ExitFullscreenIcon className="w-5 h-5" /> : <EnterFullscreenIcon className="w-5 h-5" />}
        </button>
      </div>
      <Navigation
        current={currentSlide}
        total={slides.length}
        onNext={goToNextSlide}
        onPrev={goToPrevSlide}
      />
      <style>{`
        @keyframes fade-in {
          from { opacity: 0; transform: scale(0.98); }
          to { opacity: 1; transform: scale(1); }
        }
        .animate-fade-in {
          animation: fade-in 0.5s ease-in-out;
        }
        .aspect-\\[16\\/9\\]:fullscreen {
          max-width: none;
          width: 100vw;
          height: 100vh;
          border-radius: 0;
        }
        
        /* Fullscreen Scaling Styles */
        .is-fullscreen h1 { font-size: 6.5vmin !important; line-height: 1.1 !important; }
        .is-fullscreen h2 { font-size: 4vmin !important; line-height: 1.2 !important;}
        .is-fullscreen h3 { font-size: 3vmin !important; }
        .is-fullscreen p, .is-fullscreen li, .is-fullscreen span { font-size: 2.5vmin !important; }
        .is-fullscreen .text-xs { font-size: 1.5vmin !important; }
        .is-fullscreen .text-sm { font-size: 2vmin !important; }

        .is-fullscreen > div > div {
            padding: 5vmin !important;
        }
        
        .is-fullscreen .grid {
            gap: 2.5vmin !important;
        }
        
        .is-fullscreen [class*="mb-"] { margin-bottom: 1.5vmin !important; }
        .is-fullscreen .mb-6 { margin-bottom: 2.5vmin !important; }
        .is-fullscreen .mb-8 { margin-bottom: 3.5vmin !important; }
        .is-fullscreen .mb-10 { margin-bottom: 4.5vmin !important; }
        .is-fullscreen .mb-12 { margin-bottom: 5.5vmin !important; }
        
        .is-fullscreen .p-6 { padding: 3vmin !important; }

        .is-fullscreen .flow-diagram-slide .w-24, .is-fullscreen .flow-diagram-slide .h-24 { width: 10vmin !important; height: 10vmin !important; }
        .is-fullscreen .flow-diagram-slide .w-40, .is-fullscreen .flow-diagram-slide .h-40 { width: 14vmin !important; height: 14vmin !important; }
        .is-fullscreen .flow-diagram-slide .h-12, .is-fullscreen .flow-diagram-slide .w-12 { width: 6vmin !important; height: 6vmin !important; }
        .is-fullscreen .flow-diagram-slide .h-16, .is-fullscreen .flow-diagram-slide .w-16 { width: 8vmin !important; height: 8vmin !important; }

        .is-fullscreen .contact-slide .w-24, .is-fullscreen .contact-slide .h-24 { width: 12vmin !important; height: 12vmin !important; }
        .is-fullscreen .contact-slide .w-48, .is-fullscreen .contact-slide .h-48 { width: 20vmin !important; height: 20vmin !important; }

        .is-fullscreen .intro-slide p { font-size: 3vmin !important; }
      `}</style>
    </main>
  );
};

export default App;
