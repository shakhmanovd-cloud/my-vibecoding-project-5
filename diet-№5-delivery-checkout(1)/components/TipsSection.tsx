
import React from 'react';

const TipsSection: React.FC = () => {
  const allowed = ["Steamed Meat", "Baked Fish", "Cottage Cheese", "Zucchini", "Oatmeal", "Pumpkin"];
  const restricted = ["Fried Food", "Spicy Spices", "Fresh Bread", "Coffee", "Alcohol", "Fatty Pork"];

  return (
    <div className="space-y-12 max-w-4xl mx-auto">
      <div className="text-center">
        <h1 className="text-4xl font-black mb-4">Diet №5 Guide</h1>
        <p className="text-[#8e7457]">Essential rules for keeping your digestive system happy and healthy.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="bg-green-50 rounded-3xl p-8 border border-green-100">
          <div className="flex items-center gap-3 mb-6">
            <span className="material-symbols-outlined text-green-600 text-3xl">task_alt</span>
            <h2 className="text-2xl font-black text-green-900">Recommended</h2>
          </div>
          <div className="grid grid-cols-1 gap-3">
            {allowed.map(item => (
              <div key={item} className="bg-white/80 p-3 rounded-xl flex items-center gap-3 font-bold text-green-800">
                <span className="w-2 h-2 rounded-full bg-green-400"></span>
                {item}
              </div>
            ))}
          </div>
        </div>

        <div className="bg-red-50 rounded-3xl p-8 border border-red-100">
          <div className="flex items-center gap-3 mb-6">
            <span className="material-symbols-outlined text-red-600 text-3xl">cancel</span>
            <h2 className="text-2xl font-black text-red-900">Avoid</h2>
          </div>
          <div className="grid grid-cols-1 gap-3">
            {restricted.map(item => (
              <div key={item} className="bg-white/80 p-3 rounded-xl flex items-center gap-3 font-bold text-red-800">
                <span className="w-2 h-2 rounded-full bg-red-400"></span>
                {item}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-[#155132] text-white rounded-3xl p-10 flex flex-col md:flex-row items-center gap-8">
        <div className="flex-grow space-y-4 text-center md:text-left">
          <h2 className="text-3xl font-black">Need a Consultation?</h2>
          <p className="text-white/80 font-medium">Talk to our certified nutritionists to personalize your meal plan based on your specific medical history.</p>
        </div>
        <button className="bg-white text-[#155132] px-8 py-4 rounded-2xl font-black hover:scale-105 transition-all flex-shrink-0">
          Book a Call
        </button>
      </div>
    </div>
  );
};

export default TipsSection;
