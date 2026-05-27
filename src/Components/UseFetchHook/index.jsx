import { useEffect, useState } from "react";

export function useFetch(url) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function FetchData() {
      try {
        setLoading(true);
        const res = await fetch(url);
        const data = await res.json();
        console.log(data);
        setData(data);
      } catch (e) {
        setError(e.message);
      } finally {
        setLoading(false);
      }
    }
    FetchData();
  }, [url]);

  return { data, loading, error };
}
