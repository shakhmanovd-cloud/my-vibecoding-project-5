
import React from 'react';
import { AppView } from '../App';

interface FooterProps {
  onNavigate: (view: AppView) => void;
}

const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer className="bg-[#1a1c23] text-white pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
        <div className="space-y-6">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-3xl text-green-500">restaurant</span>
            <span className="font-black text-2xl tracking-tight">Блюдо №5</span>
          </div>
          <p className="text-sm text-gray-400 leading-relaxed font-medium">
            Профессиональный сервис доставки лечебного питания. Мы заботимся о вашем здоровье, предлагая вкусные и полезные блюда каждый день.
          </p>
          <div className="flex gap-3">
            <button className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-white/10 transition-colors">
              <span className="text-xs font-bold uppercase">VK</span>
            </button>
            <button className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-white/10 transition-colors">
              <span className="text-xs font-bold uppercase">TG</span>
            </button>
          </div>
        </div>

        <div className="space-y-6">
          <h4 className="text-lg font-bold">Навигация</h4>
          <ul className="space-y-3 text-sm text-gray-400">
            <li><button onClick={() => onNavigate('menu')} className="hover:text-white transition-colors">О сервисе</button></li>
            <li><button onClick={() => onNavigate('menu')} className="hover:text-white transition-colors">Меню</button></li>
            <li><button onClick={() => onNavigate('plans')} className="hover:text-white transition-colors">Тарифы</button></li>
            <li><button onClick={() => onNavigate('tips')} className="hover:text-white transition-colors">Отзывы</button></li>
          </ul>
        </div>

        <div className="space-y-6">
          <h4 className="text-lg font-bold">Контакты</h4>
          <ul className="space-y-4 text-sm text-gray-400">
            <li className="flex items-start gap-3">
              <span className="material-symbols-outlined text-[#155132]">location_on</span>
              г. Москва, ул. Здоровая, д. 5, офис 201
            </li>
            <li className="flex items-center gap-3">
              <span className="material-symbols-outlined text-[#155132]">call</span>
              +7 (495) 123-45-67
            </li>
            <li className="flex items-center gap-3">
              <span className="material-symbols-outlined text-[#155132]">mail</span>
              hello@diet5.ru
            </li>
          </ul>
        </div>

        <div className="space-y-6">
          <h4 className="text-lg font-bold">Рассылка</h4>
          <p className="text-sm text-gray-400 font-medium leading-relaxed">
            Подпишитесь на полезные статьи о здоровье и акциях.
          </p>
          <div className="flex flex-col gap-3">
            <input type="email" placeholder="Ваш Email" className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-green-500" />
            <button className="bg-[#155132] py-3 rounded-xl font-black text-sm hover:bg-[#0d3b23] transition-all">
              Подписаться
            </button>
          </div>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto px-4 pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
        <p className="text-[10px] font-medium text-gray-500">
          © 2024 Блюдо №5. Все права защищены.
        </p>
        <div className="flex gap-8 text-[10px] font-bold text-gray-500 uppercase tracking-widest">
          <a href="#" className="hover:text-white">Политика конфиденциальности</a>
          <a href="#" className="hover:text-white">Договор оферты</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
