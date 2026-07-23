import {
  Baby,
  Blocks,
  BookOpen,
  BrainCircuit,
  CaseUpper,
  ChartNoAxesColumnIncreasing,
  FlaskConical,
  Leaf,
  PawPrint,
  Puzzle,
  Shapes,
} from "lucide-react";

export const categories = [
  ["Story books", BookOpen, "bg-[#fff7e6]", "text-[#d78b00]"],
  ["Educational toys", Blocks, "bg-[#eaf0ff]", "text-[#4f7df3]"],
  ["Montessori", Leaf, "bg-[#e9f8ef]", "text-[#38915a]"],
  ["STEM kits", FlaskConical, "bg-[#fdeee9]", "text-[#ff7a59]"],
  ["Alphabet learning", CaseUpper, "bg-[#eaf0ff]", "text-[#4f7df3]"],
  ["Numbers", ChartNoAxesColumnIncreasing, "bg-[#e9f8ef]", "text-[#38915a]"],
  ["Shapes", Shapes, "bg-[#fff7e6]", "text-[#d78b00]"],
  ["Animals", PawPrint, "bg-[#fdeee9]", "text-[#ff7a59]"],
  ["Flash cards", BrainCircuit, "bg-[#eaf0ff]", "text-[#4f7df3]"],
  ["Puzzles", Puzzle, "bg-[#e9f8ef]", "text-[#38915a]"],
] as const;

export const ageGroups = [
  [
    "0–2",
    "Wonder begins",
    "Sensory play & first words",
    Baby,
    "https://unsplash.com/photos/Nu5819t1K6c/download?force=true&w=1000",
  ],
  [
    "3–5",
    "Curiosity blooms",
    "Play & early learning",
    Puzzle,
    "https://unsplash.com/photos/jEEYZsaxbH4/download?force=true&w=1000",
  ],
  [
    "6–8",
    "Ideas take root",
    "Reading & reasoning",
    BookOpen,
    "https://unsplash.com/photos/2JFGBQhdHu0/download?force=true&w=1000",
  ],
  [
    "9–12",
    "Big thinking",
    "STEM & bold ideas",
    FlaskConical,
    "https://images.unsplash.com/photo-1509099836639-18ba1795216d?auto=format&fit=crop&w=1000&q=84",
  ],
] as const;

export const products = [
  [
    "Wooden Alphabet Garden",
    "Letter recognition & fine motor skills",
    "₦24,900",
    "₦29,900",
    "https://images.unsplash.com/photo-1596461404969-9ae70f2830c1?auto=format&fit=crop&w=900&q=82",
    "wooden-alphabet-puzzle-board",
  ],
  [
    "My First Story Library",
    "Vocabulary & a love of reading",
    "₦38,000",
    null,
    "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?auto=format&fit=crop&w=900&q=82",
    "my-first-story-library",
  ],
  [
    "Rainbow Shape Sorter",
    "Shapes, colours & problem-solving",
    "₦19,500",
    "₦26,000",
    "https://images.unsplash.com/photo-1611996575749-79a3a250f948?auto=format&fit=crop&w=900&q=82",
    "rainbow-shape-sorter-cube",
  ],
  [
    "Junior Engineer Lab",
    "Logic & early engineering thinking",
    "₦44,000",
    null,
    "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=900&q=82",
    "stem-junior-engineer-kit",
  ],
] as const;

export const learningSkills = [
  "Reading",
  "Vocabulary",
  "Numbers",
  "Shapes",
  "Creativity",
  "Motor skills",
  "Critical thinking",
  "Problem solving",
] as const;

export const testimonials = [
  [
    "The Montessori set changed how my daughter plays. She stays focused and is so proud of what she creates.",
    "Amara O.",
    "Parent of two",
    "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=240&q=82",
  ],
  [
    "Thoughtful, durable resources with a clear learning purpose. My classroom reaches for them every day.",
    "Mr Daniel",
    "Early-years teacher",
    "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=240&q=82",
  ],
  [
    "Beautiful gifts that children genuinely enjoy. The learning guidance makes choosing easy.",
    "Grace L.",
    "Grandparent & gift buyer",
    "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=240&q=82",
  ],
] as const;
