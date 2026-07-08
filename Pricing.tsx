'use client'

import { Check } from 'lucide-react'

export default function Pricing() {
  const plans = [
    {
      name: "Premium Growth Suite",
      price: "$1,500",
      period: "/month",
      features: [
        "3 Custom AI Agents",
        "24/7 Sales & Support",
        "CRM Integration",
        "Multi-language Support",
        "Weekly Analytics"
      ],
      button: "Buy Now",
      paypalUrl: "https://www.paypal.com/cgi-bin/webscr?cmd=_xclick&business=aaveshkhan.882411@gmail.com&item_name=Premium%20Growth%20Suite&amount=1500&currency_code=USD"
    },
    {
      name: "Enterprise System",
      price: "$2,500",
      period: "/month",
      popular: true,
      features: [
        "Unlimited AI Agents",
        "Custom Industry Specific AI",
        "Dedicated Account Manager",
        "Advanced API Access",
        "Daily Performance Reports",
        "White-label Option"
      ],
      button: "Buy Now",
      paypalUrl: "https://www.paypal.com/cgi-bin/webscr?cmd=_xclick&business=aaveshkhan.882411@gmail.com&item_name=Enterprise%20System&amount=2500&currency_code=USD"
    },
    {
      name: "Executive Package",
      price: "$25,000+",
      period: "/year",
      features: [
        "Full Company AI Team",
        "Custom Model Training",
        "On-site Implementation",
        "Priority 24/7 Support",
        "Strategic Growth Consulting",
        "Lifetime Updates"
      ],
      button: "Contact Sales",
      paypalUrl: "mailto:aaveshkhan.882411@gmail.com?subject=Inquiry%20about%20Executive%20Package"
    }
  ]

  return (
    <section className="py-24 px-4 bg-slate-50" id="pricing">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-slate-900 mb-4">Transparent, ROI-Driven Pricing</h2>
          <p className="text-lg text-slate-600">Choose the AI workforce that fits your business scale.</p>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {plans.map((plan, i) => (
            <div key={i} className={`p-8 rounded-3xl bg-white border ${plan.popular ? 'border-blue-500 shadow-xl scale-105 relative' : 'border-slate-200'} flex flex-col`}>
              {plan.popular && (
                <span className="absolute -top-4 left-1/2 -translate-x-1/2 bg-blue-600 text-white px-4 py-1 rounded-full text-sm font-bold">
                  Most Popular
                </span>
              )}
              <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
              <div className="mb-6">
                <span className="text-4xl font-bold">{plan.price}</span>
                <span className="text-slate-500">{plan.period}</span>
              </div>
              <ul className="space-y-4 mb-8 flex-1">
                {plan.features.map((feature, j) => (
                  <li key={j} className="flex items-center gap-3 text-slate-600">
                    <Check className="w-5 h-5 text-green-500 shrink-0" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
              <a 
                href={plan.paypalUrl}
                className={`w-full py-4 rounded-xl font-bold text-center transition-colors ${plan.popular ? 'bg-blue-600 text-white hover:bg-blue-700' : 'bg-slate-900 text-white hover:bg-slate-800'}`}
              >
                {plan.button}
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
