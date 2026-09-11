// src/lib/data.ts

export type Role = "Women Cook" | "Helper" | "Waiter" | "Cleaner" | "Other";
export type PaymentType = "Daily" | "Event-based" | "Monthly";

export type Worker = {
  id: string;
  name: string;
  phone: string;
  role: Role;
  isActive: boolean;
  paymentType: PaymentType;
  defaultRate: number;
};

export type Location = {
  id: string;
  name: string;
  type: "Hall" | "Resort" | "Outside";
};

export type EventStatus = "Planned" | "Confirmed" | "Completed" | "Cancelled";

export type EventRequirement = {
  role: Role;
  count: number;
};

export type Event = {
  id: string;
  name: string;
  type: "Wedding" | "Birthday" | "Pooja" | "Reception" | "Party" | "Other";
  date: string; // ISO format or YYYY-MM-DD
  locationId: string;
  status: EventStatus;
  requirements: EventRequirement[];
  guests: number;
};

export type AvailabilityStatus = "Available" | "Not Available";

export type Availability = {
  id: string;
  workerId: string;
  date: string;
  status: AvailabilityStatus;
};

export type Assignment = {
  id: string;
  workerId: string;
  eventId: string;
  role: Role;
  rate: number; // The agreed rate for this specific event
};

export type AttendanceStatus = "Full Day" | "Half Day" | "Absent";

export type Attendance = {
  id: string;
  assignmentId: string;
  status: AttendanceStatus;
  earned: number; // Calculated based on rate and status
};

export type Payment = {
  id: string;
  workerId: string;
  date: string;
  amount: number;
  type: "Advance" | "Settlement";
  method: "Cash" | "UPI" | "Bank Transfer";
};

// --- MOCK DATA SEED ---

export const locations: Location[] = [
  { id: "loc_1", name: "Squirrel Resort", type: "Resort" },
  { id: "loc_2", name: "One Mala", type: "Hall" },
  { id: "loc_3", name: "Amit Hall", type: "Hall" },
  { id: "loc_4", name: "Outside Event", type: "Outside" },
];

export const workers: Worker[] = [
  { id: "w_1", name: "सुनीता पाटील", phone: "9876543210", role: "Women Cook", isActive: true, paymentType: "Daily", defaultRate: 800 },
  { id: "w_2", name: "रेखा शर्मा", phone: "9876543211", role: "Women Cook", isActive: true, paymentType: "Daily", defaultRate: 850 },
  { id: "w_3", name: "माया जोशी", phone: "9876543212", role: "Women Cook", isActive: true, paymentType: "Daily", defaultRate: 800 },
  { id: "w_4", name: "पूजा देवी", phone: "9876543213", role: "Women Cook", isActive: true, paymentType: "Daily", defaultRate: 900 },
  { id: "w_5", name: "संगीता वर्मा", phone: "9876543214", role: "Women Cook", isActive: true, paymentType: "Daily", defaultRate: 800 },
  { id: "w_6", name: "रहीम शेख", phone: "9876543215", role: "Helper", isActive: true, paymentType: "Daily", defaultRate: 600 },
  { id: "w_7", name: "अमित कुमार", phone: "9876543216", role: "Waiter", isActive: true, paymentType: "Daily", defaultRate: 550 },
  { id: "w_8", name: "सरिता देवी", phone: "9876543217", role: "Cleaner", isActive: true, paymentType: "Daily", defaultRate: 500 },
  // ... will expand to 86 later
];

export const events: Event[] = [
  {
    id: "e_1",
    name: "अमित की शादी",
    type: "Wedding",
    date: "2026-09-18",
    locationId: "loc_1",
    status: "Confirmed",
    guests: 450,
    requirements: [
      { role: "Women Cook", count: 10 },
      { role: "Helper", count: 6 },
      { role: "Waiter", count: 8 },
      { role: "Cleaner", count: 2 },
    ],
  },
  {
    id: "e_2",
    name: "प्रिया का जन्मदिन",
    type: "Birthday",
    date: "2026-09-18",
    locationId: "loc_4",
    status: "Confirmed",
    guests: 80,
    requirements: [
      { role: "Women Cook", count: 3 },
      { role: "Helper", count: 2 },
    ],
  }
];

export const availability: Availability[] = [
  { id: "av_1", workerId: "w_1", date: "2026-09-18", status: "Available" },
  { id: "av_2", workerId: "w_2", date: "2026-09-18", status: "Available" },
  { id: "av_3", workerId: "w_3", date: "2026-09-18", status: "Available" },
  { id: "av_4", workerId: "w_4", date: "2026-09-18", status: "Not Available" }, 
];

export const assignments: Assignment[] = [
  { id: "as_1", workerId: "w_1", eventId: "e_1", role: "Women Cook", rate: 800 },
  { id: "as_2", workerId: "w_2", eventId: "e_1", role: "Women Cook", rate: 850 },
];

export const attendance: Attendance[] = [
  { id: "att_1", assignmentId: "as_1", status: "Full Day", earned: 800 },
];

export const payments: Payment[] = [
  { id: "p_1", workerId: "w_1", date: "2026-09-10", amount: 2000, type: "Advance", method: "Cash" },
];
