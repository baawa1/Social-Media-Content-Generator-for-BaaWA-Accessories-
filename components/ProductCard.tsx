import React from 'react';
import { Product } from '../types';
import { Sparkles } from 'lucide-react';

interface ProductCardProps {
  product: Product;
  onSelect: (product: Product) => void;
  isSelected: boolean;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, onSelect, isSelected }) => {
  const formatPrice = (price: string) => {
    // Remove any non-numeric chars except dot (in case CSV already has formatting)
    const num = parseFloat(price.toString().replace(/[^0-9.]/g, ''));
    return isNaN(num) ? price : num.toLocaleString('en-NG');
  };

  return (
    <div 
      onClick={() => onSelect(product)}
      className={`
        relative flex flex-col rounded-xl border p-4 cursor-pointer transition-all duration-200
        ${isSelected 
          ? 'border-indigo-600 bg-indigo-50 shadow-md ring-1 ring-indigo-600' 
          : 'border-slate-200 bg-white hover:border-indigo-300 hover:shadow-sm'
        }
      `}
    >
      <div className="relative aspect-square mb-3 overflow-hidden rounded-lg bg-gray-100">
        <img 
          src={product.images[0]} 
          alt={product.name} 
          className="h-full w-full object-cover"
          onError={(e) => {
            (e.target as HTMLImageElement).src = 'https://via.placeholder.com/300x300?text=No+Image';
          }}
        />
      </div>
      
      <div className="flex flex-col flex-grow">
        <p className="text-xs font-semibold text-indigo-600 mb-1">{product.brand}</p>
        <h3 className="text-sm font-medium text-slate-900 line-clamp-2 mb-2">{product.name}</h3>
        <div className="mt-auto flex items-center justify-between">
          <div className="flex flex-col">
            <span className="text-xs text-slate-500 line-through">₦{formatPrice(product.regularPrice)}</span>
            <span className="text-sm font-bold text-slate-900">₦{formatPrice(product.salePrice)}</span>
          </div>
          <div className="text-xs text-slate-400 font-mono">{product.sku}</div>
        </div>
      </div>

      {isSelected && (
        <div className="absolute -top-2 -right-2 bg-indigo-600 text-white p-1 rounded-full shadow-lg">
          <Sparkles size={16} />
        </div>
      )}
    </div>
  );
};