import { Flame } from "lucide-react";

const ITEMS = [
  "SMASHED TO ORDER",
  "WOK-TOSSED DAILY",
  "WOOD-FIRED SOURDOUGH",
  "ZERO SHORTCUTS",
  "SPICY SCHEZWAN",
  "MOLTEN CHEDDAR",
  "CRISPY GOLDEN FRIES",
  "CRAFTED WITH FIRE",
];

export default function MarqueeTicker() {
  return (
    <div className="relative overflow-hidden border-y border-white/10 bg-[#12100E] py-4 select-none">
      <div className="animate-marquee flex items-center gap-8">
        {[...ITEMS, ...ITEMS].map((text, index) => (
          <div key={index} className="flex items-center gap-8">
            <span className="font-poster text-xl sm:text-2xl tracking-[0.16em] text-[#FBF7F2]/90">
              {text}
            </span>
            <Flame className="h-4 w-4 text-[#FF5A1F] fill-[#FF5A1F]" />
          </div>
        ))}
      </div>
    </div>
  );
}
