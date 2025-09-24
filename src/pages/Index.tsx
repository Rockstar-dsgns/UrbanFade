
import { useState } from 'react';
import { Phone, MapPin, Clock, Star, Scissors, Users, Calendar, MessageCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import Hero from '@/components/Hero';
import Services from '@/components/Services';
import Barbers from '@/components/Barbers';
import Gallery from '@/components/Gallery';
import Location from '@/components/Location';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

const Index = () => {
  return (
    <div className="min-h-screen bg-zinc-950 text-white">
      <Header />
      <Hero />
      <Services />
      <Barbers />
      <Gallery />
      <Location />
      <Footer />
    </div>
  );
};

export default Index;
