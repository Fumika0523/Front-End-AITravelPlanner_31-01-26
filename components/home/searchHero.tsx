import React, { useState } from 'react';
import { SearchQuery } from '../../app/types/itinerary';

const SearchHero = () => {
  const [query, setQuery] = useState<SearchQuery>({
    destination: '',
    days: 3,
    budget: 'Moderate'
  });

  const handleSearch = () => {
    // Assessment: How do we prevent the search if destination is empty?
    if (!query.destination.trim()) {
      console.log("Validation failed: Destination is empty");
      return;
    }
    console.log("Proceeding to Backend with:", query);
  };

  return (
    <div className="pt-32 pb-20 px-4 bg-slate-50">
      <div className="max-w-4xl mx-auto text-center">
        <h1 className="text-5xl font-extrabold text-slate-900 mb-6">
          Your Next Adventure, <span className="text-blue-600">AI-Planned.</span>
        </h1>
        
        <div className="bg-white p-3 rounded-2xl shadow-xl border border-slate-100 flex flex-col md:flex-row gap-4">
          <input 
            type="text"
            placeholder="Where to? (e.g. Paris, Tokyo)"
            className="flex-1 p-4 outline-none text-slate-700 font-medium"
            value={query.destination}
            onChange={(e) => {
              // TODO: Write the setQuery logic here using the spread operator
            }}
          />

          <select 
            className="p-4 bg-slate-50 rounded-xl outline-none font-semibold text-slate-600"
            value={query.days}
            onChange={(e) => {
               // TODO: Update the 'days' in state
            }}
          >
             {[1,2,3,4,5,6,7].map(num => (
               <option key={num} value={num}>{num} Days</option>
             ))}
          </select>

          <button 
            onClick={handleSearch}
            className="bg-blue-600 text-white px-10 py-4 rounded-xl font-bold hover:bg-blue-700 transition-all shadow-lg active:scale-95"
          >
            Generate
          </button>
        </div>
      </div>
    </div>
  );
};

export default SearchHero;