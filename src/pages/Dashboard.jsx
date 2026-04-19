import React, { useEffect, useMemo } from 'react';
import { useAuth } from '../context/AuthContext';
import { useAppData } from '../context/AppDataContext';
import DestinationCard from '../components/DestinationCard';
import Spinner from '../components/Spinner';

const Dashboard = () => {
  const { savedDestinations, loading, error, refreshDestinations } = useAppData();

  useEffect(() => {
    refreshDestinations();
  }, [refreshDestinations]);

  // Use memoization for total budget
  const totalBudget = useMemo(() => {
    return savedDestinations.reduce((acc, dest) => acc + (dest.budgetEstimate || 0), 0);
  }, [savedDestinations]);

  if (loading && savedDestinations.length === 0) {
    return <div className="mt-20"><Spinner /></div>;
  }

  return (
    <div className="container mx-auto p-4 md:p-8 animate-fade-in">
      <div className="glass rounded-3xl p-8 mb-10 shadow-lg text-center relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-primary-400 to-primary-600"></div>
        <h1 className="text-4xl font-bold text-slate-800 mb-3">My Dashboard</h1>
        <p className="text-slate-600 mb-8 max-w-lg mx-auto">Manage your carefully crafted travel destinations and estimate your upcoming trip costs.</p>
        
        <div className="inline-block bg-white/70 backdrop-blur rounded-2xl p-6 shadow-sm border border-slate-200 min-w-[250px]">
          <p className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-1">Total Estimated Budget</p>
          <p className="text-5xl font-extrabold text-primary-600">${totalBudget.toLocaleString()}</p>
        </div>
      </div>

      {error && <div className="bg-red-100/80 border border-red-200 text-red-700 p-4 rounded-xl mb-6 shadow-sm">{error}</div>}

      <div className="flex justify-between items-end mb-6 border-b-2 border-slate-200 pb-3">
        <h2 className="text-2xl font-bold text-slate-800">Saved Destinations</h2>
        <span className="text-primary-600 font-bold bg-primary-100 px-4 py-1 rounded-full text-sm">{savedDestinations.length} Places</span>
      </div>

      {savedDestinations.length === 0 ? (
        <div className="text-center py-20 glass rounded-2xl border-dashed border-2 border-slate-300">
          <h3 className="text-2xl font-bold text-slate-400 mb-3">No destinations saved yet</h3>
          <p className="text-slate-500">Head over to the Explore page to search and save your future adventures.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {savedDestinations.map(dest => (
            <DestinationCard key={dest.id} destination={dest} />
          ))}
        </div>
      )}
    </div>
  );
};

export default Dashboard;
