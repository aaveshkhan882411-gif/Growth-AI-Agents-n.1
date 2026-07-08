'use client'

import Header from '@/components/Header'
import { CheckCircle, DollarSign, Rocket, Shield } from 'lucide-react'

export default function Partner() {
  return (
    <main className="min-h-screen bg-white">
      <Header />
      
      <section className="pt-32 pb-20 px-4 text-center bg-blue-50">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-5xl font-bold text-slate-900 mb-6">
            Help Us Scale to <span className="text-blue-600">1,000+ Customers</span> Monthly
          </h1>
          <p className="text-xl text-slate-600 mb-10">
            Join the GrowthAI Partner Network and earn up to 30% recurring commission for every business you bring to the AI revolution.
          </p>
        </div>
      </section>

      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-12">
          <div className="text-center">
            <div className="w-16 h-16 bg-blue-100 text-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
              <DollarSign className="w-8 h-8" />
            </div>
            <h3 className="text-2xl font-bold mb-4">High Commissions</h3>
            <p className="text-slate-600">Earn aggressive payouts on our premium $1,500 - $25,000 plans.</p>
          </div>
          <div className="text-center">
            <div className="w-16 h-16 bg-green-100 text-green-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
              <Rocket className="w-8 h-8" />
            </div>
            <h3 className="text-2xl font-bold mb-4">Done-For-You Sales</h3>
            <p className="text-slate-600">We provide all the marketing materials, demos, and AI tools you need to close deals.</p>
          </div>
          <div className="text-center">
            <div className="w-16 h-16 bg-purple-100 text-purple-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
              <Shield className="w-8 h-8" />
            </div>
            <h3 className="text-2xl font-bold mb-4">Global Support</h3>
            <p className="text-slate-600">Sell to businesses in the US, UK, UAE and beyond with our multi-language platform.</p>
          </div>
        </div>
      </section>

      <section className="py-20 bg-slate-900 text-white px-4">
        <div className="max-w-3xl mx-auto bg-white text-slate-900 p-10 rounded-3xl">
          <h2 className="text-3xl font-bold mb-8 text-center">Apply to Become a Partner</h2>
          <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-semibold mb-2">Full Name</label>
                <input type="text" className="w-full p-3 border border-slate-200 rounded-lg outline-none focus:border-blue-600" placeholder="John Doe" />
              </div>
              <div>
                <label className="block text-sm font-semibold mb-2">Email Address</label>
                <input type="email" className="w-full p-3 border border-slate-200 rounded-lg outline-none focus:border-blue-600" placeholder="john@example.com" />
              </div>
            </div>
            <div>
              <label className="block text-sm font-semibold mb-2">Your Market/Region</label>
              <input type="text" className="w-full p-3 border border-slate-200 rounded-lg outline-none focus:border-blue-600" placeholder="e.g. United Arab Emirates" />
            </div>
            <div>
              <label className="block text-sm font-semibold mb-2">Why do you want to join?</label>
              <textarea className="w-full p-3 border border-slate-200 rounded-lg h-32 outline-none focus:border-blue-600" placeholder="Tell us about your experience..."></textarea>
            </div>
            <button className="w-full bg-blue-600 text-white py-4 rounded-lg font-bold text-lg hover:bg-blue-700 transition-colors">
              Submit Application
            </button>
          </form>
        </div>
      </section>

      <footer className="py-12 border-t border-slate-100 px-4 text-center text-slate-500">
        <p>© 2024 GrowthAI Agents. All rights reserved.</p>
      </footer>
    </main>
  )
}
