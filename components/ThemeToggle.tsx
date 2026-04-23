"use client"

import { useEffect, useState } from "react"

export default function ThemeToggle() {
  const [dark, setDark] = useState(true)

  useEffect(() => {
    setDark(document.documentElement.classList.contains("dark"))
  }, [])

  function toggle() {
    const next = !dark
    setDark(next)
    document.documentElement.classList.toggle("dark", next)
    localStorage.setItem("theme", next ? "dark" : "light")
  }

  return (
    <button
      onClick={toggle}
      aria-label="Toggle theme"
      className="w-9 h-9 rounded-full flex items-center justify-center
        bg-stone-200 dark:bg-stone-800
        text-stone-600 dark:text-stone-400
        hover:bg-stone-300 dark:hover:bg-stone-700
        transition-colors text-base"
    >
      {dark ? "☀︎" : "☾"}
    </button>
  )
}
