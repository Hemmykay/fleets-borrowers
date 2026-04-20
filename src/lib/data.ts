/* =========================================================
   Fleets Borrower — Data & Types
   ========================================================= */

export interface Contract {
  id: string;
  vehicle: string;
  category: string;
  image: string;
  gallery: string[];
  galleryLabels: string[];
  principal: number;
  apr: number;
  terms: string[];
  capacity: number;
  condition: string;
  unitsAvailable: number;
  featured: boolean;
  year: number;
  manufacturer: string;
  fuel: string;
  transmission: string;
  mileage: number;
  description: string;
  specs: Record<string, string>;
  equityPct: number;
}

export interface Payment {
  date: string;
  principal: number;
  interest: number;
  monthlyPayment: number;
  gracePeriodPenalty: number;
  txHash: string;
}

export interface ActiveLoan {
  id: string;
  name: string;
  subtitle: string;
  originalPrincipal: number;
  ltvPercentage: number;
  apr: number;
  maturityDate: string;
  gracePeriodDays: number;
  gracePeriodAPR: number;
  nextPaymentDate: string;
  nextPaymentAmount: number;
  nextPaymentPrincipal: number;
  nextPaymentInterest: number;
  paymentDue: boolean;
  gracePeriodPenalty: number;
  inGrace: boolean;
  graceRemainingDays: number;
  image: string;
  historicalPayments: Payment[];
}

export interface InactiveLoan {
  id: string;
  name: string;
  subtitle: string;
  vehiclePrice?: number;
  originalPrincipal: number;
  equityPaid?: number;
  apr: number;
  term: string;
  monthlyPayment?: number;
  closedDate: string;
  status: string;
  totalPaid: number;
  currentStage?: string;
  vehicleImage?: string;
  vehicleCategory?: string;
  vehicleCapacity?: number;
  vehicleCondition?: string;
  documents?: Array<{ name: string; status: string }>;
  historicalPayments: Payment[];
  completionRoute?: string;
  daysSinceDefault?: number;
  auctionRoute?: string;
  auctionStartDate?: string;
  auctionListPrice?: number;
  refinanceTargetBorrower?: string;
  outstandingAtDefault?: number;
  amountRecouped?: number;
  soldTo?: string;
  deficitAbsorbed?: number;
}

export interface Borrower {
  name: string;
  company: string;
  email: string;
  phone: string;
  joinedDate: string;
  walletAddress: string;
  walletShort: string;
  avatar: string;
  healthScore: number;
  onTimeRate: number;
  fleetSize: number;
  activeLoansCount: number;
  completedLoansCount: number;
  totalOutstanding: number;
  totalEquityInvested: number;
  totalPaidToDate: number;
  upcomingPayment: number;
  upcomingPaymentDate: string;
  latePenalty: number;
}

export interface User extends Borrower {
  walletConnected: boolean;
}

export type Route = string | { type: string; id: string };

export interface Amortization {
  equityRequired: number;
  loanPrincipal: number;
  monthlyPayment: number;
  totalRepayment: number;
  totalInterest: number;
  numPayments: number;
}

/* ─── Image paths ─────────────────────────────────────────── */
export const BUS_IMG = {
  left:   '/assets/bus-left.jpg',
  center: '/assets/bus-center.jpg',
  right:  '/assets/bus-right.jpg',
  hero:   '/assets/hero-bg.jpg',
};

