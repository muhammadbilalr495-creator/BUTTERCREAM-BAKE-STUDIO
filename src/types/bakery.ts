export type CategoryId =
  | 'all'
  | 'bento'
  | 'vintage'
  | 'wedding'
  | 'cookies'
  | 'floral';

export interface Product {
  id: string;
  title: string;
  category: Exclude<CategoryId, 'all'>;
  categoryLabel: string;
  pricePkr: number;
  weightTag: string;
  craftNote: string;
  description: string;
  flavors: string[];
  actionType: 'add' | 'inquire';
  imageSrc?: string;
  visualType?: 'photo' | 'floral-bouquet';
  servings: string;
  prepTime: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
  selectedFlavor: string;
}

export interface ClientDiaryReview {
  id: string;
  clientName: string;
  eventTitle: string;
  location: string;
  date: string;
  quote: string;
  orderedItem: string;
  rating: number;
}

export interface CustomCakeOrder {
  eventType: string;
  sizeTier: string;
  flavor: string;
  deliveryArea: string;
  deliveryDate: string;
  inscription: string;
  floralPairing: boolean;
}
