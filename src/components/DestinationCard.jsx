import React from 'react';
import { useAppData } from '../context/AppDataContext';
import { FaTrashAlt, FaMapMarkerAlt } from 'react-icons/fa';
import BudgetCalculator from './BudgetCalculator';

const DestinationCard = ({ destination }) => {
  const { removeDestination } = useAppData();

  const handleRemove = async () => {
    if (window.confirm(`Are you sure you want to remove ${destination.city}?`)) {
      await removeDestination(destination.id);
    }
  };

  return (
    <div className="glass rounded-xl overflow-hidden shadow-lg flex flex-col h-full hover:shadow-xl transition-shadow relative">
      <div className="h-32 relative">
        <img 
          src={destination.flag} 
          alt={destination.country} 
          className="w-full h-full object-cover"
        />
        <button 
          onClick={handleRemove}
          className="absolute top-2 right-2 bg-red-500/90 hover:bg-red-600 text-white p-2 rounded-full shadow-md transition-colors backdrop-blur-sm"
          title="Remove destination"
        >
          <FaTrashAlt size={14} />
        </button>
      </div>
      <div className="p-5 flex-grow flex flex-col">
        <h3 className="text-xl font-bold text-slate-800 flex items-center gap-2 mb-1">
          <FaMapMarkerAlt className="text-primary-500" size={16} />
          {destination.city}
        </h3>
        <p className="text-slate-600 font-medium mb-3">{destination.country}</p>
        
        <div className="pt-3 border-t border-slate-200/50 grid grid-cols-2 gap-2 text-sm mb-4">
          <div>
            <p className="text-slate-400 text-xs font-semibold uppercase">Region</p>
            <p className="text-slate-800 font-medium">{destination.region}</p>
          </div>
          <div>
            <p className="text-slate-400 text-xs font-semibold uppercase">Budget Est.</p>
            <p className="text-green-600 font-bold">${destination.budgetEstimate}</p>
          </div>
        </div>
        
        {destination.notes && destination.notes.includes("BOOKING CONFIRMED") && (
          <div className="mb-4 bg-primary-50 p-3 rounded-lg border border-primary-100">
            <p className="text-xs font-bold text-primary-600 mb-1">TRAVEL PACKAGE</p>
            <p className="text-sm font-medium text-slate-700">{destination.notes.replace('BOOKING CONFIRMED: ', '')}</p>
          </div>
        )}
        
        <div className="mt-auto">
          <BudgetCalculator destination={destination} />
        </div>
      </div>
    </div>
  );
};

export default DestinationCard;