/* ─── Available contracts ────────────────────────────────── */
export const AVAILABLE_CONTRACTS: Contract[] = [
  {
    id: 'C1', vehicle: 'Toyota Coaster 2024', category: 'Transit Bus',
    image: BUS_IMG.center,
    gallery: [BUS_IMG.center, BUS_IMG.right, BUS_IMG.left, BUS_IMG.hero, BUS_IMG.center],
    galleryLabels: ['Exterior', 'Interior', 'Engine', 'Dashboard', 'Rear'],
    principal: 850_000, apr: 13,
    terms: ['2 years', '3 years', '4 years', '5 years'],
    capacity: 30, condition: 'New', unitsAvailable: 4,
    featured: true,
    year: 2024,
    manufacturer: 'Toyota',
    fuel: 'Diesel',
    transmission: 'Manual',
    mileage: 0,
    description: 'A workhorse 30-seater designed for city shuttle operations, long-route intercity service, and staff-transport contracts. Low total cost of ownership and high parts availability across the continent.',
    specs: {
      'Engine': '4.0L Inline-4 Turbo Diesel',
      'Power':  '156 hp @ 3,400 rpm',
      'Torque': '420 Nm @ 1,400 rpm',
      'Fuel Tank': '95 L',
      'Length': '6,990 mm',
      'Width':  '2,040 mm',
    },
    equityPct: 20,
  },
  {
    id: 'C2', vehicle: 'Toyota Hiace 2024', category: 'Minibus',
    image: BUS_IMG.left,
    gallery: [BUS_IMG.left, BUS_IMG.hero, BUS_IMG.center, BUS_IMG.right, BUS_IMG.left],
    galleryLabels: ['Exterior', 'Interior', 'Engine', 'Dashboard', 'Rear'],
    principal: 480_000, apr: 12,
    terms: ['2 years', '3 years'],
    capacity: 14, condition: 'New', unitsAvailable: 6,
    featured: true,
    year: 2024, manufacturer: 'Toyota', fuel: 'Diesel',
    transmission: 'Manual', mileage: 0,
    description: "The continent's most trusted minibus. Ideal for ride-hail fleets, last-mile commuter routes, and logistics in dense urban environments.",
    specs: {
      'Engine': '2.8L Turbo Diesel',
      'Power':  '174 hp @ 3,400 rpm',
      'Torque': '420 Nm @ 1,600 rpm',
      'Fuel Tank': '70 L',
      'Length': '5,265 mm',
      'Width':  '1,950 mm',
    },
    equityPct: 20,
  },
  {
    id: 'C3', vehicle: 'Mercedes Sprinter 2024', category: 'Sprinter Van',
    image: BUS_IMG.right,
    gallery: [BUS_IMG.right, BUS_IMG.left, BUS_IMG.hero, BUS_IMG.center, BUS_IMG.right],
    galleryLabels: ['Exterior', 'Interior', 'Engine', 'Dashboard', 'Rear'],
    principal: 720_000, apr: 14,
    terms: ['3 years', '4 years', '5 years'],
    capacity: 19, condition: 'New', unitsAvailable: 3,
    featured: true,
    year: 2024, manufacturer: 'Mercedes-Benz', fuel: 'Diesel',
    transmission: 'Automatic', mileage: 0,
    description: 'Premium 19-seater for executive shuttles and hospitality contracts. Class-leading ride comfort and fuel efficiency.',
    specs: {
      'Engine': '2.0L Turbo Diesel',
      'Power':  '190 hp @ 3,800 rpm',
      'Torque': '440 Nm @ 1,800 rpm',
      'Fuel Tank': '93 L',
      'Length': '6,940 mm',
      'Width':  '1,993 mm',
    },
    equityPct: 20,
  },
  {
    id: 'C4', vehicle: 'Toyota Coaster 2022', category: 'Transit Bus',
    image: BUS_IMG.center,
    gallery: [BUS_IMG.center, BUS_IMG.right, BUS_IMG.left, BUS_IMG.hero, BUS_IMG.center],
    galleryLabels: ['Exterior', 'Interior', 'Engine', 'Dashboard', 'Rear'],
    principal: 620_000, apr: 12,
    terms: ['2 years', '3 years', '4 years'],
    capacity: 30, condition: 'Used', unitsAvailable: 2,
    featured: false,
    year: 2022, manufacturer: 'Toyota', fuel: 'Diesel',
    transmission: 'Manual', mileage: 82_500,
    description: 'Certified pre-owned. Fully serviced and inspected by Fleets engineering. Comes with 12-month limited warranty.',
    specs: {
      'Engine': '4.0L Inline-4 Diesel',
      'Power':  '148 hp',
      'Torque': '390 Nm',
      'Fuel Tank': '95 L',
      'Length': '6,990 mm',
      'Width':  '2,040 mm',
    },
    equityPct: 25,
  },
  {
    id: 'C5', vehicle: 'Ford Transit 2024', category: 'Sprinter Van',
    image: BUS_IMG.left,
    gallery: [BUS_IMG.left, BUS_IMG.hero, BUS_IMG.center, BUS_IMG.right, BUS_IMG.left],
    galleryLabels: ['Exterior', 'Interior', 'Engine', 'Dashboard', 'Rear'],
    principal: 560_000, apr: 13,
    terms: ['2 years', '3 years', '4 years'],
    capacity: 15, condition: 'New', unitsAvailable: 5,
    featured: false,
    year: 2024, manufacturer: 'Ford', fuel: 'Diesel',
    transmission: 'Manual', mileage: 0,
    description: 'Versatile 15-seater for school shuttle and tour operations. Renowned for reliability and parts availability.',
    specs: {
      'Engine': '2.0L EcoBlue Diesel',
      'Power':  '165 hp',
      'Torque': '405 Nm',
      'Fuel Tank': '80 L',
      'Length': '5,981 mm',
      'Width':  '2,112 mm',
    },
    equityPct: 20,
  },
  {
    id: 'C6', vehicle: 'Yutong ZK6762 2023', category: 'City Bus',
    image: BUS_IMG.right,
    gallery: [BUS_IMG.right, BUS_IMG.left, BUS_IMG.hero, BUS_IMG.center, BUS_IMG.right],
    galleryLabels: ['Exterior', 'Interior', 'Engine', 'Dashboard', 'Rear'],
    principal: 1_100_000, apr: 14,
    terms: ['3 years', '4 years', '5 years'],
    capacity: 45, condition: 'Used', unitsAvailable: 1,
    featured: true,
    year: 2023, manufacturer: 'Yutong', fuel: 'Diesel',
    transmission: 'Automatic', mileage: 41_200,
    description: 'Mass-transit flagship. 45-seater optimised for BRT routes, staff-transport, and high-density urban circulation.',
    specs: {
      'Engine': '6.7L Inline-6 Diesel',
      'Power':  '245 hp',
      'Torque': '900 Nm',
      'Fuel Tank': '240 L',
      'Length': '7,620 mm',
      'Width':  '2,480 mm',
    },
    equityPct: 25,
  },
];

