import { useState } from 'react'
import { Check, Zap, Crown, ArrowRight } from 'lucide-react'

const plans = [
  {
    name: 'Standard',
    price: '₹8,000',
    description: 'Perfect for small businesses and personal websites',
    icon: Zap,
    popular: false,
    features: [
      '5 Pages Website',
      'Responsive Design',
      'Contact Form',
      'Social Media Integration',
      'Basic SEO Setup',
      '1 Month Support',
      'Business Email Setup',
    ],
    notIncluded: [
      'CMS Integration',
      'E-commerce',
      'Advanced Animations',
    ],
  },
  {
    name: 'Premium',
    price: '₹15,000',
    description: 'Best for businesses needing advanced features',
    icon: Crown,
    popular: true,
    features: [
      '10 Pages Website',
      'Responsive Design',
      'Contact Form + Newsletter',
      'Social Media Integration',
      'Advanced SEO',
      '3 Months Support',
      'Business Email Setup',
      'CMS Integration',
      'Custom Animations',
      'Chatbot Integration',
    ],
    notIncluded: [],
  },
]

const landingPlans = [
  {
    name: 'Standard',
    price: '₹5,000',
    description: 'High-converting landing page for your campaign',
    icon: Zap,
    popular: false,
    features: [
      'Single Page Design',
      'Mobile Responsive',
      'Lead Capture Form',
      'Email Integration',
      'Analytics Setup',
      'A/B Testing Setup',
      'Loading Speed Optimized',
    ],
    notIncluded: [
      'E-commerce Integration',
      'Multi-section Forms',
    ],
  },
  {
    name: 'Premium',
    price: '₹10,000',
    description: 'Advanced landing page with all features',
    icon: Crown,
    popular: true,
    features: [
      'Single Page Design',
      'Mobile Responsive',
      'Lead Capture Form',
      'Email + SMS Integration',
      'Advanced Analytics',
      'A/B Testing',
      'Chatbot Integration',
      'Video Background',
      'Exit Intent Popup',
      'Social Proof Elements',
    ],
    notIncluded: [],
  },
]

export default function Pricing() {
  const [activeTab, setActiveTab] = useState('website')

  return (
    <section id="pricing" className="py-24 md:py-32 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#0F0F0F]/50 to-transparent" />
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <p className="text-[#00F0FF] text-sm font-semibold tracking-widest uppercase mb-4">
            Pricing
          </p>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            Choose Your <span className="gradient-text">Plan</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Transparent pricing with no hidden costs. Get a stunning website that drives results.
          </p>
        </div>

        <div className="flex justify-center mb-12">
          <div className="inline-flex bg-[#0F0F0F] rounded-xl p-1 border border-white/[0.08]">
            <button
              onClick={() => setActiveTab('website')}
              className={`px-6 py-3 rounded-lg font-medium transition-all duration-300 ${
                activeTab === 'website'
                  ? 'bg-gradient-to-r from-[#00F0FF] to-[#B026FF] text-white'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              Website Design
            </button>
            <button
              onClick={() => setActiveTab('landing')}
              className={`px-6 py-3 rounded-lg font-medium transition-all duration-300 ${
                activeTab === 'landing'
                  ? 'bg-gradient-to-r from-[#00F0FF] to-[#B026FF] text-white'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              Landing Page
            </button>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {(activeTab === 'website' ? plans : landingPlans).map((plan) => {
            const Icon = plan.icon
            return (
              <div
                key={plan.name}
                className={`relative group bg-[#0F0F0F] rounded-2xl p-8 border transition-all duration-500 ${
                  plan.popular
                    ? 'border-[#00F0FF]/50 bg-gradient-to-br from-[#0F0F0F] to-[#00F0FF]/5'
                    : 'border-white/[0.08] hover:border-[#00F0FF]/30'
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 bg-gradient-to-r from-[#00F0FF] to-[#B026FF] rounded-full text-xs font-semibold text-white">
                    Most Popular
                  </div>
                )}

                <div className="text-center mb-8">
                  <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-[#00F0FF]/20 to-[#B026FF]/20 flex items-center justify-center mx-auto mb-4">
                    <Icon size={28} className="text-[#00F0FF]" />
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-2">{plan.name}</h3>
                  <p className="text-gray-400 text-sm">{plan.description}</p>
                </div>

                <div className="text-center mb-8">
                  <span className="text-5xl font-bold gradient-text">{plan.price}</span>
                </div>

                <div className="space-y-3 mb-8">
                  {plan.features.map((feature) => (
                    <div key={feature} className="flex items-center gap-3">
                      <div className="w-5 h-5 rounded-full bg-[#00F0FF]/20 flex items-center justify-center">
                        <Check size={12} className="text-[#00F0FF]" />
                      </div>
                      <span className="text-gray-300 text-sm">{feature}</span>
                    </div>
                  ))}
                  {plan.notIncluded.map((feature) => (
                    <div key={feature} className="flex items-center gap-3 opacity-40">
                      <div className="w-5 h-5 rounded-full bg-white/10 flex items-center justify-center">
                        <Check size={12} className="text-gray-400" />
                      </div>
                      <span className="text-gray-400 text-sm line-through">{feature}</span>
                    </div>
                  ))}
                </div>

                <a
                  href="#contact"
                  className={`block w-full py-4 rounded-xl font-medium text-center transition-all duration-300 ${
                    plan.popular
                      ? 'gradient-border hover:scale-[1.02] glow-effect text-white'
                      : 'bg-white/5 hover:bg-[#00F0FF]/10 border border-white/10 text-white hover:border-[#00F0FF]/30'
                  }`}
                >
                  Get Started
                  <ArrowRight size={18} className="inline ml-2" />
                </a>
              </div>
            )
          })}
        </div>

        <p className="text-center text-gray-500 text-sm mt-8">
          *Prices may vary based on requirements. Contact for custom quotes.
        </p>
      </div>
    </section>
  )
}
