
import { Star } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

const Barbers = () => {
  const barbers = [
    {
      name: "Marcus Johnson",
      specialty: "Fade Specialist",
      experience: "8 years",
      rating: 4.9,
      image: "https://images.unsplash.com/photo-1653758265969-b048bb0b328a?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8YmxhY2slMjBiYXJiZXJ8ZW58MHx8MHx8fDA%3D",
      bio: "Master of precision fades and modern cuts. Marcus brings creativity and technical skill to every client."
    },
    {
      name: "David Chen",
      specialty: "Classic & Modern",
      experience: "6 years",
      rating: 4.8,
      image: "https://images.unsplash.com/photo-1717089256239-dc2ed4d9dfc6?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8YmxhY2slMjBiYXJiZXJ8ZW58MHx8MHx8fDA%3D",
      bio: "Expert in both traditional barbering and contemporary styles. Known for his attention to detail."
    },
    {
      name: "Alex Rodriguez",
      specialty: "Beard Artist",
      experience: "5 years",
      rating: 4.9,
      image: "https://plus.unsplash.com/premium_photo-1658506695819-15989df6d489?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8bGFkeSUyMG1hc3NhZ2luZyUyMGJlYXJkfGVufDB8fDB8fHww",
      bio: "Beard sculpting specialist who transforms facial hair into works of art."
    }
  ];

  return (
    <section id="barbers" className="py-20 bg-zinc-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-white mb-4">Meet Our Barbers</h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Skilled professionals dedicated to perfecting your style
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {barbers.map((barber, index) => (
            <Card key={index} className="bg-zinc-800 border-zinc-700 hover:border-amber-500 transition-all duration-300 hover:scale-105 overflow-hidden">
              <CardContent className="p-0">
                <div className="relative h-64 overflow-hidden">
                  <img 
                    src={barber.image} 
                    alt={barber.name}
                    className="w-full h-full object-cover transition-transform duration-300 hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-zinc-900 to-transparent"></div>
                </div>
                <div className="p-6">
                  <h3 className="text-2xl font-bold text-white mb-2">{barber.name}</h3>
                  <p className="text-amber-500 font-semibold text-lg mb-2">{barber.specialty}</p>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-gray-400">{barber.experience} experience</span>
                    <div className="flex items-center">
                      <Star className="h-4 w-4 text-amber-500 fill-current mr-1" />
                      <span className="text-white font-semibold">{barber.rating}</span>
                    </div>
                  </div>
                  <p className="text-gray-400 text-sm leading-relaxed">{barber.bio}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <p className="text-gray-400 mb-6">Want to book with a specific barber?</p>
          <button 
            className="bg-amber-500 hover:bg-amber-600 text-black font-semibold px-8 py-3 rounded-lg transition-all duration-300 hover:scale-105"
            onClick={() => window.open('https://wa.me/254700000000?text=Hi! I would like to book an appointment with a specific barber at UrbanFade Barbershop', '_blank')}
          >
            Request Your Preferred Barber
          </button>
        </div>
      </div>
    </section>
  );
};

export default Barbers;