/* ─── Active loans ───────────────────────────────────────── */
export const ACTIVE_LOANS: ActiveLoan[] = [
  {
    id: 'A1', name: 'Toyota Coaster 2023', subtitle: 'Shuttlers',
    originalPrincipal: 800_000, ltvPercentage: 80, apr: 15,
    maturityDate: '13/06/2029', gracePeriodDays: 60, gracePeriodAPR: 25,
    nextPaymentDate: '30/04/2026', nextPaymentAmount: 23_650,
    nextPaymentPrincipal: 13_550, nextPaymentInterest: 9_750,
    paymentDue: true, gracePeriodPenalty: 350, inGrace: true, graceRemainingDays: 12,
    image: BUS_IMG.center,
    historicalPayments: [
      { date: "05 Jan, '26", principal: 5_000, interest: 10_000, monthlyPayment: 15_000, gracePeriodPenalty: 0, txHash: '5gth3rXmwPa7MnuV8QRstUVwXyz1HjkL9abc' },
      { date: "05 Feb, '26", principal: 5_000, interest: 9_938,  monthlyPayment: 14_938, gracePeriodPenalty: 350, txHash: '8fkT9mNvQx3BsyWrPqLm7nKxRj2CHjkL9def' },
      { date: "05 Mar, '26", principal: 5_000, interest: 9_875,  monthlyPayment: 14_875, gracePeriodPenalty: 0,   txHash: '3pLm7nKxRj2CdtYuGhFzWs9GmwEpHjkL9ghi' },
      { date: "05 Apr, '26", principal: 5_000, interest: 9_813,  monthlyPayment: 14_813, gracePeriodPenalty: 0,   txHash: '7vBq4hFzWs9GmwEpTkRe6yDcXnJmHjkL9jkl' },
    ],
  },
  {
    id: 'A2', name: 'Toyota Coaster 2022', subtitle: 'Shuttlers',
    originalPrincipal: 800_000, ltvPercentage: 80, apr: 14,
    maturityDate: '20/03/2028', gracePeriodDays: 60, gracePeriodAPR: 25,
    nextPaymentDate: '30/05/2026', nextPaymentAmount: 19_800,
    nextPaymentPrincipal: 10_933, nextPaymentInterest: 8_867,
    paymentDue: false, gracePeriodPenalty: 0, inGrace: false, graceRemainingDays: 0,
    image: BUS_IMG.center,
    historicalPayments: [
      { date: "05 Mar, '26", principal: 20_000, interest: 9_333, monthlyPayment: 29_333, gracePeriodPenalty: 0, txHash: '6eFpSwLzQrStNxT7WjHmIdBkGcAjOf0FmOz' },
      { date: "05 Apr, '26", principal: 20_000, interest: 9_100, monthlyPayment: 29_100, gracePeriodPenalty: 0, txHash: '7fGqTxMaRsTouYU8XkInJeCkHdBkPg1GnPa' },
    ],
  },
  {
    id: 'A3', name: 'Toyota Hiace 2022', subtitle: 'Shuttlers',
    originalPrincipal: 750_000, ltvPercentage: 80, apr: 13,
    maturityDate: '10/11/2027', gracePeriodDays: 60, gracePeriodAPR: 25,
    nextPaymentDate: '30/05/2026', nextPaymentAmount: 17_500,
    nextPaymentPrincipal: 9_700, nextPaymentInterest: 7_800,
    paymentDue: false, gracePeriodPenalty: 0, inGrace: false, graceRemainingDays: 0,
    image: BUS_IMG.left,
    historicalPayments: [
      { date: "05 Mar, '26", principal: 15_000, interest: 8_125, monthlyPayment: 23_125, gracePeriodPenalty: 0, txHash: 'AiJtWAPdUvWrxBX1AnLqMhFnKgEmSj4JqSd' },
      { date: "05 Apr, '26", principal: 15_000, interest: 7_963, monthlyPayment: 22_963, gracePeriodPenalty: 0, txHash: 'BjKuXBQeVwXsyCY2BoMrNiGoLhFnTk5KrTe' },
    ],
  },
  {
    id: 'A4', name: 'Mercedes Sprinter 2021', subtitle: '',
    originalPrincipal: 850_000, ltvPercentage: 80, apr: 14,
    maturityDate: '05/08/2028', gracePeriodDays: 60, gracePeriodAPR: 25,
    nextPaymentDate: '30/05/2026', nextPaymentAmount: 21_000,
    nextPaymentPrincipal: 11_200, nextPaymentInterest: 9_800,
    paymentDue: false, gracePeriodPenalty: 0, inGrace: false, graceRemainingDays: 0,
    image: BUS_IMG.right,
    historicalPayments: [
      { date: "05 Apr, '26", principal: 10_000, interest: 9_917, monthlyPayment: 19_917, gracePeriodPenalty: 0, txHash: 'EmNxAEThYzAvBFB5ErPuQlJrOkIqWn8NuWh' },
    ],
  },
  {
    id: 'A5', name: 'Ford Transit 2023', subtitle: 'Shuttlers',
    originalPrincipal: 725_000, ltvPercentage: 80, apr: 12,
    maturityDate: '22/01/2027', gracePeriodDays: 60, gracePeriodAPR: 25,
    nextPaymentDate: '30/06/2026', nextPaymentAmount: 15_600,
    nextPaymentPrincipal: 8_600, nextPaymentInterest: 7_000,
    paymentDue: false, gracePeriodPenalty: 0, inGrace: false, graceRemainingDays: 0,
    image: BUS_IMG.left,
    historicalPayments: [
      { date: "05 Apr, '26", principal: 25_000, interest: 7_250, monthlyPayment: 32_250, gracePeriodPenalty: 0, txHash: 'IqRBEIXlCdEzFJF9IvTyUpNvSoMuArCRyAl' },
    ],
  },
];

