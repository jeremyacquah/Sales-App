import { useEffect, useState } from 'react';
import { fetchSalesData } from '../api/salesClient';

const useSales = () => {
  const [sales, setSales] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const loadSalesData = async () => {
      try {
        const data = await fetchSalesData();
        setSales(data);
      } catch (err) {
        setError(err);
      } finally {
        setLoading(false);
      }
    };

    loadSalesData();
  }, []);

  return { sales, loading, error };
};

export default useSales;