import { useState, useEffect } from 'react';
import axios from 'axios';

const API = 'http://10.172.222.115:5001/api/sensors';

export function useSensorData() {

  const [latest, setLatest] = useState({
    gas:0,
    temp:0,
    humidity:0,
    sound:0,
    flame:false,
    motion:false
  });

  const [history, setHistory] = useState([]);

  useEffect(() => {

    const fetchData = async () => {

      try {

        const [latestRes, historyRes] =
          await Promise.all([

            axios.get(`${API}/latest`),

            axios.get(`${API}/history?limit=60`)

          ]);

        if (latestRes.data)
          setLatest(latestRes.data);

        if (historyRes.data)
          setHistory(historyRes.data);

      }

      catch (err) {

        console.error('Fetch error:', err);

      }

    };

    fetchData();

    const interval =
      setInterval(fetchData, 3000);

    return () => clearInterval(interval);

  }, []);

  return {
    latest,
    history
  };

}