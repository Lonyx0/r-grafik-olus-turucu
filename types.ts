export enum ChartType {
  BAR = 'Bar chart (Sütun)',
  STACKED_BAR = 'Stacked bar chart (Yığılmış Sütun)',
  BOXPLOT = 'Boxplot (Kutu Grafiği)',
  HISTOGRAM = 'Histogram',
  DENSITY = 'Density plot (Yoğunluk)',
  SCATTER = 'Scatter plot (Dağılım)',
  LINE = 'Line chart (Zaman Serisi/Çizgi)',
  HEATMAP = 'Heatmap (Isı Haritası)',
  VIOLIN = 'Violin plot (Keman Grafiği)',
  RIDGELINE = 'Ridgeline plot',
}

export interface ChartDataPoint {
  [key: string]: string | number;
}

export interface AnalysisResult {
  rCode: string;
  explanation: string;
  chartData: ChartDataPoint[];
  visualizationConfig: {
    type: 'bar' | 'line' | 'scatter' | 'area';
    xKey: string;
    yKey: string;
    seriesKeys?: string[]; // For stacked or multiple lines
    xLabel?: string;
    yLabel?: string;
  };
}

export interface CsvFile {
  name: string;
  content: string; // We will only store the first N lines for context to save memory/tokens
  preview: string[][];
  headers: string[];
}
