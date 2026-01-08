import { Flower } from './types';

// Helper để tạo harvestDate cách đây vài ngày (để test tính năng hết hạn)
const getHarvestDate = (daysAgo: number = 0): string => {
  const date = new Date();
  date.setDate(date.getDate() - daysAgo);
  return date.toISOString().split('T')[0];
};

// Danh sách sản phẩm hoa
export const INITIAL_FLOWERS: Flower[] = [
  {
    id: '1',
    name: 'Hồng Đỏ Tình Yêu',
    price: 500000,
    category: 'Hoa Tình Yêu',
    imageUrl: 'https://hoatuoi9x.com/wp-content/uploads/2021/08/bo-hoa-hinh-trai-tim.jpg',
    description: 'Bó hoa hồng đỏ rực rỡ tượng trưng cho tình yêu mãnh liệt.',
    isPopular: true,
    season: 'Quanh năm',
    freshnessDuration: '3-5 ngày',
    stock: 50,
    harvestDate: getHarvestDate(2) // Nhập kho 2 ngày trước
  },
  {
    id: '2',
    name: 'Hướng Dương Rực Rỡ',
    price: 350000,
    category: 'Hoa Chúc Mừng',
    imageUrl: 'https://hoatuoi360.vn/upload/hinhanh/thumb/bo-hoa-huong-duong-dep-nhat714.jpg',
    description: 'Mang lại năng lượng tích cực và sự thành công.',
    isPopular: true,
    season: 'Hạ',
    freshnessDuration: '5-7 ngày',
    stock: 30,
    harvestDate: getHarvestDate(1) // Nhập kho 1 ngày trước
  },
  {
    id: '3',
    name: 'Baby Trắng Tinh Khôi',
    price: 450000,
    category: 'Hoa Kỷ Niệm',
    imageUrl: 'https://vuonhoatuoi.vn/wp-content/uploads/2023/01/z4021688094053_1d54a65488f5fcf487fdd829b680188b_optimized_optimized.jpg',
    description: 'Vẻ đẹp nhẹ nhàng, thuần khiết như tình yêu đầu.',
    isPopular: false,
    season: 'Quanh năm',
    freshnessDuration: '7-10 ngày',
    stock: 40,
    harvestDate: getHarvestDate(0) // Nhập kho hôm nay
  },
  {
    id: '4',
    name: 'Lan Hồ Điệp Sang Trọng',
    price: 1200000,
    category: 'Hoa Khai Trương',
    imageUrl: 'https://hoatuoihoamy.com/wp-content/uploads/2022/10/Hinh-21.jpg',
    description: 'Món quà đẳng cấp dành cho đối tác và dịp quan trọng.',
    isPopular: true,
    season: 'Quanh năm',
    freshnessDuration: '15-20 ngày',
    stock: 15,
    harvestDate: getHarvestDate(5) // Nhập kho 5 ngày trước
  },
  {
    id: '5',
    name: 'Cẩm Tú Cầu Xanh',
    price: 600000,
    category: 'Hoa Kỷ Niệm',
    imageUrl: 'https://7fgarden.com/wp-content/uploads/2023/12/bo-hoa-cam-chuong-xanh.jpg',
    description: 'Đại diện cho lòng biết ơn và những cảm xúc chân thành.',
    isPopular: false,
    season: 'Hạ',
    freshnessDuration: '3-4 ngày',
    stock: 25,
    harvestDate: getHarvestDate(4) // Nhập kho 4 ngày trước (sẽ hết hạn)
  },
  {
    id: '6',
    name: 'Tulip Mùa Xuân',
    price: 800000,
    category: 'Hoa Tình Yêu',
    imageUrl: 'https://file.hstatic.net/1000340764/file/z4188984466552_80240b59c8071204ac5ed7470f6edfe8__1__2b8a0364e8aa4812b440434c93740720_grande.jpg',
    description: 'Vẻ đẹp hoàn hảo và tình yêu vĩnh cửu.',
    isPopular: false,
    season: 'Xuân',
    freshnessDuration: '5-7 ngày',
    stock: 20,
    harvestDate: getHarvestDate(0) // Nhập kho hôm nay
  },
  {
    id: '7',
    name: 'Mẫu Đơn Phú Quý',
    price: 950000,
    category: 'Hoa Khai Trương',
    imageUrl: 'https://vuonhoatuoi.vn/wp-content/uploads/2023/01/09.jpg',
    description: 'Biểu tượng của sự giàu sang, phú quý và may mắn.',
    isPopular: true,
    season: 'Hạ',
    freshnessDuration: '4-5 ngày',
    stock: 35,
    harvestDate: getHarvestDate(1) // Nhập kho 1 ngày trước
  },
  {
    id: '8',
    name: 'Cẩm Chướng Hồng',
    price: 300000,
    category: 'Hoa Kỷ Niệm',
    imageUrl: 'https://hoatuoi360.vn/uploads/file/hoa-cam-chuong(2).jpg',
    description: 'Thể hiện lòng ái mộ và tình yêu trong sáng.',
    isPopular: true,
    season: 'Quanh năm',
    freshnessDuration: '7-10 ngày',
    stock: 60,
    harvestDate: getHarvestDate(0) // Nhập kho hôm nay
  },
  {
    id: '9',
    name: 'Baby Xanh Hy Vọng',
    price: 480000,
    category: 'Hoa Tình Yêu',
    imageUrl: 'https://images.unsplash.com/photo-1533616688419-b7a585564566?q=80&w=800',
    description: 'Màu xanh của bầu trời, tượng trưng cho niềm tin và hy vọng.',
    isPopular: true,
    season: 'Quanh năm',
    freshnessDuration: '7-10 ngày',
    stock: 45,
    harvestDate: getHarvestDate(0) // Nhập kho hôm nay
  },
  {
    id: '10',
    name: 'Oải Hương Tím (Lavender)',
    price: 420000,
    category: 'Hoa Kỷ Niệm',
    imageUrl: 'https://shophoahong.com/wp-content/uploads/2022/06/lv3-e1655182249881.jpg',
    description: 'Hương thơm nồng nàn, thủy chung và son sắt.',
    isPopular: true,
    season: 'Hạ',
    freshnessDuration: '10-15 ngày',
    stock: 28,
    harvestDate: getHarvestDate(2) // Nhập kho 2 ngày trước
  },
  {
    id: '11',
    name: 'Tường Vi Cánh Mỏng',
    price: 380000,
    category: 'Hoa Tình Yêu',
    imageUrl: 'https://product.hstatic.net/1000372317/product/z2337310064467_8b61f9d325fd47540e2da75c7be4a183_9a0950ddb2c74cadb172c16b1b6e21a4.jpg',
    description: 'Vẻ đẹp mong manh, dịu dàng như lời hẹn ước.',
    isPopular: false,
    season: 'Hạ',
    freshnessDuration: '2-3 ngày',
    stock: 0,
    harvestDate: getHarvestDate(3) // Nhập kho 3 ngày trước (đã hết hạn)
  },
  {
    id: '12',
    name: 'Cẩm Tú Cầu Hồng',
    price: 650000,
    category: 'Hoa Chúc Mừng',
    imageUrl: 'https://bizweb.dktcdn.net/100/347/446/files/bo-hoa-cam-tu-cau-nhap-khau.jpg?v=1564829689526',
    description: 'Sự lãng mạn và tình cảm chân thành gửi trao.',
    isPopular: true,
    season: 'Hạ',
    freshnessDuration: '3-4 ngày',
    stock: 5,
    harvestDate: getHarvestDate(0) // Nhập kho hôm nay
  }
];

export const CATEGORIES = ['Tất cả', 'Hoa Tình Yêu', 'Hoa Chúc Mừng', 'Hoa Khai Trương', 'Hoa Kỷ Niệm'];