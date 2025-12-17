import { ArrowRight, BarChart, BotMessageSquare, ShieldCheck } from "lucide-react";
import {
  SignInButton,
  SignUpButton,
  SignedIn,
  SignedOut,
  UserButton,
} from "@clerk/nextjs";

export default function Home() {
  const industries = [
    {
      name: "Financial Services",
      benefit: "Unlock real-time risk analysis and portfolio insights.",
      icon: <BarChart className="h-8 w-8 text-blue-500" />,
    },
    {
      name: "Healthcare & Life Sciences",
      benefit: "Accelerate research and improve patient outcomes.",
      icon: <BotMessageSquare className="h-8 w-8 text-green-500" />,
    },
    {
      name: "Retail & E-Commerce",
      benefit: "Optimize supply chains and personalize customer experiences.",
      icon: <BarChart className="h-8 w-8 text-purple-500" />,
    },
    {
      name: "Manufacturing",
      benefit: "Enhance predictive maintenance and operational efficiency.",
      icon: <ShieldCheck className="h-8 w-8 text-orange-500" />,
    },
    {
      name: "Human Resources",
      benefit: "Improve talent acquisition and employee engagement.",
      icon: <BotMessageSquare className="h-8 w-8 text-red-500" />,
    },
    {
      name: "Sales & Marketing",
      benefit: "Boost campaign ROI and customer lifetime value.",
      icon: <BarChart className="h-8 w-8 text-yellow-500" />,
    },
  ];

  return (
    <div className="flex min-h-screen flex-col bg-zinc-50 font-sans text-zinc-900 dark:bg-zinc-900 dark:text-zinc-50">
      <header className="container mx-auto flex h-20 items-center justify-between px-4">
        <div className="text-2xl font-bold">DataDiscover</div>
        <nav className="flex items-center gap-6">
          <a href="#" className="text-sm font-medium hover:underline">
            Solutions
          </a>
          <a href="#" className="text-sm font-medium hover:underline">
            Pricing
          </a>
          <a href="#" className="text-sm font-medium hover:underline">
            Contact
          </a>
          <div className="flex items-center gap-4">
            <SignedOut>
              <SignInButton>
                <button className="rounded-md border border-zinc-200 px-4 py-2 text-sm font-medium hover:bg-zinc-100 dark:border-zinc-800 dark:hover:bg-zinc-800">
                  Sign In
                </button>
              </SignInButton>
              <SignUpButton>
                <button className="rounded-md bg-zinc-900 px-4 py-2 text-sm font-medium text-zinc-50 hover:bg-zinc-800 dark:bg-zinc-50 dark:text-zinc-900 dark:hover:bg-zinc-200">
                  Start Free Trial
                </button>
              </SignUpButton>
            </SignedOut>
            <SignedIn>
              <UserButton />
            </SignedIn>
          </div>
        </nav>
      </header>

      <main className="flex-1">
        <section className="container mx-auto flex flex-col items-center gap-8 px-4 py-24 text-center">
          <h1 className="text-5xl font-bold tracking-tight">
            Chat with Your Enterprise Data — Secure, Instant Insights
          </h1>
          <p className="max-w-2xl text-lg text-zinc-600 dark:text-zinc-400">
            Governed AI analytics for Finance, Healthcare, Retail, and more.
          </p>
        </section>

        <section className="container mx-auto px-4 pb-24">
          <h2 className="mb-12 text-center text-3xl font-bold">
            Explore by Industry
          </h2>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {industries.map((industry) => (
              <div
                key={industry.name}
                className="flex flex-col gap-4 rounded-lg border border-zinc-200 bg-white p-6 transition-shadow hover:shadow-lg dark:border-zinc-800 dark:bg-zinc-950"
              >
                <div className="flex items-center gap-4">
                  {industry.icon}
                  <h3 className="text-xl font-semibold">{industry.name}</h3>
                </div>
                <p className="text-zinc-600 dark:text-zinc-400">
                  {industry.benefit}
                </p>
                <a
                  href={`/sign-up?industry=${encodeURIComponent(industry.name)}`}
                  className="mt-auto flex items-center gap-2 text-sm font-medium text-blue-500 hover:underline"
                >
                  Explore <ArrowRight className="h-4 w-4" />
                </a>
              </div>
            ))}
          </div>
        </section>
      </main>

      <footer className="container mx-auto flex items-center justify-between border-t border-zinc-200 px-4 py-8 dark:border-zinc-800">
        <p className="text-sm text-zinc-600 dark:text-zinc-400">
          © 2024 DataDiscover. All rights reserved.
        </p>
        <div className="flex gap-4">
          <a href="#" className="text-sm hover:underline">
            Terms
          </a>
          <a href="#" className="text-sm hover:underline">
            Privacy
          </a>
        </div>
      </footer>
    </div>
  );
}