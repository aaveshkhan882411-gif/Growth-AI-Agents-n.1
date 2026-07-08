'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Menu, X, Bot, Languages } from 'lucide-react'

export default function Header() {
  const [isOpen, setIsOpen] = useState(false)
  const [lang, setLang] = useState('en')

  return (
    <nav className="fixed w-full z-50 bg-white/80 backdrop-blur-md border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          <div className="flex items-center gap-2">
            <Bot className="w-8 h-8 text-blue-600" />
            <span className="text-2xl font-bold text-slate-900 tracking-tight">GrowthAI</span>
          </div>
          
          <div className="hidden md:flex items-center space-x-8">
            <div className="flex items-center gap-2 text-slate-600">
              <Languages className="w-5 h-5" />
              <select 
                value={lang} 
                onChange={(e) => setLang(e.target.value)}
                className="bg-transparent border-none outline-none font-medium cursor-pointer"
              >
                <option value="en">English</option>
                <option value="hi">Hindi</option>
                <option value="ar">Arabic</option>
                <option value="es">Spanish</option>
                <option value="fr">French</option>
              </select>
            </div>
            <Link href="#agents" className="text-slate-600 hover:text-blue-600 font-medium">Agents</Link>
            <Link href="#pricing" className="text-slate-600 hover:text-blue-600 font-medium">Pricing</Link>
            <Link href="/partner" className="text-slate-600 hover:text-blue-600 font-medium">Partner Program</Link>
            <button className="bg-blue-600 text-white px-6 py-2.5 rounded-lg font-semibold hover:bg-blue-700 transition-colors">
              Get Started
            </button>
          </div>

          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="text-slate-600">
              {isOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-b border-slate-100 px-4 pt-2 pb-6 space-y-2">
          <Link href="#agents" className="block py-2 text-slate-600" onClick={() => setIsOpen(false)}>Agents</Link>
          <Link href="#pricing" className="block py-2 text-slate-600" onClick={() => setIsOpen(false)}>Pricing</Link>
          <Link href="/partner" className="block py-2 text-slate-600" onClick={() => setIsOpen(false)}>Partner Program</Link>
          <button className="w-full bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold mt-4">
            Get Started
          </button>
        </div>
      )}
    </nav>
  )
}
