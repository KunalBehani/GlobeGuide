import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useAppData } from '../context/AppDataContext';
import { useNavigate, Link } from 'react-router-dom';
import { FaBookmark, FaRegBookmark } from 'react-icons/fa';

const CountryCard = ({ country }) => {
  const { currentUser } = useAuth();
  const { saveDestination, savedDestinations } = useAppData();
  const navigate = useNavigate();
  const [saving, setSaving] = useState(false);

  const isSaved = savedDestinations.some(d => d.country === country.name.common);

  const handleSave = async () => {
    if (!currentUser) {
      navigate('/login');
      return;
    }
    setSaving(true);
    try {
      await saveDestination({
        country: country.name.common,
        city: country.capital?.[0] || 'Unknown',
        region: country.region,
        flag: country.flags?.svg || country.flags?.png,
        notes: "",
        budgetEstimate: 0
      });
    } catch (err) {
      console.error("Could not save destination", err);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="glass rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-all hover:-translate-y-1 my-4 flex flex-col h-full">
      <div className="h-48 overflow-hidden relative">
        <img 
          src={country.flags?.svg || country.flags?.png} 
          alt={`Flag of ${country.name.common}`} 
          className="w-full h-full object-cover"
        />
        <div className="absolute top-0 right-0 p-3">
          <button 
            onClick={handleSave}
            disabled={saving || isSaved}
            className="bg-white/80 backdrop-blur p-2 rounded-full text-primary-600 hover:bg-white transition-colors cursor-pointer disabled:opacity-70"
            title={isSaved ? "Saved" : "Save destination"}
          >
            {isSaved ? <FaBookmark size={20} /> : <FaRegBookmark size={20} />}
          </button>
        </div>
      </div>
      <div className="p-6 flex-grow flex flex-col">
        <Link to={`/country/${encodeURIComponent(country.name.common)}`} className="hover:text-primary-600 transition-colors">
          <h2 className="text-2xl font-bold text-slate-800 mb-4">{country.name.common}</h2>
        </Link>
        <div className="grid grid-cols-2 gap-4 text-sm text-slate-600 mt-auto">
          <div>
            <p className="font-semibold text-slate-400 text-xs uppercase tracking-wider mb-1">Capital</p>
            <p className="font-medium text-slate-800 truncate">{country.capital?.[0] || 'N/A'}</p>
          </div>
          <div>
            <p className="font-semibold text-slate-400 text-xs uppercase tracking-wider mb-1">Region</p>
            <p className="font-medium text-slate-800">{country.region}</p>
          </div>
          <div>
            <p className="font-semibold text-slate-400 text-xs uppercase tracking-wider mb-1">Population</p>
            <p className="font-medium text-slate-800">{country.population.toLocaleString()}</p>
          </div>
          <div>
            <p className="font-semibold text-slate-400 text-xs uppercase tracking-wider mb-1">Currency</p>
            <p className="font-medium text-slate-800 truncate">
              {country.currencies ? Object.values(country.currencies)[0].name : 'N/A'}
            </p>
          </div>
        </div>
        <Link 
          to={`/country/${encodeURIComponent(country.name.common)}`}
          className="mt-5 text-center w-full bg-slate-100 hover:bg-slate-200 text-primary-700 font-bold py-2.5 rounded-lg transition-colors border border-slate-200 shadow-sm"
        >
          View Tourist Places
        </Link>
      </div>
    </div>
  );
};

export default CountryCard;
