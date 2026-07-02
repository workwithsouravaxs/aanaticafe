"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { Award } from "lucide-react";
import { prefixPath } from "@/utils/basePath";


interface MenuItem {
  id: string;
  name: string;
  category: string;
  description: string;
  price: string;
  isVeg: boolean;
  isBestseller?: boolean;
  image: string;
}

const menuItems: MenuItem[] = [
  // Tea & Coffee
  {
    id: "tea-1",
    name: "Aanati Special Cutting Chai",
    category: "Tea & Coffee",
    description: "Strong milk tea slow-cooked with fresh ginger, cardamom, and lemongrass.",
    price: "₹60",
    isVeg: true,
    isBestseller: true,
    image: "/images/cutting_chai.png",
  },
  {
    id: "tea-2",
    name: "Madras Filter Coffee",
    category: "Tea & Coffee",
    description: "Traditional chicory blend coffee frothed in brass tumbler and dabarah.",
    price: "₹80",
    isVeg: true,
    image: "/images/cutting_chai.png",
  },
  {
    id: "tea-3",
    name: "Iced Cappuccino",
    category: "Tea & Coffee",
    description: "Espresso shot blended with chilled milk and topped with creamy foam.",
    price: "₹130",
    isVeg: true,
    image: "/images/cutting_chai.png",
  },
  {
    id: "tea-4",
    name: "Classic Hot Chocolate",
    category: "Tea & Coffee",
    description: "Rich melted dark chocolate cocoa whisked with warm milk.",
    price: "₹140",
    isVeg: true,
    image: "/images/cutting_chai.png",
  },

  // Mojitos
  {
    id: "moj-1",
    name: "Blueberry Mojito",
    category: "Mojitos",
    description: "Muddled wild blueberries, fresh mint leaves, lime juice, and club soda.",
    price: "₹180",
    isVeg: true,
    isBestseller: true,
    image: "/images/blueberry_mojito.png",
  },
  {
    id: "moj-2",
    name: "Classic Mint Mojito",
    category: "Mojitos",
    description: "Refreshing mix of fresh mint, lime, sugar syrup, and fizzy soda.",
    price: "₹150",
    isVeg: true,
    image: "/images/blueberry_mojito.png",
  },
  {
    id: "moj-3",
    name: "Green Apple Cooler",
    category: "Mojitos",
    description: "Crisp green apple syrup shaken with mint, lime, and sparkling soda.",
    price: "₹160",
    isVeg: true,
    image: "/images/blueberry_mojito.png",
  },

  // Burgers
  {
    id: "burg-1",
    name: "Classic Chicken Burger",
    category: "Burgers",
    description: "Crispy fried chicken breast, warm cheddar sauce, lettuce, brioche bun.",
    price: "₹240",
    isVeg: false,
    isBestseller: true,
    image: "/images/chicken_burger.png",
  },
  {
    id: "burg-2",
    name: "Crispy Paneer Burger",
    category: "Burgers",
    description: "Spicy battered cottage cheese patty, herbed mayo, onion, and lettuce.",
    price: "₹210",
    isVeg: true,
    image: "/images/chicken_burger.png",
  },
  {
    id: "burg-3",
    name: "Aloo Tikki Burger",
    category: "Burgers",
    description: "Potato and green pea patty, sweet-spicy mint chutney, and fresh tomatoes.",
    price: "₹160",
    isVeg: true,
    image: "/images/chicken_burger.png",
  },

  // Pizza
  {
    id: "piz-1",
    name: "Tandoori Chicken Pizza",
    category: "Pizza",
    description: "Sourdough pizza base, spicy tandoori chicken, red onion, fresh coriander.",
    price: "₹320",
    isVeg: false,
    isBestseller: true,
    image: "/images/tandoori_pizza.png",
  },
  {
    id: "piz-2",
    name: "Garden Fresh Margherita",
    category: "Pizza",
    description: "Classic tomato sauce base topped with fresh basil, oil, and mozzarella.",
    price: "₹260",
    isVeg: true,
    image: "/images/tandoori_pizza.png",
  },
  {
    id: "piz-3",
    name: "Paneer Tikka Pizza",
    category: "Pizza",
    description: "Diced marinated paneer tikka, green capsicum, and spicy makhani drizzle.",
    price: "₹300",
    isVeg: true,
    image: "/images/tandoori_pizza.png",
  },

  // Sandwiches
  {
    id: "sand-1",
    name: "Grilled Paneer & Cheese",
    category: "Sandwiches",
    description: "Spiced paneer bhurji and melted mozzarella in butter-toasted multigrain bread.",
    price: "₹180",
    isVeg: true,
    image: "/images/crochet_details.png",
  },
  {
    id: "sand-2",
    name: "Classic Chicken Club",
    category: "Sandwiches",
    description: "Triple-layered bread with roasted chicken, boiled egg, lettuce, and house mayo.",
    price: "₹210",
    isVeg: false,
    image: "/images/crochet_details.png",
  },

  // Wraps
  {
    id: "wrap-1",
    name: "Spicy Paneer Tikka Wrap",
    category: "Wraps",
    description: "Charcoal grilled paneer cubes wrapped in flatbread with mint sauce and onion laccha.",
    price: "₹190",
    isVeg: true,
    image: "/images/crochet_details.png",
  },
  {
    id: "wrap-2",
    name: "Spicy Chicken Wrap",
    category: "Wraps",
    description: "Crispy chicken strips wrapped with spiced mayo, shredded lettuce, and onion.",
    price: "₹220",
    isVeg: false,
    image: "/images/crochet_details.png",
  },

  // Pasta
  {
    id: "past-1",
    name: "Creamy Pesto Alfredo",
    category: "Pasta",
    description: "Penne pasta tossed in rich basil-pesto infused white cream sauce with garlic.",
    price: "₹250",
    isVeg: true,
    image: "/images/loaded_fries.png",
  },
  {
    id: "past-2",
    name: "Pesto Chicken Pasta",
    category: "Pasta",
    description: "Penne pasta with roasted chicken chunks in herb-infused creamy pesto sauce.",
    price: "₹280",
    isVeg: false,
    image: "/images/loaded_fries.png",
  },

  // Fries
  {
    id: "fry-1",
    name: "Chicken Loaded Fries",
    category: "Fries",
    description: "Crispy skin-on fries loaded with spiced chicken mince, cheese, and jalapeños.",
    price: "₹210",
    isVeg: false,
    isBestseller: true,
    image: "/images/loaded_fries.png",
  },
  {
    id: "fry-2",
    name: "Peri Peri Salted Fries",
    category: "Fries",
    description: "Double fried potatoes dusted in local hot peri peri seasoning mix.",
    price: "₹130",
    isVeg: true,
    image: "/images/loaded_fries.png",
  },

  // Nuggets
  {
    id: "nug-1",
    name: "Spicy Chicken Nuggets",
    category: "Nuggets",
    description: "Golden fried seasoned chicken nuggets served with hot garlic dip.",
    price: "₹150",
    isVeg: false,
    image: "/images/loaded_fries.png",
  },
  {
    id: "nug-2",
    name: "Cheese Corn Nuggets",
    category: "Nuggets",
    description: "Bite-sized crispy nuggets filled with sweet corn and melted cheddar cheese.",
    price: "₹130",
    isVeg: true,
    image: "/images/loaded_fries.png",
  },

  // Rice Bowl
  {
    id: "rice-1",
    name: "Paneer Makhani Rice Bowl",
    category: "Rice Bowl",
    description: "Fragrant basmati rice served with rich creamy tomato paneer butter masala.",
    price: "₹220",
    isVeg: true,
    image: "/images/loaded_fries.png",
  },
  {
    id: "rice-2",
    name: "Butter Chicken Rice Bowl",
    category: "Rice Bowl",
    description: "Spiced butter chicken gravy layered over steaming basmati rice, comfort bowl.",
    price: "₹250",
    isVeg: false,
    image: "/images/loaded_fries.png",
  },

  // Aanati Specials
  {
    id: "spec-1",
    name: "Rose Milk Elixir",
    category: "Aanati Specials",
    description: "Chilled milk infused with slow-reduced organic rose petals and sweet basil seeds.",
    price: "₹120",
    isVeg: true,
    isBestseller: true,
    image: "/images/cutting_chai.png",
  },
  {
    id: "spec-2",
    name: "Osmania Biscuit Basket",
    category: "Aanati Specials",
    description: "A basket of 4 traditional buttery sweet-salted Hyderabad Osmania biscuits.",
    price: "₹40",
    isVeg: true,
    image: "/images/cutting_chai.png",
  },
  {
    id: "spec-3",
    name: "Keema Bun Maska",
    category: "Aanati Specials",
    description: "Warm butter-toasted local buns stuffed with slow-cooked spiced minced chicken keema.",
    price: "₹180",
    isVeg: false,
    isBestseller: true,
    image: "/images/cutting_chai.png",
  },
];