/* ─── Inactive loans ─────────────────────────────────────── */
export const INACTIVE_LOANS: InactiveLoan[] = [
  {
    id: 'P1', name: 'Toyota Coaster 2024', subtitle: 'Shuttlers',
    vehiclePrice: 850_000, originalPrincipal: 680_000, equityPaid: 170_000,
    apr: 15, term: '4 years', monthlyPayment: 18_923,
    closedDate: '02/04/2026', status: 'Pending', totalPaid: 0,
    currentStage: 'Due Diligence',
    vehicleImage: BUS_IMG.center, vehicleCategory: 'Transit Bus',
    vehicleCapacity: 30, vehicleCondition: 'New',
    documents: [
      { name: 'Vehicle Purchase Agreement',        status: 'pending' },
      { name: 'Loan Application Form',             status: 'submitted' },
      { name: 'Business Registration Certificate', status: 'submitted' },
      { name: 'Bank Statements (3 months)',        status: 'pending' },
      { name: 'Operator License',                  status: 'pending' },
    ],
    historicalPayments: [],
  },
  {
    id: 'P2', name: 'Mercedes Sprinter 2024', subtitle: '',
    vehiclePrice: 780_000, originalPrincipal: 624_000, equityPaid: 156_000,
    apr: 14, term: '3 years', monthlyPayment: 21_334,
    closedDate: '10/04/2026', status: 'Pending', totalPaid: 0,
    currentStage: 'Purchase Order',
    vehicleImage: BUS_IMG.right, vehicleCategory: 'Sprinter Van',
    vehicleCapacity: 19, vehicleCondition: 'New',
    documents: [
      { name: 'Vehicle Purchase Agreement',        status: 'submitted' },
      { name: 'Loan Application Form',             status: 'submitted' },
      { name: 'Business Registration Certificate', status: 'submitted' },
      { name: 'Bank Statements (3 months)',        status: 'pending'   },
      { name: 'Operator License',                  status: 'pending'   },
    ],
    historicalPayments: [],
  },
  {
    id: 'I1', name: 'Toyota Coaster 2021', subtitle: 'Primero',
    originalPrincipal: 750_000, apr: 15, term: '4 years',
    closedDate: '12/11/2025', status: 'Defaulted',
    totalPaid: 108_000, vehicleImage: BUS_IMG.center,
    daysSinceDefault: 47,
    historicalPayments: [
      { date: "05 Jun, '25", principal: 8_000, interest: 9_375, monthlyPayment: 17_375, gracePeriodPenalty: 0,   txHash: 'Ax1Bm2Cn3Do4Ep5Fq6Gr7Hs8It9Ju0Kv1Lw' },
      { date: "05 Jul, '25", principal: 8_000, interest: 9_275, monthlyPayment: 17_275, gracePeriodPenalty: 0,   txHash: 'By2Cz3Da4Eb5Fc6Gd7He8If9Jg0Kh1Li2Mj' },
      { date: "05 Aug, '25", principal: 8_000, interest: 9_175, monthlyPayment: 17_175, gracePeriodPenalty: 0,   txHash: 'Cz3Da4Eb5Fc6Gd7He8If9Jg0Kh1Li2Mj3Nk' },
      { date: "05 Sep, '25", principal: 8_000, interest: 9_075, monthlyPayment: 17_075, gracePeriodPenalty: 525, txHash: 'Da4Eb5Fc6Gd7He8If9Jg0Kh1Li2Mj3Nk4Ol' },
      { date: "05 Oct, '25", principal: 8_000, interest: 8_975, monthlyPayment: 16_975, gracePeriodPenalty: 700, txHash: 'Eb5Fc6Gd7He8If9Jg0Kh1Li2Mj3Nk4Ol5Pm' },
      { date: "05 Nov, '25", principal: 8_000, interest: 8_875, monthlyPayment: 16_875, gracePeriodPenalty: 525, txHash: 'Fc6Gd7He8If9Jg0Kh1Li2Mj3Nk4Ol5Pm6Qn' },
    ],
  },
  {
    id: 'I2', name: 'Toyota Hiace 2020', subtitle: 'Shuttlers',
    originalPrincipal: 500_000, apr: 13, term: '3 years',
    closedDate: '28/02/2025', status: 'Completed',
    totalPaid: 572_000, vehicleImage: BUS_IMG.left,
    completionRoute: 'full-repayment',
    historicalPayments: [
      { date: "05 Mar, '24", principal: 14_000, interest: 5_417, monthlyPayment: 19_417, gracePeriodPenalty: 0, txHash: 'Gd7He8If9Jg0Kh1Li2Mj3Nk4Ol5Pm6Qn7Ro' },
      { date: "05 Apr, '24", principal: 14_000, interest: 5_265, monthlyPayment: 19_265, gracePeriodPenalty: 0, txHash: 'He8If9Jg0Kh1Li2Mj3Nk4Ol5Pm6Qn7Ro8Sp' },
      { date: "05 May, '24", principal: 14_000, interest: 5_113, monthlyPayment: 19_113, gracePeriodPenalty: 0, txHash: 'If9Jg0Kh1Li2Mj3Nk4Ol5Pm6Qn7Ro8Sp9Tq' },
      { date: "05 Jun, '24", principal: 14_000, interest: 4_961, monthlyPayment: 18_961, gracePeriodPenalty: 0, txHash: 'Jg0Kh1Li2Mj3Nk4Ol5Pm6Qn7Ro8Sp9Tq0Ur' },
      { date: "05 Jul, '24", principal: 444_000, interest: 4_809, monthlyPayment: 448_809, gracePeriodPenalty: 0, txHash: 'Kh1Li2Mj3Nk4Ol5Pm6Qn7Ro8Sp9Tq0Ur1Vs' },
    ],
  },
  {
    id: 'I3', name: 'Mercedes Sprinter 2020', subtitle: '',
    originalPrincipal: 820_000, apr: 14, term: '5 years',
    closedDate: '03/01/2026', status: 'At Auction',
    totalPaid: 196_800, vehicleImage: BUS_IMG.right,
    auctionRoute: 'refinancing',
    auctionStartDate: '15/03/2026',
    auctionListPrice: 580_000,
    refinanceTargetBorrower: 'Primero Mobility',
    outstandingAtDefault: 623_200,
    historicalPayments: [
      { date: "05 Feb, '25", principal: 12_000, interest: 9_567, monthlyPayment: 21_567, gracePeriodPenalty: 0,   txHash: 'Li2Mj3Nk4Ol5Pm6Qn7Ro8Sp9Tq0Ur1Vs2Wt' },
      { date: "05 Mar, '25", principal: 12_000, interest: 9_427, monthlyPayment: 21_427, gracePeriodPenalty: 0,   txHash: 'Mj3Nk4Ol5Pm6Qn7Ro8Sp9Tq0Ur1Vs2Wt3Xu' },
      { date: "05 Apr, '25", principal: 12_000, interest: 9_287, monthlyPayment: 21_287, gracePeriodPenalty: 0,   txHash: 'Nk4Ol5Pm6Qn7Ro8Sp9Tq0Ur1Vs2Wt3Xu4Yv' },
      { date: "05 May, '25", principal: 12_000, interest: 9_147, monthlyPayment: 21_147, gracePeriodPenalty: 875, txHash: 'Ol5Pm6Qn7Ro8Sp9Tq0Ur1Vs2Wt3Xu4Yv5Zw' },
      { date: "05 Jun, '25", principal: 12_000, interest: 9_007, monthlyPayment: 21_007, gracePeriodPenalty: 875, txHash: 'Pm6Qn7Ro8Sp9Tq0Ur1Vs2Wt3Xu4Yv5Zw6Ax' },
      { date: "05 Jul, '25", principal: 12_000, interest: 8_867, monthlyPayment: 20_867, gracePeriodPenalty: 875, txHash: 'Qn7Ro8Sp9Tq0Ur1Vs2Wt3Xu4Yv5Zw6Ax7By' },
    ],
  },
  {
    id: 'I4', name: 'Ford Transit 2019', subtitle: 'Primero',
    originalPrincipal: 600_000, apr: 13, term: '4 years',
    closedDate: '15/03/2025', status: 'Auctioned',
    totalPaid: 144_000, vehicleImage: BUS_IMG.left,
    amountRecouped: 420_000,
    outstandingAtDefault: 468_000,
    auctionRoute: 'auctioning',
    soldTo: '5gth...HjkL',
    historicalPayments: [
      { date: "05 Aug, '24", principal: 10_000, interest: 6_500, monthlyPayment: 16_500, gracePeriodPenalty: 0,   txHash: 'Ro8Sp9Tq0Ur1Vs2Wt3Xu4Yv5Zw6Ax7By8Cz' },
      { date: "05 Sep, '24", principal: 10_000, interest: 6_392, monthlyPayment: 16_392, gracePeriodPenalty: 0,   txHash: 'Sp9Tq0Ur1Vs2Wt3Xu4Yv5Zw6Ax7By8Cz9Da' },
      { date: "05 Oct, '24", principal: 10_000, interest: 6_283, monthlyPayment: 16_283, gracePeriodPenalty: 500, txHash: 'Tq0Ur1Vs2Wt3Xu4Yv5Zw6Ax7By8Cz9Da0Eb' },
      { date: "05 Nov, '24", principal: 10_000, interest: 6_175, monthlyPayment: 16_175, gracePeriodPenalty: 700, txHash: 'Ur1Vs2Wt3Xu4Yv5Zw6Ax7By8Cz9Da0Eb1Fc' },
      { date: "05 Dec, '24", principal: 10_000, interest: 6_067, monthlyPayment: 16_067, gracePeriodPenalty: 700, txHash: 'Vs2Wt3Xu4Yv5Zw6Ax7By8Cz9Da0Eb1Fc2Gd' },
      { date: "05 Jan, '25", principal: 10_000, interest: 5_958, monthlyPayment: 15_958, gracePeriodPenalty: 700, txHash: 'Wt3Xu4Yv5Zw6Ax7By8Cz9Da0Eb1Fc2Gd3He' },
    ],
  },
  {
    id: 'I5', name: 'Toyota Hiace 2019', subtitle: 'Primero',
    originalPrincipal: 450_000, apr: 13, term: '3 years',
    closedDate: '20/12/2024', status: 'Completed',
    completionRoute: 'auction-absorbed',
    totalPaid: 95_000, vehicleImage: BUS_IMG.left,
    amountRecouped: 310_000, deficitAbsorbed: 45_000,
    historicalPayments: [
      { date: "05 Oct, '24", principal: 8_000, interest: 5_000, monthlyPayment: 13_000, gracePeriodPenalty: 0, txHash: 'Xu4Yv5Zw6Ax7By8Cz9Da0Eb1Fc2Gd3He4If' },
    ],
  },
];

