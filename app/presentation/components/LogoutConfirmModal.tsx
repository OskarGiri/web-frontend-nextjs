"use client";

/**
 * Logout Confirmation Modal Component
 */

import { Modal } from "@/app/ui/components";
import { Button } from "@/app/ui/components";
import { ReactNode } from "react";

interface LogoutConfirmModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  isLoading?: boolean;
}

export function LogoutConfirmModal({
  isOpen,
  onClose,
  onConfirm,
  isLoading = false,
}: LogoutConfirmModalProps) {
  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Log out?">
      <div className="space-y-6">
        <p className="text-gray-600">
          Are you sure you want to log out of Blink?
        </p>

        <div className="flex gap-3 justify-end">
          <Button
            variant="outline"
            onClick={onClose}
            disabled={isLoading}
            className="rounded-lg"
          >
            Cancel
          </Button>
          <Button
            variant="primary"
            onClick={onConfirm}
            disabled={isLoading}
            className="bg-red-600 hover:bg-red-700 rounded-lg"
          >
            {isLoading ? "Logging out..." : "Log out"}
          </Button>
        </div>
      </div>
    </Modal>
  );
}
