"use client";

import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { authClient } from "@/lib/auth-client";
import { toast } from "sonner";

export function SignUpForm() {
  const router = useRouter();
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");

    const formData = new FormData(event.currentTarget);
    const name = String(formData.get("name") ?? "").trim();
    const email = String(formData.get("email") ?? "").trim();
    const password = String(formData.get("password") ?? "");
    const role = formData.get("role") === "vendor" ? "vendor" : "customer";

    if (!name) {
      setError("Enter your full name.");
      return;
    }

    setPending(true);

    try {
      const { error } = await authClient.signUp.email({
        name,
        email,
        password,
        role,
      });

      if (error) {
        setError(error.message ?? "Unable to create your account.");
        return;
      }
toast.success("Your PizzaHub account was created!");
      router.replace("/");
      router.refresh();
    } catch {
      setError("Could not reach PizzaHub. Please try again.");
    } finally {
      setPending(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <label className="block">
        Full name
        <input
          name="name"
          autoComplete="name"
          required
          className="mt-1 w-full rounded border px-3 py-2"
        />
      </label>

      <label className="block">
        Email
        <input
          name="email"
          type="email"
          autoComplete="email"
          required
          className="mt-1 w-full rounded border px-3 py-2"
        />
      </label>

      <label className="block">
        Password
        <input
          name="password"
          type="password"
          autoComplete="new-password"
          minLength={6}
          aria-describedby="signup-password-help"
          required
          className="mt-1 w-full rounded border px-3 py-2"
        />
      </label>

      <p id="signup-password-help" className="text-sm">
        Use at least 6 characters, including an uppercase and lowercase letter.
      </p>

      <label className="block">
        Account type
        <select
          name="role"
          defaultValue="customer"
          className="mt-1 w-full rounded border px-3 py-2"
        >
          <option value="customer">Customer</option>
          <option value="vendor">Vendor</option>
        </select>
      </label>

      {error && <p role="alert" className="text-sm text-red-700">{error}</p>}

      <button
        type="submit"
        disabled={pending}
        className="w-full rounded bg-red-700 px-4 py-2 font-semibold text-white disabled:opacity-60"
      >
        {pending ? "Creating account…" : "Create account"}
      </button>
    </form>
  );
}