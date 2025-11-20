import { GoogleGenAI } from "@google/genai";

const API_KEY = process.env.API_KEY || '';

export const generateAIResponse = async (prompt: string, contextData?: string): Promise<string> => {
  if (!API_KEY) {
    return "خطأ: مفتاح API مفقود. يرجى ضبط متغير البيئة API_KEY.";
  }

  try {
    const ai = new GoogleGenAI({ apiKey: API_KEY });
    
    const systemInstruction = `
      أنت مساعد أعمال خبير لشركة "ElectroManager"، وهي شركة أجهزة كهربائية.
      لديك حق الوصول إلى بيانات المبيعات والمخزون والبيانات المالية إذا تم توفيرها.
      دورك هو:
      1. تحليل بيانات الأعمال (اتجاهات المبيعات، انخفاض المخزون، الصحة المالية).
      2. صياغة رسائل بريد إلكتروني احترافية للعملاء (تذكيرات، عروض).
      3. تقديم نصائح استراتيجية لإدارة المخزون والربحية.
      
      يجب أن تكون الردود باللغة العربية، موجزة، مهنية، ومفيدة.
      ${contextData ? `Current Context Data: ${contextData}` : ''}
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        systemInstruction: systemInstruction,
      }
    });

    return response.text || "لم أتمكن من إنشاء رد في هذا الوقت.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "واجهت خطأ أثناء معالجة طلبك. يرجى المحاولة مرة أخرى.";
  }
};