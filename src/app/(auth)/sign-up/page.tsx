import { SignUpForm } from "@/components/ui/auth/SignUpForm";
import Link from "next/link";


export default function SignUpPage() {
  return (
    <main className="mx-auto max-w-md px-4 py-12">
      <h1 className="mb-6 text-3xl font-bold">Create your PizzaHub account</h1>

      <SignUpForm />

      <p className="mt-4 text-sm">
        Already have an account?{" "}
        <Link href="/sign-in" className="font-medium underline">
          Sign in
        </Link>
      </p>
    </main>
  );
}