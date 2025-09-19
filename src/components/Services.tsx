import { 
  FaLaptopCode, 
  FaMobileAlt, 
  FaPaintBrush, 
  FaChartLine, 
  FaCloud, 
  FaLightbulb 
} from 'react-icons/fa'

const services = [
  {
    title: "Web Development",
    description: "Custom websites and web applications built with modern technologies for optimal performance and user experience.",
    icon: <FaLaptopCode className="text-4xl text-blue-600" />
  },
  {
    title: "Mobile App Development",
    description: "Native and cross-platform mobile applications for iOS and Android devices.",
    icon: <FaMobileAlt className="text-4xl text-blue-600" />
  },
  {
    title: "UI/UX Design",
    description: "User-centered design solutions that create engaging and intuitive digital experiences.",
    icon: <FaPaintBrush className="text-4xl text-blue-600" />
  },
  {
    title: "Digital Marketing",
    description: "Comprehensive digital marketing strategies to increase your online visibility and drive growth.",
    icon: <FaChartLine className="text-4xl text-blue-600" />
  },
  {
    title: "Cloud Solutions",
    description: "Scalable cloud infrastructure and services to support your business operations.",
    icon: <FaCloud className="text-4xl text-blue-600" />
  },
  {
    title: "Consulting",
    description: "Expert guidance and strategic planning to help you navigate the digital landscape.",
    icon: <FaLightbulb className="text-4xl text-blue-600" />
  }
]

export default function Services() {
  return (
    <section id="services" className="py-20 bg-blue-200">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-4">
            Our Services
          </h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            Comprehensive solutions tailored to meet your business needs and drive success.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div 
              key={index} 
              className="bg-slate-50 p-8 rounded-xl shadow-md hover:shadow-lg transition-shadow duration-300 border border-slate-100 flex flex-col items-center text-center"
            >
              <div className="mb-4">{service.icon}</div>
              <h3 className="text-xl font-bold text-slate-800 mb-3">
                {service.title}
              </h3>
              <p className="text-slate-600">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
