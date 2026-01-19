
import { GoogleGenAI } from "@google/genai";
import { Language } from "../translations";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const getBondExplanation = async (
  prompt: string,
  bondData: any,
  lang: Language = 'es'
) => {
  try {
    const instructions = lang === 'es' 
      ? `Eres un profesor experto en finanzas cuantitativas. Responde siempre en ESPAÑOL.`
      : `You are an expert quantitative finance professor. Always respond in ENGLISH.`;

    const response = await ai.models.generateContent({
      model: 'gemini-3-pro-preview',
      contents: `${instructions}
      Explica de forma didáctica lo siguiente basado en estos datos del bono:
      Nominal: ${bondData.parValue}
      Cupón: ${bondData.couponRate}%
      Vencimiento: ${bondData.yearsToMaturity} años
      Tasa de Mercado actual: ${bondData.marketInterestRate}%
      
      Pregunta del alumno: ${prompt}
      
      Usa un lenguaje claro, enfócate en el concepto de Valor Actual Neto (VAN) y la relación inversa entre tipos y precios.`,
      config: {
        temperature: 0.7,
        thinkingConfig: { thinkingBudget: 2000 }
      }
    });
    return response.text;
  } catch (error) {
    console.error("Error calling Gemini:", error);
    return lang === 'es' 
      ? "Lo siento, hubo un error al conectar con el profesor virtual."
      : "Sorry, there was an error connecting to the virtual professor.";
  }
};