const categories = [
  "Tea & Coffee",
  "Mojitos",
  "Burgers",
  "Pizza",
  "Sandwiches",
  "Wraps",
  "Pasta",
  "Fries",
  "Nuggets",
  "Rice Bowl",
  "Aanati Specials",
];

export default function CompleteMenu() {
  const [activeCategory, setActiveCategory] = useState("Tea & Coffee");
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const activeTabRef = useRef<HTMLButtonElement>(null);

  // Filter items based on active category
  const filteredItems = menuItems.filter(item => item.category === activeCategory);

  // Auto-scroll active tab into view in horizontal menu on mobile
  useEffect(() => {
    if (activeTabRef.current && scrollContainerRef.current) {
      const container = scrollContainerRef.current;
      const tab = activeTabRef.current;
      const containerScrollLeft = container.scrollLeft;
      const containerWidth = container.clientWidth;
      const tabOffsetLeft = tab.offsetLeft;
      const tabWidth = tab.clientWidth;

      const targetScroll = tabOffsetLeft - containerWidth / 2 + tabWidth / 2;
      container.scrollTo({
        left: targetScroll,
        behavior: "smooth",
      });
    }
  }, [activeCategory]);

  return (
    <section id="menu" className="py-20 px-6 bg-cream border-t border-b border-walnut/5 paper-texture">
      <div className="max-w-lg mx-auto">
        
        {/* Header */}
        <div className="text-center mb-8">
          <span className="text-vintage-gold text-xs uppercase tracking-widest font-medium">
            Handcrafted Menu
          </span>
          <h2 className="font-serif text-3xl md:text-4xl text-walnut mt-1 mb-4">
            Complete Menu
          </h2>
          <div className="w-16 h-[2px] bg-vintage-gold/60 mx-auto mb-6" />
          <p className="text-walnut/70 text-sm font-light leading-relaxed max-w-sm mx-auto">
            Everything is prepared fresh upon order using local ingredients. Take your time to discover our flavors.
          </p>
        </div>

        {/* Horizontal Scrollable Categories */}
        <div className="relative mb-8 -mx-6 px-6">
          <div
            ref={scrollContainerRef}
            className="flex gap-2 overflow-x-auto no-scrollbar pb-3 scroll-smooth snap-x"
          >
            {categories.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  ref={isActive ? activeTabRef : null}
                  onClick={() => setActiveCategory(category)}
                  className={`snap-center flex-shrink-0 px-5 py-2.5 rounded-full text-xs font-medium transition-all duration-300 relative ${
                    isActive 
                      ? "text-cream bg-walnut shadow-sm" 
                      : "text-walnut/75 bg-soft-beige hover:text-walnut border border-walnut/5"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Menu Items List */}
        <motion.div 
          layout 
          className="space-y-4 min-h-[350px]"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.3 }}
                className="bg-soft-beige p-4 rounded-2xl flex items-center justify-between gap-4 border border-walnut/5 shadow-xs"
              >
                {/* Text Side */}
                <div className="flex-1 flex flex-col min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    {/* Indian Veg/Non Veg Badge */}
                    <div className="flex-shrink-0">
                      {item.isVeg ? (
                        <div className="w-4 h-4 border border-green-600 flex items-center justify-center bg-cream">
                          <div className="w-1.5 h-1.5 bg-green-600 rounded-full" />
                        </div>
                      ) : (
                        <div className="w-4 h-4 border border-red-600 flex items-center justify-center bg-cream">
                          <div className="w-1.5 h-1.5 bg-red-600 rounded-full" />
                        </div>
                      )}
                    </div>
                    
                    {/* Bestseller Tag */}
                    {item.isBestseller && (
                      <span className="bg-vintage-gold/20 text-walnut/90 font-medium text-[8px] uppercase tracking-wider px-2 py-0.5 rounded-full flex items-center gap-0.5">
                        <Award className="w-2.5 h-2.5 text-vintage-gold" />
                        Bestseller
                      </span>
                    )}
                  </div>

                  <h3 className="font-serif text-lg text-walnut font-semibold tracking-tight truncate">
                    {item.name}
                  </h3>
                  
                  <p className="text-walnut/70 text-[11px] leading-relaxed font-light mt-1 mb-2 line-clamp-2">
                    {item.description}
                  </p>

                  <span className="font-serif text-sm text-forest font-semibold">
                    {item.price}
                  </span>
                </div>

                {/* Circular / Rounded Square Thumbnail */}
                <div className="relative w-20 h-20 rounded-xl overflow-hidden shadow-xs bg-cream flex-shrink-0 border border-walnut/5">
                  <Image
                    src={prefixPath(item.image)}
                    alt={item.name}
                    fill
                    sizes="80px"
                    className="object-cover"
                    loading="lazy"
                  />
                </div>

              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

      </div>
    </section>
  );
}
