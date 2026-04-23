import axios from 'axios';

const API_URL = 'https://your-api-url.com/sales'; // Replace with your actual API URL

export const fetchSalesData = async (period: string) => {
  try {
    const response = await axios.get(`${API_URL}?period=${period}`);
    return response.data;
  } catch (error) {
    console.error('Error fetching sales data:', error);
    throw error;
  }
};

export const fetchSalesSummary = async () => {
  try {
    const response = await axios.get(`${API_URL}/summary`);
    return response.data;
  } catch (error) {
    console.error('Error fetching sales summary:', error);
    throw error;
  }
};