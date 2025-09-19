'use client'

export default function Hero() {
  return (
    <section className="h-screen flex items-center text-white relative overflow-hidden">
      {/* Animated gradient background */}
      <div className="absolute inset-0 animated-bg"></div>
      
      <div className="container mx-auto px-4 text-center relative z-10">
        <h1 className="text-white text-4xl md:text-6xl font-bold mb-6">
          Transforming Ideas Into <span className="text-[#f97316]">Reality</span>
        </h1>
        <p className="text-blue-100 text-xl md:text-2xl mb-8 max-w-3xl mx-auto">
          We provide innovative solutions that drive business growth and create lasting impact in the digital world.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a 
            href="#contact" 
            className="bg-[#f97316] hover:bg-orange-600 text-white font-bold py-3 px-8 rounded-lg transition-colors duration-300 transform hover:scale-105"
          >
            Get Started
          </a>
          <a 
            href="#services" 
            className="bg-transparent border-2 border-white hover:bg-white hover:text-[#2563eb] font-bold py-3 px-8 rounded-lg transition-colors duration-300 transform hover:scale-105"
          >
            Our Services
          </a>
        </div>
      </div>

      <style jsx>{`
        .animated-bg {
          background: linear-gradient(-45deg, #2563eb, #3b82f6, #8b5cf6, #ec4899, #f97316, #2563eb);
          background-size: 400% 400%;
          animation: gradient 15s ease infinite;
        }
        
        @keyframes gradient {
          0% {
            background-position: 0% 50%;
          }
          50% {
            background-position: 100% 50%;
          }
          100% {
            background-position: 0% 50%;
          }
        }
      `}</style>
    </section>
  )
}