
import React from 'react';

interface CartItemProps {
  id: number;
  name: string;
  description: string;
  badge: string | null;
  price: number;
  quantity: number;
  image: string;
  onUpdateQuantity: (id: number, delta: number) => void;
  onRemove: (id: number) => void;
}

const CartItem: React.FC<CartItemProps> = ({ id, name, description, badge, price, quantity, image, onUpdateQuantity, onRemove }) => {
  return (
    <div className="bg-white rounded-xl border border-[#e4dcd3] p-4 flex flex-col sm:flex-row gap-4 items-center">
      <div className="w-24 h-24 rounded-lg overflow-hidden bg-gray-100 flex-shrink-0">
        <img src={image} alt={name} className="w-full h-full object-cover" />
      </div>
      
      <div className="flex-grow text-center sm:text-left">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-1">
          <h3 className="font-bold text-lg leading-tight">{name}</h3>
          <span className="font-bold text-lg">${price.toFixed(2)}</span>
        </div>
        <p className="text-[#8e7457] text-sm mb-2 line-clamp-1">{description}</p>
        {badge && (
          <span className="inline-block bg-[#e8f5e9] text-[#155132] text-[11px] font-bold px-2 py-0.5 rounded border border-[#155132]/20">
            {badge}
          </span>
        )}
      </div>

      <div className="flex items-center gap-6 mt-2 sm:mt-0">
        <div className="flex items-center bg-[#f8f7f6] border border-[#e4dcd3] rounded-full px-2">
          <button 
            onClick={() => onUpdateQuantity(id, -1)}
            className="w-8 h-8 flex items-center justify-center hover:text-[#155132] transition-colors"
          >
            <span className="material-symbols-outlined text-[18px]">remove</span>
          </button>
          <span className="w-8 text-center font-bold text-sm">{quantity}</span>
          <button 
            onClick={() => onUpdateQuantity(id, 1)}
            className="w-8 h-8 flex items-center justify-center hover:text-[#155132] transition-colors"
          >
            <span className="material-symbols-outlined text-[18px]">add</span>
          </button>
        </div>
        
        <button 
          onClick={() => onRemove(id)}
          className="text-[#e4dcd3] hover:text-red-500 transition-colors"
        >
          <span className="material-symbols-outlined text-[22px]">delete</span>
        </button>
      </div>
    </div>
  );
};

interface CartSectionProps {
  items: any[];
  onUpdateQuantity: (id: number, delta: number) => void;
  onRemove: (id: number) => void;
  onBackToMenu: () => void;
}

const CartSection: React.FC<CartSectionProps> = ({ items, onUpdateQuantity, onRemove, onBackToMenu }) => {
  return (
    <div className="space-y-6">
      <div className="mb-2">
        <h1 className="text-4xl font-black mb-2">Checkout</h1>
        <p className="text-[#8e7457]">Final step to your healthy meal plan.</p>
      </div>

      <div className="space-y-4">
        {items.length > 0 ? (
          items.map(item => (
            <CartItem 
              key={item.id} 
              {...item} 
              onUpdateQuantity={onUpdateQuantity} 
              onRemove={onRemove} 
            />
          ))
        ) : (
          <div className="bg-white rounded-2xl border-2 border-dashed border-[#e4dcd3] p-16 text-center space-y-6">
            <div className="w-20 h-20 bg-[#f8f7f6] rounded-full flex items-center justify-center mx-auto">
              <span className="material-symbols-outlined text-4xl text-[#e4dcd3]">shopping_cart_off</span>
            </div>
            <div>
              <h2 className="text-xl font-bold">Your cart is empty</h2>
              <p className="text-[#8e7457] mt-1">Looks like you haven't added any meals yet.</p>
            </div>
            <button 
              onClick={onBackToMenu}
              className="bg-[#155132] text-white px-8 py-3 rounded-xl font-bold shadow-lg hover:bg-[#0d3b23] transition-all"
            >
              Browse Menu
            </button>
          </div>
        )}
      </div>

      {items.length > 0 && (
        <button 
          onClick={onBackToMenu}
          className="flex items-center gap-2 text-[#155132] font-bold text-sm hover:underline transition-all"
        >
          <span className="material-symbols-outlined text-[20px]">arrow_back</span>
          Continue Shopping
        </button>
      )}
    </div>
  );
};

export default CartSection;
