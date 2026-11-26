import type { Product } from "@/types/product";

export const products: Product[] = [
  { id: 1, name: "ชิโอะปัง", price: 70, image: "/products/Shiopan.png", category: "bread" },
  { id: 2, name: "ชิโอะทรัฟเฟิลชีส", price: 110, image: "/products/Shiopan Truffle.png", category: "bread" },
  { id: 3, name: "บราวนี่เล็ก", price: 40, image: "/products/BrowniesS.png", category: "bakery" },
  { id: 5, name: "คุกกี้", price: 20, image: "/products/Cookies pcs.png", category: "bakery" },
  { id: 7, name: "ฟอคคาเซีย", price: 50, image: "/products/Foccacia.png", category: "bread" },
  { id: 9, name: "สโคนเซ็ต", price: 200, image: "/products/Scone Set.png", category: "bakery" },
  { id: 20, name: "Sourdough (แผ่น)", price: 50, image: "/products/Sourdough.png", category: "bread" },
  { id: 31, name: "Apple Rose Pie", price: 50, image: "/products/Apple Rose Pie.png", category: "bakery" },
  { id: 37, name: "ขนมไทย 4 ช่อง", price: 50, image: "/products/ขนมไทย 4 ช่อง.png", category: "bakery" },
  { id: 44, name: "หมี่ไก่ฉีก", price: 75, image: "/products/หมี่ไก่ฉีก.png", category: "food" },
  { id: 45, name: "ขนมชั้น", price: 50, image: "/products/ขนมชั้น.png", category: "bakery" },

  // เมนูเพิ่มสำหรับงานพิเศษ ใช้ ID ใหม่ต่อจากรายการเดิม
  { id: 46, name: "Butter Cookies L", price: 30, image: "/products/butter cookies L.png", category: "bakery" },
  { id: 47, name: "Butter Cookies S", price: 15, image: "/products/butter cookies S.png", category: "bakery" },
  { id: 48, name: "Pannacotta", price: 60, image: "/products/Pannacotta.png", category: "bakery" },
  { id: 49, name: "ลืมกลืน", price: 40, image: "/products/ลืมกลืน.png", category: "bakery" },
  { id: 50, name: "Lychee Soda", price: 70, image: "/products/lychee soda.png", category: "drink" },
  { id: 51, name: "Pepsi", price: 30, image: "/products/pepsi.png", category: "drink" },
  { id: 52, name: "Red Soda", price: 60, image: "/products/redsoda.png", category: "drink" },
  { id: 53, name: "Ice", price: 5, image: "/products/ice.png", category: "drink" },
  { id: 54, name: "น้ำเปล่า Nestle", price: 20, image: "/products/nestle.png", category: "drink" },
];
