import React from 'react';
import { Activity, ActivityCategory } from '../..//app/types/itinerary';

const getCategoryStyles = (category: ActivityCategory) => {
  const styles: Record<ActivityCategory, string> = {
    travel: "bg-blue-100 text-blue-700",
    food: "bg-orange-100 text-orange-700",
    sightseeing: "bg-purple-100 text-purple-700",
    relax: "bg-teal-100 text-teal-700",
    shopping: "bg-pink-100 text-pink-700",
    nightlife: "bg-indigo-100 text-indigo-700",
  };
  return styles[category] || "bg-gray-100 text-gray-700";
};

//React.FunctionComponent(Reeact.FC) is typeScript type used to explicity define a functional component in react app.
const ActivityCard: React.FC<{ activity: Activity }> = ({ activity }) => {
  return (
    <div className="group relative bg-white p-6 rounded-3xl shadow-sm border border-slate-100 hover:shadow-xl hover:border-blue-100 transition-all duration-300">
      <div className="absolute-left-[51px] top-8 w-5 h-5 bg-white border-4 border-blue-600 rounded-full group-hover:scale-125 transition-transform" />
      
      <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
        <div className="flex-1">
          <div className="flex flex-wrap items-center gap-2 mb-3">
            <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${getCategoryStyles(activity.category)}`}>
              {activity.category}
            </span>
            <span className="text-xs font-bold text-slate-400">
              {activity.startTime} {activity.endTime && `— ${activity.endTime}`}
            </span>
          </div>
          
          <h3 className="text-xl font-bold text-slate-800 mb-1 group-hover:text-blue-600 transition-colors">
            {activity.title}
          </h3>
          <p className="text-sm text-slate-500 flex items-center gap-1 mb-4">
             📍 {activity.location}
          </p>

          {activity.notes && (
            <div className="bg-blue-50/50 p-4 rounded-2xl border border-blue-50 text-xs text-blue-800 leading-relaxed italic">
              <span className="font-bold uppercase not-italic mr-1 text-[10px]">AI Tip:</span>
              {activity.notes}
            </div>
          )}
        </div>

        {activity.estimatedCost !== undefined && (
          <div className="text-right">
            <p className="text-[10px] font-bold text-slate-400 uppercase">Estimated</p>
            <p className="text-lg font-black text-slate-900">€{activity.estimatedCost}</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ActivityCard;