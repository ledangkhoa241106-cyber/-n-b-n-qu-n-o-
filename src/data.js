export const categories = [
  "Tất cả",
  "Quần áo",
  "Giày dép"
];

export const products = [
  // --- Quần Áo ---
  {
    id: 1,
    name: "Áo thun Basic Unisex",
    category: "Quần áo",
    price: 150000,
    images: ["https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=600&q=80"],
    colors: ["Trắng", "Đen", "Xám"],
    sizes: ["S", "M", "L", "XL"],
    description: "Áo thun basic form rộng dễ mặc, chất liệu cotton 100% thoáng mát, thấm hút mồ hôi tốt. Phù hợp cho cả nam và nữ."
  },
  {
    id: 2,
    name: "Quần Jeans ống rộng",
    category: "Quần áo",
    price: 450000,
    images: ["https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&w=600&q=80"],
    colors: ["Xanh đậm", "Xanh nhạt", "Đen"],
    sizes: ["26", "27", "28", "29", "30"],
    description: "Quần jeans form ống rộng trending, hack dáng cực đỉnh. Chất denim dày dặn."
  },
  {
    id: 3,
    name: "Váy hoa nhí xẻ tà",
    category: "Quần áo",
    price: 280000,
    images: ["https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?auto=format&fit=crop&w=600&q=80"],
    colors: ["Vàng", "Xanh", "Hồng"],
    sizes: ["S", "M", "L"],
    description: "Váy hoa nhí dịu dàng cho mùa hè. Thiết kế xẻ tà nhẹ nhàng, tôn dáng."
  },
  {
    id: 16,
    name: "Áo Tay Dài Mùa Thu",
    category: "Quần áo",
    price: 180000,
    images: ["https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=600&q=80"],
    colors: ["Nâu", "Trắng sữa"],
    sizes: ["M", "L", "XL"],
    description: "Áo tay dài chất thun gân mỏng nhẹ, giữ ấm nhẹ nhàng cho tiết trời thu mát mẻ."
  },

  // --- Giày Dép ---
  {
    id: 4,
    name: "Giày Sneaker Thể Thao",
    category: "Giày dép",
    price: 650000,
    images: ["https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=600&q=80"],
    colors: ["Đỏ", "Đen", "Trắng"],
    sizes: ["38", "39", "40", "41", "42"],
    description: "Giày sneaker phong cách trẻ trung, đế siêu nhẹ chống trượt. Phù hợp đi bộ và tập thể thao."
  },
  {
    id: 5,
    name: "Dép Sandal Nữ Dây Mảnh",
    category: "Giày dép",
    price: 220000,
    images: ["https://images.unsplash.com/photo-1562183241-b937e95585b6?auto=format&fit=crop&w=600&q=80"],
    colors: ["Kem", "Đen"],
    sizes: ["35", "36", "37", "38", "39"],
    description: "Dép sandal quai mảnh tinh tế, phối với váy mùa hè cực xinh xắn."
  },
  {
    id: 6,
    name: "Giày Lười Loafer Nam",
    category: "Giày dép",
    price: 850000,
    images: ["https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&w=600&q=80"],
    colors: ["Nâu", "Đen"],
    sizes: ["39", "40", "41", "42", "43"],
    description: "Giày loafer da bò cao cấp, sang trọng lịch lãm dùng cho dân công sở."
  },
  {
    id: 30,
    name: "Giày Nam Thể Thao GM-85 Sneaker",
    category: "Giày dép",
    price: 219000,
    images: ["https://images.unsplash.com/photo-1605348532760-6753d2c43329?auto=format&fit=crop&w=600&q=80"],
    colors: ["Trắng", "Xanh"],
    sizes: ["39", "40", "41", "42", "43"],
    description: "Giày nam thể thao GM-85 siêu êm, thiết kế trẻ trung năng động."
  },
  {
    id: 31,
    name: "WHITBY Giày thể thao cho nam Hàn Quốc",
    category: "Giày dép",
    price: 134792,
    images: ["https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&w=600&q=80"],
    colors: ["Xanh nhạt", "Trắng"],
    sizes: ["39", "40", "41", "42"],
    description: "Giày thể thao form Hàn Quốc cá tính, phù hợp đi chơi, dạo phố."
  },
  {
    id: 32,
    name: "Giày Thể Thao Nữ Dập Logo Nổi Mèo Kitty",
    category: "Giày dép",
    price: 139000,
    images: ["https://images.unsplash.com/photo-1608231387042-66d1773070a5?auto=format&fit=crop&w=600&q=80"],
    colors: ["Trắng hồng"],
    sizes: ["35", "36", "37", "38", "39"],
    description: "Giày sneaker nữ in hình Mèo Kitty siêu dễ thương, êm ái cho đôi chân."
  },
  {
    id: 34,
    name: "Giày cầu lông ASIA MCS02 bóng chuyền",
    category: "Giày dép",
    price: 237500,
    images: ["https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=600&q=80"],
    colors: ["Trắng xám"],
    sizes: ["39", "40", "41", "42", "43"],
    description: "Giày chuyên dụng đánh cầu lông, bóng chuyền, bám sân cực tốt."
  },
  {
    id: 100,
    name: "Dép Bánh Mì Đế Dày Đi Trong Nhà",
    category: "Giày dép",
    price: 85000,
    images: ["https://images.unsplash.com/photo-1603487742131-4160ec999306?auto=format&fit=crop&w=600&q=80"],
    colors: ["Vàng", "Đen", "Trắng"],
    sizes: ["36-37", "38-39", "40-41"],
    description: "Dép bánh mì chất liệu EVA đúc nguyên khối siêu nhẹ, êm ái, chống trượt siêu tốt."
  }
];
