export default function WebsiteSection() {
  const websiteFeatures = [
    {
      icon: "💻",
      title: "Online Shopping",
      description: "Browse and purchase from our extensive catalog of products",
      features: [
        "Fresh produce and groceries",
        "Kerala specialties and spices",
        "Home and kitchen essentials",
        "Health and wellness products"
      ],
      buttonText: "Visit Website",
      buttonLink: "#"
    },
    {
      icon: "📱",
      title: "Mobile App",
      description: "Download our mobile app for convenient shopping on the go",
      features: [
        "Easy product search and filtering",
        "Secure payment options",
        "Order tracking and history",
        "Push notifications for offers"
      ],
      buttonText: "Download App",
      buttonLink: "#"
    }
  ]

  const stats = [
    { number: "500+", label: "Products Available" },
    { number: "1000+", label: "Happy Customers" },
    { number: "24/7", label: "Customer Support" },
    { number: "Free", label: "Home Delivery" }
  ]

  return (
    <section id="website" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-800 mb-4 flex items-center justify-center gap-3">
            <svg className="w-8 h-8 text-blue-500" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
            </svg>
            Our Website
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Explore our full range of products and services on our comprehensive website
          </p>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          {websiteFeatures.map((feature, index) => (
            <div key={index} className="bg-gray-50 rounded-2xl p-8 hover:shadow-lg transition-shadow duration-300">
              <div className="text-center mb-6">
                <div className="text-6xl mb-4">{feature.icon}</div>
                <h3 className="text-2xl font-semibold text-gray-800 mb-3">{feature.title}</h3>
                <p className="text-gray-600 mb-6">{feature.description}</p>
              </div>
              <ul className="space-y-3 mb-8">
                {feature.features.map((item, idx) => (
                  <li key={idx} className="flex items-center gap-3 text-gray-700">
                    <svg className="w-5 h-5 text-green-500 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"/>
                    </svg>
                    {item}
                  </li>
                ))}
              </ul>
              <div className="text-center">
                <a href={feature.buttonLink} className="btn btn-outline">
                  {feature.buttonText}
                </a>
              </div>
            </div>
          ))}
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <h3 className="text-4xl font-bold text-kerala-green mb-2">{stat.number}</h3>
              <p className="text-gray-600">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
