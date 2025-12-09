import React from 'react';
import { ChartType } from '../types';
import { CHART_TYPES } from '../constants';

interface ChartSelectorProps {
  selectedChart: ChartType | null;
  onSelect: (chart: ChartType) => void;
  disabled: boolean;
}

const ChartSelector: React.FC<ChartSelectorProps> = ({ selectedChart, onSelect, disabled }) => {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3">
      {CHART_TYPES.map((type) => (
        <button
          key={type}
          onClick={() => onSelect(type)}
          disabled={disabled}
          className={`
            p-3 text-sm font-medium rounded-lg transition-all shadow-sm border
            flex flex-col items-center justify-center text-center h-24
            ${selectedChart === type 
              ? 'bg-blue-600 text-white border-blue-700 shadow-md ring-2 ring-blue-300' 
              : 'bg-white text-slate-700 border-slate-200 hover:border-blue-400 hover:bg-blue-50'
            }
            ${disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}
          `}
        >
          {type}
        </button>
      ))}
    </div>
  );
};

export default ChartSelector;