/* ─── Borrower profile ───────────────────────────────────── */
export const BORROWER: Borrower = {
  name: 'Oluwaseun Adebayo',
  company: 'Shuttlers Africa Ltd',
  email: 'seun@shuttlers.africa',
  phone: '+234 901 234 5678',
  joinedDate: 'Jan 2024',
  walletAddress: '5gth3rXmwPa7MnuV8QRstUVwXyz1HjkL9abc',
  walletShort: '5gth...9abc',
  avatar: 'SA',
  healthScore: 87,
  onTimeRate: 94,
  fleetSize: 5,
  activeLoansCount: 5,
  completedLoansCount: 1,
  totalOutstanding: 3_800_000,
  totalEquityInvested: 950_000,
  totalPaidToDate: 482_000,
  upcomingPayment: 23_650,
  upcomingPaymentDate: '30/04/2026',
  latePenalty: 1_225,
};

/* ─── Activity feed ──────────────────────────────────────── */
export const ACTIVITY_FEED = [
  { type: 'payment',  date: "05 Apr, '26", title: 'Monthly payment confirmed', sub: 'Toyota Coaster 2023 · $14,813', txHash: '7vBq4hFzWs9GmwEpTkRe6yDcXnJmHjkL9jkl' },
  { type: 'approval', date: "02 Apr, '26", title: 'Application moved to Due Diligence', sub: 'Toyota Coaster 2024 · Application #P1' },
  { type: 'payment',  date: "05 Apr, '26", title: 'Monthly payment confirmed', sub: 'Mercedes Sprinter 2021 · $19,917', txHash: 'EmNxAEThYzAvBFB5ErPuQlJrOkIqWn8NuWh' },
  { type: 'warning',  date: "28 Mar, '26", title: 'Grace period entered', sub: 'Toyota Coaster 2023 · 60-day window' },
  { type: 'approval', date: "10 Apr, '26", title: 'Application submitted', sub: 'Mercedes Sprinter 2024 · Application #P2' },
  { type: 'payment',  date: "05 Mar, '26", title: 'Monthly payment confirmed', sub: 'Toyota Hiace 2022 · $22,963', txHash: 'BjKuXBQeVwXsyCY2BoMrNiGoLhFnTk5KrTe' },
];

