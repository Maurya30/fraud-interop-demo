export interface Case {
  caseId: string;
  customerId: string;
  accountNumber: string;
  maker: string;
  exposure: number;
  returnCount: number;
  depositChannel: string;
  submissionDate: string;
  priority: 'high' | 'medium' | 'low';
}

export interface TitanAccount {
  accountNumber: string;
  returnCount: number;
  lastReturnDate: string;
  riskLevel: 'safe' | 'uncertain' | 'high';
  riskMessage: string;
  accountType: string;
}

export interface OvationProfile {
  customerId: string;
  customerName: string;
  segmentation: string;
  availableBalance: number;
  serviceMessages: string[];
  relatedAccounts: string[];
  vipStatus: boolean;
  fraudFlags: number;
}

export const epicCases: Case[] = [
  {
    caseId: 'RDI-1001',
    customerId: 'C-90001',
    accountNumber: '11882233',
    maker: 'Alice Thompson',
    exposure: 12500,
    returnCount: 3,
    depositChannel: 'Mobile',
    submissionDate: '2025-12-08',
    priority: 'high',
  },
  {
    caseId: 'RDI-1002',
    customerId: 'C-90002',
    accountNumber: '11882234',
    maker: 'Bob Chen',
    exposure: 8900,
    returnCount: 1,
    depositChannel: 'Branch',
    submissionDate: '2025-12-07',
    priority: 'medium',
  },
  {
    caseId: 'RDI-1003',
    customerId: 'C-90003',
    accountNumber: '11882235',
    maker: 'Carol Martinez',
    exposure: 25000,
    returnCount: 7,
    depositChannel: 'ATM',
    submissionDate: '2025-12-09',
    priority: 'high',
  },
  {
    caseId: 'RDI-1004',
    customerId: 'C-90004',
    accountNumber: '11882236',
    maker: 'David Kim',
    exposure: 5400,
    returnCount: 0,
    depositChannel: 'Online',
    submissionDate: '2025-12-06',
    priority: 'low',
  },
  {
    caseId: 'RDI-1005',
    customerId: 'C-90005',
    accountNumber: '11882237',
    maker: 'Eva Rodriguez',
    exposure: 18700,
    returnCount: 4,
    depositChannel: 'Mobile',
    submissionDate: '2025-12-10',
    priority: 'high',
  },
  {
    caseId: 'RDI-1006',
    customerId: 'C-90006',
    accountNumber: '11882238',
    maker: 'Frank Wilson',
    exposure: 3200,
    returnCount: 2,
    depositChannel: 'Branch',
    submissionDate: '2025-12-05',
    priority: 'medium',
  },
];

export const titanAccounts: Record<string, TitanAccount> = {
  '11882233': {
    accountNumber: '11882233',
    returnCount: 3,
    lastReturnDate: '2025-12-07',
    riskLevel: 'high',
    riskMessage: 'Multiple returns detected in short timeframe. High fraud pattern match.',
    accountType: 'Checking',
  },
  '11882234': {
    accountNumber: '11882234',
    returnCount: 1,
    lastReturnDate: '2025-12-03',
    riskLevel: 'safe',
    riskMessage: 'Single return event. No unusual patterns detected.',
    accountType: 'Savings',
  },
  '11882235': {
    accountNumber: '11882235',
    returnCount: 7,
    lastReturnDate: '2025-12-08',
    riskLevel: 'high',
    riskMessage: 'ALERT: Elevated return activity. Matches known fraud scheme.',
    accountType: 'Checking',
  },
  '11882236': {
    accountNumber: '11882236',
    returnCount: 0,
    lastReturnDate: 'N/A',
    riskLevel: 'safe',
    riskMessage: 'No return history found. Account in good standing.',
    accountType: 'Checking',
  },
  '11882237': {
    accountNumber: '11882237',
    returnCount: 4,
    lastReturnDate: '2025-12-09',
    riskLevel: 'uncertain',
    riskMessage: 'Moderate return activity. Requires manual review.',
    accountType: 'Business Checking',
  },
  '11882238': {
    accountNumber: '11882238',
    returnCount: 2,
    lastReturnDate: '2025-12-01',
    riskLevel: 'uncertain',
    riskMessage: 'Limited return history. Continue monitoring.',
    accountType: 'Checking',
  },
};

export const ovationProfiles: Record<string, OvationProfile> = {
  'C-90001': {
    customerId: 'C-90001',
    customerName: 'Alice Thompson',
    segmentation: 'Retail Premium',
    availableBalance: 15680.45,
    serviceMessages: [
      'Account opened 3 months ago',
      '808 15 - Previous fraud alert on file',
      'Customer called regarding suspicious activity 12/05',
    ],
    relatedAccounts: ['11882233', '11882299'],
    vipStatus: false,
    fraudFlags: 1,
  },
  'C-90002': {
    customerId: 'C-90002',
    customerName: 'Bob Chen',
    segmentation: 'Small Business',
    availableBalance: 42350.12,
    serviceMessages: [
      'Business account - established customer',
      'No service issues in past 12 months',
      'Enrolled in overdraft protection',
    ],
    relatedAccounts: ['11882234', '11882301', '11882302'],
    vipStatus: true,
    fraudFlags: 0,
  },
  'C-90003': {
    customerId: 'C-90003',
    customerName: 'Carol Martinez',
    segmentation: 'Retail Standard',
    availableBalance: 892.33,
    serviceMessages: [
      '808 15 - Multiple fraud alerts',
      'Account restricted - pending review',
      'Customer disputed charges on 12/03',
      'High velocity deposit activity flagged',
    ],
    relatedAccounts: ['11882235'],
    vipStatus: false,
    fraudFlags: 3,
  },
  'C-90004': {
    customerId: 'C-90004',
    customerName: 'David Kim',
    segmentation: 'Retail Standard',
    availableBalance: 8245.67,
    serviceMessages: [
      'Long-standing customer (10+ years)',
      'Clean account history',
      'Enrolled in mobile banking',
    ],
    relatedAccounts: ['11882236', '11882320'],
    vipStatus: false,
    fraudFlags: 0,
  },
  'C-90005': {
    customerId: 'C-90005',
    customerName: 'Eva Rodriguez',
    segmentation: 'Retail Premium',
    availableBalance: 28900.88,
    serviceMessages: [
      'VIP customer - private banking',
      'International transaction activity',
      'Regular high-value deposits',
    ],
    relatedAccounts: ['11882237', '11882340', '11882341', '11882342'],
    vipStatus: true,
    fraudFlags: 0,
  },
  'C-90006': {
    customerId: 'C-90006',
    customerName: 'Frank Wilson',
    segmentation: 'Retail Standard',
    availableBalance: 1250.45,
    serviceMessages: [
      'New customer (opened 6 months ago)',
      'Limited transaction history',
      'Pending identity verification',
    ],
    relatedAccounts: ['11882238'],
    vipStatus: false,
    fraudFlags: 0,
  },
};
