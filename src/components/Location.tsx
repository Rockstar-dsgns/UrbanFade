
import { MapPin, Phone, Clock, MessageCircle, Navigation } from 'lucide-react';
import { Button } from '@/components/ui/button';

const Location = () => {
  const businessHours = [
    { day: "Monday - Friday", hours: "9:00 AM - 7:00 PM" },
    { day: "Saturday", hours: "8:00 AM - 8:00 PM" },
    { day: "Sunday", hours: "10:00 AM - 5:00 PM" }
  ];

  return (
    <section id="location" className="py-20 bg-zinc-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-white mb-4">Visit Us</h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Conveniently located in the heart of the city
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Map */}
          <div className="relative h-96 rounded-lg overflow-hidden border border-zinc-700">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3988.8174619834775!2d36.8219!3d-1.2921!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMcKwMTcnMzEuNiJTIDM2wrA0OSczMC45IkU!5e0!3m2!1sen!2ske!4v1234567890"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="filter grayscale hover:grayscale-0 transition-all duration-300"
            ></iframe>
            <div className="absolute top-4 right-4">
              <Button
                size="sm"
                className="bg-amber-500 hover:bg-amber-600 text-black"
                onClick={() => window.open('https://maps.google.com/?q=UrbanFade+Barbershop', '_blank')}
              >
                <Navigation className="h-4 w-4 mr-1" />
                Directions
              </Button>
            </div>
          </div>

          {/* Contact Info */}
          <div className="space-y-8">
            <div className="bg-zinc-800 p-6 rounded-lg border border-zinc-700">
              <h3 className="text-2xl font-bold text-white mb-6">Contact Information</h3>
              
              <div className="space-y-4">
                <div className="flex items-start">
                  <MapPin className="h-6 w-6 text-amber-500 mr-3 mt-1 flex-shrink-0" />
                  <div>
                    <p className="text-white font-semibold">Address</p>
                    <p className="text-gray-400">123 Urban Street, City Center<br />Nairobi, Kenya</p>
                  </div>
                </div>

                <div className="flex items-start">
                  <Phone className="h-6 w-6 text-amber-500 mr-3 mt-1 flex-shrink-0" />
                  <div>
                    <p className="text-white font-semibold">Phone</p>
                    <a 
                      href="tel:+254700000000" 
                      className="text-gray-400 hover:text-amber-500 transition-colors"
                    >
                      +254 700 000 000
                    </a>
                  </div>
                </div>

                <div className="flex items-start">
                  <Clock className="h-6 w-6 text-amber-500 mr-3 mt-1 flex-shrink-0" />
                  <div>
                    <p className="text-white font-semibold mb-2">Business Hours</p>
                    {businessHours.map((schedule, index) => (
                      <div key={index} className="flex justify-between text-gray-400 mb-1">
                        <span>{schedule.day}</span>
                        <span className="ml-4">{schedule.hours}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="space-y-4">
              <Button 
                className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-4 text-lg"
                onClick={() => window.open('https://wa.me/254700000000?text=Hi! I would like to book an appointment at UrbanFade Barbershop', '_blank')}
              >
                <MessageCircle className="mr-3 h-5 w-5" />
                Book via WhatsApp
              </Button>
              
              <Button 
                variant="outline"
                className="w-full border-amber-500 text-amber-500 hover:bg-amber-500 hover:text-black font-semibold py-4 text-lg"
                onClick={() => window.location.href = 'tel:+254700000000'}
              >
                <Phone className="mr-3 h-5 w-5" />
                Call Now
              </Button>
            </div>

            {/* Walk-ins Welcome */}
            <div className="bg-amber-500/20 border border-amber-500 p-4 rounded-lg">
              <p className="text-amber-400 font-semibold text-center">
                Walk-ins Welcome! 
                <br />
                <span className="text-sm text-gray-300">But booking ahead saves time</span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Location;
