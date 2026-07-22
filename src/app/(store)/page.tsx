import {
  ArrowRight,
  Baby,
  BookOpen,
  Bot,
  Boxes,
  BrainCircuit,
  Check,
  ChevronRight,
  GraduationCap,
  Heart,
  PackageCheck,
  Puzzle,
  Rocket,
  School,
  ShieldCheck,
  Sparkles,
  Star,
  Truck,
} from "lucide-react";

import { AppLink } from "@/components/navigation/AppLink";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

const categories = [
  { label: "Story books", icon: BookOpen, tone: "bg-violet-100 text-violet-700" },
  { label: "Learning toys", icon: Boxes, tone: "bg-sky-100 text-sky-700" },
  { label: "Montessori", icon: GraduationCap, tone: "bg-amber-100 text-amber-700" },
  { label: "STEM kits", icon: Bot, tone: "bg-cyan-100 text-cyan-700" },
  { label: "Flash cards", icon: BrainCircuit, tone: "bg-rose-100 text-rose-700" },
  { label: "Puzzles", icon: Puzzle, tone: "bg-indigo-100 text-indigo-700" },
];

const ageGroups = [
  {
    age: "0–2",
    title: "Tiny explorers",
    description: "Sensory play and first words",
    icon: Baby,
    tone: "from-violet-100 to-fuchsia-50",
    accent: "text-violet-700",
  },
  {
    age: "3–5",
    title: "Curious learners",
    description: "Make, match, count, and imagine",
    icon: Puzzle,
    tone: "from-emerald-100 to-lime-50",
    accent: "text-emerald-700",
  },
  {
    age: "6–8",
    title: "Growing thinkers",
    description: "Reading, science, and creativity",
    icon: BookOpen,
    tone: "from-amber-100 to-orange-50",
    accent: "text-amber-700",
  },
  {
    age: "9–12",
    title: "Bright builders",
    description: "Projects, problem-solving, and STEM",
    icon: Rocket,
    tone: "from-sky-100 to-indigo-50",
    accent: "text-sky-700",
  },
];

const products = [
  {
    name: "Wooden Alphabet Blocks",
    category: "Early literacy",
    price: "₦24,900",
    formerPrice: "₦29,900",
    rating: "4.9",
    reviews: "128",
    icon: Boxes,
    tone: "from-amber-100 to-orange-50",
  },
  {
    name: "Montessori Shape Sorter",
    category: "Fine motor skills",
    price: "₦19,900",
    formerPrice: "₦25,900",
    rating: "4.8",
    reviews: "96",
    icon: Puzzle,
    tone: "from-emerald-100 to-cyan-50",
  },
  {
    name: "Counting Bears Set",
    category: "Numbers & counting",
    price: "₦18,900",
    formerPrice: "₦24,900",
    rating: "4.9",
    reviews: "76",
    icon: BrainCircuit,
    tone: "from-rose-100 to-violet-50",
  },
  {
    name: "My First 100 Words",
    category: "Flash cards",
    price: "₦15,900",
    formerPrice: "₦22,900",
    rating: "4.7",
    reviews: "113",
    icon: BookOpen,
    tone: "from-sky-100 to-blue-50",
  },
];

const promises = [
  {
    title: "Safe materials",
    description: "Age-appropriate resources selected with safety in mind.",
    icon: ShieldCheck,
    tone: "bg-violet-100 text-violet-700",
  },
  {
    title: "Educational value",
    description: "Every product supports a clear learning objective.",
    icon: GraduationCap,
    tone: "bg-emerald-100 text-emerald-700",
  },
  {
    title: "Teacher approved",
    description: "Practical resources trusted by educators and caregivers.",
    icon: School,
    tone: "bg-amber-100 text-amber-700",
  },
  {
    title: "Fast delivery",
    description: "Reliable shipping with clear updates from cart to door.",
    icon: Truck,
    tone: "bg-sky-100 text-sky-700",
  },
];

function SectionHeading({
  eyebrow,
  title,
  action,
}: {
  eyebrow?: string;
  title: string;
  action?: React.ReactNode;
}) {
  return (
    <div className="mb-7 flex items-end justify-between gap-4">
      {" "}
      <div>
        {eyebrow && (
          <p className="mb-2 text-sm font-bold uppercase tracking-[0.18em] text-primary">
            {eyebrow}
          </p>
        )}
        <h2 className="font-heading text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          {title}
        </h2>
      </div>
      {action}
    </div>
  );
}

