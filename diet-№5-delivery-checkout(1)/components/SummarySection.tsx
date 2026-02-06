
import React, { useState } from 'react';

interface SummarySectionProps {
  subtotal: number;
  deliveryFee: number;
  total: number;
  nutrition: {
    kcal: number;
    fat: number;
    protein: number;
    carbs: number;
  };
  onConfirm: () => void;
}

const SummarySection: React.FC<SummarySectionProps> = ({ subtotal, deliveryFee, total, nutrition, onConfirm }) => {
  const [deliveryTime, setDeliveryTime] = useState('morning');
  const [paymentMethod, setPaymentMethod] = useState('credit');

  return (
    <div className="space-y-6">
      {/* Nutritional Summary Widget */}
      <div className="bg-white rounded-xl border border-[#e4dcd3] p-5">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-extrabold text-lg">Daily Summary</h2>
          <span className="flex items-center gap-1.5 bg-[#e8f5e9] text-[#155132] text-[11px] font-bold px-2 py-0.5 rounded-full border border-[#155132]/20">
            <span className="material-symbols-outlined text-[14px] font-bold">verified</span>
            Safe
          </span>
        </div>

        <div className="grid grid-cols-2 gap-3 mb-4">
          <div className="bg-[#f8f7f6] border border-[#e4dcd3] rounded-lg p-3">
            <span className="text-[10px] uppercase tracking-wider font-extrabold text-[#8e7457] block mb-1">Total Kcal</span>
            <div className="flex items-baseline gap-1">
              <span className="text-xl font-black">{nutrition.kcal}</span>
              <span className="text-[11px] font-bold text-green-600">Optimum</span>
            </div>
          </div>
          <div className="bg-[#f8f7f6] border border-[#e4dcd3] rounded-lg p-3">
            <span className="text-[10px] uppercase tracking-wider font-extrabold text-[#8e7457] block mb-1">Fat</span>
            <div className="flex items-baseline gap-1">
              <span className="text-xl font-black">{nutrition.fat}g</span>
              <span className="text-[11px] font-bold text-green-600">Low</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-x-8 gap-y-2 pt-2 border-t border-dashed border-[#e4dcd3]">
          <div className="flex justify-between items-center text-sm">
            <span className="text-[#8e7457] font-medium">Protein</span>
            <span className="font-extrabold">{nutrition.protein}g</span>
          </div>
          <div className="flex justify-between items-center text-sm">
            <span className="text-[#8e7457] font-medium">Carbs</span>
            <span className="font-extrabold">{nutrition.carbs}g</span>
          </div>
        </div>
      </div>

      {/* Checkout Form Card */}
      <div className="bg-white rounded-xl border border-[#e4dcd3] p-6 space-y-6">
        <div>
          <h2 className="font-extrabold text-lg mb-4">Shipping Info</h2>
          <input 
            type="text" 
            placeholder="Delivery Address" 
            defaultValue="742 Evergreen Terrace"
            className="w-full bg-[#f8f7f6] border border-[#e4dcd3] rounded-lg px-4 py-3 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-[#155132]/20 focus:border-[#155132] transition-all"
          />
        </div>

        <div>
          <span className="text-[10px] uppercase tracking-widest font-extrabold text-[#8e7457] block mb-3">Time Slot</span>
          <div className="grid grid-cols-2 gap-3">
            <button 
              onClick={() => setDeliveryTime('morning')}
              className={`p-3 rounded-xl border transition-all text-left flex flex-col gap-1 ${deliveryTime === 'morning' ? 'border-[#155132] bg-[#e8f5e9]' : 'border-[#e4dcd3] hover:border-[#8e7457]'}`}
            >
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-[18px]">sunny</span>
                <span className="text-xs font-bold">Morning</span>
              </div>
            </button>
            <button 
              onClick={() => setDeliveryTime('evening')}
              className={`p-3 rounded-xl border transition-all text-left flex flex-col gap-1 ${deliveryTime === 'evening' ? 'border-[#155132] bg-[#e8f5e9]' : 'border-[#e4dcd3] hover:border-[#8e7457]'}`}
            >
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-[18px]">nights_stay</span>
                <span className="text-xs font-bold">Evening</span>
              </div>
            </button>
          </div>
        </div>

        <div className="pt-4 border-t border-dashed border-[#e4dcd3] space-y-2">
          <div className="flex justify-between items-center text-sm">
            <span className="text-[#8e7457] font-medium">Subtotal</span>
            <span className="font-bold">${subtotal.toFixed(2)}</span>
          </div>
          <div className="flex justify-between items-center pt-3">
            <span className="text-lg font-black">Total Payment</span>
            <span className="text-2xl font-black text-[#155132]">${total.toFixed(2)}</span>
          </div>
        </div>

        <button 
          disabled={total <= 0}
          onClick={onConfirm}
          className="w-full bg-[#155132] disabled:opacity-50 disabled:cursor-not-allowed text-white py-4 rounded-xl font-extrabold text-base flex items-center justify-center gap-2 hover:bg-[#0d3b23] active:scale-[0.98] transition-all shadow-lg shadow-[#155132]/20"
        >
          Confirm Order
          <span className="material-symbols-outlined text-[20px] font-bold">task_alt</span>
        </button>
      </div>
    </div>
  );
};

export default SummarySection;
