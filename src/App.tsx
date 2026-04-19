/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef, useEffect } from 'react';
import { MapPin, Phone, MessageCircle, Clock, CheckCircle2, ChevronRight, Activity, Bike, Apple, User, Users, Waves, Music, ArrowRight, Navigation, Play, X, Upload } from 'lucide-react';
import { motion } from 'motion/react';

export default function App() {
  const phoneNumber = '+9647506454646';
  const whatsappLink = `https://wa.me/${phoneNumber.replace('+', '')}`;
  const mapLink = "https://www.google.com/maps/place/avenue+gym/@36.1961126,43.9666937,17z/data=!4m6!3m5!1s0x4007238d11e5fdfd:0x7a0f0f393019cab4!8m2!3d36.1959986!4d43.9652617!16s%2Fg%2F11l_90sbzz?entry=ttu&g_ep=EgoyMDI2MDQxNS4wIKXMDSoASAFQAw%3D%3D";

  const [savedPhoto, setSavedPhoto] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const photo = localStorage.getItem('sherwanPhoto');
    if (photo) setSavedPhoto(photo);
  }, []);

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const dataUrl = event.target?.result as string;
        setSavedPhoto(dataUrl);
        try {
          localStorage.setItem('sherwanPhoto', dataUrl);
        } catch (e) {
          console.warn("Could not save to localStorage. Photo will disappear on refresh.");
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const services = [
    { icon: Activity, title: 'Workout Sessions', desc: 'Full-access workout areas equipped for all fitness levels.' },
    { icon: User, title: 'Personal Training', desc: '1-on-1 coaching to hit your exact fitness goals.' },
    { icon: Bike, title: 'Cycling / Spinning', desc: 'High-energy spinning classes to build endurance.' },
    { icon: Waves, title: 'Swimming Lessons', desc: 'Professional swim instruction in our dedicated pool facilities.' },
    { icon: Music, title: 'Zumba Dance', desc: 'Fun, rhythmic dance workouts to burn calories.' },
    { icon: Apple, title: 'Nutrition Consultations', desc: 'Expert dietary guidance to fuel your body right.' },
    { icon: Users, title: 'Private Lessons', desc: 'Custom private group or individual lessons.' },
  ];

  return (
    <div className="min-h-screen font-sans selection:bg-brand-blue selection:text-white flex flex-col overflow-x-hidden">
      
      {/* HEADER / NAV */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-brand-dark/95 backdrop-blur-md border-b border-white/10">
        <div className="container mx-auto px-6 md:px-12 h-20 flex items-center justify-between">
          <div className="flex items-center gap-6">
            <span className="font-[900] text-2xl tracking-[-1px] text-brand-blue uppercase">
              Avenue Gym
            </span>
            <span className="hidden md:block text-[14px] uppercase tracking-[2px] opacity-60">
              Erbil Performance
            </span>
          </div>
          <div className="hidden md:flex items-center gap-6">
            <a href="tel:+9647506454646" className="font-bold text-[14px] uppercase tracking-[1px] hover:text-brand-blue transition-colors">
              +964 750 645 4646
            </a>
            <a href={mapLink} target="_blank" rel="noreferrer" className="bg-brand-blue text-white px-6 py-3 rounded-lg font-[800] uppercase tracking-[1px] text-[12px] transition-opacity hover:opacity-90">
              Visit Us
            </a>
          </div>
        </div>
      </header>

      {/* HERO SECTION */}
      <section className="pt-32 pb-16 md:pt-48 md:pb-24 px-6 md:px-12 border-b border-white/10 relative">
        <div className="container mx-auto max-w-5xl relative z-10">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl"
          >
            <h1 className="text-[64px] md:text-[88px] leading-[0.9] font-[900] uppercase tracking-[-2px] md:tracking-[-4px] my-6">
              Transform<br/>
              With<br/>
              <span className="text-brand-blue">Us.</span>
            </h1>
            
            <p className="text-[14px] opacity-60 max-w-xl mb-10 leading-[1.6]">
              Your premier local facility offering everything from high-intensity cycling and Zumba to personalized training and swimming. Reach your peak at Avenue Gym Erbil.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <a href={mapLink} target="_blank" rel="noreferrer" className="flex items-center justify-center bg-brand-blue text-white px-8 py-4 rounded-lg font-[800] uppercase tracking-[1px] text-[14px] text-center transition-opacity hover:opacity-90">
                Visit Us Today
              </a>
              <a href={whatsappLink} target="_blank" rel="noreferrer" className="flex items-center justify-center border-2 border-white text-white px-8 py-4 rounded-lg font-[800] uppercase tracking-[1px] text-[14px] text-center transition-opacity hover:opacity-80">
                WhatsApp Us
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* SERVICES SECTION */}
      <section className="py-16 md:py-24 px-6 md:px-12 border-b border-white/10">
        <div className="container mx-auto max-w-6xl">
          <div className="mb-12">
            <h2 className="text-[32px] md:text-[48px] font-[900] uppercase tracking-[-2px] mb-4">Our Services</h2>
            <p className="text-[14px] opacity-60 max-w-md leading-[1.6]">Comprehensive fitness options designed for every body, goal, and experience level.</p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  key={index} 
                  className="bg-white/5 p-6 rounded-lg border-l-[3px] border-brand-blue transition-colors hover:bg-white/10 group flex flex-col"
                >
                  <div className="text-brand-blue mb-4">
                    <Icon className="w-5 h-5"/>
                  </div>
                  <h3 className="text-[14px] uppercase mb-2 font-bold">{service.title}</h3>
                  <p className="text-[11px] opacity-60 leading-[1.4]">{service.desc}</p>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* OWNER/MASTERMIND PHOTO SECTION */}
      <section className="py-16 md:py-24 px-6 md:px-12 bg-white/5 border-b border-white/10">
        <div className="container mx-auto max-w-5xl">
          <div className="text-center mb-12">
            <h2 className="text-[32px] md:text-[48px] leading-[1] font-[900] uppercase tracking-[-2px] mb-2">
              The Owner and Mastermind
            </h2>
            <h3 className="text-[20px] md:text-[28px] font-[800] uppercase tracking-[-1px] text-brand-blue">
              Behind This Empire: Captain Sherwan
            </h3>
          </div>
          
          <div className="relative max-w-md mx-auto aspect-[4/5] rounded-2xl overflow-hidden bg-zinc-900 border-2 border-white/10 shadow-2xl group cursor-pointer" onClick={() => fileInputRef.current?.click()}>
            <input 
              type="file" 
              accept="image/*" 
              className="hidden" 
              ref={fileInputRef} 
              onChange={handlePhotoUpload} 
            />
            {savedPhoto ? (
              <img 
                src={savedPhoto} 
                alt="Captain Sherwan"
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
            ) : (
              <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center bg-zinc-900 hover:bg-zinc-800 transition-colors">
                <div className="w-16 h-16 bg-brand-blue/20 rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <Upload className="w-8 h-8 text-brand-blue" />
                </div>
                <p className="text-white font-bold mb-2">Click to set Captain Sherwan photo</p>
                <p className="text-xs text-zinc-400">Since chat uploads don't transfer, click here to add the photo directly from your device!</p>
              </div>
            )}
            
            {/* Overlay for text readability */}
            {savedPhoto && <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/95 via-black/50 to-transparent pointer-events-none"></div>}
            
            <div className="absolute bottom-8 left-0 right-0 text-center px-6 z-10 pointer-events-none">
              <span className="inline-block px-4 py-2 bg-brand-blue text-white font-[800] text-[12px] uppercase tracking-[2px] rounded-lg mb-4 shadow-lg shadow-brand-blue/50">
                Captain Sherwan
              </span>
              <p className="text-white font-[900] text-[16px] uppercase tracking-[1px] opacity-90 drop-shadow-md">
                Train Hard, Fight Easy
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CREDIBILITY / REASSURANCE */}
      <section className="py-16 md:py-24 px-6 md:px-12 bg-brand-blue text-white text-center">
        <div className="container mx-auto max-w-3xl">
          <h2 className="text-[40px] md:text-[56px] font-[900] uppercase tracking-[-2px] mb-6">Ready to change your routine?</h2>
          <p className="text-[14px] opacity-90 max-w-2xl mx-auto mb-10 leading-[1.6]">
            Join the community at Avenue Gym. Professional facility, clear guidance, and a welcoming environment in Erbil to push yourself further.
          </p>
          <a href={whatsappLink} target="_blank" rel="noreferrer" className="inline-flex items-center justify-center gap-2 bg-brand-dark text-white px-8 py-4 rounded-lg font-[800] uppercase tracking-[1px] text-[14px] transition-opacity hover:opacity-90">
            <MessageCircle className="w-5 h-5" /> Message Us on WhatsApp
          </a>
        </div>
      </section>

      {/* CONTACT & LOCATION */}
      <section className="bg-white text-brand-dark py-16 md:py-24 px-6 md:px-12">
        <div className="container mx-auto max-w-5xl">
          <div className="w-[60px] h-[6px] bg-brand-blue mb-12"></div>
          
          <div className="grid md:grid-cols-2 gap-12 lg:gap-24">
            
            <div className="flex flex-col">
              <div className="mb-10">
                <span className="text-[10px] font-[700] uppercase text-brand-blue tracking-[1px] block mb-2">Location</span>
                <h2 className="text-[24px] font-[800] mb-2 uppercase tracking-tight">100m Avenue</h2>
                <p className="text-[14px] text-brand-text-dim leading-[1.5]">
                  100m Avenue city Erbil<br/>إقليم كوردستان، 44001
                </p>
              </div>
              
              <div className="mt-auto flex flex-col gap-4">
                <a href={mapLink} target="_blank" rel="noreferrer" className="bg-brand-blue text-white w-full px-6 py-4 rounded-lg font-[800] uppercase tracking-[1px] text-[14px] text-center transition-opacity hover:opacity-90 flex items-center justify-center gap-2">
                  <MapPin className="w-4 h-4" /> Visit Us / Directions
                </a>
                <a href={whatsappLink} target="_blank" rel="noreferrer" className="border-2 border-brand-dark text-brand-dark w-full px-6 py-4 rounded-lg font-[800] uppercase tracking-[1px] text-[14px] text-center transition-opacity hover:opacity-80 flex items-center justify-center gap-2">
                  <Phone className="w-4 h-4" /> WhatsApp Booking
                </a>
              </div>
            </div>
            
            <div className="flex flex-col">
              <div className="bg-brand-gray p-6 md:p-8 rounded-xl mb-10">
                <span className="text-[10px] font-[700] uppercase text-brand-blue tracking-[1px] block mb-3">Opening Hours</span>
                <p className="font-[600] text-[16px] mb-2">Sat – Thu: 7:00 AM – 11:00 PM</p>
                <p className="opacity-60 text-[12px] font-bold">Friday: Closed</p>
              </div>
              
              {/* Preserved map visual functionality nested within this pane */}
              <div className="relative h-40 bg-brand-gray rounded-xl overflow-hidden mb-10 group mt-auto">
                <a href={mapLink} target="_blank" rel="noreferrer" className="absolute inset-0 w-full h-full block">
                  <div className="absolute top-1/2 left-0 right-0 h-2 bg-white -translate-y-1/2 transform -rotate-6"></div>
                  <div className="absolute top-0 bottom-0 left-1/2 w-4 bg-white -translate-x-1/2 transform rotate-12"></div>
                  <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-10">
                     <div className="bg-brand-blue p-2 rounded-full text-white shadow-lg">
                       <MapPin className="w-6 h-6" />
                     </div>
                  </div>
                  <div className="absolute inset-0 bg-brand-blue/0 group-hover:bg-brand-blue/5 transition-colors"></div>
                </a>
              </div>
              
              <div className="flex items-center justify-between pt-6 border-t border-[#EEE]">
                <div className="text-left">
                  <span className="block text-[10px] uppercase text-brand-text-dim font-bold mb-1 tracking-[0.5px]">Call Directly</span>
                  <a href="tel:+9647506454646" className="text-brand-dark font-[800] text-[16px]">{phoneNumber}</a>
                </div>
                <div className="text-right">
                  <span className="block text-[10px] uppercase text-brand-text-dim font-bold mb-1 tracking-[0.5px]">Regional Office</span>
                  <strong className="text-brand-dark font-[800] text-[16px]">Erbil City</strong>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="py-12 px-6 md:px-12 bg-brand-dark text-center md:text-left border-t border-white/5">
        <div className="container mx-auto max-w-6xl flex flex-col md:flex-row justify-between items-center gap-6">
          <div>
            <span className="font-[900] text-xl tracking-[-1px] text-white uppercase">
              Avenue Gym
            </span>
            <p className="text-[12px] opacity-60 mt-1 uppercase tracking-[1px]">Erbil, إقليم كوردستان، 44001</p>
          </div>
          
          <div className="flex flex-wrap justify-center md:justify-end items-center gap-6 text-[12px] font-bold uppercase tracking-[1px]">
            <a href="tel:+9647506454646" className="opacity-60 hover:opacity-100 transition-opacity flex items-center gap-1">
              <Phone className="w-3 h-3"/> Call
            </a>
            <a href={whatsappLink} target="_blank" rel="noreferrer" className="opacity-60 hover:opacity-100 transition-opacity flex items-center gap-1">
              <MessageCircle className="w-3 h-3"/> WhatsApp
            </a>
            <a href={mapLink} target="_blank" rel="noreferrer" className="opacity-60 hover:opacity-100 transition-opacity flex items-center gap-1">
              <MapPin className="w-3 h-3"/> Directions
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