export default function HomePage() {
  return (
    <div className="overflow-hidden bg-background">
      <section className="relative border-b bg-[radial-gradient(circle_at_78%_22%,oklch(0.92_0.08_220),transparent_32%),linear-gradient(135deg,oklch(0.99_0.01_260),oklch(0.97_0.035_255))]">
        <div className="container-shell grid min-h-[39rem] items-center gap-10 py-16 lg:grid-cols-[1.05fr_0.95fr] lg:py-20">
          <div className="relative z-10 max-w-2xl">
            <Badge variant="secondary" className="mb-5 rounded-full px-3 py-1.5 text-primary">
              <Sparkles data-icon="inline-start" /> Learning made joyful
            </Badge>
            <h1 className="font-heading text-5xl font-bold leading-[0.98] tracking-tight text-[#17184b] sm:text-6xl lg:text-7xl">
              Learning through <span className="text-[#f0643b]">play</span> starts here.
            </h1>
            <p className="mt-6 max-w-xl text-base leading-7 text-slate-600 sm:text-lg">
              Discover carefully selected educational books, Montessori materials, puzzles,
              flashcards, STEM kits, and learning toys that help children grow with confidence.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <AppLink
                appearance="button"
                href="/products"
                className="h-12 justify-center bg-primary px-6 text-base text-primary-foreground shadow-lg shadow-primary/20"
              >
                Shop now <ArrowRight className="ml-1 size-4" />
              </AppLink>
              <AppLink
                href="/products"
                className="inline-flex h-12 items-center justify-center rounded-lg border-2 border-primary bg-white px-6 font-semibold text-primary no-underline transition-colors hover:bg-primary/5"
              >
                Browse categories
              </AppLink>
            </div>
            <ul className="mt-9 grid gap-3 text-sm text-slate-700 sm:grid-cols-3">
              {[
                "Safe & thoughtfully selected",
                "Teacher-approved value",
                "Loved by growing families",
              ].map((item) => (
                <li key={item} className="flex items-center gap-2">
                  <span className="grid size-8 shrink-0 place-items-center rounded-full bg-white text-primary shadow-sm">
                    <Check className="size-4" />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="relative mx-auto aspect-square w-full max-w-[34rem]" aria-hidden="true">
            <div className="absolute inset-[8%] rounded-[42%_58%_54%_46%/46%_42%_58%_54%] bg-white/75 shadow-2xl shadow-indigo-200/40" />
            <div className="absolute left-[18%] top-[14%] grid size-48 place-items-center rounded-[42%] bg-gradient-to-br from-orange-100 to-amber-50 shadow-lg sm:size-64">
              <GraduationCap className="size-24 text-orange-500 sm:size-32" strokeWidth={1.5} />
            </div>
            <div className="absolute bottom-[12%] right-[8%] grid size-44 place-items-center rounded-[38%] bg-gradient-to-br from-indigo-100 to-sky-50 shadow-lg sm:size-56">
              <Puzzle className="size-24 text-indigo-500 sm:size-32" strokeWidth={1.5} />
            </div>
            <div className="absolute bottom-[19%] left-[5%] grid size-24 place-items-center rounded-3xl bg-emerald-100 shadow-md">
              <Boxes className="size-12 text-emerald-600" />
            </div>
            <div className="absolute right-[4%] top-[15%] grid size-20 rotate-6 place-items-center rounded-3xl bg-violet-100 shadow-md">
              <BookOpen className="size-10 text-violet-600" />
            </div>
            <Star className="absolute left-[5%] top-[8%] size-10 fill-amber-400 text-amber-400" />
            <Sparkles className="absolute right-[32%] top-[4%] size-8 text-primary" />
          </div>
        </div>
      </section>

      <section className="container-shell py-16">
        <SectionHeading eyebrow="Explore" title="Shop by category" />
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {categories.map(({ label, icon: Icon, tone }) => (
            <AppLink
              key={label}
              href={`/products?category=${encodeURIComponent(label)}`}
              className="group rounded-2xl border bg-card p-3 text-center text-foreground no-underline shadow-sm transition-[box-shadow,border-color] duration-200 hover:border-primary/30 hover:shadow-md"
            >
              <span
                className={`mx-auto grid aspect-square w-full place-items-center rounded-xl ${tone}`}
              >
                <Icon
                  className="size-12 transition-transform duration-200 group-hover:-rotate-3"
                  strokeWidth={1.6}
                />
              </span>
              <span className="mt-3 block text-sm font-bold">{label}</span>
            </AppLink>
          ))}
        </div>
      </section>

      <section className="container-shell pb-16">
        <SectionHeading eyebrow="Grow with confidence" title="Shop by age" />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {ageGroups.map(({ age, title, description, icon: Icon, tone, accent }) => (
            <Card
              key={age}
              className={`overflow-hidden border-0 bg-gradient-to-br ${tone} shadow-sm`}
            >
              <CardContent className="relative min-h-64 p-6">
                <p className={`font-heading text-4xl font-bold ${accent}`}>{age}</p>
                <p className={`font-bold ${accent}`}>years</p>
                <Icon
                  className={`absolute bottom-5 right-4 size-28 opacity-80 ${accent}`}
                  strokeWidth={1.3}
                />
                <div className="absolute bottom-6 left-6 max-w-36">
                  <p className="font-bold text-slate-900">{title}</p>
                  <p className="mt-1 text-xs leading-5 text-slate-600">{description}</p>
                  <AppLink
                    href={`/products?age=${age}`}
                    className="mt-3 inline-flex items-center text-xs font-bold"
                  >
                    Shop now <ChevronRight className="size-3.5" />
                  </AppLink>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <section className="border-y bg-slate-50/70 py-16">
        <div className="container-shell">
          <SectionHeading
            eyebrow="Popular now"
            title="Best sellers"
            action={
              <AppLink
                href="/products"
                className="hidden items-center gap-1 text-sm font-bold sm:flex"
              >
                View all <ArrowRight className="size-4" />
              </AppLink>
            }
          />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {products.map(
              ({ name, category, price, formerPrice, rating, reviews, icon: Icon, tone }) => (
                <Card
                  key={name}
                  className="group overflow-hidden p-0 transition-shadow duration-200 hover:shadow-lg"
                >
                  <div
                    className={`relative grid aspect-[4/3] place-items-center bg-gradient-to-br ${tone}`}
                  >
                    <Badge className="absolute left-3 top-3 bg-orange-500 text-white">
                      Best seller
                    </Badge>
                    <Button
                      variant="ghost"
                      size="icon"
                      aria-label={`Save ${name}`}
                      className="absolute right-3 top-3 rounded-full bg-white/90 text-slate-700"
                    >
                      <Heart />
                    </Button>
                    <Icon
                      className="size-24 text-slate-700 transition-transform duration-200 group-hover:-rotate-2"
                      strokeWidth={1.25}
                    />
                  </div>
                  <CardContent className="p-4">
                    <p className="text-xs font-medium text-muted-foreground">{category}</p>
                    <h3 className="mt-1 min-h-12 font-bold leading-6">{name}</h3>
                    <div className="mt-2 flex items-center gap-1 text-xs">
                      <Star className="size-4 fill-amber-400 text-amber-400" />
                      <span className="font-bold">{rating}</span>
                      <span className="text-muted-foreground">({reviews})</span>
                    </div>
                    <div className="mt-3 flex items-center justify-between">
                      <p>
                        <span className="text-lg font-bold">{price}</span>
                        <span className="ml-2 text-xs text-muted-foreground line-through">
                          {formerPrice}
                        </span>
                      </p>
                      <Button size="icon" aria-label={`Add ${name} to cart`}>
                        <PackageCheck />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ),
            )}
          </div>
        </div>
      </section>

      <section className="container-shell py-16">
        <SectionHeading eyebrow="Why families choose us" title="Learning resources you can trust" />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {promises.map(({ title, description, icon: Icon, tone }) => (
            <Card key={title} className="border-0 bg-slate-50 shadow-none">
              <CardContent className="flex gap-4 p-5">
                <span className={`grid size-12 shrink-0 place-items-center rounded-2xl ${tone}`}>
                  <Icon className="size-6" />
                </span>
                <div>
                  <h3 className="font-bold">{title}</h3>
                  <p className="mt-1 text-sm leading-6 text-muted-foreground">{description}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <section className="container-shell pb-16">
        <Card className="overflow-hidden border-0 bg-[radial-gradient(circle_at_92%_20%,oklch(0.88_0.1_85),transparent_20%),linear-gradient(120deg,oklch(0.93_0.06_245),oklch(0.97_0.035_255))] shadow-lg">
          <CardContent className="grid gap-8 p-7 sm:p-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.18em] text-primary">
                Ideas for purposeful play
              </p>
              <h2 className="mt-2 font-heading text-3xl font-bold text-[#17184b] sm:text-4xl">
                Join our learning community
              </h2>
              <p className="mt-3 max-w-md leading-7 text-slate-600">
                Receive thoughtful activity ideas, product guides, and practical learning tips for
                every stage.
              </p>
            </div>
            <form className="flex flex-col gap-3 sm:flex-row">
              <label htmlFor="newsletter-email" className="sr-only">
                Email address
              </label>
              <Input
                id="newsletter-email"
                type="email"
                name="email"
                placeholder="Enter your email address"
                className="h-12 bg-white"
                required
              />
              <Button type="submit" className="h-12 px-6">
                Subscribe
              </Button>
            </form>
          </CardContent>
        </Card>
      </section>
    </div>
  );
}
