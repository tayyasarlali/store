'use client'
import Link from 'next/link'
import { useState } from 'react'

export default function Navbar() {
  const [dark, setDark] = useState(false)

  const toggleDarkMode = () => {
    setDark(!dark)
    if (!dark) document.documentElement.classList.add('dark')
    else document.documentElement.classList.remove('dark')
  }

  return (
    <nav className="flex justify-between p-5 bg-gray-200 dark:bg-gray-800">
      <Link href="/" className="font-bold">My Store</Link>
      <div className="flex items-center gap-4">
        <Link href="/products" className="hover:underline">Products</Link>
        <button
          onClick={toggleDarkMode}
          className="px-3 py-1 bg-gray-300 dark:bg-gray-700 rounded"
        >
          {dark ? 'Light Mode' : 'Dark Mode'}
        </button>
      </div>
    </nav>
  )
}
