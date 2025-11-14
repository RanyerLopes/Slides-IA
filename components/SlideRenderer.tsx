import React, { useRef } from 'react';
import type { SlideData, QRCodeItem } from '../types';
import { ArrowRightIcon, QRCodeIcon } from './Icons';

interface SlideRendererProps {
  slide: SlideData;
  onImageUpload: (slideId: number, imageDataUrl: string) => void;
  onQrCodeImageUpload: (slideId: number, qrCodeIndex: number, imageDataUrl: string) => void;
}

const Card: React.FC<{
  item: { icon?: React.ElementType; title: string; text: string };
  className?: string;
}> = ({ item, className = '' }) => {
  const Icon = item.icon;
  return (
    <div className={`bg-gradient-to-br from-[#2A2A3E] to-[#1E1E2F] border border-[#4A4A5E] rounded-lg p-6 flex flex-col ${className}`}>
      {Icon && <Icon className="h-6 w-6 md:h-8 md:w-8 text-[#C77DFF] mb-4" />}
      <h3 className="text-xl md:text-2xl font-bold text-white mb-2">{item.title}</h3>
      <p className="text-base md:text-lg text-[#D1D1D1]">{item.text}</p>
    </div>
  );
};

const UploadableQrCode: React.FC<{
  item: QRCodeItem;
  onUpload: (imageDataUrl: string) => void;
}> = ({ item, onUpload }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        if (e.target?.result) {
          onUpload(e.target.result as string);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="flex flex-col items-center">
      <div className="relative group p-2 md:p-4 bg-white rounded-lg">
        {item.image ? (
          <img src={item.image} alt={item.title} className="w-24 h-24 md:w-48 md:h-48 object-cover" />
        ) : (
          <QRCodeIcon className="w-24 h-24 md:w-48 md:h-48" />
        )}
        <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity duration-300 rounded-lg">
          <button
            onClick={() => fileInputRef.current?.click()}
            className="bg-white text-black px-2 py-1 md:px-4 md:py-2 rounded-md font-semibold text-sm md:text-base hover:bg-gray-200 transition-colors"
          >
            Alterar Imagem
          </button>
        </div>
      </div>
      <p className="text-lg md:text-2xl font-semibold text-white mt-2 md:mt-4 text-center">{item.title}</p>
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileChange}
        accept="image/*"
        className="hidden"
      />
    </div>
  );
};

