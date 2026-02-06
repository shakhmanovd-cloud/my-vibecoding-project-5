
import React from 'react';

const SuccessSection: React.FC<{ onBackHome: () => void }> = ({ onBackHome }) => {
  return (
    <div className="max-w-2xl mx-auto text-center space-y-8 py-12">
      <div className="relative">
        <div className="w-32 h-32 bg-[#e8f5e9] rounded-full flex items-center justify-center mx-auto mb-4 animate-bounce">
          <span className="material-symbols-outlined text-6xl text-[#155132]">check_circle</span>
        </div>
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-48 h-48 bg-[#155132]/5 rounded-full blur-3xl -z-10"></div>
      </div>

      <div className="space-y-2">
        <h1 className="text-4xl font-black">Order Confirmed!</h1>
        <p className="text-[#8e7457] text-lg font-medium">Your healthy meal is being prepared and will be delivered within your chosen time slot.</p>
      </div>

      <div className="bg-white border border-[#e4dcd3] rounded-3xl p-8 space-y-4 shadow-sm">
        <div className="flex justify-between items-center text-sm">
          <span className="text-[#8e7457] font-bold">Order ID</span>
          <span className="font-black">#DF5-90123</span>
        </div>
        <div className="flex justify-between items-center text-sm">
          <span className="text-[#8e7457] font-bold">Status</span>
          <span className="bg-orange-100 text-orange-700 px-3 py-1 rounded-full text-xs font-black uppercase">Preparing</span>
        </div>
        <div className="flex justify-between items-center text-sm border-t border-dashed border-[#e4dcd3] pt-4">
          <span className="text-[#8e7457] font-bold">Delivery Estimate</span>
          <span className="font-black">Tomorrow, 09:30 AM</span>
        </div>
      </div>

      <button 
        onClick={onBackHome}
        className="bg-[#155132] text-white px-10 py-4 rounded-2xl font-black shadow-xl shadow-[#155132]/20 hover:scale-105 transition-all"
      >
        Back to Menu
      </button>
    </div>
  );
};

export default SuccessSection;
