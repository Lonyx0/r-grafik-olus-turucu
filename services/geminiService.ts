import { GoogleGenAI, Type, Schema } from "@google/genai";
import { AnalysisResult, ChartType } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const analysisSchema: Schema = {
  type: Type.OBJECT,
  properties: {
    rCode: {
      type: Type.STRING,
      description: "The complete, executable R code using ggplot2 to generate the requested chart. Assume the data is in a variable named 'df'.",
    },
    explanation: {
      type: Type.STRING,
      description: "A brief explanation of the chart and the R code in Turkish.",
    },
    chartData: {
      type: Type.ARRAY,
      description: "A simplified dataset optimized for visualization in a web frontend (JSON format). Max 50 data points.",
      items: {
        type: Type.OBJECT,
        properties: {
          // Allowing dynamic keys technically, but Schema needs structure. 
          // We will use a generic structure and ask model to map it.
          // However, for strict schema, we'll ask for specific keys or use a flexible approach.
          // Since the keys depend on the CSV, we'll use a slightly looser schema description in the prompt
          // but strict here for the container.
          label: { type: Type.STRING }, 
          value: { type: Type.NUMBER },
          category: { type: Type.STRING, nullable: true },
          zValue: { type: Type.NUMBER, nullable: true }
        }
      }
    },
    visualizationConfig: {
      type: Type.OBJECT,
      properties: {
        type: { type: Type.STRING, enum: ["bar", "line", "scatter", "area"] },
        xKey: { type: Type.STRING, description: "Key to use for X axis in chartData (e.g., 'label')" },
        yKey: { type: Type.STRING, description: "Key to use for Y axis in chartData (e.g., 'value')" },
        seriesKeys: { 
          type: Type.ARRAY, 
          items: { type: Type.STRING },
          description: "If stacked or grouped, the keys for the categories."
        },
        xLabel: { type: Type.STRING },
        yLabel: { type: Type.STRING },
      },
      required: ["type", "xKey", "yKey"],
    },
  },
  required: ["rCode", "explanation", "chartData", "visualizationConfig"],
};

export const generateRCodeAndPreview = async (
  csvHead: string,
  headers: string[],
  chartType: ChartType
): Promise<AnalysisResult> => {
  
  const prompt = `
    Sen uzman bir Veri Bilimcisi ve R geliştiricisisin.
    Kullanıcı şu grafik türünü seçti: "${chartType}".
    
    Aşağıda yüklenen CSV dosyasının ilk 20 satırı bulunmaktadır:
    \`\`\`csv
    ${csvHead}
    \`\`\`

    Görevlerin:
    1. Bu veriyi görselleştirmek için profesyonel bir R kodu (ggplot2 kütüphanesi kullanarak) yaz. Veri setinin 'df' adında bir değişkene yüklendiğini varsay.
    2. Web arayüzünde (Recharts kütüphanesi kullanılarak) gösterilmek üzere, bu veriyi temsil eden BASİTLEŞTİRİLMİŞ bir JSON veri seti oluştur.
       - Eğer grafik karmaşıksa (örn: Violin, Ridgeline), web önizlemesi için veriyi özetle (örn: ortalama değerler veya histogram verisi).
       - 'chartData' dizisi içindeki objeler şu anahtarlara sahip olmalı: 'label' (x ekseni), 'value' (y ekseni), 'category' (gruplama için opsiyonel), 'zValue' (heatmap/scatter boyutu için opsiyonel).
    3. R kodunu ve grafiği Türkçe açıkla.

    Lütfen JSON formatında yanıt ver.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: analysisSchema,
        systemInstruction: "You are a helpful data visualization assistant. You speak Turkish.",
      },
    });

    const text = response.text;
    if (!text) throw new Error("No response from AI");

    const result = JSON.parse(text) as AnalysisResult;
    return result;

  } catch (error) {
    console.error("Gemini API Error:", error);
    throw new Error("Grafik oluşturulurken bir hata oluştu.");
  }
};
