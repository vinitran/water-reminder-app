import { Platform } from 'react-native';

export type ProductType = 'inapp' | 'subs';

export interface Product {
  productId: string;
  title: string;
  description: string;
  price: string;
  currency: string;
  type: ProductType;
  localizedPrice: string;
  subscriptionPeriod?: string;
}

export interface Purchase {
  productId: string;
  transactionId: string;
  transactionDate: number;
  transactionReceipt: string;
}

export interface PurchaseError {
  code: string;
  message: string;
}

const ANDROID_PRODUCTS: Product[] = [
  {
    productId: 'water_premium_monthly',
    title: 'Water Tracker Premium - Gói tháng',
    description: 'Truy cập tất cả tính năng cao cấp trong 1 tháng',
    price: '49000',
    currency: 'VND',
    type: 'subs',
    localizedPrice: '49.000đ',
    subscriptionPeriod: 'P1M',
  },
  {
    productId: 'water_premium_yearly',
    title: 'Water Tracker Premium - Gói năm',
    description: 'Truy cập tất cả tính năng cao cấp trong 1 năm. Tiết kiệm 32%!',
    price: '399000',
    currency: 'VND',
    type: 'subs',
    localizedPrice: '399.000đ',
    subscriptionPeriod: 'P1Y',
  },
];

class IAPMock {
  private connected = false;
  private products: Product[] = [];
  private purchases: Purchase[] = [];

  async initConnection(): Promise<boolean> {
    if (Platform.OS !== 'android') {
      return false;
    }

    console.log('[IAP Mock] Initializing connection...');
    await new Promise(resolve => setTimeout(resolve, 500));
    
    this.connected = true;
    this.products = ANDROID_PRODUCTS;
    
    console.log('[IAP Mock] Connection initialized');
    return true;
  }

  async endConnection(): Promise<void> {
    console.log('[IAP Mock] Ending connection...');
    this.connected = false;
    this.products = [];
  }

  isConnected(): boolean {
    return this.connected && Platform.OS === 'android';
  }

  async getProducts(productIds: string[]): Promise<Product[]> {
    if (!this.connected) {
      throw new Error('IAP not connected. Call initConnection() first.');
    }

    console.log('[IAP Mock] Getting products:', productIds);
    await new Promise(resolve => setTimeout(resolve, 300));

    const filteredProducts = this.products.filter(p => 
      productIds.includes(p.productId)
    );

    console.log('[IAP Mock] Products retrieved:', filteredProducts.length);
    return filteredProducts;
  }

  async requestPurchase(productId: string): Promise<Purchase> {
    if (!this.connected) {
      throw new Error('IAP not connected. Call initConnection() first.');
    }

    console.log('[IAP Mock] Requesting purchase for:', productId);
    
    await new Promise(resolve => setTimeout(resolve, 1000));

    const random = Math.random();
    if (random > 0.9) {
      const error: PurchaseError = {
        code: 'E_USER_CANCELLED',
        message: 'User cancelled the purchase',
      };
      throw error;
    }

    const purchase: Purchase = {
      productId,
      transactionId: `mock_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      transactionDate: Date.now(),
      transactionReceipt: `mock_receipt_${Date.now()}`,
    };

    this.purchases.push(purchase);
    console.log('[IAP Mock] Purchase successful:', purchase.transactionId);
    
    return purchase;
  }

  async getAvailablePurchases(): Promise<Purchase[]> {
    if (!this.connected) {
      throw new Error('IAP not connected. Call initConnection() first.');
    }

    console.log('[IAP Mock] Getting available purchases...');
    await new Promise(resolve => setTimeout(resolve, 200));
    
    return [...this.purchases];
  }

  async finishTransaction(purchase: Purchase): Promise<void> {
    console.log('[IAP Mock] Finishing transaction:', purchase.transactionId);
    await new Promise(resolve => setTimeout(resolve, 200));
  }
}

export const IAPService = new IAPMock();

export const PRODUCT_IDS = {
  MONTHLY: 'water_premium_monthly',
  YEARLY: 'water_premium_yearly',
} as const;
