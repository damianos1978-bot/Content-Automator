export const COMPANY_DETAILS = {
  name: "D-Core Construction Ltd",
  website: "https://dcoreconstruction.co.uk",
  email: "info@dcoreconstruction.co.uk",
  phone: "07538 001562",
  serviceAreas: ["Northolt", "Greenford", "Ealing", "Harrow", "Wembley", "Uxbridge", "West London"]
};

export const PROJECT_TYPES = [
  "House Extension",
  "Loft Conversion",
  "Bathroom",
  "Kitchen",
  "Full Refurbishment",
  "Roofing",
  "Landscaping",
  "Driveway",
  "Carpentry",
  "Plastering",
  "Painting",
  "Structural Works"
];

export const STATUS_COLORS: Record<string, string> = {
  "Draft": "bg-gray-500",
  "Needs Review": "bg-yellow-500",
  "Approved": "bg-blue-500",
  "Scheduled": "bg-purple-500",
  "Posted": "bg-green-500",
  "Failed": "bg-red-500",
  "Pending Connection": "bg-orange-500"
};
