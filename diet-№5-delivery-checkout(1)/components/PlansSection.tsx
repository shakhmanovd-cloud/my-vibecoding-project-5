
import React from 'react';

const PlansSection: React.FC<{ onSelect: () => void }> = ({ onSelect }) => {
  const plans = [
    {
      title: "Beginner Week",
      price: "99",
      features: ["7 Days Menu", "Personal Coach", "Recipe Book"],
      color: "bg-blue-50",
      textColor: "text-blue-700"
    },
    {
      title: "Medical Monthly",
      price: "249",
      features: ["30 Days Menu", "Doctor Support", "Daily Analysis"],
      color: "bg-[#e8f5e9]",
      textColor: "text-[#155132]",
      popular: true
    },
    {
      title: "Family Care",
      price: "450",
      features: ["Custom for 3+", "Bulk Delivery", "Consultations"],
      color: "bg-orange-50",
      textColor: "text-orange-700"
    }
  ];

  return (
    <div className="space-y-12">
      <div className="text-center max-w-2xl mx-auto">
        <h1 className="text-4xl font-black mb-4">Subscription Plans</h1>
        <p className="text-[#8e7457]">Structured diet plans designed by nutritionists for long-term health management.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {plans.map((plan) => (
          <div key={plan.title} className={`${plan.color} rounded-3xl p-8 border border-black/5 relative overflow-hidden group hover:shadow-2xl transition-all`}>
            {plan.popular && (
              <div className="absolute top-4 right-4 bg-[#155132] text-white text-[10px] font-black px-2 py-1 rounded">MOST POPULAR</div>
            )}
            <h3 className={`text-2xl font-black ${plan.textColor} mb-2`}>{plan.title}</h3>
            <div className="flex items-baseline gap-1 mb-6">
              <span className="text-3xl font-black">${plan.price}</span>
              <span className="text-sm font-medium opacity-60">/period</span>
            </div>
            <ul className="space-y-4 mb-8">
              {plan.features.map(f => (
                <li key={f} className="flex items-center gap-2 text-sm font-bold">
                  <span className="material-symbols-outlined text-[18px]">check_circle</span>
                  {f}
                </li>
              ))}
            </ul>
            <button 
              onClick={onSelect}
              className="w-full bg-white border border-black/10 py-4 rounded-2xl font-black hover:bg-[#513415] hover:text-white transition-all shadow-sm"
            >
              Select Plan
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PlansSection;
