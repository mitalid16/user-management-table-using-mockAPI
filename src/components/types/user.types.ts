export interface User {
  id: string;
  fullName: string;
  email: string;
  role: string;
  department: string;
  phone: string;
  status: "Active" | "Inactive";
  joinedOn: string;
}