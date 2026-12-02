import { Link, Navigate } from "react-router-dom";

import { ArrowRight } from "lucide-react";

import { Brand, Logo } from "@/components/Logo";
import ThemeToggle from "@/components/ThemeToggle";
import { BackgroundLines } from "@/components/ui/background-lines";
import { useAuth } from "@/context/AuthContext";

export default function Landing() {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="bg-background flex min-h-dvh items-center justify-center dark:bg-[#121212]">
        <Logo className="size-9 animate-pulse" />
      </div>
    );
  }

  if (user) return <Navigate to="/dashboard" replace />;

  return (
    <BackgroundLines
      className="theme-fade !bg-background relative flex !h-dvh w-full flex-col dark:!bg-[#121212]"
      svgOptions={{ duration: 10 }}
    >
      <header className="relative z-10 flex w-full items-center justify-between px-6 py-6 lg:px-10">
        <Link
          to="/"
          aria-label="MarkIt home"
          className="focus-visible:ring-ring/40 rounded-lg outline-none focus-visible:ring-3"
        >
          <Brand />
        </Link>
        <ThemeToggle />
      </header>

      <main className="relative z-10 flex w-full flex-1 flex-col items-center justify-center px-6 py-12 text-center lg:px-10">
        <div className="page-enter">
          <h1 className="text-foreground max-w-[16ch] text-[clamp(2.75rem,7vw,4.75rem)] leading-[1.03] font-semibold tracking-[-0.045em]">
            Attendance, without the busywork.
          </h1>

          <p className="text-muted-foreground mx-auto mt-6 max-w-[46ch] text-[16px] leading-[1.6] sm:text-[17px]">
            Take a full class in seconds, spot at-risk students early, and see
            the whole term at a glance.
          </p>

          <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link
              to="/sign-up"
              className="focus-visible:ring-ring/40 flex h-10 w-full items-center justify-center rounded-full border border-white/10 bg-neutral-900 bg-gradient-to-b from-white/15 to-transparent px-5 text-sm font-medium text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.25),0_4px_12px_rgba(0,0,0,0.25)] transition outline-none hover:bg-neutral-800 focus-visible:ring-3 active:scale-[0.99] sm:w-auto"
            >
              Create an account
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
            <Link
              to="/login"
              className="group/button transition-ring focus-visible:ring-ring/50 aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 t-surface t-surface-outline relative isolate inline-flex h-10 w-full shrink-0 cursor-pointer items-center justify-between gap-1.5 rounded-full border-0 bg-white bg-clip-padding px-2.5 pr-2.5 pl-3.5 text-base font-medium whitespace-nowrap text-black shadow-sm ring-1 shadow-black/10 ring-black/10 outline-none select-none before:pointer-events-none before:absolute before:inset-0 before:-z-10 before:rounded-[inherit] before:border before:border-transparent before:transition-[scale,background-color,border-color] before:duration-150 before:ease-out hover:bg-neutral-50 focus-visible:ring-3 active:not-aria-[haspopup]:not-data-[variant=push]:before:scale-[0.99] disabled:pointer-events-none disabled:opacity-50 has-data-[icon=inline-end]:pe-2 has-data-[icon=inline-start]:ps-2 aria-invalid:ring-3 data-pressed:not-data-[variant=push]:before:scale-[0.99] motion-reduce:before:transition-none motion-reduce:active:before:scale-100 motion-reduce:data-pressed:before:scale-100 sm:w-auto lg:h-8 lg:pr-2 lg:pl-3 lg:text-xs 2xl:h-9 2xl:text-sm [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4"
            >
              <span className="whitespace-nowrap">Sign in</span>
              <ArrowRight
                className="size-4 shrink-0 lg:size-3.5 2xl:size-4"
                aria-hidden="true"
              />
            </Link>
          </div>
        </div>
      </main>
    </BackgroundLines>
  );
}
