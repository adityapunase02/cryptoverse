import axios from 'axios'
import { Baseurl } from './baseUrl'

// Shared CoinGecko client. Added when restoring the app:
// - optional free Demo API key (VITE_COINGECKO_API_KEY) for higher rate limits
// - responses cached for 2 minutes (memory + sessionStorage) so going back,
//   refreshing or switching currency doesn't spend extra API calls
// - identical requests made at the same time share one network call
// - readable error messages instead of an endless loader
const apiKey = import.meta.env.VITE_COINGECKO_API_KEY
const client = axios.create({
  baseURL: Baseurl,
  timeout: 15000,
  headers: apiKey ? { 'x-cg-demo-api-key': apiKey } : {},
})

const TTL = 2 * 60 * 1000
const memory = new Map()
const inFlight = new Map()

const readCache = (url) => {
  const hit = memory.get(url)
  if (hit && Date.now() - hit.time < TTL) return hit.data
  try {
    const stored = JSON.parse(sessionStorage.getItem(`cg:${url}`))
    if (stored && Date.now() - stored.time < TTL) {
      memory.set(url, stored)
      return stored.data
    }
  } catch {
    // storage unavailable: fall through to the network
  }
  return null
}

const writeCache = (url, data) => {
  const entry = { time: Date.now(), data }
  memory.set(url, entry)
  try {
    sessionStorage.setItem(`cg:${url}`, JSON.stringify(entry))
  } catch {
    // storage full: the memory cache still works
  }
}

export const cachedGet = async (url, { force = false } = {}) => {
  if (!force) {
    const hit = readCache(url)
    if (hit) return hit
  }
  if (!inFlight.has(url)) {
    inFlight.set(
      url,
      client.get(url)
        .then(({ data }) => { writeCache(url, data); return data })
        .finally(() => inFlight.delete(url))
    )
  }
  return inFlight.get(url)
}

export const errorMessage = (error) => {
  if (error?.response?.status === 429) {
    return "CoinGecko's free rate limit was reached. Please wait a minute and try again."
  }
  if (error?.response?.status === 404) return 'This coin could not be found.'
  return "Couldn't load data from CoinGecko. Check your connection and try again."
}
