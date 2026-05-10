"use client";

import { useState } from "react";

import { signIn } from "next-auth/react";

import { toast } from "sonner";

export default function LoginPage() {

  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  async function handleSubmit(
    e: React.FormEvent<HTMLFormElement>
  ) {
    e.preventDefault();

    try {
      setLoading(true);

      const response = await signIn("credentials", {
        email: formData.email,
        password: formData.password,
        redirect: false,
      });

    if (response?.error) {
    console.log(response.error);

    toast.error("Invalid credentials");

    return;
    }

    toast.success("Login successful");

    window.location.href = "/dashboard";
    } catch (error) {
      toast.error("Something went wrong");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-zinc-100 p-6">
      <div className="w-full max-w-md rounded-[32px] border border-zinc-200 bg-white p-8 shadow-sm">
        <div className="mb-8">
          <h1 className="text-4xl font-bold tracking-tight text-zinc-900">
            Welcome Back
          </h1>

          <p className="mt-3 text-zinc-500">
            Login to continue managing your finances.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="space-y-5"
        >
          <div>
            <label className="mb-2 block text-sm font-medium text-zinc-700">
              Email
            </label>

            <input
              type="email"
              placeholder="you@example.com"
              value={formData.email}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  email: e.target.value,
                })
              }
              className="h-12 w-full rounded-2xl border border-zinc-200 bg-zinc-50 px-4 outline-none transition focus:border-emerald-500"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-zinc-700">
              Password
            </label>

            <input
              type="password"
              placeholder="••••••••"
              value={formData.password}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  password: e.target.value,
                })
              }
              className="h-12 w-full rounded-2xl border border-zinc-200 bg-zinc-50 px-4 outline-none transition focus:border-emerald-500"
            />
          </div>

          <button
            disabled={loading}
            type="submit"
            className="h-12 w-full rounded-2xl bg-emerald-500 font-semibold text-white transition hover:bg-emerald-600 disabled:cursor-not-allowed disabled:opacity-70"
          >
            {loading
              ? "Logging in..."
              : "Login"}
          </button>

          <button
            type="button"
            className="h-12 w-full rounded-2xl border border-zinc-200 bg-white font-semibold text-zinc-700 transition hover:bg-zinc-100"
          >
            Continue with Google
          </button>
        </form>
      </div>
    </main>
  );
}