import axios from "axios";
import { useCallback, useEffect, useState } from "react";

// One shared CoinGecko client. A free Demo API key (VITE_COINGECKO_API_KEY)
// raises the rate limit a lot; without one the keyless tier allows only a
// few calls per minute, which is what caused the endless loading.
const apiKey = import.meta.env.VITE_COINGECKO_API_KEY;
const client = axios.create({
  baseURL: "https://api.coingecko.com/api/v3",
  timeout: 15000,
  headers: apiKey ? { "x-cg-demo-api-key": apiKey } : {},
});

// Cache responses so going back, refreshing or revisiting a coin doesn't spend
// another API call. Kept in sessionStorage so it survives a page refresh.
const CACHE_TTL_MS = 2 * 60 * 1000;
const memoryCache = new Map();
const inFlight = new Map();

const readCache = (url) => {
  const hit = memoryCache.get(url);
  if (hit && Date.now() - hit.time < CACHE_TTL_MS) return hit.data;
  try {
    const stored = JSON.parse(sessionStorage.getItem(`cg:${url}`));
    if (stored && Date.now() - stored.time < CACHE_TTL_MS) {
      memoryCache.set(url, stored);
      return stored.data;
    }
  } catch {
    // storage unavailable or corrupt: just refetch
  }
  return null;
};

const writeCache = (url, data) => {
  const entry = { time: Date.now(), data };
  memoryCache.set(url, entry);
  try {
    sessionStorage.setItem(`cg:${url}`, JSON.stringify(entry));
  } catch {
    // quota exceeded: memory cache still works
  }
};

// Share one request between components asking for the same URL at once.
const fetchOnce = (url) => {
  if (!inFlight.has(url)) {
    inFlight.set(
      url,
      client.get(url).then((res) => res.data).finally(() => inFlight.delete(url))
    );
  }
  return inFlight.get(url);
};

const describeError = (err) => {
  if (err?.response?.status === 429) {
    return "CoinGecko's free rate limit was reached. Please wait a minute and try again.";
  }
  if (err?.response?.status === 404) return "This coin could not be found.";
  return "Couldn't load data from CoinGecko. Check your connection and try again.";
};

const useAxios = (url) => {
  const cached = readCache(url);
  const [response, setResponse] = useState(cached);
  const [loading, setLoading] = useState(!cached);
  const [error, setError] = useState("");

  const load = useCallback(
    async ({ force = false } = {}) => {
      const hit = force ? null : readCache(url);
      if (hit) {
        setResponse(hit);
        setError("");
        setLoading(false);
        return;
      }
      setLoading(true);
      setError("");
      try {
        const data = await fetchOnce(url);
        writeCache(url, data);
        setResponse(data);
      } catch (err) {
        setError(describeError(err));
      } finally {
        setLoading(false);
      }
    },
    [url]
  );

  // Re-run when the URL changes (e.g. moving from one coin page to another).
  useEffect(() => {
    load();
  }, [load]);

  return { response, loading, error, retry: () => load({ force: true }) };
};

export default useAxios;
