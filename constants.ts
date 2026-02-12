import { Booking, Room, RoomType } from './types';

export const CURRENT_DATE = new Date(2023, 9, 14); // October 14, 2023

export const MOCK_BOOKINGS: Booking[] = [
  { id: '1', title: '小組治療', startTime: '09:00', endTime: '10:30', date: '2023-10-01', room: 'Activity Room A', booker: 'Staff', type: 'Group', colorClass: 'blue' },
  { id: '2', title: '藝術班', startTime: '14:00', endTime: '16:00', date: '2023-10-03', room: 'Activity Room B', booker: 'Member', type: 'Activity', colorClass: 'purple' },
  { id: '3', title: '職員會議', startTime: '10:00', endTime: '11:00', date: '2023-10-07', room: 'Conference Room', booker: 'Admin', type: 'Meeting', colorClass: 'primary' },
  { id: '4', title: '瑜伽班', startTime: '13:00', endTime: '14:00', date: '2023-10-07', room: 'Studio', booker: 'Instructor', type: 'Training', colorClass: 'orange' },
  { id: '5', title: '長者支援', startTime: '09:00', endTime: '12:00', date: '2023-10-10', room: 'Hall', booker: 'Social Worker', type: 'Group', colorClass: 'blue' },
  { id: '6', title: '編織小組', startTime: '14:00', endTime: '16:00', date: '2023-10-13', room: 'Activity Room A', booker: 'Member', type: 'Activity', colorClass: 'purple' },
  { id: '7', title: '管理層會議', startTime: '10:00', endTime: '11:00', date: '2023-10-14', room: 'Conference Room', booker: 'Director', type: 'Meeting', colorClass: 'primary' },
  { id: '8', title: '義工培訓', startTime: '14:30', endTime: '16:30', date: '2023-10-14', room: 'Activity Room B', booker: 'Coordinator', type: 'Training', colorClass: 'orange' },
  { id: '9', title: '清潔服務', startTime: '10:00', endTime: '11:00', date: '2023-10-15', room: 'All', booker: 'Service', type: 'Maintenance', colorClass: 'gray' },
  { id: '10', title: '舞蹈排練', startTime: '11:00', endTime: '13:00', date: '2023-10-20', room: 'Studio', booker: 'Group', type: 'Activity', colorClass: 'purple' },
  { id: '11', title: '社工會面', startTime: '09:00', endTime: '10:00', date: '2023-10-22', room: 'Counseling Room', booker: 'SW', type: 'Group', colorClass: 'blue' },
  { id: '12', title: '月度會議', startTime: '15:00', endTime: '17:00', date: '2023-10-28', room: 'Conference Room', booker: 'All Staff', type: 'Meeting', colorClass: 'primary' },
  { id: '13', title: '萬聖節準備', startTime: '17:00', endTime: '19:00', date: '2023-10-31', room: 'Hall', booker: 'Events', type: 'Training', colorClass: 'orange' },
];

// For Timeline View
export const TIMELINE_ROOMS: Room[] = [
  { id: 'r1', name: '活動室 1', capacity: 30, features: [], type: RoomType.ACTIVITY, isAvailable: true, center: 'SYP' },
  { id: 'r2', name: '輔導室 A', capacity: 4, features: [], type: RoomType.COUNSELING, isAvailable: true, center: 'SYP' },
  { id: 'r3', name: '多用途禮堂', capacity: 100, features: [], type: RoomType.HALL, isAvailable: true, center: 'SYP' },
  { id: 'r4', name: '會議室 B', capacity: 8, features: [], type: RoomType.CONFERENCE, isAvailable: true, center: 'Pacific' },
  { id: 'r5', name: '舞蹈室', capacity: 25, features: [], type: RoomType.STUDIO, isAvailable: true, center: 'Pacific' },
];

export const TIMELINE_EVENTS: Booking[] = [
  { id: 't1', title: '長者瑜伽班', startTime: '09:00', endTime: '11:00', date: '2023-10-24', room: 'Activity Room 1', booker: 'Sarah Lee', type: 'Group', colorClass: 'blue', left: '0%', width: '16.66%' },
  { id: 't2', title: '職員會議', startTime: '13:00', endTime: '14:30', date: '2023-10-24', room: 'Activity Room 1', booker: 'Admin Team', type: 'Meeting', colorClass: 'primary', left: '33.33%', width: '12.5%' },
  { id: 't3', title: '私人輔導', startTime: '15:00', endTime: '16:00', date: '2023-10-24', room: 'Counseling Room A', booker: 'Mr. Chan', type: 'Private', colorClass: 'purple', left: '50%', width: '8.33%' },
  { id: 't4', title: '社區舞蹈', startTime: '09:30', endTime: '12:30', date: '2023-10-24', room: 'Multi-purpose Hall', booker: 'Public', type: 'Group', colorClass: 'blue', left: '4.16%', width: '25%' },
  { id: 't5', title: '場地維修', startTime: '14:00', endTime: '18:00', date: '2023-10-24', room: 'Multi-purpose Hall', booker: 'Maintenance', type: 'Maintenance', colorClass: 'amber', left: '41.66%', width: '33.33%' },
  { id: 't6', title: '義工培訓', startTime: '10:00', endTime: '11:30', date: '2023-10-24', room: 'Meeting Room B', booker: 'Internal', type: 'Training', colorClass: 'primary', left: '8.33%', width: '12.5%' },
  { id: 't7', title: '個案檢討', startTime: '16:00', endTime: '18:00', date: '2023-10-24', room: 'Meeting Room B', booker: 'Private', type: 'Private', colorClass: 'purple', left: '58.33%', width: '16.66%' },
  { id: 't8', title: '青少年 Hip Hop', startTime: '14:00', endTime: '17:00', date: '2023-10-24', room: 'Dance Studio', booker: 'Group', type: 'Group', colorClass: 'blue', left: '41.66%', width: '25%' },
];
