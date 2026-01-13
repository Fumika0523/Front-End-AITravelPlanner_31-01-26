import ActivityCard from "@/components/ActivityCard";
import NavBar from "@/components/NavBar";
import { DayPlan } from './types/itinerary'


export default function page() {

   const itinerary: DayPlan [] = [
    {
      dayNumber: 1,
      date: "May 23, 2026",
      activities: [
        {
          id: "act-1",
          startTime: "09:00",
          endTime: "10:30",
          title: "Check-in & Coffee at Hotel Arts",
          location: "Marina Port",
          category: "relax",
          notes: "AI Tip: Ask for a room facing the beach for the best sunrise view.",
          currency: "EUR"
        },
        {
          id: "act-2",
          startTime: "12:30",
          endTime: "14:00",
          title: "Tapas Lunch at Cervecería Catalana",
          location: "Carrer de Mallorca",
          category: "food",
          estimatedCost: 35,
          notes: "Famous for 'Montaditos'. Arrive 15 mins early to avoid the queue.",
          currency: "EUR"
        }
      ]
    }
  ];

  const totalCost = itinerary.reduce((acc, day) => 
    acc + day.activities.reduce((sum, act) => sum + (act.estimatedCost || 0), 0), 0
  );

  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      <NavBar totalCost={totalCost} />

      <main className="max-w-4xl mx-auto mt-12 px-6">
        <header className="mb-12">
          <h1 className="text-4xl font-black text-slate-900 mb-2 tracking-tight">Barcelona Escape</h1>
          <p className="text-slate-500 font-medium">7 Days • 2 Guests • Moderate Budget</p>
        </header>

        {itinerary.map((day) => (
          <div key={day.dayNumber} className="mb-16">
            <div className="flex items-end gap-3 mb-6">
              <h2 className="text-5xl font-black text-slate-200 leading-none">{day.dayNumber}</h2>
              <div>
                <p className="font-bold text-slate-900 uppercase tracking-tighter text-xs">DAY OF TRIP</p>
                <p className="text-slate-500 text-sm font-medium">{day.date}</p>
              </div>
            </div>

            <div className="space-y-6 relative border-l-2 border-slate-100 ml-6 pl-10">
              {day.activities.map((activity) => (
                <ActivityCard key={activity.id} activity={activity} />
              ))}
            </div>
          </div>
        ))}
      </main>
    </div>
  );
}