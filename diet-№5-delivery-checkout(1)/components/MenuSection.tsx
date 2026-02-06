
import React from 'react';
import { Dish, AppView } from '../App';

interface MenuSectionProps {
  dishes: Dish[];
  onAddToCart: (dish: Dish) => void;
  onNavigate: (view: AppView) => void;
}

const MenuSection: React.FC<MenuSectionProps> = ({ dishes, onAddToCart, onNavigate }) => {
  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-12 pb-20 lg:pt-24 lg:pb-32 bg-gradient-to-b from-[#f0f9f4] to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8 z-10">
            <div className="inline-flex items-center gap-2 bg-[#155132]/5 px-4 py-2 rounded-full border border-[#155132]/10">
              <span className="w-2 h-2 rounded-full bg-[#155132]"></span>
              <span className="text-[10px] font-bold text-[#155132] uppercase tracking-widest">Клинически доказанная эффективность</span>
            </div>
            <h1 className="text-5xl lg:text-7xl font-black text-[#1d1d1b] leading-[1.1]">
              Здоровье через питание: <span className="text-[#155132]">Диета №5</span>
            </h1>
            <p className="text-lg text-gray-500 max-w-lg leading-relaxed">
              Лечебное питание для восстановления печени и улучшения пищеварения. Разработано врачами, приготовлено шеф-поварами.
            </p>
            <div className="flex flex-wrap gap-4">
              <button 
                onClick={() => document.getElementById('menu-items')?.scrollIntoView({ behavior: 'smooth' })}
                className="bg-[#155132] text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-[#0d3b23] transition-all flex items-center gap-2"
              >
                Посмотреть меню
                <span className="material-symbols-outlined">arrow_right_alt</span>
              </button>
              <button className="bg-white border border-gray-200 text-gray-700 px-8 py-4 rounded-full font-bold text-lg hover:bg-gray-50 transition-all">
                Узнать больше
              </button>
            </div>
            <div className="flex items-center gap-4 pt-4">
              <div className="flex -space-x-3">
                {[1, 2, 3].map(i => (
                  <div key={i} className="w-10 h-10 rounded-full border-2 border-white bg-gray-200 overflow-hidden">
                    <img src={`https://i.pravatar.cc/100?img=${i+10}`} alt="user" />
                  </div>
                ))}
              </div>
              <div className="text-sm font-medium">
                <span className="font-bold">2,500+</span> довольных клиентов
              </div>
            </div>
          </div>
          <div className="relative">
            <div className="relative z-10 rounded-[3rem] overflow-hidden shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1543332164-6e82f355badc?auto=format&fit=crop&q=80&w=800" 
                alt="Health bowl" 
                className="w-full h-auto"
              />
              <div className="absolute bottom-6 left-6 bg-white/90 backdrop-blur px-6 py-4 rounded-2xl shadow-xl flex items-center gap-4">
                <div className="bg-[#155132] text-white p-2 rounded-lg">
                  <span className="material-symbols-outlined text-[20px]">medical_services</span>
                </div>
                <div>
                  <p className="text-[10px] uppercase font-bold text-gray-400">Рекомендовано</p>
                  <p className="text-sm font-black text-[#155132]">Гастроэнтерологами</p>
                </div>
              </div>
            </div>
            {/* Decorative blob */}
            <div className="absolute -top-10 -right-10 w-64 h-64 bg-[#155132]/10 rounded-full blur-3xl -z-0"></div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 text-center mb-16">
          <p className="text-[#155132] text-sm font-black uppercase tracking-widest mb-4">Медицинская польза</p>
          <h2 className="text-4xl font-black">Почему "Стол №5" эффективен?</h2>
          <div className="w-20 h-1 bg-[#e4dcd3] mx-auto mt-6"></div>
        </div>
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { icon: 'favorite', title: 'Поддержка печени', text: 'Снижение нагрузки на печень благодаря исключению тугоплавких жиров.' },
            { icon: 'verified_user', title: 'Бережное пищеварение', text: 'Механическое и химическое щажение органов ЖКТ.' },
            { icon: 'eco', title: 'Натуральные продукты', text: 'Используем только органические овощи и диетическое мясо.' },
            { icon: 'schedule', title: 'Режим питания', text: 'Дробное питание 5-6 раз в день способствует нормализации метаболизма.' }
          ].map((f, i) => (
            <div key={i} className="p-8 rounded-[2rem] bg-[#f8fcf8] border border-gray-100 space-y-4 hover:shadow-lg transition-all">
              <div className="w-12 h-12 rounded-xl bg-white shadow-sm flex items-center justify-center text-[#155132]">
                <span className="material-symbols-outlined">{f.icon}</span>
              </div>
              <h3 className="text-lg font-black">{f.title}</h3>
              <p className="text-sm text-gray-500 leading-relaxed">{f.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Menu Grid Section */}
      <section id="menu-items" className="py-24 bg-[#f8fcf8]">
        <div className="max-w-7xl mx-auto px-4 flex justify-between items-end mb-12">
          <div>
            <p className="text-[#155132] text-sm font-black uppercase tracking-widest mb-2">Меню недели</p>
            <h2 className="text-4xl font-black">Сбалансированные блюда</h2>
          </div>
          <button className="text-gray-400 font-bold hover:text-[#155132] flex items-center gap-2 transition-all">
            Все меню на неделю <span className="material-symbols-outlined">arrow_forward</span>
          </button>
        </div>
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {dishes.map((dish) => (
            <div key={dish.id} className="bg-white rounded-[2rem] overflow-hidden border border-gray-100 group hover:shadow-2xl transition-all">
              <div className="relative aspect-[4/3] overflow-hidden">
                <img src={dish.image} alt={dish.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                <div className="absolute top-4 right-4 bg-black/30 backdrop-blur-md text-white text-[11px] font-bold px-3 py-1 rounded-full">
                  <span className="material-symbols-outlined text-[14px] align-middle mr-1">local_fire_department</span>
                  {dish.calories} ккал
                </div>
              </div>
              <div className="p-8 space-y-6">
                <div>
                  <h3 className="text-xl font-black mb-2">{dish.name}</h3>
                  <p className="text-sm text-gray-500 line-clamp-2">{dish.description}</p>
                </div>
                {dish.tags && (
                  <div className="flex flex-wrap gap-2">
                    {dish.tags.map(t => (
                      <span key={t} className="text-[10px] font-black text-gray-400 border border-gray-100 px-2 py-1 rounded tracking-tighter uppercase">{t}</span>
                    ))}
                  </div>
                )}
                <button 
                  onClick={() => onAddToCart(dish)}
                  className="w-full bg-[#f8fcf8] hover:bg-[#155132] hover:text-white border border-gray-100 py-4 rounded-2xl font-black text-sm transition-all flex items-center justify-center gap-2 group/btn"
                >
                  <span className="material-symbols-outlined text-[20px]">add_shopping_cart</span>
                  Добавить в корзину
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-24 bg-[#155132] text-white">
        <div className="max-w-7xl mx-auto px-4 text-center mb-16">
          <p className="text-white/60 text-sm font-black uppercase tracking-widest mb-4">Отзывы</p>
          <h2 className="text-4xl font-black">Истории выздоровления</h2>
        </div>
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { name: 'Мария Смирнова', text: 'После обострения гастрита врач назначил диету №5. Я думала это будет пресно и невкусно, но ваш сервис меня спас! Тыквенный суп просто божественный.' },
            { name: 'Алексей Петров', text: 'Удобная доставка, все всегда свежее. Главное - ушла тяжесть после еды. Чувствую себя намного энергичнее.' },
            { name: 'Елена Волкова', text: 'Заказываю рацион для мамы, ей очень нравится. Порции большие, меню разнообразное. Спасибо за заботу о клиентах!' }
          ].map((t, i) => (
            <div key={i} className="bg-white/10 backdrop-blur-lg border border-white/10 p-8 rounded-[2rem] space-y-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-white/20"></div>
                <div>
                  <h4 className="font-bold">{t.name}</h4>
                  <div className="flex text-yellow-400">
                    {[1,2,3,4,5].map(s => <span key={s} className="material-symbols-outlined text-[14px] fill-current">star</span>)}
                  </div>
                </div>
              </div>
              <p className="text-sm italic leading-relaxed opacity-80">"{t.text}"</p>
            </div>
          ))}
        </div>
        <div className="flex justify-center gap-2 mt-12">
          <div className="w-2 h-2 rounded-full bg-white"></div>
          <div className="w-2 h-2 rounded-full bg-white/30"></div>
          <div className="w-2 h-2 rounded-full bg-white/30"></div>
        </div>
      </section>

      {/* Lead Form Section */}
      <section className="py-24">
        <div className="max-w-5xl mx-auto px-4 bg-gradient-to-br from-[#f0f9f4] to-white rounded-[3rem] p-12 lg:p-20 relative overflow-hidden shadow-sm border border-[#155132]/5">
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h2 className="text-4xl font-black">Нужна помощь с выбором рациона?</h2>
              <p className="text-gray-500 font-medium">Оставьте заявку, и наш диетолог свяжется с вами, чтобы подобрать идеальное меню под ваши медицинские показания.</p>
              <form className="space-y-4 pt-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[10px] font-black uppercase text-gray-400 px-2">Ваше имя</label>
                    <input type="text" placeholder="Иван Иванов" className="w-full bg-white border border-gray-100 rounded-xl px-4 py-3 focus:outline-[#155132]" />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-black uppercase text-gray-400 px-2">Телефон</label>
                    <input type="tel" placeholder="+7 (999) 000-00-00" className="w-full bg-white border border-gray-100 rounded-xl px-4 py-3 focus:outline-[#155132]" />
                  </div>
                </div>
                <button className="w-full bg-[#155132] text-white py-4 rounded-xl font-black hover:bg-[#0d3b23] transition-all flex items-center justify-center gap-2">
                  Получить бесплатную консультацию
                  <span className="material-symbols-outlined">play_arrow</span>
                </button>
              </form>
            </div>
            <div className="hidden lg:block">
              <div className="w-64 h-64 bg-gray-200 rounded-full mx-auto overflow-hidden relative border-8 border-white shadow-2xl">
                <img src="https://images.unsplash.com/photo-1559839734-2b71f1536783?auto=format&fit=crop&q=80&w=400" alt="Doctor" className="w-full h-full object-cover" />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default MenuSection;
