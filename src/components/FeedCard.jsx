import { useRef, useState } from "react";
import { Code2, Heart, RotateCcw, Sparkles, User, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter } from "@/components/ui/card";

const SAMPLE_CARDS = [
  {
    id: 1,
    name: "Alex Rivera",
    age: 26,
    role: "Full-Stack Developer",
    bio: "Building real-time collaborative tools with React, Node.js, and WebSockets.",
    skills: ["React", "Node.js", "Tailwind", "WebSockets"],
    gradient: "from-slate-900 via-slate-800 to-zinc-700",
  },
  {
    id: 2,
    name: "Maya Chen",
    age: 24,
    role: "Frontend Engineer",
    bio: "Obsessed with clean UI systems, accessibility, and smooth micro-interactions.",
    skills: ["TypeScript", "Next.js", "shadcn/ui", "CSS"],
    gradient: "from-zinc-900 via-neutral-800 to-stone-700",
  },
  {
    id: 3,
    name: "Jordan Patel",
    age: 28,
    role: "Backend & API Architect",
    bio: "Designing low-latency APIs, event streams, and distributed caches.",
    skills: ["Express", "PostgreSQL", "Redis", "Docker"],
    gradient: "from-neutral-900 via-slate-800 to-neutral-700",
  },
];

const SWIPE_THRESHOLD = 100;

function FeedCard() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [dragOffset, setDragOffset] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [exitDirection, setExitDirection] = useState(null);
  const startXRef = useRef(0);

  const currentCard = SAMPLE_CARDS[currentIndex];
  const nextCard = SAMPLE_CARDS[currentIndex + 1];

  const triggerSwipe = (direction) => {
    if (!currentCard || exitDirection) return;
    setExitDirection(direction);
    setTimeout(() => {
      setCurrentIndex((prev) => prev + 1);
      setDragOffset(0);
      setExitDirection(null);
    }, 240);
  };

  const handlePointerDown = (e) => {
    if (exitDirection) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    startXRef.current = e.clientX;
    setIsDragging(true);
  };

  const handlePointerMove = (e) => {
    if (!isDragging) return;
    setDragOffset(e.clientX - startXRef.current);
  };

  const handlePointerEnd = () => {
    if (!isDragging) return;
    setIsDragging(false);

    if (dragOffset > SWIPE_THRESHOLD) {
      triggerSwipe("right");
    } else if (dragOffset < -SWIPE_THRESHOLD) {
      triggerSwipe("left");
    } else {
      setDragOffset(0);
    }
  };

  const handleReset = () => {
    setCurrentIndex(0);
    setDragOffset(0);
    setExitDirection(null);
  };

  if (!currentCard) {
    return (
      <div className="flex flex-col items-center justify-center py-12">
        <Card className="w-full max-w-sm p-8 text-center">
          <div className="mx-auto mb-4 flex size-12 items-center justify-center rounded-full bg-muted">
            <Sparkles className="size-6 text-muted-foreground" />
          </div>
          <h2 className="text-lg font-semibold">No more profiles</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            You&apos;ve swiped through all preview cards.
          </p>
          <Button onClick={handleReset} className="mt-6 w-full gap-2">
            <RotateCcw className="size-4" />
            Reset Cards
          </Button>
        </Card>
      </div>
    );
  }

  const translateX =
    exitDirection === "right"
      ? 420
      : exitDirection === "left"
        ? -420
        : dragOffset;
  const rotation = translateX * 0.05;
  const likeOpacity = Math.min(Math.max(translateX / SWIPE_THRESHOLD, 0), 1);
  const nopeOpacity = Math.min(Math.max(-translateX / SWIPE_THRESHOLD, 0), 1);

  return (
    <div className="flex flex-col items-center justify-center py-4">
      <div className="relative w-full max-w-sm">
        {/* Background stacked card preview */}
        {nextCard && (
          <Card className="pointer-events-none absolute inset-0 translate-y-2 scale-[0.96] opacity-60">
            <div className={`h-72 w-full bg-gradient-to-br ${nextCard.gradient}`} />
          </Card>
        )}

        {/* Active swipeable card */}
        <Card
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerEnd}
          onPointerCancel={handlePointerEnd}
          style={{
            transform: `translateX(${translateX}px) rotate(${rotation}deg)`,
            opacity: exitDirection ? 0 : 1,
          }}
          className={`relative cursor-grab touch-none select-none overflow-hidden pt-0 shadow-lg active:cursor-grabbing ${
            isDragging ? "" : "transition-all duration-250 ease-out"
          }`}
        >
          {/* Profile visual header */}
          <div
            className={`relative flex h-72 w-full flex-col items-center justify-center bg-gradient-to-br ${currentCard.gradient} text-white`}
          >
            <div className="flex size-24 items-center justify-center rounded-full border-2 border-white/25 bg-white/10 backdrop-blur-sm">
              <User className="size-12 text-white/90" />
            </div>
            <div className="mt-3 flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-medium backdrop-blur-sm">
              <Code2 className="size-3.5" />
              <span>{currentCard.role}</span>
            </div>

            {/* Right swipe stamp */}
            <div
              style={{ opacity: likeOpacity }}
              className="pointer-events-none absolute top-5 left-5 -rotate-12 rounded-md border-2 border-emerald-400 bg-emerald-500/20 px-3 py-1 text-sm font-bold tracking-wider text-emerald-300"
            >
              INTERESTED
            </div>

            {/* Left swipe stamp */}
            <div
              style={{ opacity: nopeOpacity }}
              className="pointer-events-none absolute top-5 right-5 rotate-12 rounded-md border-2 border-rose-400 bg-rose-500/20 px-3 py-1 text-sm font-bold tracking-wider text-rose-300"
            >
              IGNORE
            </div>
          </div>

          <CardContent className="space-y-3 pt-4">
            <div>
              <h2 className="text-xl font-bold tracking-tight">
                {currentCard.name},{" "}
                <span className="font-normal text-muted-foreground">
                  {currentCard.age}
                </span>
              </h2>
              <p className="mt-1 text-sm text-muted-foreground">
                {currentCard.bio}
              </p>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {currentCard.skills.map((skill) => (
                <span
                  key={skill}
                  className="rounded-md bg-secondary px-2.5 py-0.5 text-xs font-medium text-secondary-foreground"
                >
                  {skill}
                </span>
              ))}
            </div>
          </CardContent>

          <CardFooter className="justify-center gap-6 border-t bg-muted/30 py-4">
            <Button
              type="button"
              variant="outline"
              size="icon-lg"
              aria-label="Swipe left to ignore"
              onPointerDown={(e) => e.stopPropagation()}
              onClick={() => triggerSwipe("left")}
              className="size-12 rounded-full border-rose-200 text-rose-600 hover:border-rose-300 hover:bg-rose-50 hover:text-rose-700"
            >
              <X className="size-5" />
            </Button>

            <Button
              type="button"
              variant="outline"
              size="icon-lg"
              aria-label="Swipe right for interested"
              onPointerDown={(e) => e.stopPropagation()}
              onClick={() => triggerSwipe("right")}
              className="size-12 rounded-full border-emerald-200 text-emerald-600 hover:border-emerald-300 hover:bg-emerald-50 hover:text-emerald-700"
            >
              <Heart className="size-5" />
            </Button>
          </CardFooter>
        </Card>
      </div>

      <p className="mt-4 text-xs text-muted-foreground">
        Drag the card left or right, or use the buttons below
      </p>
    </div>
  );
}

export default FeedCard;
