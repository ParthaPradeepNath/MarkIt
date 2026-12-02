import { type FormEvent, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import {
  BookOpen,
  Eye,
  EyeOff,
  GraduationCap,
  Hash,
  Loader2,
  LockKeyhole,
  Mail,
  UserRound,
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
import { cn } from "@/lib/utils";
import type { Role } from "@/types";

const roles = [
  {
    value: "teacher",
    label: "Teacher",
    description: "Classes & attendance",
    icon: GraduationCap,
  },
  {
    value: "student",
    label: "Student",
    description: "My attendance",
    icon: Users,
  },
] as const;

export default function Signup() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [role, setRole] = useState<Role | null>(null);
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    rollNumber: "",
    batch: "",
  });
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!role) {
      toast.error("Choose an account type", {
        description: "Select Teacher or Student to continue.",
      });
      return;
    }

    setLoading(true);
    try {
      await register({
        role,
        name: form.name.trim(),
        email: form.email.trim(),
        password: form.password,
        ...(role === "student"
          ? {
              rollNumber: form.rollNumber.trim(),
              batch: form.batch.trim(),
            }
          : {}),
      });
      toast.success("Account created", { description: "Welcome to MarkIt." });
      navigate("/dashboard", { replace: true });
    } catch (err) {
      toast.error("Couldn't create your account", {
        description: getErrorMessage(err, "Check your details and try again."),
      });
    } finally {
      setLoading(false);
    }
  };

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
              Create an account
            </h2>
            <p className="text-muted-foreground mt-2 text-[14px]">
              Choose how you'll use MarkIt, then fill in your details.
            </p>
          </header>

          <form onSubmit={onSubmit} className="space-y-5">
            <fieldset className="space-y-2">
              <legend className="text-[13px] font-medium">I am a</legend>
              <div className="grid grid-cols-2 gap-2.5">
                {roles.map(({ value, label, description, icon: Icon }) => (
                  <label
                    key={value}
                    className={cn(
                      "border-border/70 bg-card/60 focus-within:ring-ring/40 flex cursor-pointer items-start gap-2.5 rounded-xl border px-3 py-3 transition-colors duration-150 outline-none focus-within:ring-3",
                      role === value
                        ? "border-primary bg-primary/[0.06]"
                        : "hover:bg-muted/60"
                    )}
                  >
                    <input
                      type="radio"
                      name="role"
                      value={value}
                      checked={role === value}
                      onChange={() => setRole(value)}
                      className="sr-only"
                    />
                    <Icon
                      className={cn(
                        "mt-0.5 size-4 shrink-0",
                        role === value
                          ? "text-primary"
                          : "text-muted-foreground"
                      )}
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                    <span className="min-w-0">
                      <span className="text-foreground block text-[13px] leading-tight font-medium">
                        {label}
                      </span>
                      <span className="text-muted-foreground mt-1 block text-[11px] leading-tight">
                        {description}
                      </span>
                    </span>
                  </label>
                ))}
              </div>
            </fieldset>

            <div className="space-y-2">
              <Label htmlFor="name" className="text-[13px]">
                Full name
              </Label>
              <div className="relative">
                <UserRound
                  className="text-muted-foreground pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
                <Input
                  id="name"
                  autoComplete="name"
                  placeholder="Your name"
                  value={form.name}
                  onChange={(event) =>
                    setForm({ ...form, name: event.target.value })
                  }
                  className="h-11 pl-10 text-[14px]"
                  required
                />
              </div>
            </div>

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
                  autoComplete="new-password"
                  placeholder="At least 6 characters"
                  minLength={6}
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

            {role === "student" ? (
              <div className="space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="rollNumber" className="text-[13px]">
                      Roll number
                    </Label>
                    <div className="relative">
                      <Hash
                        className="text-muted-foreground pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2"
                        strokeWidth={1.75}
                        aria-hidden="true"
                      />
                      <Input
                        id="rollNumber"
                        placeholder="B01"
                        value={form.rollNumber}
                        onChange={(event) =>
                          setForm({ ...form, rollNumber: event.target.value })
                        }
                        className="h-11 pl-10 text-[14px]"
                        required
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="batch" className="text-[13px]">
                      Batch
                    </Label>
                    <div className="relative">
                      <BookOpen
                        className="text-muted-foreground pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2"
                        strokeWidth={1.75}
                        aria-hidden="true"
                      />
                      <Input
                        id="batch"
                        placeholder="Batch A"
                        value={form.batch}
                        onChange={(event) =>
                          setForm({ ...form, batch: event.target.value })
                        }
                        className="h-11 pl-10 text-[14px]"
                        required
                      />
                    </div>
                  </div>
                </div>
                <p className="text-muted-foreground text-[12px] leading-relaxed">
                  We'll place you in a class with this batch if one exists — a
                  teacher can enroll you later otherwise.
                </p>
              </div>
            ) : null}

            <Button
              type="submit"
              size="lg"
              className="mt-1 h-11 w-full text-[14px]"
              disabled={loading}
            >
              {loading ? (
                <Loader2 className="size-4 animate-spin" aria-hidden="true" />
              ) : null}
              {loading ? "Creating account…" : "Create account"}
            </Button>
          </form>

          <p className="text-muted-foreground mt-6 text-center text-[13px]">
            Already have an account?{" "}
            <Link
              to="/login"
              className="text-primary font-medium hover:underline"
            >
              Sign in
            </Link>
          </p>
        </section>
      </main>
    </div>
  );
}
