import { Sale } from '../types';

export const mockSales: Sale[] = [
  { id: '1', customer: 'Acme Corp', product: 'Enterprise License', amount: 12000, dateLabel: '2023-10-01' },
  { id: '2', customer: 'Globex', product: 'Standard License', amount: 5000, dateLabel: '2023-10-02' },
  { id: '3', customer: 'Initech', product: 'Consulting', amount: 8000, dateLabel: '2023-10-03' },
];

export const fetchSalesData = async (period: string = 'Today') => {
  return new Promise<Sale[]>((resolve) => {
    setTimeout(() => {
      resolve(mockSales);
    }, 1000);
  });
};

export const fetchSalesSummary = async () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        totalRevenue: 25000,
        growth: '+15%'
      });
    }, 1000);
  });
};

export const fetchLeads = async () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve([
        { id: '1', name: 'John Doe', email: 'john@example.com' },
        { id: '2', name: 'Jane Smith', email: 'jane@example.com' },
        { id: '3', name: 'Bob Johnson', email: 'bob@example.com' }
      ]);
    }, 1000);
  });
};