export type SportType = "FOOTBALL" | "TENNIS" | "PADEL" | "BASKETBALL" | "VOLLEYBALL" | "BADMINTON";
export type SurfaceType = "NATURAL_GRASS" | "SYNTHETIC_GRASS" | "CLAY" | "HARD_COURT" | "INDOOR" | "SAND";
export type UserRole = "PLAYER" | "OWNER" | "ADMIN";

export interface ClubSummaryDto {
  id: string;
  name: string;
  city: string;
  lowestPrice: number;
  image?: string;
  address?: string;
  description?: string;
}

export interface ClubCreateRequest {
  name: string;
  description: string;
  address: string;
  city: string;
}

export interface FieldCreateRequest {
  name: string;
  sportType: SportType;
  surfaceType: SurfaceType;
  pricePerHour: number;
}

export interface FieldDetailDto {
  id: string;
  name: string;
  surface: SurfaceType;
  price: number;
  sportType: SportType;
}

export interface FieldSummaryDto {
  id: string;
  name: string;
  type: SportType;
  clubName: string;
  price: number;
  clubId?: string; // Added for navigation
}

export interface BookingRequest {
  fieldId: string;
  startTime: string;
  endTime: string;
  paymentMethod: string;
}

export interface ReservationResponse {
  reservationId: string;
  price: number;
  status: string;
  clubName?: string; // Added for UI
  fieldName?: string; // Added for UI
  startTime?: string; // Added for UI
  endTime?: string; // Added for UI
  sportType?: SportType; // Added for UI
}

export interface RegisterRequest {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  phoneNumber: string;
  role: UserRole;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface AuthenticationResponse {
  token: string;
  user?: {
    id?: string; // Added id
    email: string;
    role: UserRole;
    firstName: string;
  };
}

export interface Review {
  id: string;
  user_id: string;
  target_id: string;
  target_type: 'CLUB' | 'USER';
  rating: number;
  comment: string;
  created_at: string;
  firstName?: string;
  lastName?: string;
}
