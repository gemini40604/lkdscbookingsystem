export enum UserType {
  STAFF = 'Staff',
  MEMBER = 'Member',
  EXTERNAL = 'External'
}

export enum BookingStatus {
  CONFIRMED = 'Confirmed',
  PENDING = 'Pending',
  CANCELLED = 'Cancelled'
}

export enum RoomType {
  ACTIVITY = 'Activity Room',
  CONFERENCE = 'Conference Room',
  COUNSELING = 'Counseling Room',
  HALL = 'Hall',
  STUDIO = 'Dance Studio'
}

export interface Room {
  id: string;
  name: string;
  capacity: number;
  features: string[];
  type: RoomType;
  image?: string;
  isAvailable: boolean;
  center: 'SYP' | 'Pacific';
}

export interface Booking {
  id: string;
  title: string;
  startTime: string; // HH:mm
  endTime: string; // HH:mm
  date: string; // YYYY-MM-DD
  room: string;
  booker: string;
  type: 'Meeting' | 'Group' | 'Activity' | 'Training' | 'Maintenance' | 'Private';
  colorClass: string; // Tailwind color class prefix (e.g., 'blue')
  width?: string; // For timeline view percentage
  left?: string; // For timeline view percentage
}

export interface CalendarDay {
  day: number;
  isCurrentMonth: boolean;
  events: Booking[];
  isToday?: boolean;
}