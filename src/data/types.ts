export type CourseLevel = "Foundation" | "Intermediate" | "Advanced" | "Professional";
export type CourseRunStatus = "Available" | "Limited" | "Full" | "Cancelled";
export type DurationUnit = "days" | "weeks";

export interface Category {
  id: string;
  slug: string;
  name: string;
  description: string;
  icon: string;
}

export interface City {
  id: string;
  slug: string;
  name: string;
  country: string;
  timezone: string;
  description: string;
  imageUrl?: string;
}

export interface Venue {
  id: string;
  cityId: string;
  name: string;
  address: string;
  mapUrl?: string;
}

export interface Course {
  id: string;
  slug: string;
  title: string;
  categoryId: string;
  level: CourseLevel;
  durationValue: number;
  durationUnit: DurationUnit;
  description: string;
  outline: string[];
  objectives: string[];
  whoShouldAttend: string[];
  price: number;
  currency: string;
  certificateAwarded: string;
  prerequisites?: string;
  featured: boolean;
}

export interface CourseRun {
  id: string;
  courseId: string;
  cityId: string;
  venueId: string;
  startDate: string; // ISO date string YYYY-MM-DD
  endDate: string;
  status: CourseRunStatus;
  availableSeats: number;
  totalSeats: number;
  price?: number; // overrides course default if set
  currency?: string;
}

export interface Enquiry {
  id: string;
  name: string;
  email: string;
  phone: string;
  organisation?: string;
  courseId: string;
  cityId: string;
  courseRunId?: string;
  message?: string;
  createdAt: string;
}

// Derived / joined types used in the UI
export interface CourseRunWithDetails extends CourseRun {
  course: Course;
  city: City;
  venue: Venue;
  category: Category;
}

export interface CourseWithDetails extends Course {
  category: Category;
  runs: CourseRunWithDetails[];
}
