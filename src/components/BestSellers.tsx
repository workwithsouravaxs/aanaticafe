"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Sparkles } from "lucide-react";
import { prefixPath } from "@/utils/basePath";


interface FavoriteItem {
  id: string;
  name: string;
  description: string;
  price: string;
  isVeg: boolean;
  image: string;
  tag: string;
}

const favorites: FavoriteItem[] = [
  {
    id: "burger",
    name: "Classic Chicken Burger",
    description: "Crispy golden fried chicken breast fillet, layered with house-made cheddar sauce, fresh lettuce, and gherkins on a toasted brioche bun.",
    price: "₹240",
    isVeg: false,
    image: "/images/chicken_burger.png",
    tag: "Chef's Special",
  },
  {
    id: "mojito",
    name: "Blueberry Mojito",
    description: "Refreshing summer mocktail muddled with wild blueberries, fresh mint leaves, lime slices, and sparkling soda over crushed ice.",
    price: "₹180",
    isVeg: true,
    image: "/images/blueberry_mojito.png",
    tag: "Crowd Favorite",
  },
  {
    id: "fries",
    name: "Chicken Loaded Fries",
    description: "Double-fried golden fries loaded with shredded roasted chicken, warm signature cheese sauce, jalapeños, and fresh garden herbs.",
    price: "₹210",
    isVeg: false,
    image: "/images/loaded_fries.png",
    tag: "Must Try",
  },
  {
    id: "pizza",
    name: "Tandoori Chicken Pizza",
    description: "Wood-fired sourdough pizza topped with charcoal-grilled tandoori chicken, sliced red onions, bell peppers, and fresh mozzarella.",
    price: "₹320",
    isVeg: false,
    image: "/images/tandoori_pizza.png",
    tag: "Best Seller",
  },
  {
    id: "chai",
    name: "Aanati Special Cutting Chai",
    description: "Slow-brewed strong CTC tea cooked with freshly crushed cardamom, ginger, and lemongrass, served in traditional cutting glasses.",
    price: "₹60",
    isVeg: true,
    image: "/images/cutting_chai.png",
    tag: "Cafe Signature",
  },
];

export default function BestSellers() {
  return (
    <section className="py-20 px-6 bg-warm-offwhite paper-texture">
      <div className="max-w-lg mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <span className="text-vintage-gold text-xs uppercase tracking-widest font-medium">
            Most Loved Flavors
          </span>
          <h2 className="font-serif text-3xl md:text-4xl text-walnut mt-1 mb-4">
            Customer Favorites
          </h2>
          <div className="w-16 h-[2px] bg-vintage-gold/60 mx-auto mb-6" />
          <p className="text-walnut/70 text-sm font-light leading-relaxed max-w-sm mx-auto">
            These are the dishes that have sparked the most conversations and brought back our guests time and time again.
          </p>
        </div>

        {/* Carousel / List */}
        <div className="space-y-8">
          {favorites.map((item) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6 }}
              className="bg-soft-beige rounded-2xl overflow-hidden shadow-sm border border-walnut/5 flex flex-col group"
            >
              {/* Product Image */}
              <div className="relative h-64 w-full">
                <Image
                  src={prefixPath(item.image)}
                  alt={item.name}
                  fill
                  sizes="(max-width: 640px) 100vw, 450px"
                  className="object-cover group-hover:scale-101 transition-transform duration-700"
                  loading="lazy"
                />
                
                {/* Vintage Badge */}
                <div className="absolute top-4 left-4 bg-vintage-gold text-walnut font-medium text-[10px] uppercase tracking-wider px-3 py-1 rounded-full flex items-center gap-1 shadow-sm">
                  <Sparkles className="w-3 h-3" />
                  {item.tag}
                </div>

                {/* Veg/Non-Veg Indicator Badge */}
                <div className="absolute bottom-4 right-4 bg-cream/90 backdrop-blur-xs p-1.5 rounded-lg shadow-sm">
                  {item.isVeg ? (
                    /* Indian Veg Mark: Green Square with Green Circle */
                    <div className="w-5 h-5 border-2 border-green-600 flex items-center justify-center bg-cream">
                      <div className="w-2.5 h-2.5 bg-green-600 rounded-full" />
                    </div>
                  ) : (
                    /* Indian Non-Veg Mark: Red Square with Red Circle */
                    <div className="w-5 h-5 border-2 border-red-600 flex items-center justify-center bg-cream">
                      <div className="w-2.5 h-2.5 bg-red-600 rounded-full" />
                    </div>
                  )}
                </div>
              </div>

              {/* Product Info */}
              <div className="p-6 flex flex-col justify-between flex-1">
                <div>
                  <div className="flex justify-between items-start gap-4 mb-2">
                    <h3 className="font-serif text-2xl text-walnut font-semibold tracking-tight">
                      {item.name}
                    </h3>
                    <span className="font-serif text-xl text-forest font-semibold whitespace-nowrap">
                      {item.price}
                    </span>
                  </div>
                  <p className="text-walnut/70 text-xs font-light leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
