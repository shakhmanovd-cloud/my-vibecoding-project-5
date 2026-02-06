
import React from 'react';
import { AppView } from '../App';

interface HeaderProps {
  cartCount: number;
  onNavigate: (view: AppView) => void;
  currentView: AppView;
}

const Header: React.FC<HeaderProps> = ({ cartCount, onNavigate, currentView }) => {
  const navItems: { label: string, view: AppView }[] = [
    { label: 'Меню', view: 'menu' },
    { label: 'Преимущества', view: 'plans' }, // Simplified mapping
    { label: 'Отзывы', view: 'tips' },     // Simplified mapping
    { label: 'Контакты', view: 'menu' }    // Placeholder
  ];

  return (
    <header className="bg-white/80 backdrop-blur-md sticky top-0 z-50 border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        <button 
          onClick={() => onNavigate('menu')}
          className="flex items-center gap-2 group"
        >
          <div className="bg-[#155132] p-1.5 rounded-xl group-hover:scale-110 transition-transform">
            <span className="material-symbols-outlined text-white font-bold text-2xl">restaurant</span>
          </div>
          <span className="font-black text-xl tracking-tight text-[#1d1d1b]">Блюдо №5</span>
        </button>

        <nav className="hidden lg:flex items-center gap-10">
          {navItems.map((item) => (
            <button 
              key={item.label}
              onClick={() => onNavigate(item.view)}
              className={`text-[13px] font-bold transition-all hover:text-[#155132] ${currentView === item.view ? 'text-[#155132]' : 'text-gray-400'}`}
            >
              {item.label}
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <button 
            onClick={() => onNavigate('cart')}
            className={`relative p-2 rounded-full transition-all ${currentView === 'cart' ? 'bg-[#155132] text-white' : 'hover:bg-gray-100'}`}
          >
            <span className="material-symbols-outlined text-[24px]">shopping_basket</span>
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 w-5 h-5 flex items-center justify-center text-[10px] font-bold rounded-full bg-orange-500 text-white border-2 border-white">
                {cartCount}
              </span>
            )}
          </button>
          <button className="hidden sm:block bg-[#155132] text-white px-6 py-2.5 rounded-full text-xs font-black uppercase tracking-wider hover:bg-[#0d3b23] transition-all">
            Связаться с нами
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
