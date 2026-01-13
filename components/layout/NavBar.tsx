// file: components/layout/NavBar.tsx

import React from 'react';

interface NavBarProps 
{
    totalCost?: number; 
      currencySymbol?: string; // "€", "$", "£"
      // defines what props this component acceps
    //Making it optional prevents:undefined.toFixed() crashes
}

const NavBar: React.FC<NavBarProps> = ({totalCost = 0, currencySymbol = "€",}) =>{
//React.FC<NavBarProps> ->>> React Function Componemt
//destructuring with a default value >> if totalCost is undefined -> 0,
    const safeCost = typeof totalCost === 'number' ? totalCost : 0;
    //if totalCost is a number, then use it otherwise fallback to 0
    return(
        <>
        {/* z-10 it ensures it stays above content */}
    <nav className="p-5 flex justify-between items-center bg-white border-b border-slate-200 sticky top-0 z-10">  
      
      <div className="flex items-center gap-2">
        <div className="w-7 h-7 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold shadow-sm">
          T
        </div>
        <span className="font-bold text-xl text-black tracking-tight">
          Travel<span className="text-blue-600">AI</span>
        </span>
      </div>
      <div className="flex gap-4 items-center">
        {/* formatting number to currency style and 123->123.00 
        Prevents runtime crashes if data is missing. */}
        <p className="font-bold text-slate-900">
          {currencySymbol}{safeCost.toFixed(2)}
        </p>

         <button className=" text-slate-800 px-5 py-2 rounded-xl text-sm font-semibold hover:text-slate-600 transition-all active:scale-95">
          Sign in
        </button>
         <button className="bg-blue-600 text-white px-5 py-2 rounded-xl text-sm font-semibold hover:bg-blue-700 transition-all shadow-lg shadow-slate-200 active:scale-95">
          Get Started
        </button>
      </div>
    </nav>
        </>
    )
}

export default NavBar;