
import { useState } from 'react';
import { ChevronLeft, ChevronRight, Instagram } from 'lucide-react';

const Gallery = () => {
  const [currentImage, setCurrentImage] = useState(0);
  
  const galleryImages = [
    {
      url: "https://i.pinimg.com/736x/14/e2/f2/14e2f2ac63b28fb67baa3cc4b50965ba.jpg",
      caption: "Fresh fade transformation"
    },
    {
      url: "https://i.pinimg.com/1200x/ff/ce/61/ffce618652dd060294c95e43b966d6af.jpg",
      caption: "Classic gentleman's cut"
    },
    {
      url: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcREeqXlQ7fKNogquOzPA44-Z9mg9GRmMTfudA&s",
      caption: "Precision beard styling"
    },
    {
      url: "https://images.pexels.com/photos/2035227/pexels-photo-2035227.jpeg",
      caption: "Modern barbershop interior"
    },
    {
      url: "https://i.pinimg.com/originals/74/93/16/749316d843537a36ba1c64b6a29053a2.jpg",
      caption: "Professional workspace"
    },
    {
      url: "https://images.unsplash.com/photo-1494891848038-7bd202a2afeb?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      caption: "Urban barbershop vibes"
    }
  ];

  const nextImage = () => {
    setCurrentImage((prev) => (prev + 1) % galleryImages.length);
  };

  const prevImage = () => {
    setCurrentImage((prev) => (prev - 1 + galleryImages.length) % galleryImages.length);
  };

  const testimonials = [
    {
      name: "John Kimani",
      rating: 5,
      text: "Best barber shop in town! Marcus gave me the perfect fade. Professional service and great atmosphere."
    },
    {
      name: "Michael Ochieng",
      rating: 5,
      text: "Amazing experience! The attention to detail is incredible. Will definitely be coming back."
    },
    {
      name: "Peter Mwangi",
      rating: 5,
      text: "Clean shop, skilled barbers, and fair prices. Everything you want in a barbershop."
    }
  ];

  return (
    <section id="gallery" className="py-20 bg-zinc-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-white mb-4">Our Work</h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            See the quality and precision that sets us apart
          </p>
        </div>

        {/* Main Gallery */}
        <div className="relative mb-16">
          <div className="relative h-96 md:h-[500px] overflow-hidden rounded-lg">
            <img 
              src={galleryImages[currentImage].url}
              alt={galleryImages[currentImage].caption}
              className="w-full h-full object-cover transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-zinc-900/50 to-transparent"></div>
            <div className="absolute bottom-4 left-4 right-4">
              <p className="text-white text-lg font-semibold">{galleryImages[currentImage].caption}</p>
            </div>
          </div>
          
          {/* Navigation Arrows */}
          <button 
            onClick={prevImage}
            className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-zinc-800/80 hover:bg-zinc-700 text-white p-2 rounded-full transition-all duration-300"
          >
            <ChevronLeft className="h-6 w-6" />
          </button>
          <button 
            onClick={nextImage}
            className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-zinc-800/80 hover:bg-zinc-700 text-white p-2 rounded-full transition-all duration-300"
          >
            <ChevronRight className="h-6 w-6" />
          </button>

          {/* Dots Indicator */}
          <div className="flex justify-center mt-4 space-x-2">
            {galleryImages.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentImage(index)}
                className={`w-3 h-3 rounded-full transition-colors duration-300 ${
                  index === currentImage ? 'bg-amber-500' : 'bg-zinc-600'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Thumbnail Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-16">
          {galleryImages.map((image, index) => (
            <div 
              key={index}
              className={`relative h-24 md:h-32 overflow-hidden rounded-lg cursor-pointer transition-all duration-300 hover:scale-105 ${
                index === currentImage ? 'ring-2 ring-amber-500' : ''
              }`}
              onClick={() => setCurrentImage(index)}
            >
              <img 
                src={image.url}
                alt={image.caption}
                className="w-full h-full object-cover"
              />
            </div>
          ))}
        </div>

        {/* Testimonials */}
        <div className="text-center mb-12">
          <h3 className="text-3xl font-bold text-white mb-4">What Our Clients Say</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="bg-zinc-800 p-6 rounded-lg border border-zinc-700">
              <div className="flex mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <span key={i} className="text-amber-500 text-xl">★</span>
                ))}
              </div>
              <p className="text-gray-400 mb-4 italic">&ldquo;{testimonial.text}&rdquo;</p>
              <p className="text-white font-semibold">- {testimonial.name}</p>
            </div>
          ))}
        </div>

        {/* Instagram CTA */}
        <div className="text-center">
          <div className="inline-flex items-center bg-gradient-to-r from-purple-500 to-pink-500 p-1 rounded-lg">
            <div className="bg-zinc-900 px-6 py-3 rounded-lg flex items-center">
              <Instagram className="h-6 w-6 text-white mr-3" />
              <div>
                <p className="text-white font-semibold">Follow us on Instagram</p>
                <p className="text-gray-400 text-sm">@urbanfade_barbershop</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Gallery;
