
import React, { useState } from 'react';
import Header from './components/Header';
import CartSection from './components/CartSection';
import MenuSection from './components/MenuSection';
import SummarySection from './components/SummarySection';
import PlansSection from './components/PlansSection';
import TipsSection from './components/TipsSection';
import SuccessSection from './components/SuccessSection';
import Footer from './components/Footer';

export interface Dish {
  id: number;
  name: string;
  description: string;
  badge: string | null;
  price: number;
  image: string;
  category: string;
  calories: number;
  tags?: string[];
  protein: number;
  fat: number;
  carbs: number;
}

export interface CartItem extends Dish {
  quantity: number;
}

export type AppView = 'menu' | 'cart' | 'plans' | 'tips' | 'success';

const App: React.FC = () => {
  const [view, setView] = useState<AppView>('menu');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isAnimating, setIsAnimating] = useState(false);

  const availableDishes: Dish[] = [
    {
      id: 1,
      name: "Паровая индейка с овощами",
      description: "Сочное филе индейки на пару с гарниром из брокколи и моркови.",
      badge: null,
      price: 14.50,
      image: "https://images.unsplash.com/photo-1529042410759-befb1204b468?auto=format&fit=crop&q=80&w=400",
      category: "Main",
      calories: 320,
      tags: ["ИНДЕЙКА", "БРОККОЛИ", "МОРКОВЬ"],
      protein: 28, fat: 8, carbs: 12
    },
    {
      id: 2,
      name: "Запеченное яблоко с медом",
      description: "Классический десерт стола №5. Сладкое яблоко, запеченное до мягкости.",
      badge: null,
      price: 8.50,
      image: "https://images.unsplash.com/photo-1567306226416-28f0efdc88ce?auto=format&fit=crop&q=80&w=400",
      category: "Dessert",
      calories: 180,
      tags: ["ЯБЛОКО", "МЕД", "КОРИЦА"],
      protein: 1, fat: 0, carbs: 45
    },
    {
      id: 3,
      name: "Тыквенный крем-суп",
      description: "Нежный суп-пюре с добавлением сливок и тыквенных семечек.",
      badge: null,
      price: 11.00,
      image: "https://images.unsplash.com/photo-1547592166-23ac45744acd?auto=format&fit=crop&q=80&w=400",
      category: "Soup",
      calories: 230,
      tags: ["ТЫКВА", "СЛИВКИ", "СЕМЕНА"],
      protein: 4, fat: 12, carbs: 28
    }
  ];

  const handleNavigate = (newView: AppView) => {
    setIsAnimating(true);
    setTimeout(() => {
      setView(newView);
      window.scrollTo(0, 0);
      setIsAnimating(false);
    }, 250);
  };

  const addToCart = (dish: Dish) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === dish.id);
      if (existing) {
        return prev.map(item => item.id === dish.id ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...prev, { ...dish, quantity: 1 }];
    });
  };

  const updateQuantity = (id: number, delta: number) => {
    setCart(prev => prev.map(item => 
      item.id === id ? { ...item, quantity: Math.max(1, item.quantity + delta) } : item
    ));
  };

  const removeItem = (id: number) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  const handleConfirmOrder = () => {
    handleNavigate('success');
    setCart([]);
  };

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const total = subtotal + (cart.length > 0 ? 4.50 : 0);

  const nutrition = {
    kcal: cart.reduce((sum, item) => sum + (item.calories * item.quantity), 0),
    fat: cart.reduce((sum, item) => sum + (item.fat * item.quantity), 0),
    protein: cart.reduce((sum, item) => sum + (item.protein * item.quantity), 0),
    carbs: cart.reduce((sum, item) => sum + (item.carbs * item.quantity), 0)
  };

  return (
    <div className="min-h-screen flex flex-col text-[#1d1d1b] bg-[#f8fcf8]">
      <Header cartCount={cartCount} onNavigate={handleNavigate} currentView={view} />
      
      <main className={`flex-grow transition-all duration-300 transform ${isAnimating ? 'opacity-0 translate-y-4' : 'opacity-100 translate-y-0'}`}>
        {view === 'menu' && <MenuSection dishes={availableDishes} onAddToCart={addToCart} onNavigate={handleNavigate} />}
        {view === 'plans' && <div className="max-w-7xl mx-auto px-4 py-12"><PlansSection onSelect={() => handleNavigate('menu')} /></div>}
        {view === 'tips' && <div className="max-w-7xl mx-auto px-4 py-12"><TipsSection /></div>}
        {view === 'success' && <div className="max-w-7xl mx-auto px-4 py-12"><SuccessSection onBackHome={() => handleNavigate('menu')} /></div>}
        {view === 'cart' && (
          <div className="max-w-7xl mx-auto px-4 py-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7">
              <CartSection items={cart} onUpdateQuantity={updateQuantity} onRemove={removeItem} onBackToMenu={() => handleNavigate('menu')} />
            </div>
            <div className="lg:col-span-5 space-y-6 lg:sticky lg:top-24">
              <SummarySection subtotal={subtotal} deliveryFee={4.50} total={total} nutrition={nutrition} onConfirm={handleConfirmOrder} />
            </div>
          </div>
        )}
      </main>

      <Footer onNavigate={handleNavigate} />
    </div>
  );
};

export default App;
