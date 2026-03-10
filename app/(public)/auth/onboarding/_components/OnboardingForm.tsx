"use client";

import { useState, useRef } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/app/ui/components";
import { completeProfileAction } from "@/lib/actions/completeProfileAction";
import { uploadPhotosAction } from "@/lib/actions/uploadPhotosAction";
import { ChevronLeft } from "lucide-react";

type Step = "name" | "birthday" | "gender" | "photos" | "looking-for";

interface FormData {
  fullName: string;
  dob: string; // YYYY-MM-DD
  gender: string;
  lookingFor: string;
  photos: string[];
}

const MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

export function OnboardingForm() {
  const router = useRouter();
  const [currentStep, setCurrentStep] = useState<Step>("name");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [formData, setFormData] = useState<FormData>({
    fullName: "",
    dob: "2000-01-01",
    gender: "",
    lookingFor: "",
    photos: [],
  });

  const steps: Step[] = ["name", "birthday", "gender", "photos", "looking-for"];
  const currentStepIndex = steps.indexOf(currentStep);

  const handleNext = async () => {
    setError(null);

    // Validate current step
    if (currentStep === "name" && !formData.fullName.trim()) {
      setError("Please enter your name");
      return;
    }
    if (currentStep === "birthday") {
      const [year, month, day] = formData.dob.split("-");
      if (
        !year ||
        !month ||
        !day ||
        year === "0" ||
        month === "0" ||
        day === "0"
      ) {
        setError("Please select your complete birthday");
        return;
      }
    }
    if (currentStep === "gender" && !formData.gender) {
      setError("Please select your gender");
      return;
    }
    if (currentStep === "photos" && formData.photos.length === 0) {
      setError("Please upload at least one photo");
      return;
    }
    if (currentStep === "looking-for" && !formData.lookingFor) {
      setError("Please select who you're interested in");
      return;
    }

    // Move to next step or submit
    const nextStepIndex = currentStepIndex + 1;
    if (nextStepIndex < steps.length) {
      setCurrentStep(steps[nextStepIndex]);
    } else {
      // Submit form
      await submitForm();
    }
  };

  const handleBack = () => {
    if (currentStepIndex > 0) {
      setCurrentStep(steps[currentStepIndex - 1]);
    }
  };

  const submitForm = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const profileData = {
        fullName: formData.fullName,
        dob: formData.dob,
        gender: formData.gender,
        lookingFor: formData.lookingFor,
      };

      console.log("[OnboardingForm] === SUBMIT FORM START ===");
      console.log("[OnboardingForm] Profile data to submit:", profileData);
      console.log("[OnboardingForm] Photos count:", formData.photos.length);

      // Update profile
      const result = await completeProfileAction(profileData);

      console.log("[OnboardingForm] Profile update result:", result);

      if (!result.success) {
        const errorMsg = result.error || "Failed to save profile";
        console.error("[OnboardingForm] ❌ Profile update FAILED:", errorMsg);
        console.error("[OnboardingForm] Full error result:", result);
        setError(errorMsg);
        return;
      }

      console.log("[OnboardingForm] ✅ Profile updated successfully");
      console.log("[OnboardingForm] Updated user:", result.user);

      // Redirect to feed
      console.log("[OnboardingForm] 🚀 Navigating to /feed...");
      router.push("/feed");
      console.log("[OnboardingForm] === SUBMIT FORM SUCCESS ===");
    } catch (err) {
      const errorMsg =
        err instanceof Error ? err.message : "Failed to complete profile";
      console.error("[OnboardingForm] ❌ Submit error (exception):", errorMsg);
      console.error("[OnboardingForm] Full error object:", err);
      setError(errorMsg);
    } finally {
      setIsLoading(false);
    }
  };

  const handlePhotoUpload = async (
    event: React.ChangeEvent<HTMLInputElement>,
  ) => {
    const file = event.target.files?.[0];
    if (!file) {
      console.log("[OnboardingForm] No file selected");
      return;
    }

    console.log("[OnboardingForm] Photo upload started:", {
      fileName: file.name,
      fileType: file.type,
      fileSize: file.size,
    });

    setIsLoading(true);
    setError(null);

    try {
      const formDataToSend = new FormData();
      formDataToSend.append("photo", file);

      console.log("[OnboardingForm] Uploading FormData...");
      const result = await uploadPhotosAction(formDataToSend);

      console.log("[OnboardingForm] Upload result:", result);

      if (!result.success) {
        setError(result.error || "Failed to upload photo");
        return;
      }

      console.log(
        "[OnboardingForm] Photos uploaded successfully:",
        result.photos,
      );
      setFormData((prev) => ({
        ...prev,
        photos: result.photos || [],
      }));
      setError(null);
    } catch (err) {
      const errorMsg =
        err instanceof Error ? err.message : "Failed to upload photo";
      console.error("[OnboardingForm] Photo upload error:", errorMsg, err);
      setError(errorMsg);
    } finally {
      setIsLoading(false);
      // Reset file input
      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
    }
  };

  const handleDateChange = (field: "day" | "month" | "year", value: string) => {
    const [year, month, day] = formData.dob.split("-");
    let newDob = formData.dob;

    if (field === "day") {
      newDob = `${year}-${month}-${value.padStart(2, "0")}`;
    } else if (field === "month") {
      newDob = `${year}-${value.padStart(2, "0")}-${day}`;
    } else if (field === "year") {
      newDob = `${value}-${month}-${day}`;
    }

    setFormData((prev) => ({
      ...prev,
      dob: newDob,
    }));
  };

  return (
    <div className="w-full max-w-md">
      <div className="bg-white rounded-3xl shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="relative p-6 flex items-center justify-center min-h-20">
          <button
            onClick={handleBack}
            disabled={currentStepIndex === 0}
            aria-label="Go back to previous step"
            className="absolute left-6 p-2 text-gray-600 hover:text-gray-900 disabled:text-gray-300 transition-colors"
          >
            <ChevronLeft size={24} />
          </button>
          <h1 className="text-2xl font-bold text-gray-900">meet me</h1>
        </div>

        {/* Content */}
        <div className="px-6 py-8 min-h-96">
          {/* Step 1: Name */}
          {currentStep === "name" && (
            <div className="space-y-6">
              <div className="text-center mb-8">
                <div className="text-5xl mb-4">👋</div>
                <h2 className="text-2xl font-bold text-gray-900">
                  What is your first name?
                </h2>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Your name
                </label>
                <input
                  type="text"
                  value={formData.fullName}
                  onChange={(e) =>
                    setFormData((prev) => ({
                      ...prev,
                      fullName: e.target.value,
                    }))
                  }
                  placeholder="e.g., John"
                  maxLength={20}
                  className="w-full px-4 py-3 bg-gray-100 rounded-xl border-0 text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500"
                />
                <p className="text-xs text-gray-500 mt-2">
                  {formData.fullName.length}/20
                </p>
              </div>

              {formData.fullName && (
                <p className="text-sm text-gray-600 text-center">
                  Cool name 👏
                </p>
              )}

              {error && (
                <div className="p-3 bg-red-50 border border-red-200 rounded-xl text-red-700 text-sm">
                  {error}
                </div>
              )}
            </div>
          )}

          {/* Step 2: Birthday */}
          {currentStep === "birthday" && (
            <div className="space-y-6">
              <div className="text-center mb-8">
                <div className="text-5xl mb-4">🎂</div>
                <h2 className="text-2xl font-bold text-gray-900">
                  When is your birthday?
                </h2>
              </div>

              <div className="grid grid-cols-3 gap-3">
                {/* Day */}
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-2">
                    Day
                  </label>
                  <select
                    value={formData.dob.split("-")[2]}
                    onChange={(e) => handleDateChange("day", e.target.value)}
                    aria-label="Day of birth"
                    className="w-full px-3 py-3 bg-gray-100 rounded-xl border-0 text-gray-900 focus:outline-none focus:ring-2 focus:ring-purple-500"
                  >
                    {Array.from({ length: 31 }, (_, i) => i + 1).map((day) => (
                      <option key={day} value={String(day).padStart(2, "0")}>
                        {String(day).padStart(2, "0")}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Month */}
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-2">
                    Month
                  </label>
                  <select
                    value={MONTHS[parseInt(formData.dob.split("-")[1]) - 1]}
                    onChange={(e) => {
                      const monthIndex = MONTHS.indexOf(e.target.value) + 1;
                      handleDateChange("month", String(monthIndex));
                    }}
                    aria-label="Month of birth"
                    className="w-full px-3 py-3 bg-gray-100 rounded-xl border-0 text-gray-900 focus:outline-none focus:ring-2 focus:ring-purple-500"
                  >
                    {MONTHS.map((month) => (
                      <option key={month} value={month}>
                        {month}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Year */}
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-2">
                    Year
                  </label>
                  <select
                    value={formData.dob.split("-")[0]}
                    onChange={(e) => handleDateChange("year", e.target.value)}
                    aria-label="Year of birth"
                    className="w-full px-3 py-3 bg-gray-100 rounded-xl border-0 text-gray-900 focus:outline-none focus:ring-2 focus:ring-purple-500"
                  >
                    {Array.from(
                      { length: 80 },
                      (_, i) => new Date().getFullYear() - i,
                    ).map((year) => (
                      <option key={year} value={year}>
                        {year}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <p className="text-xs text-gray-500 text-center">
                So, when is the party? 🎉
              </p>

              {error && (
                <div className="p-3 bg-red-50 border border-red-200 rounded-xl text-red-700 text-sm">
                  {error}
                </div>
              )}
            </div>
          )}

          {/* Step 3: Gender */}
          {currentStep === "gender" && (
            <div className="space-y-6">
              <div className="text-center mb-8">
                <div className="text-5xl mb-4">⚧️</div>
                <h2 className="text-2xl font-bold text-gray-900">My gender:</h2>
              </div>

              <div className="space-y-3">
                {["female", "male", "nonbinary"].map((option) => (
                  <button
                    key={option}
                    onClick={() =>
                      setFormData((prev) => ({
                        ...prev,
                        gender: option,
                      }))
                    }
                    className={`w-full px-4 py-3 rounded-xl font-medium transition-all ${
                      formData.gender === option
                        ? "bg-purple-600 text-white"
                        : "bg-gray-100 text-gray-900 hover:bg-gray-200"
                    }`}
                  >
                    {option.charAt(0).toUpperCase() + option.slice(1)}
                  </button>
                ))}
              </div>

              <p className="text-xs text-gray-500 text-center">
                By making a selection, you agree that we may use this
                information to suggest profiles that match your interests. Your
                consent also applies to changes you make in the app. You can
                withdraw your consent at any time, but this does not affect the
                lawfulness of the processing that has taken place up to that
                point.
              </p>

              {error && (
                <div className="p-3 bg-red-50 border border-red-200 rounded-xl text-red-700 text-sm">
                  {error}
                </div>
              )}
            </div>
          )}

          {/* Step 4: Photos */}
          {currentStep === "photos" && (
            <div className="space-y-6">
              <div className="text-center mb-8">
                <div className="text-5xl mb-4">📸</div>
                <h2 className="text-2xl font-bold text-gray-900">
                  Upload at least 1 photo of yourself
                </h2>
              </div>

              <div className="space-y-4">
                {/* Photo placeholder */}
                <div className="bg-gray-100 rounded-2xl p-6 min-h-48 flex items-center justify-center">
                  {formData.photos.length > 0 ? (
                    <div className="w-full">
                      <div className="relative">
                        <img
                          src={formData.photos[0]}
                          alt="Profile"
                          className="w-full h-48 object-cover rounded-xl"
                        />
                        <button
                          onClick={() => fileInputRef.current?.click()}
                          className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 hover:opacity-100 transition-opacity rounded-xl"
                        >
                          <span className="text-white font-medium">
                            Replace
                          </span>
                        </button>
                      </div>
                    </div>
                  ) : (
                    <button
                      onClick={() => fileInputRef.current?.click()}
                      className="flex flex-col items-center gap-2 text-center"
                    >
                      <div className="text-4xl">+</div>
                      <span className="font-medium text-gray-700">
                        Add photo
                      </span>
                    </button>
                  )}
                </div>

                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handlePhotoUpload}
                  aria-label="Upload profile photo"
                  className="hidden"
                  disabled={isLoading}
                />

                {formData.photos.length > 0 && (
                  <div className="text-center">
                    <p className="text-sm text-gray-600">
                      {formData.photos.length} photo
                      {formData.photos.length !== 1 ? "s" : ""} uploaded
                    </p>
                  </div>
                )}
              </div>

              {error && (
                <div className="p-3 bg-red-50 border border-red-200 rounded-xl text-red-700 text-sm">
                  {error}
                </div>
              )}
            </div>
          )}

          {/* Step 5: Looking For */}
          {currentStep === "looking-for" && (
            <div className="space-y-6">
              <div className="text-center mb-8">
                <div className="text-5xl mb-4">❤️</div>
                <h2 className="text-2xl font-bold text-gray-900">
                  I'm interested in:
                </h2>
              </div>

              <div className="space-y-3">
                {[
                  { label: "Women", value: "female" },
                  { label: "Men", value: "male" },
                  { label: "Non-binary", value: "nonbinary" },
                ].map((option) => (
                  <button
                    key={option.value}
                    onClick={() =>
                      setFormData((prev) => ({
                        ...prev,
                        lookingFor: option.value,
                      }))
                    }
                    className={`w-full px-4 py-3 rounded-xl font-medium transition-all ${
                      formData.lookingFor === option.value
                        ? "bg-purple-600 text-white"
                        : "bg-gray-100 text-gray-900 hover:bg-gray-200"
                    }`}
                  >
                    {option.label}
                  </button>
                ))}
              </div>

              <p className="text-xs text-gray-500 text-center">
                By making a selection, you consent to us using this information
                to suggest profiles that match your interests. Your consent also
                applies to changes you make within the app. You may withdraw
                your consent at any time, but please note that any processing
                until you withdraw your consent will remain lawful.
              </p>

              {error && (
                <div className="p-3 bg-red-50 border border-red-200 rounded-xl text-red-700 text-sm">
                  {error}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Footer Buttons */}
        <div className="px-6 py-6 space-y-3 border-t border-gray-100">
          <Button
            onClick={handleNext}
            disabled={isLoading}
            isLoading={isLoading}
            className="w-full rounded-full py-3 font-semibold"
            variant="primary"
          >
            {currentStepIndex === steps.length - 1 ? "Finish" : "Next"}
          </Button>

          {currentStepIndex > 0 && (
            <button
              onClick={handleBack}
              disabled={isLoading}
              className="w-full py-3 text-gray-700 font-semibold hover:text-gray-900 transition-colors disabled:text-gray-400"
            >
              Back
            </button>
          )}
        </div>
      </div>

      {/* Progress indicator */}
      <div className="mt-6 flex gap-2 justify-center">
        {steps.map((step, index) => (
          <div
            key={step}
            className={`h-2 rounded-full transition-all ${
              index <= currentStepIndex ? "bg-white w-6" : "bg-white/40 w-2"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
