
import { useState } from 'react';
import { Menu, X, Scissors } from 'lucide-react';
import { Button } from '@/components/ui/button';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
    }
  };

  return (
    <header className="fixed top-0 w-full bg-zinc-950/95 backdrop-blur-sm border-b border-amber-500/20 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <Scissors className="h-8 w-8 text-amber-500" />
            <span className="text-xl font-bold text-white">UrbanFade</span>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <button
              onClick={() => scrollToSection('services')}
              className="text-gray-300 hover:text-amber-500 transition-colors"
            >
              Services
            </button>
            <button
              onClick={() => scrollToSection('barbers')}
              className="text-gray-300 hover:text-amber-500 transition-colors"
            >
              Barbers
            </button>
            <button
              onClick={() => scrollToSection('gallery')}
              className="text-gray-300 hover:text-amber-500 transition-colors"
            >
              Gallery
            </button>
            <button
              onClick={() => scrollToSection('location')}
              className="text-gray-300 hover:text-amber-500 transition-colors"
            >
              Location
            </button>
            <Button 
              className="bg-amber-500 hover:bg-amber-600 text-black font-semibold"
              onClick={() => window.open('https://wa.me/254700000000?text=Hi! I would like to book an appointment at UrbanFade Barbershop', '_blank')}
            >
              Book Now
            </Button>
          </nav>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-gray-300 hover:text-white"
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 bg-zinc-900 rounded-lg mt-2">
              <button
                onClick={() => scrollToSection('services')}
                className="block px-3 py-2 text-gray-300 hover:text-amber-500 w-full text-left"
              >
                Services
              </button>
              <button
                onClick={() => scrollToSection('barbers')}
                className="block px-3 py-2 text-gray-300 hover:text-amber-500 w-full text-left"
              >
                Barbers
              </button>
              <button
                onClick={() => scrollToSection('gallery')}
                className="block px-3 py-2 text-gray-300 hover:text-amber-500 w-full text-left"
              >
                Gallery
              </button>
              <button
                onClick={() => scrollToSection('location')}
                className="block px-3 py-2 text-gray-300 hover:text-amber-500 w-full text-left"
              >
                Location
              </button>
              <div className="px-3 py-2">
                <Button 
                  className="bg-amber-500 hover:bg-amber-600 text-black font-semibold w-full"
                  onClick={() => window.open('https://wa.me/254700000000?text=Hi! I would like to book an appointment at UrbanFade Barbershop', '_blank')}
                >
                  Book Now
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
