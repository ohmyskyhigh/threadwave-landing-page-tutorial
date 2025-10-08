"use client";

import Image from "next/image";
import {
  ArrowRight,
  Clock,
  Globe,
  Battery,
  CheckCircle,
  ExternalLink,
} from "lucide-react";
import Link from "next/link";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import XWhite from "@/images/X-white.svg";
import XBlack from "@/images/X-black.svg";
import { useState } from "react";
import { useEffect } from "react";
import Dither from "@/components/ui/Dither/Dither";
export default function Home() {
  const [email, setEmail] = useState("");

  const handleSubmit = async (email: string) => {
    const response = await fetch("/api/resend/waitlist", {
      method: "POST",
      body: JSON.stringify({ email: email }),
    });
    if (response.ok) {
      toast.success("Email sent successfully");
      setEmail("");
    } else {
      toast.error(response.statusText);
    }
  };

  return (
    <div className="flex min-h-screen flex-col bg-black text-white">
      <header className="fixed top-4 left-0 w-full h-[80px] z-50 pointer-events-none">
        <div
          className="mx-auto w-[90%] lg:w-[60%] h-full py-4 px-6 flex items-center justify-between pointer-events-auto border border-white/20"
          style={{
            borderRadius: '50px',
            backgroundColor: 'rgba(255, 255, 255, 0.05)',
            backdropFilter: 'blur(10px)',
            WebkitBackdropFilter: 'blur(10px)',
            boxShadow: '0 4px 30px rgba(0, 0, 0, 0.1)'
          }}
        >
          <Link className="flex items-center justify-center gap-2" href="#">
            <Image
              src="/logo.png"
              alt="ThreadWave Logo"
              width={40}
              height={40}
              className="h-8 w-8"
              unoptimized
            />
            <span className="font-bold text-xl text-white">ThreadWave</span>
          </Link>
          <Button
            asChild
            variant="outline"
            size="sm"
            className="border-zinc-800 text-white hover:bg-zinc-800 pointer-events-auto"
          >
            <Link
              href="https://threadwave.featurebase.app/roadmap"
              target="_blank"
              rel="noopener noreferrer"
            >
              Roadmap
              <ExternalLink className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </header>
      <main className="flex-1">
        <section className="w-full h-screen flex items-center justify-center bg-black relative overflow-hidden">
          {/* Dither Background */}
          <div className="absolute inset-0 z-0">
            <Dither waveColor={[0.4, 0.4, 0.4]} mouseRadius={0.4} />
          </div>
          <div className="w-full max-w-4xl px-4 md:px-6 pt-16 text-center relative z-10 pointer-events-none">
            <div className="space-y-4">
              <div className="space-y-2">
                <h1 className="text-xs font-bold tracking-tighter sm:text-sm md:text-base lg:text-lg text-white">
                  Run Your{" "}
                  <span className="inline-flex items-center">
                    <Image
                      src={XWhite}
                      alt="X"
                      className="h-4 w-4 sm:h-3 sm:w-3 md:h-4 md:w-4 lg:h-7 lg:w-7"
                      width={28}
                      height={28}
                      unoptimized
                    />
                  </span>{" "}
                  Account Smarter, Not Harder
                </h1>
                <h1 className="text-2xl font-bold tracking-tighter sm:text-3xl md:text-4xl lg:text-5xl text-white">
                  Schedule replies and tweets at the right time, to the right
                  communities.
                </h1>
                <p className="text-zinc-300 text-sm md:text-base">Let that sink in</p>

                {/* Before/After Stats Cards */}
                <div className="relative max-w-5xl mx-auto mt-4 mb-4 h-90">
                  {/* Bottom overlay to simulate person holding cards */}
                  <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-64 h-32 bg-gradient-to-t from-black via-black/50 to-transparent pointer-events-none z-10"></div>

                  <div className="relative w-full h-full">
                    {/* Before Card - Left */}
                    <div className="group absolute left-[40%] top-1/2 transform -translate-x-1/2 -translate-y-1/2 rotate-[-10deg] hover:rotate-[-5deg] hover:scale-110 transition-all duration-500 z-20">
                      <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-4 w-72 shadow-2xl">
                        <div className="flex items-center justify-between mb-4">
                          <div className="flex items-center gap-3">
                            <div className="w-12 h-12 bg-red-500/10 rounded-full flex items-center justify-center">
                              <span className="text-2xl">😞</span>
                            </div>
                            <div>
                              <h3 className="text-white font-bold text-lg">
                                Before ThreadWave
                              </h3>
                              <p className="text-zinc-400 text-sm">
                                Struggling to grow
                              </p>
                            </div>
                          </div>
                        </div>

                        <div className="space-y-2">
                          <div className="flex justify-between items-center">
                            <span className="text-zinc-300 text-sm">
                              Impressions
                            </span>
                            <div className="flex items-center gap-2">
                              <span className="text-white font-semibold">
                                18,157
                              </span>
                              <span className="text-red-500 text-sm flex items-center gap-1">
                                <span>↓</span> 65%
                              </span>
                            </div>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="text-zinc-300 text-sm">
                              Engagement rate
                            </span>
                            <div className="flex items-center gap-2">
                              <span className="text-white font-semibold">
                                2.1%
                              </span>
                              <span className="text-red-500 text-sm flex items-center gap-1">
                                <span>↓</span> 31%
                              </span>
                            </div>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="text-zinc-300 text-sm">
                              Profile visits
                            </span>
                            <div className="flex items-center gap-2">
                              <span className="text-white font-semibold">
                                200
                              </span>
                              <span className="text-red-500 text-sm flex items-center gap-1">
                                <span>↓</span> 79%
                              </span>
                            </div>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="text-zinc-300 text-sm">
                              Link clicks
                            </span>
                            <div className="flex items-center gap-2">
                              <span className="text-white font-semibold">
                                86
                              </span>
                              <span className="text-red-500 text-sm flex items-center gap-1">
                                <span>↓</span> 72%
                              </span>
                            </div>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="text-zinc-300 text-sm">
                              New followers
                            </span>
                            <div className="flex items-center gap-2">
                              <span className="text-white font-semibold">
                                52
                              </span>
                              <span className="text-red-500 text-sm flex items-center gap-1">
                                <span>↓</span> 61%
                              </span>
                            </div>
                          </div>
                        </div>

                        <div className="mt-4 pt-3 border-t border-zinc-800">
                          <p className="text-zinc-500 text-xs text-center">
                            Metrics shown for the last 7 days
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* After Card - Right */}
                    <div className="group absolute right-[40%] top-1/2 transform translate-x-1/2 -translate-y-1/2 rotate-[10deg] hover:rotate-[5deg] hover:scale-110 transition-all duration-500 z-30">
                      <div className="bg-zinc-900 border border-green-500/30 rounded-2xl p-4 w-72 shadow-2xl relative overflow-hidden">
                        {/* Green accent background */}
                        <div className="absolute inset-0 bg-green-500/5 pointer-events-none"></div>
                        <div className="flex items-center justify-between mb-4">
                          <div className="flex items-center gap-3">
                            <div className="w-12 h-12 bg-green-500/10 rounded-full flex items-center justify-center">
                              <span className="text-2xl">😊</span>
                            </div>
                            <div>
                              <h3 className="text-white font-bold text-lg flex items-center gap-2">
                                After ThreadWave
                                <span className="bg-green-500 text-black text-xs px-2 py-1 rounded-full font-semibold">
                                  VERIFIED
                                </span>
                              </h3>
                              <p className="text-zinc-400 text-sm">
                                Growth unlocked
                              </p>
                            </div>
                          </div>
                        </div>

                        <div className="space-y-2">
                          <div className="flex justify-between items-center">
                            <span className="text-zinc-300 text-sm">
                              Impressions
                            </span>
                            <div className="flex items-center gap-2">
                              <span className="text-white font-semibold">
                                122K
                              </span>
                              <span className="text-green-500 text-sm flex items-center gap-1">
                                <span>↑</span> 656%
                              </span>
                            </div>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="text-zinc-300 text-sm">
                              Engagement rate
                            </span>
                            <div className="flex items-center gap-2">
                              <span className="text-white font-semibold">
                                3.8%
                              </span>
                              <span className="text-green-500 text-sm flex items-center gap-1">
                                <span>↑</span> +4.9%
                              </span>
                            </div>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="text-zinc-300 text-sm">
                              Profile visits
                            </span>
                            <div className="flex items-center gap-2">
                              <span className="text-white font-semibold">
                                1,002
                              </span>
                              <span className="text-green-500 text-sm flex items-center gap-1">
                                <span>↑</span> 955%
                              </span>
                            </div>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="text-zinc-300 text-sm">
                              Link clicks
                            </span>
                            <div className="flex items-center gap-2">
                              <span className="text-white font-semibold">
                                136
                              </span>
                              <span className="text-green-500 text-sm flex items-center gap-1">
                                <span>↑</span> 807%
                              </span>
                            </div>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="text-zinc-300 text-sm">
                              New followers
                            </span>
                            <div className="flex items-center gap-2">
                              <span className="text-white font-semibold">
                                181
                              </span>
                              <span className="text-green-500 text-sm flex items-center gap-1">
                                <span>↑</span> 395%
                              </span>
                            </div>
                          </div>
                        </div>

                        <div className="mt-4 pt-3 border-t border-zinc-800">
                          <p className="text-zinc-500 text-xs text-center">
                            Metrics shown for the last 7 days
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex justify-center max-w-2xl mx-auto">
                  <div className="flex flex-col gap-2 w-full">
                    <form
                      className="flex w-full items-center gap-2 pointer-events-auto"
                      onSubmit={(e) => {
                        e.preventDefault();
                        const form = e.target as HTMLFormElement;
                        const email = (
                          form.elements.namedItem("email") as HTMLInputElement
                        ).value;
                        handleSubmit(email);
                      }}
                    >
                      <Input
                        placeholder="Enter your email"
                        type="email"
                        name="email"
                        className="h-12 text-lg flex-grow bg-zinc-900 border-zinc-800 text-white placeholder-zinc-400"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                      />
                      <Button type="submit" size="lg" className="h-12 px-8 pointer-events-auto">
                        Join the waitlist
                        <ArrowRight className="ml-2 h-5 w-5" />
                      </Button>
                    </form>
                  </div>
                </div>
              </div>
              <div className="flex flex-col gap-2 items-start max-w-2xl mx-auto">
                <div className="flex items-center justify-center gap-2 text-sm">
                  <CheckCircle className="h-4 w-4 text-green-500" />
                  <span className="text-zinc-300">No credit card required</span>
                </div>
                <div className="flex items-center justify-center gap-2 text-sm">
                  <CheckCircle className="h-4 w-4 text-green-500" />
                  <span className="text-zinc-300">
                    Lock in the lowest price forever
                  </span>
                </div>
                <div className="flex items-center justify-center gap-2 text-sm">
                  <CheckCircle className="h-4 w-4 text-green-500" />
                  <span className="text-zinc-300">
                    Exclusive early features
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="w-full py-12 md:py-24 lg:py-32 bg-zinc-950">
          <div className="w-full max-w-4xl mx-auto px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="space-y-2">
                <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl text-white">
                  Features
                </h2>
                <p className="max-w-[600px] text-zinc-300 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                  Designed for indie hackers and solopreneurs who want to grow
                  their audience without the hassle.
                </p>
              </div>
            </div>
            <div className="mx-auto grid max-w-5xl items-center gap-6 py-12 lg:grid-cols-2 lg:gap-12">
              <div className="flex flex-col justify-center space-y-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-zinc-800">
                  <Clock className="h-6 w-6" />
                </div>
                <div className="space-y-2">
                  <h3 className="text-xl font-bold text-white">X Copilot</h3>
                  <p className="text-zinc-300">
                    Let AI write high-engagement posts and replies for you. Just
                    input your idea, and get polished drafts in seconds.
                  </p>
                </div>
              </div>
              <div className="flex flex-col justify-center space-y-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-zinc-800">
                  <Globe className="h-6 w-6" />
                </div>
                <div className="space-y-2">
                  <h3 className="text-xl font-bold text-white">
                    Precision Community Targeting
                  </h3>
                  <p className="text-zinc-300">
                    Skip hashtags. Auto-post to niche X communities (e.g., Build
                    in Public, Startup Community) where your audience already
                    engages.
                  </p>
                </div>
              </div>
              <div className="flex flex-col justify-center space-y-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-zinc-800">
                  <Battery className="h-6 w-6" />
                </div>
                <div className="space-y-2">
                  <h3 className="text-xl font-bold text-white">
                    Global Audience Synchronization
                  </h3>
                  <p className="text-zinc-300">
                    Post once, publish everywhere — our adaptive timing engine
                    picks optimal hours for every region.
                  </p>
                </div>
              </div>
              <div className="flex flex-col justify-center space-y-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-zinc-800">
                  <CheckCircle className="h-6 w-6" />
                </div>
                <div className="space-y-2">
                  <h3 className="text-xl font-bold text-white">
                    Self-Driving Account Automation
                  </h3>
                  <p className="text-zinc-300">
                    Feed your past posts and top-performing content into our
                    system. It learns your voice and runs your account on
                    autopilot.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="w-full py-12 md:py-24 lg:py-32">
          <div className="w-full max-w-4xl mx-auto px-4 md:px-6">
            <div className="flex flex-col items-center gap-6 lg:flex lg:gap-10">
              <div className="space-y-2 text-center">
                <h2 className="text-3xl font-bold tracking-tighter md:text-4xl/tight text-white">
                  Built by solopreneurs, for solopreneurs
                </h2>
                <p className="max-w-[600px] text-zinc-300 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                  We understand the challenges of building in public. That's why
                  we created a tool that helps you maintain consistency without
                  sacrificing quality.
                </p>
              </div>
            </div>
          </div>
        </section>
        <section className="w-full py-12 md:py-24 lg:py-32 bg-zinc-950">
          <div className="w-full max-w-4xl mx-auto px-4 md:px-6">
            <div className="flex flex-col gap-10 px-10 items-center lg:flex-row">
              <div className="space-y-4">
                <div className="inline-block rounded-lg bg-zinc-800 px-3 py-1 text-sm text-white">
                  Coming Soon
                </div>
                <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl text-white">
                  Be the first to know when we launch
                </h2>
                <p className="max-w-[600px] text-zinc-300 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                  Join our waitlist today and get early access to our platform.
                  Limited spots available.
                </p>
                <form
                  className="flex max-w-sm items-center gap-2 pointer-events-auto"
                  onSubmit={(e) => {
                    e.preventDefault();
                    const form = e.target as HTMLFormElement;
                    const email = (
                      form.elements.namedItem("email") as HTMLInputElement
                    ).value;
                    handleSubmit(email);
                  }}
                >
                  <Input
                    placeholder="Enter your email"
                    type="email"
                    name="email"
                    className="max-w-lg flex-1 bg-zinc-900 border-zinc-800 text-white placeholder-zinc-400"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                  <Button type="submit" className="pointer-events-auto">
                    Join Now
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </form>
              </div>
            </div>
          </div>
        </section>
      </main>
      <footer className="flex flex-col gap-2 sm:flex-row py-6 w-full shrink-0 items-center px-4 md:px-6 border-t bg-black border-zinc-800">
        <p className="text-xs text-zinc-400">
          © {new Date().getFullYear()} Runkun Miao. All rights reserved.
        </p>
        <nav className="sm:ml-auto flex gap-4 sm:gap-6">
          <Link
            className="text-xs hover:underline underline-offset-4 flex items-center gap-1 text-zinc-400 hover:text-white"
            href="https://x.com/_rain_miao_"
            target="_blank"
            rel="noopener noreferrer"
          >
            <span>Follow me on</span>
            <Image
              src={XBlack}
              alt="X"
              className="h-3 w-3 sm:h-4 sm:w-4 dark:hidden"
              width={16}
              height={16}
              unoptimized
            />
            <Image
              src={XWhite}
              alt="X"
              className="hidden h-3 w-3 sm:h-4 sm:w-4 dark:inline"
              width={16}
              height={16}
              unoptimized
            />
          </Link>
        </nav>
      </footer>
      <style jsx global>{`
        .transformation-card {
          perspective: 1000px;
        }

        .transformation-card > div {
          transform-style: preserve-3d;
          transition: all 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94);
        }

        .transformation-card:hover > div {
          transform: rotateY(2deg) rotateX(-2deg) translateZ(20px);
        }

        .before-card:hover > div {
          box-shadow: 0 25px 50px -12px rgba(100, 116, 139, 0.25);
        }

        .after-card:hover > div {
          box-shadow: 0 25px 50px -12px rgba(16, 185, 129, 0.25);
        }

        @keyframes slideInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .transformation-card {
          animation: slideInUp 0.8s ease-out forwards;
        }

        .before-card {
          animation-delay: 0.2s;
        }

        .after-card {
          animation-delay: 0.4s;
        }

        @keyframes glow {
          0%,
          100% {
            box-shadow: 0 0 20px rgba(16, 185, 129, 0.3);
          }
          50% {
            box-shadow: 0 0 30px rgba(16, 185, 129, 0.5);
          }
        }

        .after-card > div {
          animation: glow 3s ease-in-out infinite;
        }

        @media (max-width: 768px) {
          .transformation-card:hover > div {
            transform: scale(1.02) translateY(-5px);
          }
        }
      `}</style>
    </div>
  );
}
