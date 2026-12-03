import { SignInForm } from "@/components/ui/auth/SignInForm";
import Link from "next/link";


export default function SignInPage() {
  return (
    <main className="mx-auto max-w-md px-4 py-12">
      <h1 className="mb-6 text-3xl font-bold">Sign in to PizzaHub</h1>

      <SignInForm />

      <p className="mt-4 text-sm">
        New to PizzaHub?{" "}
        <Link href="/sign-up" className="font-medium underline">
          Create an account
        </Link>
      </p>
    </main>
  );
}