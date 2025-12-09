import React from 'react';
import {
  BarChart, Bar, LineChart, Line, ScatterChart, Scatter, AreaChart, Area,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, ZAxis
} from 'recharts';
import { AnalysisResult } from '../types';
import { CHART_COLORS } from '../constants';

interface ChartPreviewProps {
  result: AnalysisResult;
}

const ChartPreview: React.FC<ChartPreviewProps> = ({ result }) => {
  const { chartData, visualizationConfig } = result;
  const { type, xKey, yKey, xLabel, yLabel } = visualizationConfig;

  // Common props for charts
  const commonAxisProps = {
    tick: { fontSize: 12, fill: '#64748b' },
    axisLine: { stroke: '#cbd5e1' },
    tickLine: { stroke: '#cbd5e1' },
  };

  const renderChart = () => {
    switch (type) {
      case 'bar':
        return (
          <BarChart data={chartData} margin={{ top: 20, right: 30, left: 20, bottom: 20 }}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
            <XAxis dataKey="label" label={{ value: xLabel || xKey, position: 'bottom', offset: 0 }} {...commonAxisProps} />
            <YAxis label={{ value: yLabel || yKey, angle: -90, position: 'insideLeft' }} {...commonAxisProps} />
            <Tooltip 
              contentStyle={{ backgroundColor: '#fff', borderRadius: '8px', border: '1px solid #e2e8f0', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
            />
            <Legend verticalAlign="top" height={36}/>
            <Bar dataKey="value" name={yLabel || yKey} fill={CHART_COLORS[0]} radius={[4, 4, 0, 0]} />
            {result.visualizationConfig.seriesKeys?.map((key, idx) => (
              <Bar key={key} dataKey={key} fill={CHART_COLORS[idx % CHART_COLORS.length]} stackId="a" />
            ))}
          </BarChart>
        );

      case 'line':
        return (
          <LineChart data={chartData} margin={{ top: 20, right: 30, left: 20, bottom: 20 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
            <XAxis dataKey="label" label={{ value: xLabel || xKey, position: 'bottom', offset: 0 }} {...commonAxisProps} />
            <YAxis label={{ value: yLabel || yKey, angle: -90, position: 'insideLeft' }} {...commonAxisProps} />
            <Tooltip 
              contentStyle={{ backgroundColor: '#fff', borderRadius: '8px', border: '1px solid #e2e8f0' }}
            />
            <Legend verticalAlign="top" height={36}/>
            <Line type="monotone" dataKey="value" name={yLabel || yKey} stroke={CHART_COLORS[0]} strokeWidth={2} dot={{ r: 4 }} activeDot={{ r: 6 }} />
             {result.visualizationConfig.seriesKeys?.map((key, idx) => (
              <Line key={key} type="monotone" dataKey={key} stroke={CHART_COLORS[idx % CHART_COLORS.length]} />
            ))}
          </LineChart>
        );

      case 'area':
        return (
          <AreaChart data={chartData} margin={{ top: 20, right: 30, left: 20, bottom: 20 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
            <XAxis dataKey="label" label={{ value: xLabel || xKey, position: 'bottom', offset: 0 }} {...commonAxisProps} />
            <YAxis label={{ value: yLabel || yKey, angle: -90, position: 'insideLeft' }} {...commonAxisProps} />
            <Tooltip 
              contentStyle={{ backgroundColor: '#fff', borderRadius: '8px', border: '1px solid #e2e8f0' }}
            />
            <Area type="monotone" dataKey="value" name={yLabel || yKey} stroke={CHART_COLORS[0]} fill={CHART_COLORS[0]} fillOpacity={0.3} />
          </AreaChart>
        );

      case 'scatter':
      default:
        return (
          <ScatterChart margin={{ top: 20, right: 30, left: 20, bottom: 20 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
            <XAxis dataKey="label" name={xLabel || xKey} type="number" {...commonAxisProps} label={{ value: xLabel || xKey, position: 'bottom', offset: 0 }} />
            <YAxis dataKey="value" name={yLabel || yKey} type="number" {...commonAxisProps} label={{ value: yLabel || yKey, angle: -90, position: 'insideLeft' }} />
            <ZAxis type="number" dataKey="zValue" range={[60, 400]} name="Boyut" />
            <Tooltip 
              cursor={{ strokeDasharray: '3 3' }} 
              contentStyle={{ backgroundColor: '#fff', borderRadius: '8px', border: '1px solid #e2e8f0' }}
            />
            <Scatter name={yLabel || yKey} data={chartData} fill={CHART_COLORS[0]} />
          </ScatterChart>
        );
    }
  };

  return (
    <div className="w-full h-80 md:h-96">
      <ResponsiveContainer width="100%" height="100%">
        {renderChart()}
      </ResponsiveContainer>
    </div>
  );
};

export default ChartPreview;
