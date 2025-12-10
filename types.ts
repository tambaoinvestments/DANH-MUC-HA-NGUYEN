import React from 'react';

export interface Stock {
  id: number;
  symbol: string;
  buyDate: string;
  allocation: number; // percentage
  entryPrice: number;
  currentPrice: number;
  return: number; // percentage
}

export interface Transaction {
  id: number;
  symbol: string;
  buyDate: string;
  sellDate: string;
  allocation: number;
  buyPrice: number;
  sellPrice: number;
  return: number;
}

export interface PerformanceData {
  month: string;
  portfolio: number;
  vnindex: number;
}

export interface FeatureItem {
  title: string;
  description: string;
  icon: React.ReactNode;
}

export interface PortfolioSummary {
  month: string;
  year: string;
  history: string;
}