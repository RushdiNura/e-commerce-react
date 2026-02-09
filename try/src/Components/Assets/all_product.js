
import p1 from "./iPhone 15 Pro Max.jpg";
import p2 from "./Samsung GalaxyS24Ultra.jpg";
import p3 from "./MacBook Pro 16-inch M3 Pro.jpg";
import p4 from "./Dell XPS 15 (2024).jpg";
import p5 from "./AirPods Pro (2nd Generation).jpg";
import p6 from "./Google Pixel 8 Pro.jpg";
import p7 from "./Sony WH-1000XM5 Headphones.jpg";
import p8 from "./Microsoft Surface Laptop 5.jpg";
import p9 from "./OnePlus 11 5G.jpg";
import p10 from "./Apple Watch Series 7.jpg";
import p11 from "./ASUS ROG Zephyrus G14.jpg";
import p12 from "./Samsung Galaxy Buds2 Pro.jpg";
import p13 from "./Xiaomi 15 5G.jpg";
import p14 from "./Lenovo ThinkPad X1 Carbon.jpg";
import p15 from "./Bose QuietComfort 45.jpg";
import p17 from "./Hp Spectre x360 (2).jpg";
import p18 from "./Samsung Galaxy Watch 6.jpg";
import p19 from "./Oppo Find X6 Pro.jpg";
import p20 from "./Razer Blade 15.jpg";
import p21 from "./JBL Flip 6 Speaker.jpg";
import p22 from "./Honor Magic5 Pro.jpg";
import p23 from "./Acer Swift X.jpg";
import p24 from "./Anker PowerCore 10000.jpg";
import p25 from "./Xiaomi 14t pro.jpg";

let all_product = [
  {
    id: 1,
    name: "iPhone 15 Pro Max",
    category: "Smartphones",
    image: p1,
    new_price: 1099.99,
    old_price: 1199.99,
  },
  {
    id: 2,
    name: "Samsung Galaxy S24 Ultra",
    category: "Smartphones",
    image: p2,
    new_price: 1199.99,
    old_price: 1299.99,
  },
  {
    id: 3,
    name: "MacBook Pro 16-inch M3 Pro",
    category: "Laptops",
    image: p3,
    new_price: 2399.99,
    old_price: 2599.99,
  },
  {
    //
    id: 4,
    name: "Dell XPS 15 (2024)",
    category: "Laptops",
    image: p4,
    new_price: 1699.99,
    old_price: 1899.99,
  },
  {
    id: 5,
    name: "AirPods Pro (2nd Generation)",
    category: "Accessories",
    image: p5,
    new_price: 199.99,
    old_price: 249.99,
  },
  {
    id: 6,
    name: "Google Pixel 8 Pro",
    category: "Smartphones",
    image: p6,
    // image:
    //   "https://images.unsplash.com/photo-1697290816397-76b1d6e8b6e1?ixlib=rb-4.0.3&w=1000",
    new_price: 899.99,
    old_price: 999.99,
  },
  {
    id: 7,
    name: "Sony WH-1000XM5 Headphones",
    category: "Accessories",
    image: p7,
    // image:
    //   "https://images.unsplash.com/photo-1655720828012-585df1de0d7a?ixlib=rb-4.0.3&w=1000",
    new_price: 349.99,
    old_price: 399.99,
  },
  {
    id: 8,
    name: "Microsoft Surface Laptop 5",
    category: "Laptops",
    image: p8,
    new_price: 1299.99,
    old_price: 1499.99,
  },
  {
    id: 9,
    name: "OnePlus 11 5G",
    category: "Smartphones",
    image: p9,
    new_price: 699.99,
    old_price: 799.99,
  },
  {
    id: 10,
    name: "Apple Watch Series 7",
    category: "Accessories",
    image: p10,
    new_price: 399.99,
    old_price: 429.99,
  },
  {
    id: 11,
    name: "ASUS ROG Zephyrus G14",
    category: "Laptops",
    image: p11,
    new_price: 1499.99,
    old_price: 1699.99,
  },
  {
    id: 12,
    name: "Samsung Galaxy Buds2 Pro",
    category: "Accessories",
    image: p12,
    new_price: 169.99,
    old_price: 229.99,
  },
  {
    id: 13,
    name: "Xiaomi 15 5G",
    category: "Smartphones",
    image: p13,
    new_price: 899.99,
    old_price: 999.99,
  },
  {
    id: 14,
    name: "Lenovo ThinkPad X1 Carbon",
    category: "Laptops",
    image: p14,
    new_price: 1599.99,
    old_price: 1799.99,
  },
  {
    id: 15,
    name: "Bose QuietComfort 45",
    category: "Accessories",
    image: p15,
    new_price: 279.99,
    old_price: 329.99,
  },
  // {
  //   id: 16,
  //   name: "Nothing Phone (2)",
  //   category: "Smartphones",
  //   image:
  //     "https://images.unsplash.com/photo-1706216742184-1b0a1aee0b7d?ixlib=rb-4.0.3&w=1000",
  //   new_price: 599.99,
  //   old_price: 699.99,
  // },
  {
    id: 17,
    name: "HP Spectre x360",
    category: "Laptops",
    image: p17,
    new_price: 1399.99,
    old_price: 1599.99,
  },
  {
    id: 18,
    name: "Samsung Galaxy Watch 6",
    category: "Accessories",
    image: p18,
    new_price: 279.99,
    old_price: 329.99,
  },
  {
    id: 19,
    name: "Oppo Find X6 Pro",
    category: "Smartphones",
    image: p19,
    new_price: 1099.99,
    old_price: 1199.99,
  },
  {
    id: 20,
    name: "Razer Blade 15",
    category: "Laptops",
    image: p20,
    new_price: 1999.99,
    old_price: 2299.99,
  },
  {
    id: 21,
    name: "JBL Flip 6 Speaker",
    category: "Accessories",
    image: p21,
    new_price: 129.99,
    old_price: 149.99,
  },
  {
    id: 22,
    name: "Honor Magic5 Pro",
    category: "Smartphones",
    image: p22,
    new_price: 899.99,
    old_price: 999.99,
  },
  {
    id: 23,
    name: "Acer Swift X",
    category: "Laptops",
    image: p23,
    new_price: 1099.99,
    old_price: 1299.99,
  },
  {
    id: 24,
    name: "Anker PowerCore 10000",
    category: "Accessories",
    image: p24,
    new_price: 29.99,
    old_price: 39.99,
  },
  {
    id: 15,
    name: "Xiaomi 14t Pro",
    category: "Smartphones",
    image: p25,
    new_price: 899.99,
    old_price: 999.99,
  },
];

export default all_product;
