import React from 'react';

interface NavigationProps {
  current: number;
  total: number;
  onPrev: () => void;
  onNext: () => void;
}

const Navigation: React.FC<NavigationProps> = ({ current, total, onPrev, onNext }) => {
  return (
    <div className="w-full max-w-6xl mt-4">
      <div className="flex justify-between items-center bg-[#2A2A3E] rounded-lg p-2">
        <button
          onClick={onPrev}
          disabled={current === 0}
          className="px-4 py-2 rounded-md bg-[#1E1E2F] hover:bg-[#4A4A5E] disabled:bg-[#1A1A2E] disabled:text-[#4A4A5E] disabled:cursor-not-allowed transition-colors"
        >
          Anterior
        </button>
        <div className="text-[#D1D1D1]">
          {current + 1} / {total}
        </div>
        <button
          onClick={onNext}
          disabled={current === total - 1}
          className="px-4 py-2 rounded-md bg-[#1E1E2F] hover:bg-[#4A4A5E] disabled:bg-[#1A1A2E] disabled:text-[#4A4A5E] disabled:cursor-not-allowed transition-colors"
        >
          Próximo
        </button>
      </div>
      <div className="w-full bg-[#4A4A5E] rounded-full h-1 mt-2">
        <div
          className="bg-[#C77DFF] h-1 rounded-full transition-all duration-300 ease-out"
          style={{ width: `${((current + 1) / total) * 100}%` }}
        ></div>
      </div>
    </div>
  );
};

export default Navigation;