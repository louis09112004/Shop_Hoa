import { Flower } from '../types';

/**
 * Parse freshnessDuration string để lấy số ngày tối đa
 * Ví dụ: "3-5 ngày" -> 5, "7-10 ngày" -> 10, "15 ngày" -> 15
 */
export const parseFreshnessDuration = (duration: string): number => {
  // Lấy tất cả các số từ chuỗi
  const numbers = duration.match(/\d+/g);
  if (!numbers || numbers.length === 0) {
    return 7; // Mặc định 7 ngày nếu không parse được
  }
  
  // Lấy số lớn nhất (số ngày tối đa)
  return Math.max(...numbers.map(Number));
};

/**
 * Tính ngày hết hạn dựa trên harvestDate và freshnessDuration
 */
export const calculateExpiryDate = (flower: Flower): Date | null => {
  if (!flower.harvestDate) {
    // Nếu không có harvestDate, giả sử hoa được nhập vào ngày tạo (hoặc hôm nay)
    return null;
  }
  
  const harvestDate = new Date(flower.harvestDate);
  const daysToExpiry = parseFreshnessDuration(flower.freshnessDuration);
  const expiryDate = new Date(harvestDate);
  expiryDate.setDate(expiryDate.getDate() + daysToExpiry);
  
  return expiryDate;
};

/**
 * Kiểm tra hoa đã hết hạn chưa
 */
export const isFlowerExpired = (flower: Flower): boolean => {
  const expiryDate = calculateExpiryDate(flower);
  if (!expiryDate) {
    // Nếu không có harvestDate, không coi là hết hạn (để tương thích với dữ liệu cũ)
    return false;
  }
  
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  expiryDate.setHours(0, 0, 0, 0);
  
  return today > expiryDate;
};

/**
 * Kiểm tra hoa sắp hết hạn (còn <= 1 ngày)
 */
export const isFlowerExpiringSoon = (flower: Flower): boolean => {
  const expiryDate = calculateExpiryDate(flower);
  if (!expiryDate) {
    return false;
  }
  
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  expiryDate.setHours(0, 0, 0, 0);
  
  const daysRemaining = Math.ceil((expiryDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
  
  return daysRemaining <= 1 && daysRemaining >= 0;
};

/**
 * Lấy số ngày còn lại trước khi hết hạn
 */
export const getDaysUntilExpiry = (flower: Flower): number | null => {
  const expiryDate = calculateExpiryDate(flower);
  if (!expiryDate) {
    return null;
  }
  
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  expiryDate.setHours(0, 0, 0, 0);
  
  const daysRemaining = Math.ceil((expiryDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
  
  return daysRemaining;
};

/**
 * Filter sản phẩm chưa hết hạn
 */
export const filterNonExpiredFlowers = (flowers: Flower[]): Flower[] => {
  return flowers.filter(flower => !isFlowerExpired(flower));
};
