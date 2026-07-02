"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { prefixPath } from "@/utils/basePath";


interface StoryItem {
  id: string;
  image: string;
  tag: string;
  title: string;
  story: string;
}

const stories: StoryItem[] = [
  {
    id: "radio",
    image: "/images/vintage_radio.png",
    tag: "Nostalgia",
    title: "The Vintage Radio",
    story: "Sitting gracefully on a walnut table, our retro wooden radio fills the cafe with soft, nostalgic tunes. It acts as a gentle time machine, reminding us of a slower era when music was a shared experience and every note was savored. It sets the calm rhythmic backdrop for your conversations.",
  },
  {
    id: "phone",
    image: "/images/rotary_phone.png",
    tag: "Connection",
    title: "The Antique Rotary Phone",
    story: "In a world of constant notifications and instant chats, our black rotary phone stands as a tribute to deliberate communication. It prompts a smile and a reminder that the best conversations are the ones where we are fully present, listening and sharing without distraction.",
  },
  {
    id: "crochet",
    image: "/images/crochet_details.png",
    tag: "Handcrafted",
    title: "Handmade Crochet Crafts",
    story: "Every coaster, runner, and decorative detail is knitted by hand with warm, natural cotton yarn. These intricate pieces add a tactile sense of home and human touch to your table, proving that nothing in Aanati is mass-produced; everything is made with love.",
  },
  {
    id: "paintings",
    image: "/images/mini_painting.png",
    tag: "Creativity",
    title: "Miniature Canvas Art",
    story: "Adorning our walls are small, hand-painted canvases capturing quiet Indian landscapes and serene natural details. They are quiet invitations for you to rest your eyes, let your thoughts wander, and perhaps stir your own creative inspirations.",
  },
  {
    id: "ganesh",
    image: "/images/ganesh_statue.png",
    tag: "Spirituality & Peace",
    title: "Sacred Ganesh Statue",
    story: "Resting peacefully in a warm-lit corner surrounded by fresh marigolds, our brass Ganesh statue welcomes everyone. It brings a serene, traditional presence, cleansing the environment and filling the room with positive, comforting vibes.",
  },
];

export default function SignatureExperience() {
  return (
    <section className="py-20 px-6 bg-cream border-t border-b border-walnut/5 paper-texture">
      <div className="max-w-lg mx-auto">
        {/* Title Section */}
        <div className="text-center mb-16">
          <span className="text-vintage-gold text-xs uppercase tracking-widest font-medium">
            Stories in Corners
          </span>
          <h2 className="font-serif text-3xl md:text-4xl text-walnut mt-1 mb-4">
            Signature Experience
          </h2>
          <div className="w-16 h-[2px] bg-vintage-gold/60 mx-auto mb-6" />
          <p className="text-walnut/70 text-sm font-light leading-relaxed max-w-sm mx-auto">
            Aanati is designed like a living storybook. Every object you see has been carefully handpicked to cultivate warmth, comfort, and nostalgic peace.
          </p>
        </div>

        {/* Story Elements */}
        <div className="space-y-16">
          {stories.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
              className="flex flex-col gap-6"
            >
              {/* Image Container with premium frame */}
              <div className="relative aspect-[4/3] w-full rounded-2xl overflow-hidden shadow-md border-4 border-soft-beige">
                <Image
                  src={prefixPath(item.image)}
                  alt={item.title}
                  fill
                  sizes="(max-width: 640px) 100vw, 450px"
                  className="object-cover transform hover:scale-102 transition-transform duration-700"
                  loading="lazy"
                />
                <div className="absolute top-4 left-4 bg-walnut/80 backdrop-blur-xs text-cream text-[10px] uppercase tracking-wider px-3 py-1 rounded-full font-medium">
                  {item.tag}
                </div>
              </div>

              {/* Text Content */}
              <div className="px-2">
                <h3 className="font-serif text-2xl text-walnut mb-3 flex items-center gap-3">
                  <span className="text-vintage-gold text-sm font-handwritten">0{index + 1}.</span>
                  {item.title}
                </h3>
                <p className="text-walnut/80 text-sm font-light leading-relaxed">
                  {item.story}
                </p>
              </div>

              {/* Minimalist separator except for last */}
              {index < stories.length - 1 && (
                <div className="wood-divider mt-4" />
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
