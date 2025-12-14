export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
}

export enum LoanStatus {
  PENDING = 'Pending',
  APPROVED = 'Approved',
  REJECTED = 'Rejected',
  ACTIVE = 'Active',
  PAID = 'Paid'
}

export interface Loan {
  id: string;
  amount: number;
  termMonths: number;
  interestRate: number;
  status: LoanStatus;
  startDate: string;
  dueDate: string;
  amountPaid: number;
}

export interface Investment {
  id: string;
  title: string;
  riskLevel: 'Low' | 'Medium' | 'High';
  returnRate: number; // Percentage
  minInvestment: number;
  durationMonths: number;
  category: 'SME' | 'Agriculture' | 'Tech' | 'Real Estate';
}

export interface Transaction {
  id: string;
  date: string;
  amount: number;
  type: 'Repayment' | 'Disbursement' | 'Investment';
  status: 'Success' | 'Failed' | 'Pending';
}