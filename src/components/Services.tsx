
import { Scissors, Users, Sparkles, Crown } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

const Services = () => {
  const services = [
    {
      icon: Scissors,
      name: "Classic Cut",
      price: "KSh 800",
      description: "Traditional scissor cut with styling"
    },
    {
      icon: Crown,
      name: "Premium Fade",
      price: "KSh 1,200",
      description: "Precision fade with hot towel treatment"
    },
    {
      icon: Sparkles,
      name: "Beard Trim",
      price: "KSh 500",
      description: "Professional beard sculpting and styling"
    },
    {
      icon: Users,
      name: "Kids Cut",
      price: "KSh 600",
      description: "Gentle cuts for the little ones"
    }
  ];

  const packages = [
    {
      name: "The Gentleman",
      price: "KSh 1,500",
      services: ["Premium Fade", "Beard Trim", "Hot Towel"],
      popular: true
    },
    {
      name: "Father & Son",
      price: "KSh 1,800",
      services: ["Adult Cut", "Kids Cut", "Styling"],
      popular: false
    },
    {
      name: "The Executive",
      price: "KSh 2,000",
      services: ["Premium Cut", "Beard Sculpting", "Face Massage", "Styling"],
      popular: false
    }
  ];

  return (
    <section id="services" className="py-20 bg-zinc-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-white mb-4">Our Services</h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Premium grooming services tailored for the modern gentleman
          </p>
        </div>

        {/* Individual Services */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {services.map((service, index) => {
            const IconComponent = service.icon;
            return (
              <Card key={index} className="bg-zinc-800 border-zinc-700 hover:border-amber-500 transition-all duration-300 hover:scale-105">
                <CardContent className="p-6 text-center">
                  <div className="mb-4 flex justify-center">
                    <div className="p-3 bg-amber-500/20 rounded-full">
                      <IconComponent className="h-8 w-8 text-amber-500" />
                    </div>
                  </div>
                  <h3 className="text-xl font-semibold text-white mb-2">{service.name}</h3>
                  <p className="text-2xl font-bold text-amber-500 mb-3">{service.price}</p>
                  <p className="text-gray-400 text-sm">{service.description}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Service Packages */}
        <div className="text-center mb-12">
          <h3 className="text-3xl font-bold text-white mb-4">Style Packages</h3>
          <p className="text-lg text-gray-400">Complete grooming experiences at great value</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {packages.map((pkg, index) => (
            <Card 
              key={index} 
              className={`bg-zinc-800 border-zinc-700 hover:border-amber-500 transition-all duration-300 hover:scale-105 relative ${
                pkg.popular ? 'ring-2 ring-amber-500' : ''
              }`}
            >
              {pkg.popular && (
                <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                  <span className="bg-amber-500 text-black px-4 py-1 rounded-full text-sm font-semibold">
                    MOST POPULAR
                  </span>
                </div>
              )}
              <CardContent className="p-6 text-center">
                <h4 className="text-2xl font-bold text-white mb-2">{pkg.name}</h4>
                <p className="text-3xl font-bold text-amber-500 mb-4">{pkg.price}</p>
                <ul className="space-y-2 mb-6">
                  {pkg.services.map((service, serviceIndex) => (
                    <li key={serviceIndex} className="text-gray-400 flex items-center justify-center">
                      <span className="w-2 h-2 bg-amber-500 rounded-full mr-2"></span>
                      {service}
                    </li>
                  ))}
                </ul>
                <Button 
                  className="w-full bg-amber-500 hover:bg-amber-600 text-black font-semibold"
                  onClick={() => window.open('https://wa.me/254700000000?text=Hi! I would like to book the ' + pkg.name + ' package at UrbanFade Barbershop', '_blank')}
                >
                  Book This Package
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
