export interface Workshop {
  id: string;
  name: string;
  description: string;
  address: string;
  lat: number;
  lng: number;
  phone: string;
  email: string;
  rating: number;
  reviewCount: number;
  services: Service[];
  timings: WorkshopTimings;
  images: string[];
  isOpen: boolean;
  distance?: number;
  ownerId?: string;
}

export interface Service {
  id: string;
  name: string;
  description: string;
  price: number;
  duration: string;
  category: string;
}

export interface WorkshopTimings {
  monday: DayTiming;
  tuesday: DayTiming;
  wednesday: DayTiming;
  thursday: DayTiming;
  friday: DayTiming;
  saturday: DayTiming;
  sunday: DayTiming;
}

export interface DayTiming {
  open: string;
  close: string;
  isOpen: boolean;
}

export interface Booking {
  id: string;
  userId: string;
  workshopId: string;
  workshopName: string;
  service: string;
  status: BookingStatus;
  scheduledDate: string;
  scheduledTime: string;
  estimatedCompletion: string;
  vehicleInfo: string;
  notes: string;
  createdAt: string;
}

export type BookingStatus =
  | "pending"
  | "confirmed"
  | "in_progress"
  | "ready"
  | "completed"
  | "cancelled"
  | "delayed"
  | "night_hold";

export interface Review {
  id: string;
  userId: string;
  userName: string;
  workshopId: string;
  stars: number;
  comment: string;
  createdAt: string;
}

export interface Notification {
  id: string;
  userId: string;
  workshopId: string;
  workshopName: string;
  message: string;
  type: NotificationType;
  read: boolean;
  sentAt: string;
}

export type NotificationType =
  | "vehicle_ready"
  | "night_hold"
  | "delay"
  | "booking_confirmed"
  | "booking_cancelled"
  | "review"
  | "custom";

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: "customer" | "workshop_owner";
  vehicleDetails?: VehicleDetails;
}

export interface VehicleDetails {
  make: string;
  model: string;
  year: number;
  plateNumber: string;
  color: string;
}

export interface VehicleTracking {
  id: string;
  bookingId: string;
  lat: number;
  lng: number;
  status: string;
  updatedAt: string;
}
