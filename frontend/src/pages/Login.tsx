import { type FormEvent, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import {
  Eye,
  EyeOff,
  GraduationCap,
  Loader2,
  LockKeyhole,
  Mail,
  Users,
} from "lucide-react";
import { toast } from "sonner";

import { Brand } from "@/components/Logo";
import ThemeToggle from "@/components/ThemeToggle";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useAuth } from "@/context/AuthContext";
import { getErrorMessage } from "@/lib/format";

const demos = [
  {
    role: "Teacher",
    email: "teacher@school.com",
    password: "password123",
    icon: GraduationCap,
  },
  {
    role: "Student",
    email: "arjun.sharma@student.school.com",
    password: "password123",
    icon: Users,
  },
];

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setLoading(true);
    try {
      await login(form.email, form.password);
      navigate("/dashboard", { replace: true });
    } catch (err) {
      toast.error("Couldn't sign you in", {
        description: getErrorMessage(
          err,
          "Check your email and password, then try again."
        ),
      });
    } finally {
      setLoading(false);
    }
  };

  const fill = (email: string, password: string) =>
    setForm({ email, password });

  return (
    <div className="theme-fade bg-background flex min-h-dvh flex-col dark:bg-[#121212]">
      <header className="flex w-full items-center justify-between px-6 py-6 lg:px-10">
        <Link
          to="/"
          aria-label="MarkIt home"
          className="focus-visible:ring-ring/40 rounded-lg outline-none focus-visible:ring-3"
        >
          <Brand />
        </Link>
        <ThemeToggle />
      </header>

      <main className="flex flex-1 items-center justify-center px-6 pb-12">
        <section className="page-enter border-border/60 bg-card w-full max-w-[420px] rounded-2xl border p-6 shadow-[0_3px_10px_rgb(0,0,0,0.2)] sm:p-8">
          <header className="mb-8">
            <h2 className="text-foreground text-[26px] leading-tight font-semibold tracking-[-0.03em]">
              Welcome back
            </h2>
            <p className="text-muted-foreground mt-2 text-[14px]">
              Sign in to continue to your dashboard.
            </p>
          </header>

          <form onSubmit={onSubmit} className="space-y-5">
            <div className="space-y-2">
              <Label htmlFor="email" className="text-[13px]">
                Email
              </Label>
              <div className="relative">
                <Mail
                  className="text-muted-foreground pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
                <Input
                  id="email"
                  type="email"
                  inputMode="email"
                  autoComplete="email"
                  placeholder="you@school.com"
                  value={form.email}
                  onChange={(event) =>
                    setForm({ ...form, email: event.target.value })
                  }
                  className="h-11 pl-10 text-[14px]"
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="password" className="text-[13px]">
                Password
              </Label>
              <div className="relative">
                <LockKeyhole
                  className="text-muted-foreground pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
                <Input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="current-password"
                  placeholder="••••••••"
                  value={form.password}
                  onChange={(event) =>
                    setForm({ ...form, password: event.target.value })
                  }
                  className="h-11 pr-11 pl-10 text-[14px]"
                  required
                />
                <Button
                  type="button"
                  variant="ghost"
                  size="icon-sm"
                  className="text-muted-foreground absolute top-1/2 right-1 -translate-y-1/2"
                  onClick={() => setShowPassword((value) => !value)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? (
                    <EyeOff className="size-4" aria-hidden="true" />
                  ) : (
                    <Eye className="size-4" aria-hidden="true" />
                  )}
                </Button>
              </div>
            </div>

            <Button
              type="submit"
              size="lg"
              className="mt-1 h-11 w-full text-[14px]"
              disabled={loading}
            >
              {loading ? (
                <Loader2 className="size-4 animate-spin" aria-hidden="true" />
              ) : null}
              {loading ? "Signing in…" : "Sign in"}
            </Button>
          </form>

          <p className="text-muted-foreground mt-5 text-center text-[13px]">
            New to MarkIt?{" "}
            <Link
              to="/sign-up"
              className="text-primary font-medium hover:underline"
            >
              Create an account
            </Link>
          </p>

          <div className="my-7 flex items-center gap-3">
            <span className="bg-border h-px flex-1" />
            <span className="text-muted-foreground text-[12px]">
              or try a demo account
            </span>
            <span className="bg-border h-px flex-1" />
          </div>

          <div className="grid gap-2.5">
            {demos.map(({ role, email, password, icon: Icon }) => (
              <button
                key={role}
                type="button"
                onClick={() => fill(email, password)}
                className="border-border/70 bg-card/60 hover:bg-muted/60 focus-visible:ring-ring/40 flex w-full cursor-pointer items-center gap-3 rounded-xl border px-3.5 py-3 text-left transition-colors duration-150 outline-none focus-visible:ring-3"
              >
                <span className="bg-primary/[0.08] text-primary ring-primary/10 flex size-9 shrink-0 items-center justify-center rounded-lg ring-1 ring-inset">
                  <Icon
                    className="size-4"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="text-foreground block text-[13px] leading-tight font-medium">
                    {role}
                  </span>
                  <span className="text-muted-foreground mt-1 block truncate text-[12px] leading-tight">
                    {email}
                  </span>
                </span>
              </button>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
