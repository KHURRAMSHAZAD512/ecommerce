"use client"

export const FeatureGrid = () => {
  const features = [
    { title: "Fast Delivery", desc: "Get your items delivered in record time." },
    { title: "Best Quality", desc: "We ensure the top-notch product quality." },
    { title: "Secure Payments", desc: "All transactions are encrypted and safe." },
  ]

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12 text-center">
      {features.map((f) => (
        <div key={f.title} className="bg-white p-6 shadow rounded-xl">
          <h3 className="font-bold text-lg mb-2">{f.title}</h3>
          <p className="text-gray-600">{f.desc}</p>
        </div>
      ))}
    </div>
  )
}
