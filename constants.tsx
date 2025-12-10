import React from 'react';
import { Stock, PerformanceData, FeatureItem, Transaction, PortfolioSummary } from './types';

export const HERO_TITLE = "SENAI PORTFOLIO";
export const HERO_DESC = "Là danh mục tinh gọn 8-10 mã cổ phiếu, được chọn lọc bởi nền tảng với hiệu suất thực tế đã kiểm chứng từ 2020. Đội ngũ chuyên gia kết hợp cùng AI sẽ chủ động tìm kiếm cơ hội, kiểm soát rủi ro và hướng tới hiệu suất ổn định, vượt trội so với thị trường.";

// Dữ liệu mẫu (Fallback khi chưa có Sheet hoặc đang load)
export const STATS: PortfolioSummary = {
  month: "+5.35%",
  year: "+91.63%",
  history: "+393.04%"
};

// --- CẤU HÌNH GOOGLE SHEET ---
export const SHEET_URLS = {
  HOLDINGS: "https://docs.google.com/spreadsheets/d/e/2PACX-1vSPqwCJq96-WzOxZSZpUHVUCflRvRF2nPXl35Ch-qe0sYdiUzB_4Z_J4Xpeb4r1qA/pub?gid=858121152&single=true&output=csv", 
  HISTORY: "https://docs.google.com/spreadsheets/d/e/2PACX-1vSPqwCJq96-WzOxZSZpUHVUCflRvRF2nPXl35Ch-qe0sYdiUzB_4Z_J4Xpeb4r1qA/pub?gid=1173507729&single=true&output=csv",
  PERFORMANCE: "https://docs.google.com/spreadsheets/d/e/2PACX-1vSPqwCJq96-WzOxZSZpUHVUCflRvRF2nPXl35Ch-qe0sYdiUzB_4Z_J4Xpeb4r1qA/pub?gid=1225087617&single=true&output=csv",
  SUMMARY: "https://docs.google.com/spreadsheets/d/e/2PACX-1vSPqwCJq96-WzOxZSZpUHVUCflRvRF2nPXl35Ch-qe0sYdiUzB_4Z_J4Xpeb4r1qA/pub?gid=1872993574&single=true&output=csv"
};

// Dữ liệu mẫu (Fallback)
export const MOCK_HOLDINGS: Stock[] = [
  {
    id: 1,
    symbol: "VCB",
    buyDate: "03/11/2025",
    allocation: 10.0,
    entryPrice: 59200,
    currentPrice: 57900,
    return: -2.20,
  },
  {
    id: 2,
    symbol: "SHS",
    buyDate: "03/11/2025",
    allocation: 7.5,
    entryPrice: 20800,
    currentPrice: 21500,
    return: 3.37,
  },
  {
    id: 3,
    symbol: "MSN",
    buyDate: "03/11/2025",
    allocation: 10.0,
    entryPrice: 76600,
    currentPrice: 78500,
    return: 2.48,
  },
  {
    id: 4,
    symbol: "PVD",
    buyDate: "04/11/2025",
    allocation: 7.5,
    entryPrice: 23000,
    currentPrice: 26500,
    return: 15.22,
  },
  {
    id: 5,
    symbol: "HPG",
    buyDate: "05/11/2025",
    allocation: 10.0,
    entryPrice: 26100,
    currentPrice: 26900,
    return: 3.07,
  },
  {
    id: 6,
    symbol: "PC1",
    buyDate: "16/11/2025",
    allocation: 15.0,
    entryPrice: 22450,
    currentPrice: 22000,
    return: -2.00,
  },
];

export const MOCK_HISTORY: Transaction[] = [
  {
    id: 1,
    symbol: "PVD",
    buyDate: "04/11/2025",
    sellDate: "12/11/2025",
    allocation: 75.0,
    buyPrice: 23000,
    sellPrice: 26150,
    return: 13.70,
  },
  {
    id: 2,
    symbol: "VCB",
    buyDate: "03/11/2025",
    sellDate: "20/11/2025",
    allocation: 50.0,
    buyPrice: 59200,
    sellPrice: 59400,
    return: 0.34,
  },
  {
    id: 3,
    symbol: "SHS",
    buyDate: "03/11/2025",
    sellDate: "20/11/2025",
    allocation: 50.0,
    buyPrice: 20800,
    sellPrice: 22000,
    return: 5.77,
  },
  {
    id: 4,
    symbol: "MSN",
    buyDate: "03/11/2025",
    sellDate: "20/11/2025",
    allocation: 50.0,
    buyPrice: 76600,
    sellPrice: 78500,
    return: 2.48,
  },
  {
    id: 5,
    symbol: "HPG",
    buyDate: "05/11/2025",
    sellDate: "20/11/2025",
    allocation: 50.0,
    buyPrice: 26100,
    sellPrice: 27250,
    return: 4.41,
  }
];

export const MOCK_PERFORMANCE: PerformanceData[] = [
  { month: '12-2024', portfolio: 0, vnindex: 0 },
  { month: '01-2025', portfolio: 8, vnindex: 3 },
  { month: '02-2025', portfolio: 2, vnindex: 1 },
  { month: '03-2025', portfolio: 5, vnindex: -5 },
  { month: '04-2025', portfolio: 12, vnindex: 8 },
  { month: '05-2025', portfolio: 12, vnindex: 4 },
  { month: '06-2025', portfolio: 20, vnindex: 8 },
  { month: '07-2025', portfolio: 22, vnindex: 11 },
  { month: '08-2025', portfolio: 7, vnindex: -1 },
  { month: '09-2025', portfolio: 4, vnindex: -1 },
  { month: '10-2025', portfolio: 7, vnindex: -3 },
];

export const FEATURES: FeatureItem[] = [
  {
    title: "Danh Mục Tinh Gọn",
    description: "Tập trung vào 8-10 mã cổ phiếu chất lượng cao nhất, giúp tối ưu hóa nguồn vốn và dễ dàng quản lý.",
    icon: (
      <svg className="w-full h-full text-emerald-500 dark:text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
      </svg>
    ),
  },
  {
    title: "Hiệu Suất Thực Tế",
    description: "Kết quả đầu tư được công khai minh bạch, cập nhật realtime và đã được kiểm chứng qua nhiều chu kỳ thị trường.",
    icon: (
      <svg className="w-full h-full text-emerald-500 dark:text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
  },
  {
    title: "AI & Chuyên Gia",
    description: "Sự kết hợp hoàn hảo giữa thuật toán AI hiện đại và kinh nghiệm của đội ngũ chuyên gia hàng đầu.",
    icon: (
      <svg className="w-full h-full text-emerald-500 dark:text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
      </svg>
    ),
  },
];