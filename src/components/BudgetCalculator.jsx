import React, { useState } from 'react';
import { useAppData } from '../context/AppDataContext';
import { FaCalculator } from 'react-icons/fa';

const BudgetCalculator = ({ destination }) => {
  const [days, setDays] = useState(1);
  const [dailyBudget, setDailyBudget] = useState(0);
  const { saveDestination } = useAppData();
  const [saving, setSaving] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);

  const total = days * dailyBudget;

  const handleUpdate = async () => {
    setSaving(true);
    try {
      await saveDestination({
        ...destination,
        budgetEstimate: total
      });
      setIsExpanded(false);
    } catch (err) {
      console.error(err);
    } finally {
      setSaving(false);
    }
  };

  if (!isExpanded) {
    return (
      <button 
        onClick={() => setIsExpanded(true)}
        className="w-full flex items-center justify-center gap-2 text-sm bg-white/50 hover:bg-white/80 transition-colors py-2 rounded-lg text-slate-700 font-medium border border-slate-200"
      >
        <FaCalculator /> {destination.budgetEstimate > 0 ? "Update Budget" : "Calculate Budget"}
      </button>
    );
  }

  return (
    <div className="p-4 bg-white/70 backdrop-blur rounded-lg border border-slate-200 mt-2 shadow-inner">
      <div className="flex justify-between items-center mb-3">
        <h4 className="font-bold text-slate-700 text-sm">Estimate Cost</h4>
        <button onClick={() => setIsExpanded(false)} className="text-xs text-slate-500 hover:text-slate-800">Cancel</button>
      </div>
      <div className="grid grid-cols-2 gap-3 mb-3">
        <div>
          <label className="block text-xs font-semibold text-slate-500 mb-1">Days</label>
          <input 
            type="number" 
            min="1" 
            value={days} 
            onChange={(e) => setDays(Number(e.target.value))}
            className="w-full p-2 border border-slate-300 rounded focus:ring-primary-500 focus:outline-none text-sm"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-500 mb-1">Daily Budget ($)</label>
          <input 
            type="number" 
            min="0" 
            value={dailyBudget} 
            onChange={(e) => setDailyBudget(Number(e.target.value))}
            className="w-full p-2 border border-slate-300 rounded focus:ring-primary-500 focus:outline-none text-sm"
          />
        </div>
      </div>
      <div className="flex justify-between items-center bg-slate-100 p-2 rounded mb-3">
        <span className="font-semibold text-slate-600 text-sm">Total:</span>
        <span className="text-lg font-bold text-primary-600">${total}</span>
      </div>
      <button 
        onClick={handleUpdate}
        disabled={saving || total === 0}
        className="w-full bg-primary-600 hover:bg-primary-500 text-white font-semibold py-2 rounded transition-colors disabled:opacity-50 text-sm shadow cursor-pointer"
      >
        {saving ? 'Updating...' : 'Save Estimate'}
      </button>
    </div>
  );
};

export default BudgetCalculator;
