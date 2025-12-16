import React, { useState, useEffect, useCallback } from 'react';
import { ChevronLeft, ChevronRight, Maximize2, Minimize2, Printer } from 'lucide-react';
import SlideLayout from './SlideLayout';
import { 
  TitleSlide, 
  LandingSlide,
  TwoColumnSlide, 
  BulletListSlide, 
  GridCardsSlide, 
  TimelineSlide, 
  TableSlide,
  ClosingSlide,
  AppShowcaseSlide,
  DashboardShowcaseSlide
} from './slides/ContentSlides';
import { SLIDES } from '../constants';
import { SlideType, SlideData } from '../types';

const PresentationDeck: React.FC = () => {
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const totalSlides = SLIDES.length;

  const nextSlide = useCallback(() => {
    setCurrentSlideIndex((prev) => (prev < totalSlides - 1 ? prev + 1 : prev));
  }, [totalSlides]);

  const prevSlide = useCallback(() => {
    setCurrentSlideIndex((prev) => (prev > 0 ? prev - 1 : prev));
  }, []);

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen();
      setIsFullscreen(true);
    } else {
      if (document.exitFullscreen) {
        document.exitFullscreen();
        setIsFullscreen(false);
      }
    }
  };

  const handlePrint = () => {
    window.print();
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === 'Space') {
        nextSlide();
      } else if (e.key === 'ArrowLeft') {
        prevSlide();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [nextSlide, prevSlide]);

  const renderContent = (slide: SlideData, index: number) => {
    switch (slide.type) {
      case SlideType.LANDING:
         return <LandingSlide data={slide} />;
      case SlideType.TITLE:
        return <TitleSlide data={slide} />;
      case SlideType.TWO_COLUMN:
        return <TwoColumnSlide data={slide} />;
      case SlideType.BULLET_LIST:
        return <BulletListSlide data={slide} />;
      case SlideType.GRID_CARDS:
        return <GridCardsSlide data={slide} />;
      case SlideType.TIMELINE:
        return <TimelineSlide data={slide} />;
      case SlideType.TABLE:
        return <TableSlide data={slide} />;
      case SlideType.APP_SHOWCASE:
        return <AppShowcaseSlide data={slide} />;
      case SlideType.DASHBOARD_SHOWCASE:
        return <DashboardShowcaseSlide data={slide} />;
      case SlideType.CLOSING:
        return <ClosingSlide data={slide} />;
      default:
        return <div className="p-4">Slide type not supported</div>;
    }
  };

  return (
    <div className="w-screen h-screen bg-slate-900 flex flex-col items-center justify-center overflow-hidden print:overflow-visible print:bg-white print:block print:h-auto">
      
      {/* 
        RENDER ALL SLIDES LOOP
        Logic: 
        - For Screen: Hide all except currentSlideIndex.
        - For Print: Show ALL slides, force them to take full page, hide container styles.
      */}
      {SLIDES.map((slide, index) => (
        <div 
          key={slide.id}
          className={`
            /* Base Transition & Layout */
            transition-opacity duration-500 ease-in-out
            
            /* Screen Mode Visibility */
            ${index === currentSlideIndex ? 'block opacity-100 relative z-10' : 'hidden opacity-0 absolute z-0'}
            
            /* Screen Mode Container Styling (The Laptop View) */
            shadow-2xl rounded-xl overflow-hidden bg-white w-full max-w-[95vw] aspect-video max-h-[95vh]

            /* Print Mode Overrides */
            print:opacity-100 print:block print:static print:shadow-none print:rounded-none 
            print:w-full print:h-screen print:max-w-none print:max-h-none print:aspect-auto 
            print-slide print-reset
          `}
        >
          {slide.type === SlideType.TITLE || slide.type === SlideType.LANDING ? (
             <div className="h-full w-full">
                 {renderContent(slide, index)}
             </div>
          ) : (
            <SlideLayout 
              title={slide.title || ''} 
              subtitle={slide.subtitle}
              icon={slide.icon}
              pageNumber={index + 1}
              totalPages={totalSlides}
            >
              {renderContent(slide, index)}
            </SlideLayout>
          )}
        </div>
      ))}

      {/* Navigation Controls - Hidden during Print */}
      <div className="no-print fixed bottom-4 left-1/2 transform -translate-x-1/2 bg-[#002060]/90 backdrop-blur text-white px-4 py-2 rounded-full shadow-2xl flex items-center gap-4 z-50 border border-slate-700 opacity-0 hover:opacity-100 transition-opacity duration-300">
        <button 
          onClick={prevSlide}
          disabled={currentSlideIndex === 0}
          className="p-1.5 hover:bg-white/10 rounded-full disabled:opacity-30 disabled:hover:bg-transparent transition-colors"
        >
          <ChevronLeft size={20} />
        </button>
        
        <span className="font-mono text-xs tracking-widest text-[#FFC107]">
          {String(currentSlideIndex + 1).padStart(2, '0')} / {String(totalSlides).padStart(2, '0')}
        </span>

        <button 
          onClick={nextSlide}
          disabled={currentSlideIndex === totalSlides - 1}
          className="p-1.5 hover:bg-white/10 rounded-full disabled:opacity-30 disabled:hover:bg-transparent transition-colors"
        >
          <ChevronRight size={20} />
        </button>

        <div className="w-px h-4 bg-white/20 mx-1"></div>

        <button 
          onClick={handlePrint}
          className="p-1.5 hover:bg-white/10 rounded-full text-blue-200 hover:text-white transition-colors"
          title="Print to PDF"
        >
          <Printer size={16} />
        </button>

        <button 
          onClick={toggleFullscreen}
          className="p-1.5 hover:bg-white/10 rounded-full text-blue-200 hover:text-white transition-colors"
          title="Toggle Fullscreen"
        >
          {isFullscreen ? <Minimize2 size={16} /> : <Maximize2 size={16} />}
        </button>
      </div>
    </div>
  );
};

export default PresentationDeck;