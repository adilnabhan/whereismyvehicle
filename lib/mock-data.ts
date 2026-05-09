import { Workshop, Booking, Review, Notification, Service } from "./types";

const defaultTimings = {
  monday: { open: "08:00", close: "20:00", isOpen: true },
  tuesday: { open: "08:00", close: "20:00", isOpen: true },
  wednesday: { open: "08:00", close: "20:00", isOpen: true },
  thursday: { open: "08:00", close: "20:00", isOpen: true },
  friday: { open: "08:00", close: "20:00", isOpen: true },
  saturday: { open: "09:00", close: "18:00", isOpen: true },
  sunday: { open: "10:00", close: "16:00", isOpen: false },
};

export const mockServices: Service[] = [
  {
    id: "s1",
    name: "Oil Change",
    description: "Full synthetic oil change with filter replacement",
    price: 1499,
    duration: "45 min",
    category: "Maintenance",
  },
  {
    id: "s2",
    name: "Brake Pad Replacement",
    description: "Front and rear brake pad replacement with inspection",
    price: 3500,
    duration: "2 hrs",
    category: "Repair",
  },
  {
    id: "s3",
    name: "Full Service",
    description:
      "Complete vehicle service including oil, filters, fluids, and inspection",
    price: 5999,
    duration: "4 hrs",
    category: "Maintenance",
  },
  {
    id: "s4",
    name: "AC Repair",
    description: "AC gas refill and compressor check",
    price: 2500,
    duration: "1.5 hrs",
    category: "Repair",
  },
  {
    id: "s5",
    name: "Battery Replacement",
    description: "New battery installation with terminal cleaning",
    price: 4500,
    duration: "30 min",
    category: "Replacement",
  },
  {
    id: "s6",
    name: "Wheel Alignment",
    description: "4-wheel computerized alignment",
    price: 1200,
    duration: "1 hr",
    category: "Maintenance",
  },
  {
    id: "s7",
    name: "Engine Diagnostics",
    description: "Full OBD-II scan and engine health report",
    price: 800,
    duration: "30 min",
    category: "Diagnostics",
  },
  {
    id: "s8",
    name: "Denting & Painting",
    description: "Body dent repair and panel repainting",
    price: 8000,
    duration: "2 days",
    category: "Body Work",
  },
];

