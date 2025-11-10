export type Category = 'Điện tử' | 'Quần áo' | 'Đồ ăn' | 'Sách' | 'Khác';

export interface Product {
  id: number;
  ten: string;
  danhMuc: Category;
  gia: number;
  soLuong: number;
  moTa: string;
}

export type Action =
  | { type: 'add'; payload: Product }
  | { type: 'update'; payload: Product }
  | { type: 'delete'; payload: number }
  | { type: 'init'; payload: Product[] };

export const productReducer = (state: Product[], action: Action): Product[] => {
  switch (action.type) {
    case 'add':
      return [...state, action.payload];
    case 'update':
      return state.map(p => (p.id === action.payload.id ? action.payload : p));
    case 'delete':
      return state.filter(p => p.id !== action.payload);
    case 'init':
      return [...action.payload];
    default:
      return state;
  }
};
