export type LeadStatus = "New" | "Contacted" | "Site Visit Scheduled" | "Converted" | "Lost";

export interface Lead {
  id: string;
  name: string;
  phone: string;
  location: string;
  propertyType: string;
  budget: string;
  tenantType: string;
  furnishing: string;
  moveInDate: string;
  requirements: string;
  source: string;
  status: LeadStatus;
  createdAt: string;
}
