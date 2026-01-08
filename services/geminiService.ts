import { GoogleGenerativeAI } from "@google/generative-ai";
import { Flower } from "../types";

// 👇 Key của bạn (Giữ nguyên)
const API_KEY = "AIzaSyDGP_ES-gbdHTU73LB4ktobVN57htVcP2E"; 

const genAI = new GoogleGenerativeAI(API_KEY);

export const generateBotResponse = async (
  userMessage: string,
  flowers: Flower[]
): Promise<string> => {
  try {
    // 👇 SỬA Ở ĐÂY: Đổi về 'gemini-1.5-flash' (Bản ổn định nhất hiện nay)
    // Sửa dòng này
const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

    const flowerList = (flowers && flowers.length > 0) ? flowers : [];
    
    // Lấy thông tin hoa bao gồm cả Mùa và Độ tươi
    const productContext = flowerList.map(f => 
      `| Tên: ${f.name} | Giá: ${f.price} | Mùa: ${f.season || 'Quanh năm'} | Độ tươi: ${f.freshnessDuration || 'Lâu'} | Link_Ảnh: ${f.imageUrl} |`
    ).join("\n");

    const fullPrompt = `
      Bạn là nhân viên shop hoa "Thiên Flower".
      DỮ LIỆU SẢN PHẨM:
      ${productContext}

      YÊU CẦU:
      1. Khách chào -> Chào lại thân thiện.
      2. Tư vấn: Dựa vào dữ liệu để tư vấn (chú ý Mùa và Độ tươi).
      3. Gửi ảnh: BẮT BUỘC chép "Link_Ảnh" xuống dòng riêng.

      Khách: "${userMessage}"
    `;

    const result = await model.generateContent(fullPrompt);
    const response = await result.response;
    return response.text();

  } catch (error: any) {
    console.error("Lỗi:", error);
    // Xử lý thông báo lỗi thân thiện
    if (error.message?.includes("429")) {
        return "⚠️ Server Google đang bận, bạn đợi 1 phút rồi thử lại nhé!";
    }
    return "⚠️ Em đang cập nhật dữ liệu xíu, anh/chị chờ lát nhắn lại giúp em nha!";
  }
};