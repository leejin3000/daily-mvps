export default function PricingPage() {
  const plans = [
    { name: 'Free', price: '0', videos: '1/month' },
    { name: 'Pro', price: '9.99', videos: '10/month' },
    { name: 'Enterprise', price: 'Custom', videos: 'Unlimited' },
  ]

  return (
    <div className="py-20">
      <h1 className="text-4xl font-bold text-center mb-12">Simple Pricing</h1>
      <div className="grid md:grid-cols-3 gap-8">
        {plans.map((plan) => (
          <div key={plan.name} className="border border-slate-700 rounded-lg p-8">
            <h2 className="text-2xl font-bold mb-2">{plan.name}</h2>
            <p className="text-3xl font-bold text-blue-400 mb-4">${plan.price}</p>
            <p className="text-slate-400 mb-6">{plan.videos} videos</p>
            <button className="w-full bg-blue-500 hover:bg-blue-600 py-2 rounded font-semibold">Get Started</button>
          </div>
        ))}
      </div>
    </div>
  )
}
