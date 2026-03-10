"use client";

import { FormEvent, useState, useEffect, useRef } from "react";
import { Button, Input } from "@/app/ui/components";
import { updateProfileAction, getProfileAction } from "@/src/actions/profile";
import { uploadPhotosAction } from "@/lib/actions/uploadPhotosAction";

interface ProfileFormProps {
  onProfileUpdated?: () => void | Promise<void>;
}

export function ProfileForm({ onProfileUpdated }: ProfileFormProps) {
  const [fullName, setFullName] = useState("");
  const [dob, setDob] = useState("");
  const [gender, setGender] = useState("");
  const [lookingFor, setLookingFor] = useState("");
  const [profilePhoto, setProfilePhoto] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isLoadingProfile, setIsLoadingProfile] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Load current profile data on mount
  useEffect(() => {
    const loadCurrentProfile = async () => {
      setIsLoadingProfile(true);
      try {
        const result = await getProfileAction();
        if (result.success && result.data) {
          setFullName(result.data.fullName || "");
          setDob(result.data.dob || "");
          setGender(result.data.gender || "");
          setLookingFor(result.data.lookingFor || "");
          setProfilePhoto(result.data.photos?.[0] || null);
        }
      } catch (err) {
        console.error("Failed to load profile:", err);
      } finally {
        setIsLoadingProfile(false);
      }
    };

    loadCurrentProfile();
  }, []);

  const handlePhotoClick = () => {
    fileInputRef.current?.click();
  };

  const handlePhotoUpload = async (
    event: React.ChangeEvent<HTMLInputElement>,
  ) => {
    const file = event.target.files?.[0];
    if (!file) return;

    setIsLoading(true);
    setError(null);

    try {
      const formDataToSend = new FormData();
      formDataToSend.append("photo", file);

      const result = await uploadPhotosAction(formDataToSend);

      if (!result.success) {
        setError(result.error || "Failed to upload photo");
        return;
      }

      setProfilePhoto(result.photos?.[0] || null);
      setSuccessMessage("Profile photo updated successfully");
      if (onProfileUpdated) {
        await onProfileUpdated();
      }
    } catch (err) {
      const errorMsg =
        err instanceof Error ? err.message : "Failed to upload photo";
      console.error("Photo upload error:", errorMsg, err);
      setError(errorMsg);
    } finally {
      setIsLoading(false);
      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsLoading(true);
    setError(null);
    setSuccessMessage(null);

    const result = await updateProfileAction({
      fullName: fullName || undefined,
      dob: dob || undefined,
      gender: gender || undefined,
      lookingFor: lookingFor || undefined,
    });

    if (!result.success) {
      setError(result.error || "Failed to update profile");
      setIsLoading(false);
      return;
    }

    setSuccessMessage("Profile updated successfully");
    if (onProfileUpdated) {
      await onProfileUpdated();
    }
    setIsLoading(false);
  };

  if (isLoadingProfile) {
    return (
      <div className="flex items-center justify-center py-8">
        <div className="inline-block">
          <div className="w-8 h-8 border-3 border-pink-200 border-t-pink-500 rounded-full animate-spin mx-auto mb-2" />
          <p className="text-gray-600 text-sm">Loading profile...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Profile Photo Section */}
      <div className="flex flex-col items-center">
        <div className="relative group mb-4">
          <button
            type="button"
            onClick={handlePhotoClick}
            disabled={isLoading}
            className="relative w-24 h-24 rounded-full overflow-hidden border-3 border-pink-200 hover:border-pink-400 transition-colors shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {profilePhoto ? (
              <img
                src={profilePhoto}
                alt="Profile photo"
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full bg-gradient-to-br from-pink-100 to-pink-50 flex items-center justify-center text-3xl">
                📷
              </div>
            )}
          </button>
          {/* Camera icon overlay */}
          <div className="absolute inset-0 pointer-events-none bg-black/0 group-hover:bg-black/30 rounded-full transition-all flex items-center justify-center">
            <span className="text-white opacity-0 group-hover:opacity-100 transition-opacity text-sm font-medium">
              Change
            </span>
          </div>
        </div>
        <p className="text-sm text-gray-600">Click to change profile photo</p>
      </div>

      {/* Hidden file input */}
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={handlePhotoUpload}
        className="hidden"
        disabled={isLoading}
        aria-label="Upload profile photo"
      />

      {/* Form Section */}
      <form onSubmit={handleSubmit} className="space-y-4">
        <Input
          label="Full Name"
          value={fullName}
          onChange={(event) => setFullName(event.target.value)}
          placeholder="Your full name"
        />

        <Input
          label="Date of Birth"
          type="date"
          value={dob}
          onChange={(event) => setDob(event.target.value)}
        />

        <Input
          label="Gender"
          value={gender}
          onChange={(event) => setGender(event.target.value)}
          placeholder="male / female / other"
        />

        <Input
          label="Looking For"
          value={lookingFor}
          onChange={(event) => setLookingFor(event.target.value)}
          placeholder="male / female / everyone"
        />

        {error && <p className="text-sm font-medium text-red-600">{error}</p>}
        {successMessage && (
          <p className="text-sm font-medium text-green-600">{successMessage}</p>
        )}

        <Button type="submit" isLoading={isLoading}>
          Save Changes
        </Button>
      </form>
    </div>
  );
}