/* ─── FAQ ─────────────────────────────────────────────────── */
export const FAQ_ITEMS = [
  { q: 'Who can apply for a Fleets loan?',
    a: 'Fleets is built for African transport operators with a registered business, a minimum of 12 months of operational history, and a verifiable route or contract. Individual drivers and informal operators are not currently supported.' },
  { q: 'How much equity is required upfront?',
    a: 'Standard equity is 20% of the vehicle price, paid before funding. Used vehicles and first-time borrowers may require 25%. The exact figure is shown on each contract listing.' },
  { q: 'How are APRs determined?',
    a: "APRs are set by Fleets per contract, based on vehicle condition, term length, and market conditions. APR is fixed for the full term — you'll see the rate up front on the contract page and it never changes during repayment." },
  { q: 'What happens if I miss a payment?',
    a: 'A 60-day grace period begins the day after your due date. Interest during the grace period accrues at an elevated APR (25%), calculated daily. After 30 days in grace, the loan is flagged at risk; after 60 days, it moves to Defaulted and the vehicle may be repossessed.' },
  { q: 'Can I pay off my loan early?',
    a: 'Yes. Prepayments reduce outstanding principal directly and shrink your future interest bill. Fleets charges no early-repayment fee — the prepayment UI shows your projected interest savings in real time.' },
  { q: 'How long does approval take?',
    a: "Borrower Intake through Funding typically takes 2–3 weeks. You can track your application's progress stage-by-stage on the Loans page once you've submitted." },
  { q: 'What happens after a default?',
    a: 'Defaulted loans move to At Auction. Fleets will either auction the vehicle or refinance it to another operator to recover the outstanding balance. Once resolved, the loan is marked Completed. If the vehicle sale generates a surplus after settling the outstanding principal, accrued interest, and recovery fees, any remaining amount is returned to you.' },
];

