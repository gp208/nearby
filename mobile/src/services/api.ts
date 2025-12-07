import axios from 'axios'
import Constants from 'expo-constants'

const ip = Constants.expoConfig?.hostUri?.split(':')[0]

export const api = axios.create({
  baseURL: `http://${ip}:3333`,
  timeout: 700,
})