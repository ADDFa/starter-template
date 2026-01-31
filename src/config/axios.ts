import axios from "axios"
import { env } from "utils/app"

axios.defaults.baseURL = env("API_URL")
