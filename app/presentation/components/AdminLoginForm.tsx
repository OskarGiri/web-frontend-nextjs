"use client";

import { FormEvent, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

import { ROUTES } from "@/app/config/routes";
import { useServerAction } from "@/app/hooks/useServerAction";
import { Button, Input } from "@/app/ui/components";
import { adminLoginAction } from "@/lib/actions/adminLoginAction";

export function AdminLoginForm() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const { execute, isLoading, error, success } =
    useServerAction(adminLoginAction);

  useEffect(() => {
    if (success) {
      router.push(ROUTES.ADMIN);
    }
  }, [success, router]);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    execute({ email: email.trim(), password });
  };

  return (
    <form className="space-y-6" onSubmit={handleSubmit}>
      <Input
        label="Admin Email"
        type="email"
        name="email"
        value={email}
        onChange={(event) => setEmail(event.target.value)}
        placeholder="admin@company.com"
        required
        autoComplete="email"
      />

      <Input
        label="Password"
        type="password"
        name="password"
        value={password}
        onChange={(event) => setPassword(event.target.value)}
        placeholder="Enter password"
        required
        autoComplete="current-password"
      />

      {error && (
        <p className="text-sm font-medium text-red-600" role="alert">
          {error}
        </p>
      )}

      <Button
        type="submit"
        fullWidth
        isLoading={isLoading}
        className="bg-gradient-to-r from-slate-800 to-slate-900 hover:from-slate-900 hover:to-black text-white font-bold py-2.5"
      >
        Admin Login
      </Button>

      <p className="text-center text-sm text-gray-600">
        Not an admin?{" "}
        <Link
          href={ROUTES.LOGIN}
          className="text-pink-500 hover:text-pink-600 font-semibold"
        >
          Go to user login
        </Link>
      </p>
    </form>
  );
}
