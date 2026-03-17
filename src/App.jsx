import { useState, useEffect } from 'react'
import { BrowserRouter } from 'react-router-dom'
import MainLayout from './layouts/MainLayout'
import AppRoutes from './routes/AppRoutes'

function App() {
  const [darkMode, setDarkMode] = useState(() => {
    // Initialize from localStorage or system preference
    const saved = localStorage.getItem('darkMode')
    if (saved !== null) {
      return JSON.parse(saved)
    }
    return window.matchMedia('(prefers-color-scheme: dark)').matches
  })

  const toggleDarkMode = () => {
    setDarkMode((prev) => {
      const newMode = !prev

      if (newMode) {
        document.documentElement.classList.add('dark')
        localStorage.setItem('darkMode', 'true')
        console.log('Dark mode enabled')
      } else {
        document.documentElement.classList.remove('dark')
        localStorage.setItem('darkMode', 'false')
        console.log('Light mode enabled')
      }

      return newMode
    })
  }

  // Apply dark mode on initial load
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark')
      localStorage.setItem('darkMode', 'true')
    } else {
      document.documentElement.classList.remove('dark')
      localStorage.setItem('darkMode', 'false')
    }
  }, [])

  return (
    <BrowserRouter>
      <MainLayout darkMode={darkMode} toggleDarkMode={toggleDarkMode}>
        <AppRoutes />
      </MainLayout>
    </BrowserRouter>
  )
}

export default App
