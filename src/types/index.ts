export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  role: 'super_admin' | 'org_admin' | 'public';
  organizationId?: string;
  createdAt: string;
}

export interface Organization {
  id: string;
  name: string;
  email: string;
  phone: string;
  address: string;
  type: 'government' | 'ngo' | 'private';
  registrationNumber: string;
  kycStatus: 'pending' | 'approved' | 'rejected';
  kycDocuments: string[];
  walletBalance: number;
  createdAt: string;
  approvedAt?: string;
  rejectedAt?: string;
  adminUserId: string;
}

export interface Project {
  id: string;
  organizationId: string;
  title: string;
  description: string;
  type: 'grant' | 'loan' | 'palliative';
  totalAmount: number;
  maxApplicants: number;
  applicationDeadline: string;
  status: 'draft' | 'active' | 'paused' | 'completed';
  applicationFormFields: FormField[];
  createdAt: string;
  applications?: Application[];
}

export interface FormField {
  id: string;
  type: 'text' | 'email' | 'phone' | 'select' | 'textarea' | 'number' | 'file';
  label: string;
  placeholder?: string;
  required: boolean;
  options?: string[];
}

export interface Application {
  id: string;
  projectId: string;
  applicantData: Record<string, any>;
  status: 'submitted' | 'under_review' | 'approved' | 'rejected' | 'paid';
  submittedAt: string;
  reviewedAt?: string;
  reviewNotes?: string;
  accountDetails?: BankDetails;
  disbursementId?: string;
}

export interface BankDetails {
  accountNumber: string;
  bankName: string;
  accountName: string;
}

export interface Transaction {
  id: string;
  organizationId: string;
  projectId?: string;
  applicationId?: string;
  type: 'wallet_funding' | 'disbursement' | 'refund';
  amount: number;
  status: 'pending' | 'successful' | 'failed';
  reference: string;
  description: string;
  createdAt: string;
}

export interface WalletTransaction {
  id: string;
  amount: number;
  type: 'credit' | 'debit';
  description: string;
  reference: string;
  status: 'pending' | 'successful' | 'failed';
  createdAt: string;
}