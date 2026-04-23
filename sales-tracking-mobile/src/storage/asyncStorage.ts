import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEY = '@sales_data';

export const saveSalesData = async (data: any) => {
  try {
    const jsonValue = JSON.stringify(data);
    await AsyncStorage.setItem(STORAGE_KEY, jsonValue);
  } catch (e) {
    console.error('Failed to save sales data:', e);
  }
};

export const getSalesData = async () => {
  try {
    const jsonValue = await AsyncStorage.getItem(STORAGE_KEY);
    return jsonValue != null ? JSON.parse(jsonValue) : null;
  } catch (e) {
    console.error('Failed to fetch sales data:', e);
    return null;
  }
};

export const clearSalesData = async () => {
  try {
    await AsyncStorage.removeItem(STORAGE_KEY);
  } catch (e) {
    console.error('Failed to clear sales data:', e);
  }
};