/* ─── Status styles ──────────────────────────────────────── */
export const INACTIVE_STATUS_STYLE: Record<string, { bg: string; text: string; dot: string; label: string }> = {
  'Pending':           { bg: '#EEF4FF',    text: '#1e4a74', dot: '#3B83F6', label: 'Pending' },
  'Active':            { bg: '#ECFDF5',    text: '#047857', dot: '#10B981', label: 'Active' },
  'Defaulted':         { bg: '#FEF2F2',    text: '#B91C1C', dot: '#EF4444', label: 'Defaulted' },
  'At Auction':        { bg: '#FEF3C7',    text: '#92400E', dot: '#F59E0B', label: 'At Auction' },
  'Auctioned':         { bg: '#F3E8FF',    text: '#6B21A8', dot: '#A855F7', label: 'Auctioned' },
  'Completed':         { bg: '#ECFDF5',    text: '#047857', dot: '#10B981', label: 'Completed' },
  'Completed-auction': { bg: '#FEF2F2',    text: '#B91C1C', dot: '#EF4444', label: 'Completed' },
};

/* ─── Helpers ─────────────────────────────────────────────── */
export function fmt$(n: number | null | undefined, decimals = 0): string {
  if (n === null || n === undefined || isNaN(n as number)) return '$0';
  const opts = { minimumFractionDigits: decimals, maximumFractionDigits: decimals };
  return `$${Number(n).toLocaleString('en-US', opts)}`;
}

export function fmtNum(n: number): string {
  return Number(n).toLocaleString('en-US');
}

export function computeOutstanding(loan: ActiveLoan): number {
  return loan.originalPrincipal - loan.historicalPayments.reduce((s, p) => s + p.principal, 0);
}

export function parseTermYears(t: string): number {
  return parseInt(t, 10) || 4;
}

export function computeAmortization(vehiclePrice: number, apr: number, termYears: number, equityPct = 20): Amortization {
  const equity = vehiclePrice * (equityPct / 100);
  const principal = vehiclePrice - equity;
  const monthlyRate = apr / 100 / 12;
  const n = termYears * 12;
  const monthly = monthlyRate === 0
    ? principal / n
    : principal * (monthlyRate * Math.pow(1 + monthlyRate, n)) / (Math.pow(1 + monthlyRate, n) - 1);
  const totalRepayment = monthly * n;
  const totalInterest  = totalRepayment - principal;
  return {
    equityRequired: equity,
    loanPrincipal:  principal,
    monthlyPayment: monthly,
    totalRepayment,
    totalInterest,
    numPayments:    n,
  };
}

export function shortTx(h: string): string {
  return h ? `${h.slice(0, 4)}...${h.slice(-4)}` : '';
}
