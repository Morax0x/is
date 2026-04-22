import { useState, useEffect } from 'react';
import axios from 'axios';
import { PrayerTimes, UserLocation } from '../types';

export const usePrayerTimes = (location: UserLocation | null) => {
  const [times, setTimes] = useState<PrayerTimes | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!location) return;

    const fetchTimes = async () => {
      try {
        const date = new Date();
        const response = await axios.get(
          `https://api.aladhan.com/v1/timings/${date.getDate()}-${date.getMonth() + 1}-${date.getFullYear()}?latitude=${location.latitude}&longitude=${location.longitude}&method=2`
        );
        setTimes(response.data.data.timings);
        setLoading(false);
      } catch (err) {
        setError('Failed to fetch prayer times');
        setLoading(false);
      }
    };

    fetchTimes();
  }, [location]);

  return { times, loading, error };
};