const SlideRenderer: React.FC<SlideRendererProps> = ({ slide, onImageUpload, onQrCodeImageUpload }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        if (e.target?.result) {
          onImageUpload(slide.id, e.target.result as string);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleUploadClick = () => {
    fileInputRef.current?.click();
  };

  const renderContent = () => {
    switch (slide.layout) {
      case 'title':
        return (
          <div className="w-full h-full flex items-center justify-center p-4 md:p-8 bg-cover bg-center" style={{ backgroundImage: `linear-gradient(rgba(26, 26, 46, 0.8), rgba(17, 15, 28, 0.8)), url(${slide.image})` }}>
            <div className="text-left max-w-4xl w-full">
              <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold leading-tight mb-4 text-[#C77DFF]">{slide.title}</h1>
              <h2 className="text-3xl sm:text-4xl md:text-5xl text-white mb-6">{slide.subtitle}</h2>
              {slide.paragraphs?.map((p, i) => (
                <p key={i} className="text-lg md:text-xl text-[#D1D1D1] max-w-2xl">{p}</p>
              ))}
            </div>
          </div>
        );
      case 'intro':
        return (
            <div className="w-full h-full flex flex-col md:flex-row items-stretch">
                <div className="w-full md:w-5/12 h-1/2 md:h-full relative group flex-shrink-0">
                    <img src={slide.image} alt="Ranyer Lopes" className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity duration-300">
                        <button
                            onClick={handleUploadClick}
                            className="bg-white text-black px-4 py-2 rounded-md font-semibold text-sm hover:bg-gray-200 transition-colors"
                        >
                            Alterar Imagem
                        </button>
                    </div>
                </div>
                <div className="w-full md:w-7/12 text-left p-6 md:p-12 flex flex-col justify-center">
                    <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-8 text-[#C77DFF]">{slide.title}</h1>
                    {slide.paragraphs?.map((p, i) => (
                        <p key={i} className="text-xl sm:text-2xl md:text-3xl text-[#D1D1D1] mb-4 max-w-xl">{p}</p>
                    ))}
                </div>
            </div>
        );
      case 'two-column':
      case 'chapter':
        return (
          <div className="w-full h-full flex items-center justify-center p-6 md:p-12">
            <div className={`grid ${slide.image ? 'md:grid-cols-2' : 'grid-cols-1'} gap-8 md:gap-12 w-full max-w-5xl`}>
              <div className="flex flex-col justify-center text-left">
                {slide.chapter && <p className="text-lg md:text-xl text-gray-400 mb-2">{slide.chapter}</p>}
                <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-4 text-[#C77DFF]">{slide.title}</h1>
                <h2 className="text-2xl md:text-3xl text-white mb-6">{slide.subtitle}</h2>
                {slide.paragraphs?.map((p, i) => (
                    <p key={i} dangerouslySetInnerHTML={{ __html: p.replace(/\*\*(.*?)\*\*/g, '<strong class="text-white">$1</strong>') }} className="text-lg md:text-xl text-[#D1D1D1] mb-4"></p>
                ))}
              </div>
              {slide.image &&
                <div className="relative group flex items-center justify-center">
                    <img src={slide.image} alt="Illustration" className="rounded-lg shadow-lg object-cover w-full h-auto max-h-[250px] md:max-h-[400px] border border-[#4A4A5E]" />
                    <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity duration-300 rounded-lg">
                        <button
                            onClick={handleUploadClick}
                            className="bg-white text-black px-4 py-2 rounded-md font-semibold text-sm hover:bg-gray-200 transition-colors"
                        >
                            Alterar Imagem
                        </button>
                    </div>
                </div>
              }
            </div>
          </div>
        );
      case 'three-column':
         return (
          <div className="w-full h-full flex flex-col justify-center p-6 md:p-12 text-center">
            {slide.chapter && <p className="text-lg md:text-xl text-gray-400 mb-2">{slide.chapter}</p>}
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-4 text-[#C77DFF]">{slide.title}</h1>
            <p className="text-xl md:text-2xl text-white max-w-4xl mx-auto mb-10">{slide.subtitle}</p>
            <div className="grid md:grid-cols-3 gap-4 md:gap-8 w-full max-w-6xl mx-auto">
              {slide.cards?.map((item, i) => <Card key={i} item={item} />)}
            </div>
          </div>
        );
      case 'list-image':
      case 'bullet-image':
        return (
          <div className="w-full h-full flex items-center justify-center p-6 md:p-12">
            <div className="grid md:grid-cols-2 gap-8 md:gap-12 w-full max-w-5xl">
              <div className="flex flex-col justify-center text-left">
                <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-4 text-[#C77DFF]">{slide.title}</h1>
                {slide.paragraphs?.map((p, i) => <p key={i} className="text-xl md:text-2xl text-[#D1D1D1] mb-6">{p}</p>)}
                <ul className="space-y-4 md:space-y-6">
                  {slide.bullets?.map((item, i) => (
                    <li key={i} className="flex items-start">
                       <ArrowRightIcon className="h-5 w-5 md:h-6 md:w-6 text-[#C77DFF] mr-4 mt-1 flex-shrink-0" />
                       <div>
                         {item.title && <h3 className="text-xl md:text-2xl font-bold text-white">{item.title}</h3>}
                         <p className="text-lg md:text-xl text-[#D1D1D1]">{item.text}</p>
                       </div>
                    </li>
                  ))}
                </ul>
              </div>
              {slide.image &&
                <div className="relative group flex items-center justify-center">
                    <img src={slide.image} alt="Illustration" className="rounded-lg shadow-lg object-cover w-full h-auto max-h-[250px] md:max-h-[450px] border border-[#4A4A5E]" />
                    <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity duration-300 rounded-lg">
                        <button
                            onClick={handleUploadClick}
                            className="bg-white text-black px-4 py-2 rounded-md font-semibold text-sm hover:bg-gray-200 transition-colors"
                        >
                            Alterar Imagem
                        </button>
                    </div>
                </div>
              }
            </div>
          </div>
        );
      case 'flow-diagram':
        return (
          <div className="w-full h-full flex flex-col justify-center items-center text-center p-6 md:p-12">
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-10 text-[#C77DFF]">{slide.title}</h1>
            <div className="flex flex-col md:flex-row items-center justify-center gap-4 md:gap-0 w-full max-w-4xl">
              {slide.cards?.map((item, i) => {
                const Icon = item.icon;
                return (
                  <React.Fragment key={i}>
                    <div className="flex flex-col items-center">
                      <div className="w-24 h-24 md:w-40 md:h-40 bg-[#2A2A3E] rounded-full flex items-center justify-center border-4 border-[#C77DFF]">
                        {Icon && <Icon className="h-12 w-12 md:h-16 md:w-16 text-[#C77DFF]" />}
                      </div>
                      <p className="mt-4 text-lg md:text-2xl font-semibold text-white text-center">{item.title}</p>
                    </div>
                    {i < slide.cards.length - 1 && (
                      <div className="w-1 h-16 bg-[#C77DFF] md:w-24 md:h-2 mx-4 my-4 md:my-0 relative">
                        <div className="absolute right-[-6px] top-1/2 -translate-y-1/2 border-solid border-l-[#C77DFF] border-l-8 border-y-transparent border-y-[8px] border-r-0 transform-none md:top-auto md:right-[-8px] md:left-auto md:top-1/2 md:-translate-y-1/2 hidden md:block"></div>
                        <div className="absolute bottom-[-8px] left-1/2 -translate-x-1/2 border-solid border-t-[#C77DFF] border-t-8 border-x-transparent border-x-[8px] border-b-0 md:hidden"></div>
                      </div>
                    )}
                  </React.Fragment>
                );
              })}
            </div>
            {slide.paragraphs?.map((p, i) => <p key={i} className="text-lg md:text-xl text-[#D1D1D1] mt-12 max-w-3xl">{p}</p>)}
          </div>
        );
      case 'call-to-action':
        return (
            <div className="w-full h-full flex flex-col justify-center p-6 md:p-12 text-center">
                <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-4 text-[#C77DFF]">{slide.title}</h1>
                <p className="text-2xl md:text-4xl text-white max-w-4xl mx-auto mb-12">{slide.subtitle}</p>
                <div className="grid md:grid-cols-3 gap-4 md:gap-8 w-full max-w-6xl mx-auto">
                    {slide.cards?.map((item, i) => <Card key={i} item={item} className="text-left"/>)}
                </div>
            </div>
        );
      case 'next-steps':
        return (
          <div className="w-full h-full flex items-center justify-center p-6 md:p-12">
            <div className="grid md:grid-cols-2 gap-8 md:gap-12 w-full max-w-5xl">
              <div className="flex flex-col justify-center text-left">
                <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-4 text-[#C77DFF]">{slide.title}</h1>
                <h2 className="text-3xl md:text-4xl text-white mb-6">{slide.subtitle}</h2>
                <div className="bg-gradient-to-br from-[#2A2A3E] to-[#1E1E2F] border border-[#4A4A5E] rounded-lg p-6 mb-8">
                    <p className="text-lg md:text-xl text-[#D1D1D1]">{slide.paragraphs[0]}</p>
                </div>
                <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">Foco:</h3>
                <ul className="space-y-4">
                  {slide.bullets?.map((item, i) => (
                    <li key={i} className="text-lg md:text-xl">
                      <span className="font-bold text-white">{item.title}</span> <span className="text-[#D1D1D1]">{item.text}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="relative group flex items-center justify-center">
                <img src={slide.image} alt="Thank You" className="rounded-lg shadow-lg border border-[#4A4A5E]" />
                 <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity duration-300 rounded-lg">
                    <button
                        onClick={handleUploadClick}
                        className="bg-white text-black px-4 py-2 rounded-md font-semibold text-sm hover:bg-gray-200 transition-colors"
                    >
                        Alterar Imagem
                    </button>
                </div>
              </div>
            </div>
          </div>
        );
      case 'final':
        return (
          <div className="w-full h-full flex flex-col justify-center items-center text-center p-6 md:p-12">
            <h1 className="text-5xl sm:text-6xl md:text-7xl font-bold mb-6 text-[#C77DFF]">{slide.title}</h1>
            <h2 className="text-3xl md:text-4xl text-white max-w-3xl">{slide.subtitle}</h2>
          </div>
        );
      case 'contact':
        return (
          <div className="w-full h-full flex flex-col justify-center items-center text-center p-6 md:p-12">
            <h1 className="text-5xl sm:text-6xl md:text-7xl font-bold mb-12 text-[#C77DFF]">{slide.title}</h1>
            <div className="flex flex-col md:flex-row gap-8 md:gap-12">
              {slide.qrCodes?.map((item, i) => (
                <UploadableQrCode
                  key={i}
                  item={item}
                  onUpload={(imageDataUrl) => onQrCodeImageUpload(slide.id, i, imageDataUrl)}
                />
              ))}
            </div>
          </div>
        );
      default:
        return <div>Layout not found</div>;
    }
  };

  return (
    <div className="w-full h-full">
        {renderContent()}
        <input
            type="file"
            ref={fileInputRef}
            onChange={handleFileChange}
            accept="image/*"
            className="hidden"
        />
    </div>
  );
};

export default SlideRenderer;
