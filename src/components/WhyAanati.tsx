"use client";

import { motion } from "framer-motion";
import { Radio, MessageSquare, Palette, Soup, Heart, Sun } from "lucide-react";

interface CardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  delay: number;
}

function WhyCard({ icon, title, description, delay }: CardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8, delay, ease: "easeOut" }}
      whileHover={{ y: -4 }}
      className="bg-soft-beige p-6 rounded-2xl shadow-sm border border-walnut/5 flex flex-col items-start text-left transition-all duration-300"
    >
      <div className="w-10 h-10 rounded-full bg-cream flex items-center justify-center text-forest mb-4 shadow-inner">
        {icon}
      </div>
      <h3 className="font-serif text-xl text-walnut mb-2 font-semibold">
        {title}
      </h3>
      <p className="text-walnut/70 text-xs leading-relaxed font-light">
        {description}
      </p>
    </motion.div>
  );
}

export default function WhyAanati() {
  const cards = [
    {
      icon: <Radio className="w-5 h-5 text-forest" />,
      title: "Vintage Decor",
      description: "Step into nostalgia with our collection of vintage radios, old rotary telephones, and traditional brass elements, each carrying its own tale.",
    },
    {
      icon: <MessageSquare className="w-5 h-5 text-forest" />,
      title: "Peaceful Conversations",
      description: "Designed as an escape from the rush of Hyderabad. Cozy seating and natural lighting set the stage for quiet moments and deep talks.",
    },
    {
      icon: <Palette className="w-5 h-5 text-forest" />,
      title: "Creative Space",
      description: "Whether you want to sketch, read a book from our shelves, play board games, or write, our creative corners will inspire you.",
    },
    {
      icon: <Soup className="w-5 h-5 text-forest" />,
      title: "Fresh Food",
      description: "From our signature sandwiches and burgers to hand-shaken mocktails, everything is made fresh and customized with care.",
    },
    {
      icon: <Heart className="w-5 h-5 text-forest" />,
      title: "Handmade Details",
      description: "Decorated with handmade crochet accents, small art paintings, and chalkboard menus that reflect genuine human touch and craftsmanship.",
    },
    {
      icon: <Sun className="w-5 h-5 text-forest" />,
      title: "Warm Hospitality",
      description: "We welcome every guest as if they were stepping into our own home. Warm smiles, comfort, and personalized care define our hospitality.",
    },
  ];

  return (
    <section id="why-aanati" className="py-20 px-6 max-w-lg mx-auto bg-warm-offwhite">
      <div className="text-center mb-12">
        <motion.span
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-vintage-gold text-xs uppercase tracking-widest font-medium"
        >
          The Aanati Experience
        </motion.span>
        
        <motion.h2
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="font-serif text-3xl md:text-4xl text-walnut mt-1 mb-4"
        >
          Why Aanati?
        </motion.h2>
        
        <div className="w-16 h-[2px] bg-vintage-gold/60 mx-auto mb-6" />
        
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-walnut/70 text-sm max-w-sm mx-auto font-light leading-relaxed"
        >
          We are more than just a place that serves coffee. Aanati is a sanctuary built on the foundations of warmth, stories, and slow living.
        </motion.p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {cards.map((card, index) => (
          <WhyCard
            key={index}
            icon={card.icon}
            title={card.title}
            description={card.description}
            delay={index * 0.1}
          />
        ))}
      </div>
    </section>
  );
}
