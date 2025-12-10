import { GoogleGenAI } from "@google/genai";
import { MOCK_HOLDINGS, MOCK_PERFORMANCE } from "../constants";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateAiResponse = async (userQuery: string): Promise<string> => {
  // Contextualize the AI with the portfolio data
  const context = `
    Bạn là một trợ lý ảo đầu tư tài chính chuyên nghiệp cho website "SENAI PORTFOLIO" (danhmucdautu.io.vn).
    Dưới đây là dữ liệu danh mục hiện tại:
    
    1. Danh sách cổ phiếu đang nắm giữ:
    ${JSON.stringify(MOCK_HOLDINGS)}
    
    2. Hiệu suất tăng trưởng (Portfolio vs VNIndex):
    ${JSON.stringify(MOCK_PERFORMANCE)}
    
    Nhiệm vụ của bạn:
    - Trả lời câu hỏi của người dùng về danh mục này.
    - Giải thích lý do tại sao các mã cổ phiếu này tốt (dựa trên kiến thức chung của bạn về FPT, HPG, v.v.).
    - Luôn giữ thái độ chuyên nghiệp, khách quan, và cảnh báo rủi ro khi cần thiết.
    - Trả lời ngắn gọn, súc tích bằng Tiếng Việt.
    
    Câu hỏi của người dùng: "${userQuery}"
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: context,
    });

    return response.text || "Xin lỗi, tôi không thể phân tích dữ liệu ngay lúc này.";
  } catch (error) {
    console.error("AI Error:", error);
    return "Đã xảy ra lỗi khi kết nối với trợ lý AI.";
  }
};