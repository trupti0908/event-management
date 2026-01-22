import type { LucideIcon } from "lucide-react";

export type EventCategory = {
  id: string;
  name: string;
  slug: string;
  description: string;
  price: number;
  imageIds: string[];
  icon: LucideIcon;
};

export type Order = {
  id: string;
  user: {
    name: string;
    email: string;
  };
  event: EventCategory;
  eventDate: Date;
  location: string;
  guests: number;
  specialRequirements?: string;
  status: 'Pending' | 'Confirmed' | 'Completed';
};
