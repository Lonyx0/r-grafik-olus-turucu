import React, { useState } from 'react';
import FileUpload from './components/FileUpload';
import ChartSelector from './components/ChartSelector';
import ChartPreview from './components/ChartPreview';
import { CsvFile, ChartType, AnalysisResult } from './types';
import { generateRCodeAndPreview } from './services/geminiService';

const App: React.FC = () => {
  const [csvFile, setCsvFile] = useState<CsvFile | null>(null);
  const [selectedChart, setSelectedChart] = useState<ChartType | null>(null);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleFileLoaded = (file: CsvFile) => {
    setCsvFile(file);
    setSelectedChart(null);
    setResult(null);
    setError(null);
  };

  const handleChartSelect = async (type: ChartType) => {
    if (!csvFile) return;
    
    setSelectedChart(type);
    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const analysis = await generateRCodeAndPreview(csvFile.content, csvFile.headers, type);
      setResult(analysis);
    } catch (err: any) {
      setError(err.message || 'Bir hata oluştu.');
      setSelectedChart(null);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 pb-20">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-slate-200 sticky top-0 z-10">
        <div className="max-w-5xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-blue-600 p-2 rounded-lg">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
              </svg>
            </div>
            <h1 className="text-xl font-bold bg-gradient-to-r from-blue-700 to-indigo-600 bg-clip-text text-transparent">
              R-Grafik Oluşturucu
            </h1>
          </div>
          <div className="text-xs text-slate-500 font-medium hidden sm:block">
            Gemini 2.5 Flash ile güçlendirildi
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 py-8 space-y-8">
        
        {/* Step 1: File Upload */}
        <section className="space-y-4">
          <div className="flex items-center gap-2 mb-2">
            <span className="flex items-center justify-center w-6 h-6 rounded-full bg-slate-200 text-slate-700 text-xs font-bold">1</span>
            <h2 className="text-lg font-semibold text-slate-800">Veri Seti Yükle</h2>
          </div>
          <FileUpload onFileLoaded={handleFileLoaded} />
          {csvFile && (
            <div className="bg-green-50 border border-green-200 rounded-md p-3 flex items-start gap-3">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-green-600 mt-0.5" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              <div>
                <p className="text-sm font-medium text-green-800">Dosya başarıyla yüklendi: {csvFile.name}</p>
                <p className="text-xs text-green-700 mt-1">Sütunlar: {csvFile.headers.join(', ')}</p>
              </div>
            </div>
          )}
        </section>

        {/* Step 2: Chart Selection */}
        <section className={`space-y-4 transition-opacity duration-300 ${!csvFile ? 'opacity-50 pointer-events-none' : 'opacity-100'}`}>
          <div className="flex items-center gap-2 mb-2">
             <span className="flex items-center justify-center w-6 h-6 rounded-full bg-slate-200 text-slate-700 text-xs font-bold">2</span>
            <h2 className="text-lg font-semibold text-slate-800">Grafik Türü Seç</h2>
          </div>
          <ChartSelector 
            selectedChart={selectedChart} 
            onSelect={handleChartSelect} 
            disabled={!csvFile || loading} 
          />
        </section>

        {/* Loading State */}
        {loading && (
          <div className="flex flex-col items-center justify-center py-12 space-y-4">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
            <p className="text-slate-600 animate-pulse">R kodu oluşturuluyor ve veri analiz ediliyor...</p>
          </div>
        )}

        {/* Error State */}
        {error && (
          <div className="bg-red-50 border-l-4 border-red-500 p-4 rounded-r-md">
            <div className="flex">
              <div className="flex-shrink-0">
                <svg className="h-5 w-5 text-red-400" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                </svg>
              </div>
              <div className="ml-3">
                <p className="text-sm text-red-700">{error}</p>
              </div>
            </div>
          </div>
        )}

        {/* Step 3: Result */}
        {result && !loading && (
          <section className="grid md:grid-cols-2 gap-8 animate-fade-in">
            {/* Left: Code & Explanation */}
            <div className="space-y-6">
               <div className="flex items-center gap-2 mb-2">
                <span className="flex items-center justify-center w-6 h-6 rounded-full bg-slate-200 text-slate-700 text-xs font-bold">3</span>
                <h2 className="text-lg font-semibold text-slate-800">Oluşturulan R Kodu</h2>
              </div>
              
              <div className="bg-slate-900 rounded-lg overflow-hidden shadow-lg border border-slate-700">
                <div className="bg-slate-800 px-4 py-2 flex items-center justify-between border-b border-slate-700">
                  <span className="text-xs text-slate-300 font-mono">script.R</span>
                  <button 
                    onClick={() => navigator.clipboard.writeText(result.rCode)}
                    className="text-xs text-blue-300 hover:text-white transition-colors"
                  >
                    Kopyala
                  </button>
                </div>
                <pre className="p-4 text-sm text-slate-300 font-mono overflow-x-auto whitespace-pre-wrap">
                  <code>{result.rCode}</code>
                </pre>
              </div>

              <div className="bg-white p-6 rounded-lg shadow-sm border border-slate-200">
                <h3 className="font-semibold text-slate-800 mb-2">Açıklama</h3>
                <p className="text-slate-600 leading-relaxed text-sm">
                  {result.explanation}
                </p>
              </div>
            </div>

            {/* Right: Web Preview */}
            <div className="space-y-6">
              <div className="flex items-center gap-2 mb-2">
                 <span className="flex items-center justify-center w-6 h-6 rounded-full bg-slate-200 text-slate-700 text-xs font-bold">4</span>
                <h2 className="text-lg font-semibold text-slate-800">Web Önizleme</h2>
              </div>
              
              <div className="bg-white p-4 rounded-lg shadow-lg border border-slate-200">
                <div className="mb-4">
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                    {csvFile?.name}
                  </span>
                  <span className="ml-2 inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
                    {selectedChart}
                  </span>
                </div>
                <ChartPreview result={result} />
                <p className="mt-4 text-xs text-slate-400 text-center italic">
                  * Bu grafik, web tarayıcısında hızlı görüntüleme için oluşturulmuş basitleştirilmiş bir önizlemedir. 
                  Kesin ve yayın kalitesindeki çıktı için sağlanan R kodunu kullanın.
                </p>
              </div>
            </div>
          </section>
        )}
      </main>
    </div>
  );
};

export default App;
