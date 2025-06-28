import React from 'react';
import { Gamepad2, Star, Zap, Gift, Crown } from 'lucide-react';

export const gameProducts = [
  {
    id: 1,
    title: 'Steam Wallet 500 บาท',
    category: 'steam',
    price: 495,
    originalPrice: 500,
    rating: 4.9,
    reviews: 1250,
    image: 'Sleek Steam wallet card with a futuristic design',
    description: 'รหัสเติมเงิน Steam Wallet มูลค่า 500 บาท ใช้ได้ทันที',
    discount: 1,
    popular: true
  },
  {
    id: 2,
    title: 'Valorant Points 1050 VP',
    category: 'valorant',
    price: 349,
    originalPrice: 350,
    rating: 4.8,
    reviews: 890,
    image: 'Futuristic Valorant points card showing 1050 VP',
    description: 'รหัส Valorant Points 1050 VP สำหรับซื้อสกินและไอเทม',
    discount: 0,
    popular: false
  },
  {
    id: 3,
    title: 'Mobile Legends Diamonds 1000',
    category: 'mobile',
    price: 279,
    originalPrice: 320,
    rating: 4.7,
    reviews: 2100,
    image: 'Glowing Mobile Legends diamond package with 1000 diamonds',
    description: 'เพชร Mobile Legends 1000 เม็ด ส่งรหัสทันที',
    discount: 13,
    popular: true
  },
  {
    id: 4,
    title: 'Genshin Impact Genesis Crystals 300+30',
    category: 'genshin',
    price: 149,
    originalPrice: 175,
    rating: 4.9,
    reviews: 1580,
    image: 'Mystical Genshin Impact genesis crystals package',
    description: 'Genesis Crystals สำหรับ Genshin Impact ใช้ได้ทุกเซิร์ฟเวอร์',
    discount: 15,
    popular: true
  },
  {
    id: 5,
    title: 'EA Play 1 Month Subscription',
    category: 'subscription',
    price: 140,
    originalPrice: 150,
    rating: 4.6,
    reviews: 950,
    image: 'Modern EA Play subscription card',
    description: 'สมาชิก EA Play 1 เดือน เล่นเกมได้ไม่อั้น',
    discount: 7,
    popular: false
  },
  {
    id: 6,
    title: 'PlayStation Store 1000 THB',
    category: 'playstation',
    price: 990,
    originalPrice: 1000,
    rating: 4.8,
    reviews: 720,
    image: 'Official PlayStation Store gift card for 1000 THB',
    description: 'บัตรเติมเงิน PlayStation Store มูลค่า 1000 บาท',
    discount: 1,
    popular: false
  },
  {
    id: 7,
    title: 'Roblox Robux 800',
    category: 'roblox',
    price: 340,
    originalPrice: 350,
    rating: 4.7,
    reviews: 1340,
    image: 'Colorful Roblox Robux package showing 800 Robux',
    description: 'Robux สำหรับ Roblox 800 หน่วย ส่งทันที',
    discount: 3,
    popular: true
  },
  {
    id: 8,
    title: 'Xbox Game Pass Ultimate 1 Month',
    category: 'subscription',
    price: 329,
    originalPrice: 339,
    rating: 4.9,
    reviews: 2850,
    image: 'Xbox Game Pass Ultimate card for 1 month',
    description: 'สมาชิก Xbox Game Pass Ultimate 1 เดือน เล่นได้ทั้ง PC และ Console',
    discount: 3,
    popular: true
  }
];

export const categories = [
  { id: 'all', name: 'ทั้งหมด', icon: Gamepad2 },
  { id: 'steam', name: 'Steam', icon: Crown },
  { id: 'valorant', name: 'Valorant', icon: Zap },
  { id: 'mobile', name: 'เกมมือถือ', icon: Gift },
  { id: 'genshin', name: 'Genshin', icon: Star },
  { id: 'playstation', name: 'PlayStation', icon: Gamepad2 },
  { id: 'subscription', name: 'Subscription', icon: Crown }
];