export const mockWorkshops: Workshop[] = [
  {
    id: "w1",
    name: "AutoFix Garage",
    description:
      "Premium auto repair shop with 15+ years of experience. Specializing in European cars and modern vehicle diagnostics. We use genuine parts and offer warranty on all repairs.",
    address: "42, MG Road, Bengaluru, Karnataka 560001",
    lat: 12.9716,
    lng: 77.5946,
    phone: "+91 98765 43210",
    email: "info@autofixgarage.com",
    rating: 4.8,
    reviewCount: 234,
    services: [mockServices[0], mockServices[1], mockServices[2], mockServices[6]],
    timings: defaultTimings,
    images: ["/workshop-1.jpg"],
    isOpen: true,
    distance: 1.2,
  },
  {
    id: "w2",
    name: "SpeedWorks Auto Care",
    description:
      "Your one-stop solution for all vehicle repairs. From minor fixes to major overhauls, our certified technicians handle it all with precision and care.",
    address: "15, Koramangala 4th Block, Bengaluru, Karnataka 560034",
    lat: 12.9352,
    lng: 77.6245,
    phone: "+91 87654 32109",
    email: "hello@speedworks.in",
    rating: 4.5,
    reviewCount: 187,
    services: [mockServices[0], mockServices[3], mockServices[4], mockServices[5]],
    timings: defaultTimings,
    images: ["/workshop-2.jpg"],
    isOpen: true,
    distance: 2.5,
  },
  {
    id: "w3",
    name: "Royal Motors Workshop",
    description:
      "Luxury car specialists. Authorized service center for BMW, Mercedes, and Audi. State-of-the-art equipment and factory-trained technicians.",
    address: "8, Indiranagar, Bengaluru, Karnataka 560038",
    lat: 12.9784,
    lng: 77.6408,
    phone: "+91 76543 21098",
    email: "service@royalmotors.com",
    rating: 4.9,
    reviewCount: 412,
    services: [mockServices[0], mockServices[1], mockServices[2], mockServices[6], mockServices[7]],
    timings: { ...defaultTimings, sunday: { open: "10:00", close: "16:00", isOpen: true } },
    images: ["/workshop-3.jpg"],
    isOpen: true,
    distance: 3.8,
  },
  {
    id: "w4",
    name: "QuickFit Express",
    description:
      "Fast and affordable vehicle servicing. No appointment needed for basic services. Drive in and drive out within hours!",
    address: "22, JP Nagar 2nd Phase, Bengaluru, Karnataka 560078",
    lat: 12.9081,
    lng: 77.5929,
    phone: "+91 65432 10987",
    email: "quickfit@express.com",
    rating: 4.2,
    reviewCount: 156,
    services: [mockServices[0], mockServices[4], mockServices[5]],
    timings: defaultTimings,
    images: ["/workshop-4.jpg"],
    isOpen: false,
    distance: 4.1,
  },
  {
    id: "w5",
    name: "GearHead Mechanics",
    description:
      "Passionate mechanics who treat every car like their own. Specializing in vintage car restoration and custom modifications.",
    address: "55, Whitefield Main Road, Bengaluru, Karnataka 560066",
    lat: 12.9698,
    lng: 77.7500,
    phone: "+91 54321 09876",
    email: "gear@headmech.com",
    rating: 4.6,
    reviewCount: 298,
    services: [mockServices[0], mockServices[1], mockServices[2], mockServices[3], mockServices[7]],
    timings: defaultTimings,
    images: ["/workshop-5.jpg"],
    isOpen: true,
    distance: 5.2,
  },
  {
    id: "w6",
    name: "TurboTune Auto",
    description:
      "Performance tuning specialists. ECU remapping, turbo upgrades, and exhaust systems. Transform your daily driver into a beast.",
    address: "10, Electronic City Phase 1, Bengaluru, Karnataka 560100",
    lat: 12.8456,
    lng: 77.6603,
    phone: "+91 43210 98765",
    email: "tune@turboauto.com",
    rating: 4.7,
    reviewCount: 189,
    services: [mockServices[2], mockServices[3], mockServices[6], mockServices[7]],
    timings: defaultTimings,
    images: ["/workshop-6.jpg"],
    isOpen: true,
    distance: 6.8,
  },
];

export const mockBookings: Booking[] = [
  {
    id: "b1",
    userId: "u1",
    workshopId: "w1",
    workshopName: "AutoFix Garage",
    service: "Full Service",
    status: "in_progress",
    scheduledDate: "2026-05-09",
    scheduledTime: "10:00 AM",
    estimatedCompletion: "2:00 PM",
    vehicleInfo: "Honda City 2022 — KA 01 AB 1234",
    notes: "Check brake pads as well",
    createdAt: "2026-05-07T08:30:00Z",
  },
  {
    id: "b2",
    userId: "u1",
    workshopId: "w3",
    workshopName: "Royal Motors Workshop",
    service: "Engine Diagnostics",
    status: "confirmed",
    scheduledDate: "2026-05-12",
    scheduledTime: "11:00 AM",
    estimatedCompletion: "11:30 AM",
    vehicleInfo: "Honda City 2022 — KA 01 AB 1234",
    notes: "Check engine light is on",
    createdAt: "2026-05-08T14:00:00Z",
  },
  {
    id: "b3",
    userId: "u1",
    workshopId: "w2",
    workshopName: "SpeedWorks Auto Care",
    service: "Oil Change",
    status: "completed",
    scheduledDate: "2026-04-20",
    scheduledTime: "09:00 AM",
    estimatedCompletion: "09:45 AM",
    vehicleInfo: "Honda City 2022 — KA 01 AB 1234",
    notes: "",
    createdAt: "2026-04-18T10:00:00Z",
  },
  {
    id: "b4",
    userId: "u1",
    workshopId: "w5",
    workshopName: "GearHead Mechanics",
    service: "Denting & Painting",
    status: "night_hold",
    scheduledDate: "2026-05-08",
    scheduledTime: "02:00 PM",
    estimatedCompletion: "Tomorrow 12:00 PM",
    vehicleInfo: "Honda City 2022 — KA 01 AB 1234",
    notes: "Left fender dent",
    createdAt: "2026-05-06T09:00:00Z",
  },
];

