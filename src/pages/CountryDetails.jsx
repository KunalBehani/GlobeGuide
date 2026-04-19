import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { FaArrowLeft, FaMapMarkerAlt, FaInfoCircle, FaExternalLinkAlt, FaMoneyBillWave, FaSuitcaseRolling, FaCheckCircle, FaExchangeAlt, FaPassport, FaSun, FaExclamationTriangle } from 'react-icons/fa';
import Spinner from '../components/Spinner';
import { getCountryCostMultiplier } from '../utils/costEstimator';
import { getTravelIntelligence } from '../utils/travelIntelligence';
import { useAuth } from '../context/AuthContext';
import { useAppData } from '../context/AppDataContext';

const CountryDetails = () => {
  const { name } = useParams();
  const navigate = useNavigate();
  const [country, setCountry] = useState(null);
  const [places, setPlaces] = useState([]);
  const [exchangeRates, setExchangeRates] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  // Estimator & Currency States
  const [styleMultiplier, setStyleMultiplier] = useState(1.0);
  const [estDays, setEstDays] = useState(7);
  const [estTravelers, setEstTravelers] = useState(1);
  const [baseAmount, setBaseAmount] = useState('100');
  const [baseCurrency, setBaseCurrency] = useState('USD');
  
  const { currentUser } = useAuth();
  const { saveDestination } = useAppData();
  const [bookingPkg, setBookingPkg] = useState(null);

  // Modal States
  const [showBookingModal, setShowBookingModal] = useState(false);
  const [selectedPkg, setSelectedPkg] = useState(null);
  const [travelDate, setTravelDate] = useState("");
  const [travelers, setTravelers] = useState(1);

  const openBookingModal = (pkg, pkgPrice) => {
    if (!currentUser) {
      alert("Please log in to book a package.");
      navigate('/login');
      return;
    }
    setSelectedPkg({ ...pkg, defaultPrice: pkgPrice });
    setShowBookingModal(true);
  };

  const confirmBooking = async () => {
    setBookingPkg(selectedPkg.title);
    
    // Prevent infinite hanging if Firestore DB sits uninitialized
    const timeoutPromise = new Promise((_, reject) => {
      setTimeout(() => reject(new Error("Database connection timed out. Please make sure your Firestore Database is created and enabled in your Firebase console!")), 6000);
    });

    const savePromise = saveDestination({
      country: country.name.common,
      city: country.capital?.[0] || 'Package Tour',
      region: country.region,
      flag: country.flags?.svg || country.flags?.png,
      notes: `BOOKING CONFIRMED: ${selectedPkg.title} for ${travelers} travelers on ${travelDate}`,
      budgetEstimate: selectedPkg.defaultPrice * travelers
    });

    try {
      await Promise.race([savePromise, timeoutPromise]);
      alert(`Booking Confirmed! The itinerary has been synced to your Dashboard.`);
      setShowBookingModal(false);
    } catch (err) {
      console.error(err);
      alert(`Booking Failed: ${err.message}`);
    } finally {
      setBookingPkg(null);
    }
  };

  useEffect(() => {
    const fetchCountryAndPlaces = async () => {
      setLoading(true);
      try {
        const countryRes = await fetch(`https://restcountries.com/v3.1/name/${name}?fullText=true`);
        if (!countryRes.ok) throw new Error("Country details not found");
        const data = await countryRes.json();
        const countryData = data[0];
        setCountry(countryData);

        // Fetch Currency Rates Free API (Non-blocking)
        try {
          const ratesRes = await fetch("https://open.er-api.com/v6/latest/USD");
          if (ratesRes.ok) {
            const ratesData = await ratesRes.json();
            setExchangeRates(ratesData.rates);
          }
        } catch (rErr) {
          console.error("Exchange rates unavailable", rErr);
        }

        // Fetch places
        let lat = 0, lng = 0;
        if (countryData.capitalInfo && countryData.capitalInfo.latlng) {
          [lat, lng] = countryData.capitalInfo.latlng;
        } else if (countryData.latlng) {
           [lat, lng] = countryData.latlng;
        }

        if (lat !== 0 || lng !== 0) {
          const wikiRes = await fetch(`https://en.wikipedia.org/w/api.php?action=query&generator=geosearch&ggscoord=${lat}|${lng}&ggsradius=10000&ggslimit=8&prop=pageimages|info&inprop=url&pithumbsize=600&format=json&origin=*`);
          if (wikiRes.ok) {
             const wikiData = await wikiRes.json();
             if (wikiData.query && wikiData.query.pages) {
               setPlaces(Object.values(wikiData.query.pages));
             }
          }
        }
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    if (name) fetchCountryAndPlaces();
  }, [name]);

  if (loading) return <div className="mt-20"><Spinner /></div>;
  if (error) return <div className="text-center mt-20 p-6 glass max-w-lg mx-auto rounded-xl text-red-500 font-bold text-xl shadow">{error}</div>;
  if (!country) return null;

  const baseRegionalCost = getCountryCostMultiplier(country.subregion) * 120;
  const estimatedTotalCost = Math.round(baseRegionalCost * styleMultiplier * estDays * estTravelers);
  
  const intel = getTravelIntelligence(country);
  const currencyCode = country.currencies ? Object.keys(country.currencies)[0] : null;
  const currencyName = country.currencies ? Object.values(country.currencies)[0].name : "Currency";
  const currencySymbol = country.currencies ? Object.values(country.currencies)[0].symbol : "";
  
  const targetRateVsUSD = currencyCode && exchangeRates ? exchangeRates[currencyCode] : null;
  const baseRateVsUSD = exchangeRates ? exchangeRates[baseCurrency] : 1;
  const actualRate = (targetRateVsUSD && baseRateVsUSD) ? (targetRateVsUSD / baseRateVsUSD) : null;
  
  const parsedAmount = parseFloat(baseAmount) || 0;
  const availableCurrencies = exchangeRates ? Object.keys(exchangeRates) : [baseCurrency];

  return (
    <div className="container mx-auto p-4 md:p-8 animate-fade-in">
      <button 
        onClick={() => navigate(-1)} 
        className="flex items-center gap-2 text-primary-600 hover:text-primary-700 font-bold mb-6 bg-white/60 hover:bg-white px-5 py-2.5 rounded-xl w-max transition-all shadow-sm border border-slate-200"
      >
        <FaArrowLeft /> Back to Search
      </button>

      {/* Hero Banner for Country */}
      <div className="glass rounded-3xl overflow-hidden shadow-xl mb-12 border border-white/40">
        <div className="md:flex">
          <div className="md:w-1/3 bg-slate-800">
            <img 
              src={country.flags?.svg || country.flags?.png} 
              alt={`Flag of ${country.name.common}`}
              className="w-full h-full object-cover min-h-[250px] opacity-90"
            />
          </div>
          <div className="p-8 md:w-2/3 bg-white/40">
            <h1 className="text-5xl font-extrabold text-slate-800 mb-2">{country.name.common}</h1>
            <h2 className="text-xl text-slate-500 font-medium mb-6">{country.name.official}</h2>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-sm mb-6">
              <div>
                <p className="text-slate-400 font-bold uppercase tracking-widest mb-1 text-xs">Capital</p>
                <p className="text-lg font-bold text-slate-800">{country.capital?.[0] || 'N/A'}</p>
              </div>
              <div>
                <p className="text-slate-400 font-bold uppercase tracking-widest mb-1 text-xs">Region</p>
                <p className="text-lg font-bold text-slate-800">{country.region}</p>
              </div>
              <div>
                <p className="text-slate-400 font-bold uppercase tracking-widest mb-1 text-xs">Population</p>
                <p className="text-lg font-bold text-slate-800">{country.population.toLocaleString()}</p>
              </div>
              <div>
                <p className="text-slate-400 font-bold uppercase tracking-widest mb-1 text-xs">Subregion</p>
                <p className="text-lg font-bold text-slate-800">{country.subregion || 'N/A'}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Travel Intelligence & Currency */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
        {/* Visa & Best Time */}
        <div className="glass p-8 rounded-3xl shadow-lg border border-slate-200">
           <h3 className="text-2xl font-extrabold text-slate-800 mb-6 border-b-2 border-slate-100 pb-3">Travel Intelligence</h3>
           
           <div className="mb-6">
             <h4 className="font-bold text-slate-700 flex items-center gap-2 mb-2"><FaSun className="text-yellow-500" /> Best Time to Visit</h4>
             <p className="text-slate-600 bg-white/50 p-4 rounded-xl leading-relaxed">{intel.bestTime}</p>
           </div>
           
           <div className="mb-6">
             <h4 className="font-bold text-slate-700 flex items-center gap-2 mb-2"><FaPassport className="text-blue-500" /> Visa & Entry Options</h4>
             <p className="text-slate-600 bg-white/50 p-4 rounded-xl leading-relaxed">{intel.visa}</p>
           </div>

           <div>
             <h4 className="font-bold text-slate-700 flex items-center gap-2 mb-3"><FaExclamationTriangle className="text-orange-500" /> Essential Things to Keep in Mind</h4>
             <ul className="text-slate-600 bg-white/50 p-5 rounded-xl space-y-3 list-disc list-inside leading-relaxed">
               {intel.tips.map((tip, i) => <li key={i}>{tip}</li>)}
             </ul>
           </div>
        </div>

        {/* Currency Converter */}
        <div className="glass p-8 rounded-3xl shadow-lg border border-slate-200">
           <h3 className="text-2xl font-extrabold text-slate-800 mb-6 border-b-2 border-slate-100 pb-3 flex items-center gap-3">
             <FaExchangeAlt className="text-green-500 bg-green-100 p-2 rounded-lg" size={40} /> Currency Converter
           </h3>
           
           {actualRate ? (
             <div className="mt-8">
               <p className="text-slate-600 mb-8 font-medium">Convert directly from your local currency to {currencyName} ({currencyCode}) using live international exchange rates.</p>
               
               <div className="bg-white/60 p-8 rounded-2xl border border-slate-100 shadow-sm relative mb-8">
                 <div className="grid grid-cols-1 md:grid-cols-5 gap-6 items-center">
                   <div className="col-span-2">
                     <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">You Have</label>
                     <div className="flex bg-white rounded-xl overflow-hidden border-2 border-slate-200 focus-within:border-primary-500 transition-colors">
                       <select 
                         value={baseCurrency}
                         onChange={(e) => setBaseCurrency(e.target.value)}
                         className="p-4 bg-slate-50 text-slate-600 font-extrabold border-r border-slate-200 focus:outline-none cursor-pointer"
                       >
                         {availableCurrencies.map(cur => (
                           <option key={cur} value={cur}>{cur}</option>
                         ))}
                       </select>
                       <input 
                         type="number" 
                         min="0"
                         value={baseAmount} 
                         onChange={(e) => setBaseAmount(e.target.value)}
                         placeholder="0"
                         className="w-full p-4 focus:outline-none font-bold text-slate-700 text-lg"
                       />
                     </div>
                   </div>
                   
                   <div className="col-span-1 flex justify-center py-2">
                     <div className="bg-primary-100 text-primary-600 p-4 rounded-full shadow-inner">
                        <FaExchangeAlt size={20} />
                     </div>
                   </div>
                   
                   <div className="col-span-2">
                     <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">You Get ({currencyCode})</label>
                     <div className="flex bg-slate-100 opacity-90 rounded-xl overflow-hidden border-2 border-slate-300">
                       <span className="p-4 bg-slate-200 text-slate-600 font-extrabold border-r border-slate-300 truncate max-w-[60px]">{currencySymbol || currencyCode}</span>
                       <input 
                         type="text" 
                         disabled
                         value={(parsedAmount * actualRate).toFixed(2)}
                         className="w-full p-4 focus:outline-none bg-slate-100 font-extrabold text-primary-700 text-lg"
                       />
                     </div>
                   </div>
                 </div>
               </div>
               
               <div className="bg-primary-50 p-5 rounded-2xl border border-primary-100 text-center shadow-inner">
                 <p className="text-sm font-medium text-primary-800 mb-1">Current Real-time Exchange Rate:</p>
                 <span className="text-2xl font-extrabold text-primary-700">1 {baseCurrency} = {actualRate.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 4})} {currencyCode}</span>
               </div>
             </div>
           ) : (
             <div className="bg-yellow-50/80 p-8 text-center rounded-2xl border border-yellow-200 mt-8">
               <FaExclamationTriangle className="mx-auto text-4xl text-yellow-500 mb-4" />
               <p className="text-yellow-700 font-bold mb-2">Rates Unavailable</p>
               <p className="text-yellow-600 text-sm">Currency conversion rates are currently unavailable for this country's specific currency ({currencyCode}) or the network connection was interrupted.</p>
             </div>
           )}
        </div>
      </div>

      {/* Tourism Cost Estimator */}
      <div className="mb-16 glass md:p-10 p-6 rounded-3xl shadow-lg border border-slate-200 relative overflow-hidden">
        <h3 className="text-3xl font-extrabold text-slate-800 mb-6 flex items-center gap-3">
          <FaMoneyBillWave className="text-green-500" />
          Estimate Travel Cost to {country.name.common}
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 relative z-10">
          <div>
            <p className="text-slate-600 mb-6 leading-relaxed text-lg">
              Based on the regional economic index of <strong>{country.subregion}</strong>, calculate your approximate required budget for this trip. 
            </p>
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wide">Travel Style</label>
                <div className="flex gap-4">
                  <button onClick={() => setStyleMultiplier(0.6)} className={`flex-1 py-3 rounded-xl font-bold transition-all shadow-sm ${styleMultiplier === 0.6 ? 'bg-primary-600 text-white shadow-md scale-105' : 'bg-white/80 text-slate-600 hover:bg-white border border-slate-200'}`}>Budget</button>
                  <button onClick={() => setStyleMultiplier(1.0)} className={`flex-1 py-3 rounded-xl font-bold transition-all shadow-sm ${styleMultiplier === 1.0 ? 'bg-primary-600 text-white shadow-md scale-105' : 'bg-white/80 text-slate-600 hover:bg-white border border-slate-200'}`}>Standard</button>
                  <button onClick={() => setStyleMultiplier(2.5)} className={`flex-1 py-3 rounded-xl font-bold transition-all shadow-sm ${styleMultiplier === 2.5 ? 'bg-primary-600 text-white shadow-md scale-105' : 'bg-white/80 text-slate-600 hover:bg-white border border-slate-200'}`}>Luxury</button>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wide">Days</label>
                  <input type="number" min="1" value={estDays} onChange={(e) => setEstDays(Number(e.target.value))} className="w-full p-4 rounded-xl border border-slate-300 focus:outline-none focus:border-primary-500 text-lg font-semibold text-slate-700 bg-white/90 shadow-inner" />
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wide">Travelers</label>
                  <input type="number" min="1" value={estTravelers} onChange={(e) => setEstTravelers(Number(e.target.value))} className="w-full p-4 rounded-xl border border-slate-300 focus:outline-none focus:border-primary-500 text-lg font-semibold text-slate-700 bg-white/90 shadow-inner" />
                </div>
              </div>
            </div>
          </div>
          
          <div className="bg-white/70 backdrop-blur-md p-8 flex flex-col justify-center rounded-3xl border border-slate-100 shadow-xl relative overflow-hidden">
             <div className="absolute top-0 right-0 -m-8 opacity-10">
               <FaMoneyBillWave size={150} className="text-green-500" />
             </div>
            <h4 className="text-xl font-bold text-slate-500 text-center uppercase tracking-widest mb-3 relative z-10">Estimated Total</h4>
            <p className="text-7xl font-extrabold text-primary-600 text-center mb-6 relative z-10">
              ${estimatedTotalCost.toLocaleString()}
            </p>
            <div className="text-sm font-medium text-slate-500 text-center space-y-2 relative z-10">
              <p>Includes average accommodation, food, and daily local transport costs perfectly scaled to the locale.</p>
              <p className="text-slate-400"><em>*Flights/Airfare not included.</em></p>
            </div>
          </div>
        </div>
      </div>

      {/* Travel Packages */}
      <div className="mb-16">
        <h3 className="text-3xl font-extrabold text-slate-800 mb-8 border-b-2 border-slate-200 pb-3 flex items-center gap-3">
          <FaSuitcaseRolling className="text-orange-500" />
          Curated Travel Packages
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { title: "The Backpacker", days: 7, mult: 0.6, inc: ["Hostel Accommodation", "Public Transport Pass", "Local Street Food Tours"] },
            { title: "Explorer's Classic", days: 5, mult: 1.0, inc: ["3-Star Hotel Stay", "Guided City Tours", "Daily Breakfast Included"] },
            { title: "Ultimate Luxury", days: 10, mult: 2.5, inc: ["5-Star Resort Access", "Private Chauffeur", "Fine Dining Experiences"] }
          ].map((pkg, idx) => {
             const pkgPrice = Math.round(baseRegionalCost * pkg.mult * pkg.days);
             return (
               <div key={idx} className="bg-white/80 backdrop-blur-md p-8 rounded-3xl shadow-lg border border-slate-100 hover:shadow-2xl transition-all hover:-translate-y-2 relative overflow-hidden flex flex-col h-full">
                 <div className={`absolute top-0 left-0 w-full h-3 ${idx === 0 ? 'bg-green-400' : idx === 1 ? 'bg-primary-500' : 'bg-purple-500'}`}></div>
                 <h4 className="text-2xl font-black text-slate-800 mb-2 truncate" title={`${country.name.common} ${pkg.title}`}>{country.name.common} {pkg.title}</h4>
                 <p className="text-slate-500 font-bold mb-6 text-sm uppercase tracking-wider">{pkg.days} Days / {pkg.days - 1} Nights</p>
                 <p className="text-4xl font-extrabold text-slate-800 mb-8">${pkgPrice.toLocaleString()}<span className="text-sm font-bold text-slate-400">/person</span></p>
                 <ul className="mb-10 space-y-4 flex-grow">
                   {pkg.inc.map((item, i) => (
                     <li key={i} className="flex items-center gap-3 text-slate-700 font-semibold">
                       <FaCheckCircle className={`${idx === 0 ? 'text-green-400' : idx === 1 ? 'text-primary-400' : 'text-purple-400'} text-xl`} /> {item}
                     </li>
                   ))}
                 </ul>
                 <button 
                   onClick={() => openBookingModal(pkg, pkgPrice)}
                   className={`w-full py-4 rounded-xl font-extrabold text-white transition-all shadow-md active:scale-95 ${idx === 0 ? 'bg-green-500 hover:bg-green-600 hover:shadow-lg' : idx === 1 ? 'bg-primary-600 hover:bg-primary-700 hover:shadow-lg' : 'bg-purple-600 hover:bg-purple-700 hover:shadow-lg'}`}
                 >
                   Book Package
                 </button>
               </div>
             );
          })}
        </div>
      </div>

      {/* Places to Visit Section */}
      <h3 className="text-3xl font-extrabold text-slate-800 mb-8 border-b-2 border-slate-200 pb-3 flex items-center gap-3">
        <FaMapMarkerAlt className="text-red-500 animate-bounce" />
        Landmarks near {country.capital?.[0] || country.name.common}
      </h3>

      {places.length === 0 ? (
        <div className="glass p-12 text-center rounded-3xl border-dashed border-2 border-slate-300">
          <FaInfoCircle className="mx-auto text-5xl text-slate-300 mb-4" />
          <p className="text-2xl text-slate-600 font-bold mb-2">No landmark data detected nearby.</p>
          <p className="text-slate-500 font-medium">Wiki integrations could not find pinpointed tourist spots for this location's exact coordinates.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {places.map((place) => (
            <div key={place.pageid} className="group bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 border border-slate-100 flex flex-col h-full hover-glow card-zoom">
               <div className="h-48 bg-slate-200 relative overflow-hidden">
                 {place.thumbnail ? (
                   <img src={place.thumbnail.source} alt={place.title} className="w-full h-full object-cover" />
                 ) : (
                   <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-primary-100 to-primary-200 text-primary-400">
                     <FaMapMarkerAlt size={40} className="opacity-50" />
                   </div>
                 )}
                 <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-slate-900/20 to-transparent"></div>
                 <h4 className="absolute bottom-4 left-5 right-5 text-white font-extrabold text-xl line-clamp-2 drop-shadow-lg" title={place.title}>{place.title}</h4>
               </div>
               
               <div className="p-6 flex flex-col flex-grow bg-white/60 backdrop-blur-md">
                 <div className="flex items-center gap-2 mb-6">
                   <FaMapMarkerAlt className="text-primary-500" size={14} />
                   <p className="text-slate-500 text-sm font-semibold truncate capitalize">Wikipedia Landmark</p>
                 </div>
                 
                 <div className="mt-auto">
                   <a 
                     href={place.fullurl || `https://en.wikipedia.org/?curid=${place.pageid}`} 
                     target="_blank" 
                     rel="noopener noreferrer"
                     className="flex items-center justify-center gap-2 w-full bg-white hover:bg-primary-50 text-slate-600 hover:text-primary-600 font-bold py-3.5 rounded-xl transition-all border-2 border-slate-100 hover:border-primary-200 shadow-sm"
                   >
                     Read Article <FaExternalLinkAlt size={12} />
                   </a>
                 </div>
               </div>
            </div>
          ))}
        </div>
      )}

      {/* Booking Modal Overlay */}
      {showBookingModal && selectedPkg && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-fade-in">
          <div className="bg-white rounded-3xl w-full max-w-lg overflow-hidden shadow-2xl">
            <div className="bg-primary-600 p-6 text-white text-center">
              <h3 className="text-2xl font-extrabold">Complete Your Booking</h3>
              <p className="opacity-90 font-medium mt-1">{selectedPkg.title} - {country.name.common}</p>
            </div>
            
            <div className="p-8">
              <div className="space-y-6 mb-8">
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wider">Start Date</label>
                  <input 
                    type="date" 
                    value={travelDate}
                    onChange={(e) => setTravelDate(e.target.value)}
                    className="w-full p-4 rounded-xl border-2 border-slate-200 focus:outline-none focus:border-primary-500 bg-slate-50 text-slate-800 font-bold"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wider">Number of Travelers</label>
                  <input 
                    type="number" 
                    min="1"
                    value={travelers}
                    onChange={(e) => setTravelers(Number(e.target.value))}
                    className="w-full p-4 rounded-xl border-2 border-slate-200 focus:outline-none focus:border-primary-500 bg-slate-50 text-slate-800 font-bold"
                  />
                </div>
              </div>
              
              <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200 mb-8 shadow-inner">
                <div className="flex justify-between text-slate-500 mb-3 font-semibold">
                  <span>Price per traveler ({selectedPkg.days} Days)</span>
                  <span>${selectedPkg.defaultPrice.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-slate-500 mb-4 pb-4 border-b border-slate-200 font-semibold">
                  <span>Number of travelers</span>
                  <span>x {travelers}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-xl font-black text-slate-800 uppercase">Total Due</span>
                  <span className="text-4xl font-extrabold text-primary-600">${(selectedPkg.defaultPrice * travelers).toLocaleString()}</span>
                </div>
              </div>
              
              <div className="flex gap-4">
                <button 
                  onClick={() => setShowBookingModal(false)}
                  className="flex-1 py-4 rounded-xl font-bold text-slate-600 bg-slate-100 hover:bg-slate-200 transition-colors"
                >
                  Cancel
                </button>
                <button 
                  onClick={confirmBooking}
                  disabled={bookingPkg === selectedPkg.title || !travelDate}
                  className="flex-[2] py-4 rounded-xl font-bold text-white bg-primary-600 hover:bg-primary-700 transition-all disabled:opacity-50 shadow-md"
                >
                  {bookingPkg === selectedPkg.title ? 'Processing...' : 'Confirm & Book'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CountryDetails;
