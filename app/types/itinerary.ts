export type ActivityCategory = "travel" | "food" | "sightseeing" | "relax" | "shopping" | "nightlife";

export interface Activity {
  id: string;
  startTime: string;
  endTime?: string;
  title: string;
  location: string;
  category: ActivityCategory;
  estimatedCost?: number;
  currency: string;
  notes?: string;
}

export interface DayPlan {
  dayNumber: number;
  date: string;
  activities: Activity[];
}