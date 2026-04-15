import React from 'react'
import ReactDOM from 'react-dom/client'
import { AppWithApiKey } from "./App.jsx"

// Polyfill window.storage with localStorage for Vercel deployment
window.storage = {
  get: async (key) => {
    try {
      const val = localStorage.getItem(key)
      if (val === null) throw new Error('Key not found')
      return { key, value: val }
    } catch (e) { throw e }
  },
  set: async (key, value) => {
    try {
      localStorage.setItem(key, value)
      return { key, value }
    } catch (e) { throw e }
  },
  delete: async (key) => {
    try {
      localStorage.removeItem(key)
      return { key, deleted: true }
    } catch (e) { throw e }
  },
  list: async (prefix) => {
    const keys = Object.keys(localStorage).filter(k => !prefix || k.startsWith(prefix))
    return { keys }
  }
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <AppWithApiKey />
  </React.StrictMode>,
)