export const mockReviews: Review[] = [
  {
    id: "r1",
    userId: "u1",
    userName: "Rahul Sharma",
    workshopId: "w1",
    stars: 5,
    comment:
      "Excellent service! They fixed my car quickly and the pricing was very transparent. Highly recommend!",
    createdAt: "2026-05-01T10:00:00Z",
  },
  {
    id: "r2",
    userId: "u2",
    userName: "Priya Patel",
    workshopId: "w1",
    stars: 4,
    comment:
      "Good work overall. Took a bit longer than expected but the quality was top-notch.",
    createdAt: "2026-04-28T15:30:00Z",
  },
  {
    id: "r3",
    userId: "u3",
    userName: "Amit Kumar",
    workshopId: "w1",
    stars: 5,
    comment:
      "Been coming here for 3 years. Consistent quality and honest pricing. Best workshop in Bangalore.",
    createdAt: "2026-04-25T09:00:00Z",
  },
  {
    id: "r4",
    userId: "u4",
    userName: "Sneha Reddy",
    workshopId: "w1",
    stars: 5,
    comment:
      "They diagnosed a tricky electrical issue that two other workshops couldn't figure out. Amazing team!",
    createdAt: "2026-04-20T14:00:00Z",
  },
  {
    id: "r5",
    userId: "u5",
    userName: "Vikram Joshi",
    workshopId: "w1",
    stars: 4,
    comment:
      "Professional service. The waiting area is comfortable and they keep you updated on progress.",
    createdAt: "2026-04-15T11:00:00Z",
  },
];

export const mockNotifications: Notification[] = [
  {
    id: "n1",
    userId: "u1",
    workshopId: "w1",
    workshopName: "AutoFix Garage",
    message: "Your car service is in progress. Estimated completion: 2:00 PM",
    type: "booking_confirmed",
    read: false,
    sentAt: "2026-05-09T10:05:00Z",
  },
  {
    id: "n2",
    userId: "u1",
    workshopId: "w5",
    workshopName: "GearHead Mechanics",
    message:
      "🌙 Your vehicle will be ready tomorrow by 12:00 PM. Painting needs overnight drying.",
    type: "night_hold",
    read: false,
    sentAt: "2026-05-08T18:30:00Z",
  },
  {
    id: "n3",
    userId: "u1",
    workshopId: "w3",
    workshopName: "Royal Motors Workshop",
    message:
      "✅ Your booking for Engine Diagnostics on May 12 at 11:00 AM is confirmed!",
    type: "booking_confirmed",
    read: true,
    sentAt: "2026-05-08T14:05:00Z",
  },
  {
    id: "n4",
    userId: "u1",
    workshopId: "w2",
    workshopName: "SpeedWorks Auto Care",
    message: "⭐ How was your oil change experience? Leave a review!",
    type: "custom",
    read: true,
    sentAt: "2026-04-20T10:00:00Z",
  },
  {
    id: "n5",
    userId: "u1",
    workshopId: "w1",
    workshopName: "AutoFix Garage",
    message: "⏳ Your brake inspection is taking longer than expected. New ETA: 3:30 PM.",
    type: "delay",
    read: true,
    sentAt: "2026-04-10T14:00:00Z",
  },
];

export function getWorkshopById(id: string): Workshop | undefined {
  return mockWorkshops.find((w) => w.id === id);
}

export function getReviewsByWorkshopId(workshopId: string): Review[] {
  return mockReviews.filter((r) => r.workshopId === workshopId);
}

export function getBookingsByUserId(_userId: string): Booking[] {
  return mockBookings;
}

export function getNotificationsByUserId(_userId: string): Notification[] {
  return mockNotifications;
}
