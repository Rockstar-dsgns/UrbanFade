
import { useState, useEffect } from 'react';
import { MessageCircle, Calendar, Star } from 'lucide-react';
import { Button } from '@/components/ui/button';

const Hero = () => {
  const [currentTagline, setCurrentTagline] = useState(0);
  const taglines = [
    "Your Style, Sharpened.",
    "Precision Cuts, Urban Vibes.",
    "Where Style Meets Skill."
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTagline((prev) => (prev + 1) % taglines.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background with parallax effect */}
      <div 
        className="absolute inset-0 bg-gradient-to-r from-zinc-950 via-zinc-900 to-zinc-950"
        style={{
          backgroundImage: `url('https://media.istockphoto.com/id/1852657542/photo/close-up-of-a-customers-head-receiving-a-haircut-from-his-barber-in-africa.webp?a=1&b=1&s=612x612&w=0&k=20&c=1QPFcPoLhKaKFMnyYT0hU-RuaZRhjQ1KYRsYTE-02Uk=')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundAttachment: 'fixed'
        }}
      >
        <div className="absolute inset-0 bg-zinc-950/70"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
        <div className="mb-8 animate-fade-in">
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight">
            <span className="text-amber-500">URBAN</span>FADE
          </h1>
          <div className="h-16 flex items-center justify-center">
            <p className="text-xl sm:text-2xl lg:text-3xl text-gray-300 font-light animate-pulse">
              {taglines[currentTagline]}
            </p>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
          <Button 
            size="lg"
            className="bg-amber-500 hover:bg-amber-600 text-black font-semibold px-8 py-4 text-lg transition-all duration-300 hover:scale-105"
            onClick={() => window.open('https://wa.me/254700000000?text=Hi! I would like to book an appointment at UrbanFade Barbershop', '_blank')}
          >
            <MessageCircle className="mr-2 h-5 w-5" />
            Book via WhatsApp
          </Button>
          <Button 
            size="lg"
            variant="outline"
            className="border-amber-500 text-amber-500 hover:bg-amber-500 hover:text-black px-8 py-4 text-lg transition-all duration-300 hover:scale-105"
            onClick={() => document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })}
          >
            <Calendar className="mr-2 h-5 w-5" />
            View Services
          </Button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 text-center">
          <div className="animate-fade-in">
            <div className="text-3xl font-bold text-amber-500 mb-2">1000+</div>
            <div className="text-gray-400">Happy Clients</div>
          </div>
          <div className="animate-fade-in">
            <div className="text-3xl font-bold text-amber-500 mb-2">5+</div>
            <div className="text-gray-400">Expert Barbers</div>
          </div>
          <div className="animate-fade-in">
            <div className="flex items-center justify-center mb-2">
              <span className="text-3xl font-bold text-amber-500 mr-2">4.9</span>
              <Star className="h-6 w-6 text-amber-500 fill-current" />
            </div>
            <div className="text-gray-400">Google Rating</div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-amber-500 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-amber-500 rounded-full mt-2 animate-pulse"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
