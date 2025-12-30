
import React from 'react';
import { Check, Star, Zap, Shield } from 'lucide-react';

interface PricingProps {
  onSelectPlan?: () => void;
}

const Pricing: React.FC<PricingProps> = ({ onSelectPlan }) => {
  const plans = [
    {
      name: "Starter",
      price: "$0",
      description: "Perfect for exploring the platform features.",
      features: ["5 Practice Questions/day", "Basic AI Feedback", "Standard Tests", "Email Support"],
      icon: <Zap className="w-6 h-6 text-blue-500" />,
      color: "border-gray-100",
      buttonStyle: "bg-white text-blue-600 border-2 border-blue-600 hover:bg-blue-50"
    },
    {
      name: "Pro Learner",
      price: "$29",
      description: "Recommended for serious exam preparation.",
      features: ["Unlimited Practice", "Advanced AI Scoring", "Full Length Mock Tests", "Priority Support", "Score Analytics"],
      recommended: true,
      icon: <Star className="w-6 h-6 text-yellow-500" />,
      color: "border-blue-500 ring-4 ring-blue-50 shadow-2xl scale-105",
      buttonStyle: "bg-blue-600 text-white hover:bg-blue-700 shadow-blue-200"
    },
    {
      name: "Academic",
      price: "$99",
      description: "For tutors and small coaching centers.",
      features: ["10 Student Accounts", "Admin Dashboard", "White-label Reports", "Dedicated Manager", "Batch Testing"],
      icon: <Shield className="w-6 h-6 text-indigo-500" />,
      color: "border-gray-100",
      buttonStyle: "bg-gray-900 text-white hover:bg-black"
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 animate-fade-in">
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-black text-gray-900 mb-4 tracking-tight">
          Flexible Plans for <span className="text-blue-600">Every Budget</span>
        </h2>
        <p className="text-xl text-gray-500 max-w-2xl mx-auto font-medium">
          Choose the plan that fits your preparation speed. No hidden fees. Cancel anytime.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
        {plans.map((plan, idx) => (
          <div 
            key={plan.name}
            className={`
              relative bg-white rounded-3xl p-8 border-2 transition-all duration-500
              ${plan.color}
              animate-slide-up
            `}
            style={{ animationDelay: `${idx * 150}ms` }}
          >
            {plan.recommended && (
              <div className="absolute -top-5 left-1/2 -translate-x-1/2 bg-blue-600 text-white text-xs font-black px-4 py-1.5 rounded-full uppercase tracking-widest shadow-lg">
                Most Popular
              </div>
            )}
            
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 bg-gray-50 rounded-2xl">
                {plan.icon}
              </div>
              <h3 className="text-2xl font-bold text-gray-900">{plan.name}</h3>
            </div>

            <div className="mb-6">
              <span className="text-4xl font-black text-gray-900">{plan.price}</span>
              <span className="text-gray-500 font-medium ml-2">/month</span>
            </div>

            <p className="text-gray-600 mb-8 font-medium">{plan.description}</p>

            <ul className="space-y-4 mb-10">
              {plan.features.map(feature => (
                <li key={feature} className="flex items-center gap-3 text-gray-700 font-medium">
                  <div className="flex-shrink-0 w-5 h-5 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center">
                    <Check className="w-3 h-3" />
                  </div>
                  {feature}
                </li>
              ))}
            </ul>

            <button 
              onClick={onSelectPlan}
              className={`w-full py-4 rounded-2xl font-black transition-all duration-300 shadow-md hover:shadow-lg active:scale-95 ${plan.buttonStyle}`}
            >
              Get Started Now
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Pricing;
