import { Payload } from "@extropysk/payload"
import Cookies from "universal-cookie"

const TOKEN_KEY = "token"
const cookies = new Cookies()

const getBearerToken = () => {
  return cookies.get<string>(TOKEN_KEY) ?? null
}

const setBearerToken = (token: string | null) => {
  if (token) {
    cookies.set(TOKEN_KEY, token, { path: "/" })
  } else {
    cookies.remove(TOKEN_KEY, { path: "/" })
  }
}

export const payload = new Payload({
  baseUrl: import.meta.env.VITE_PAYLOAD_BASE_URL,
  getBearerToken,
  setBearerToken,
})
