// Định nghĩa các mùa để tránh nhập sai chính tả sau này
export type Season = 'Xuân' | 'Hạ' | 'Thu' | 'Đông' | 'Quanh năm';

export interface Flower {
  id: string;
  name: string;
  price: number;
  category: string;
  imageUrl: string;
  description: string;
  isPopular?: boolean;
  
  // --- Các trường mới thêm vào ---
  season: Season;            // Phân loại mùa (VD: 'Xuân')
  freshnessDuration: string; // Độ tươi (VD: "3-4 ngày")
  stock: number;            // Số lượng tồn kho
  harvestDate?: string;     // Ngày thu hoạch/nhập kho (ISO string), nếu không có thì tính từ ngày tạo
}

export interface CartItem extends Flower {
  quantity: number;
}

export enum UserRole {
  GUEST = 'GUEST',
  ADMIN = 'ADMIN'
}

export interface User {
  username: string;
  role: UserRole;
}

export interface ChatMessage {
  id: string;
  text: string;
  sender: 'user' | 'bot';
  timestamp: Date;
}

// --- MỚI: Thêm interface Order để quản lý đơn hàng và tính doanh thu ---
export interface Order {
  id: string;
  customerName: string;
  date: string; // Ngày đặt hàng
  total: number; // Tổng tiền
  status: 'pending' | 'completed' | 'cancelled'; // Trạng thái đơn
  itemsCount: number; // Số lượng sản phẩm trong đơn
}

// --- MỚI: Interface cho lịch sử nhập/xuất kho ---
export interface InventoryTransaction {
  id: string;
  flowerId: string;
  flowerName: string;
  type: 'import' | 'export' | 'sale'; // Nhập kho | Xuất kho | Bán hàng
  quantity: number; // Số lượng thay đổi
  previousStock: number; // Tồn kho trước đó
  newStock: number; // Tồn kho sau đó
  date: string; // Ngày giao dịch
  note?: string; // Ghi chú
}