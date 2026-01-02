export interface Booking {
  _id: string;
  fullName: string;
  email: string;
  company: string;
  consultationType: string;
  preferredDate: string;       // ISO string
  preferredTime: string;
  additionalInfo: string;
  status:"pending" | "accepted" | "completed" | "declined" | string;               // "pending" | "approved" | "rejected" if known
  createdAt: string;
  updatedAt: string;
  __v: number;
}

export interface BookingMeta {
  totalDocuments?: number;
  totalPages?: number;
  currentPage?: number;
  limit: number;
}

export interface BookingData {
  meta: BookingMeta;
  data: Booking[];
}

export interface GetAllBookingResponse {
  success: boolean;
  message: string;
  data: BookingData;
}

// dashboar overview all type 

// overview stats 
export interface DashboardStatsChange {
  bookings: number;
  reviews: number;
  unread: number;
  views: number;
}

export interface DashboardStatsData {
  totalBookings: number;
  pendingReviews: number;
  unreadMessages: number;
  totalViews: number;
  statsChange: DashboardStatsChange;
}

export interface DashboardStatsResponse {
  data: DashboardStatsData;
}


// bookings trends 
export interface BookingTrendsResponse {
  success: boolean;
  message: string;
  data: number[];
  meta: null;
}

// bookings consultations
export interface ConsultationTypesData {
  [consultationType: string]: string; // e.g., "Creative Strategy": "37%"
}

export interface ConsultationTypesResponse {
  success: boolean;
  message: string;
  data: ConsultationTypesData;
  meta: null;
}

// recent bookings 
export interface RecentBooking {
  _id: string;
  fullName: string;
  email: string;
  company: string;
  consultationType: string;
  preferredDate: string;  // ISO string
  preferredTime: string;
  additionalInfo: string;
  status: string;         // e.g., "pending" | "approved" | "rejected"
  createdAt: string;
  updatedAt: string;
  __v: number;
}

// Response type for recent bookings
export interface RecentBookingsResponse {
  success: boolean;
  message: string;
  data: RecentBooking[];
  meta: null;
}


