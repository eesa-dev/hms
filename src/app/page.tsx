/* Redesigned Landing Page — feat/landing-page-v2 */
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const avatars = [
  "https://i.pravatar.cc/150?u=1",
  "https://i.pravatar.cc/150?u=2",
  "https://i.pravatar.cc/150?u=3",
  "https://i.pravatar.cc/150?u=4",
];

export default function Home() {
  return (
    <div className="relative h-screen max-h-screen w-full overflow-hidden font-sans bg-background">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/hero-bg.png"
          alt="Healthcare background"
          fill
          priority
          className="object-cover object-right"
        />
        {/* Subtle Gradient to improve text readability on the left */}
        <div className="absolute inset-0 bg-linear-to-r from-white/40 via-white/10 to-transparent" />
      </div>

      <header className="relative z-20 flex items-center justify-between px-6 py-6 md:px-16 md:py-8">
        <div className="flex items-center gap-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary shadow-lg shadow-primary/20">
            <span className="text-xl font-bold text-white">H</span>
          </div>
          <span className="text-2xl font-bold tracking-tight text-slate-900">
            HMS<span className="text-primary">.</span>
          </span>
        </div>

        <div className="flex items-center gap-4">
          <Link href="/login">
            <Button className="bg-white border border-slate-200 text-slate-800 hover:bg-slate-50 shadow-sm rounded-full pr-1 gap-4 flex items-center h-12">
              <span className="pl-4 font-semibold">Login</span>
              <div className="h-10 w-10 rounded-full bg-primary flex items-center justify-center text-white">
                <ArrowRight className="h-4 w-4" />
              </div>
            </Button>
          </Link>
          <Link href="/register">
            <Button className="bg-white border border-slate-200 text-slate-800 hover:bg-slate-50 shadow-sm rounded-full pr-1 gap-4 flex items-center h-12">
              <span className="pl-4 font-semibold">Register</span>
              <div className="h-10 w-10 rounded-full bg-primary flex items-center justify-center text-white">
                <ArrowRight className="h-4 w-4" />
              </div>
            </Button>
          </Link>
        </div>
      </header>

      {/* Hero Section */}
      <main className="relative z-10 flex flex-col justify-center h-[calc(100vh-80px)] px-6 md:px-16 pb-12">
        <div className="max-w-4xl space-y-6 animate-slide-up">
          {/* Social Proof */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
            <div className="flex -space-x-3">
              {avatars.map((url, i) => (
                <div
                  key={i}
                  className="relative h-10 w-10 rounded-full border-2 border-white overflow-hidden shadow-sm"
                >
                  <Image
                    src={url}
                    alt={`User ${i}`}
                    fill
                    className="object-cover"
                  />
                </div>
              ))}
            </div>
            <p className="text-xs font-semibold text-slate-500 tracking-wide">
              Trusted by{" "}
              <span className="text-slate-900 font-bold">135k+ people</span>
            </p>
          </div>

          {/* Headline */}
          <div className="space-y-4">
            <h1 className="text-5xl md:text-7xl font-black tracking-tight text-slate-900 leading-none max-w-2xl">
              Your Trusted <br />
              Partner in Modern <br />
              Healthcare
            </h1>

            {/* Action CTA Like in Reference */}
            <div className="pt-2">
              <Link href="/register">
                <Button
                  size="lg"
                  className="bg-white text-slate-800 hover:bg-slate-50 shadow-md border border-slate-100 rounded-full pr-1 gap-6 flex items-center h-14 min-w-[220px]"
                >
                  <span className="pl-6 font-bold text-lg">
                    Explore Services
                  </span>
                  <div className="h-12 w-12 rounded-full bg-primary flex items-center justify-center text-white">
                    <ArrowRight className="h-5 w-5" />
                  </div>
                </Button>
              </Link>
            </div>

            <div className="pt-4 space-y-3 max-w-lg">
              <h3 className="text-lg md:text-xl font-bold text-slate-800 cursor-default uppercase tracking-wider">
                Comprehensive Care
              </h3>
              <p className="text-sm md:text-base text-slate-600 leading-relaxed font-medium">
                Accessible, modern medical care — where technology meets
                compassion. Book appointments, view reports, and stay healthy
                from anywhere.
              </p>
            </div>
          </div>
        </div>

        {/* Trust Elements / Glassmorphism Box (Bottom Right) */}
        <div className="absolute bottom-12 right-6 md:right-16 hidden lg:block animate-fade-in delay-500">
          <div className="p-8 rounded-4xl backdrop-blur-md bg-white/30 border border-white/50 shadow-2xl max-w-xs space-y-6">
            <p className="text-xs font-bold text-slate-500 uppercase tracking-widest">
              Trusted Care Rate
            </p>
            <div className="space-y-1">
              <h4 className="text-5xl font-black text-slate-900">97%</h4>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed font-medium">
              Our patients trust us and are consistently satisfied with our
              treatment & support.
            </p>
          </div>
        </div>
      </main>

      {/* Subtle Bottom Bar Indicators like in Ref */}
      <div className="absolute bottom-4 left-0 w-full flex justify-center gap-4">
        <div className="h-1 w-24 bg-white/20 rounded-full overflow-hidden"></div>
        <div className="h-1 w-32 bg-white/80 rounded-full"></div>
        <div className="h-1 w-24 bg-white/20 rounded-full"></div>
      </div>
    </div>
  );
}
