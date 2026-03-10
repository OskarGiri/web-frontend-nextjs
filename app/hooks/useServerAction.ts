"use client";

/**
 * Custom hooks for server actions
 * Wraps server actions with useTransition for proper loading/error states
 */

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { getErrorMessage } from "@/lib/api/errors";

export interface ActionState {
  isLoading: boolean;
  error: string | null;
  success: boolean;
}

/**
 * Generic hook for any server action
 */
export function useServerAction<P, R extends { success: boolean; error?: string }>(
  action: (payload: P) => Promise<R>
) {
  const [isPending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const execute = (payload: P) => {
    setError(null);
    setSuccess(false);

    startTransition(async () => {
      try {
        const result = await action(payload);

        if (!result.success) {
          setError(result.error || "An error occurred");
          return;
        }

        setSuccess(true);
      } catch (err) {
        setError(getErrorMessage(err));
      }
    });
  };

  const reset = () => {
    setError(null);
    setSuccess(false);
  };

  return {
    execute,
    isLoading: isPending,
    error,
    success,
    reset,
  };
}

/**
 * Hook for auth actions with redirect
 */
export function useAuthAction<R extends { success: boolean; error?: string }>(
  action: (...args: any[]) => Promise<R>,
  redirectOn?: string
) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);

  const execute = (...args: any[]) => {
    setError(null);

    startTransition(async () => {
      try {
        const result = await action(...args);

        if (!result.success) {
          setError(result.error || "An error occurred");
          return;
        }

        if (redirectOn) {
          router.push(redirectOn);
        }
      } catch (err) {
        setError(getErrorMessage(err));
      }
    });
  };

  const reset = () => setError(null);

  return {
    execute,
    isLoading: isPending,
    error,
    reset,
  };
}

