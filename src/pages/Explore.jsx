import React, { useState, useMemo } from 'react';
import CountryCard from '../components/CountryCard';
import WeatherCard from '../components/WeatherCard';
import Spinner from '../components/Spinner';
import { FaSearch, FaMapMarkedAlt } from 'react-icons/fa';

const Explore = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [countries, setCountries] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [searchedCity, setSearchedCity] = useState('');

  const fetchCountry = async (e) => {
    e.preventDefault();
    if (!searchTerm.trim()) return;
    
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(`https://restcountries.com/v3.1/name/${searchTerm}`);
      if (!res.ok) throw new Error("Country not found");
      const data = await res.json();
      setCountries(data);
      // Pick the first country's capital for weather
      if (data[0] && data[0].capital && data[0].capital[0]) {
        setSearchedCity(data[0].capital[0]);
      } else {
        setSearchedCity('');
      }
    } catch (err) {
      setError(err.message);
      setCountries([]);
      setSearchedCity('');
    } finally {
      setLoading(false);
    }
  };

  // Memoize search results
  const renderResults = useMemo(() => {
    return countries.map(country => (
      <CountryCard key={country.cca3} country={country} />
    ));
  }, [countries]);

  return (
    <div className="container mx-auto p-4 md:p-8 animate-fade-in">
      <div className="glass rounded-3xl p-10 mb-10 shadow-lg text-center relative overflow-hidden">
        <div className="absolute top-0 right-0 -m-10 opacity-10">
          <FaMapMarkedAlt size={200} />
        </div>
        <h1 className="text-5xl font-extrabold text-slate-800 mb-4 relative z-10">Explore the World</h1>
        <p className="text-slate-600 mb-8 max-w-2xl mx-auto text-lg relative z-10">
          Search for any country to discover amazing facts, real-time weather, and save it to your travel bucket list.
        </p>
        
        <form onSubmit={fetchCountry} className="max-w-xl mx-auto relative z-10">
          <input 
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search for a country..."
            className="w-full p-4 pl-14 rounded-full border-2 border-primary-200 focus:outline-none focus:border-primary-500 shadow-sm text-lg bg-white/95 transition-all focus:shadow-md"
          />
          <FaSearch className="absolute left-6 top-1/2 transform -translate-y-1/2 text-primary-400" size={20} />
          <button 
            type="submit"
            className="absolute right-2 top-2 bottom-2 bg-primary-600 hover:bg-primary-500 text-white px-8 rounded-full font-bold transition-all shadow-md hover:shadow-lg active:scale-95"
          >
            Search
          </button>
        </form>
      </div>

      {loading && <div className="my-16"><Spinner /></div>}
      
      {error && (
        <div className="bg-red-50/90 border border-red-200 text-red-600 p-6 rounded-2xl text-center max-w-lg mx-auto shadow-sm">
          <p className="font-bold text-xl mb-2">Hmm, we couldn't find that.</p>
          <p>{error}. Please try checking the spelling.</p>
        </div>
      )}

      {countries.length > 0 && !loading && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 my-8">
          <div className="lg:col-span-8">
            <h2 className="text-2xl font-bold text-slate-800 mb-6 border-b-2 border-slate-200 pb-2">Search Results</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {renderResults}
            </div>
          </div>
          <div className="lg:col-span-4">
             <h2 className="text-2xl font-bold text-slate-800 mb-6 border-b-2 border-slate-200 pb-2">Capital Weather</h2>
             {searchedCity ? (
               <WeatherCard city={searchedCity} />
             ) : (
               <div className="glass p-8 rounded-2xl text-slate-500 text-center italic border border-slate-200">
                 No capital city data available to fetch weather.
               </div>
             )}
          </div>
        </div>
      )}
    </div>
  );
};

export default Explore;
