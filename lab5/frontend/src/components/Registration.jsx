import { useActionState, useEffect, useState } from "react";
import SubmitButton from "../components/SubmitButton";

const initialState = {
  success: false,
  message: "",
  errors: {},
};

const initialFormData = {
  fullName: "",
  email: "",
  phone: "",
  password: "",
  confirmPassword: "",
  terms: false,
};

// Form Action
const registerUser = async (previousState, formData) => {
  const fullName = formData.get("fullName")?.toString().trim() || "";
  const email = formData.get("email")?.toString().trim() || "";
  const phone = formData.get("phone")?.toString().trim() || "";
  const password = formData.get("password")?.toString() || "";
  const confirmPassword = formData.get("confirmPassword")?.toString() || "";
  const terms = formData.get("terms") === "on";

  const errors = {};

  // Full Name validation
  if (fullName.length < 3) {
    errors.fullName = "Name must contain at least 3 characters";
  }

  // Email validation
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!emailRegex.test(email)) {
    errors.email = "Please enter a valid email address";
  }

  // Phone validation
  if (!/^\d{10}$/.test(phone)) {
    errors.phone = "Phone number must contain exactly 10 digits";
  }

  // Password validation
  if (password.length < 8) {
    errors.password = "Password must contain at least 8 characters";
  }

  // Confirm Password validation
  if (password !== confirmPassword) {
    errors.confirmPassword = "Passwords do not match";
  }

  // Terms validation
  if (!terms) {
    errors.terms = "Please accept the terms and conditions";
  }

  // Return validation errors
  if (Object.keys(errors).length > 0) {
    return {
      success: false,
      message: "Please correct the errors below.",
      errors,
    };
  }

  // Simulate backend registration API
  await new Promise((resolve) => setTimeout(resolve, 2000));

  // Successful registration response
  return {
    success: true,
    message: `Welcome ${fullName}! Your registration was successful.`,
    errors: {},
  };
};

const Registration = () => {
  // Controlled form fields to preserve values
  const [formData, setFormData] = useState(initialFormData);

  // React 19 useActionState
  const [state, formAction, isPending] = useActionState(
    registerUser,
    initialState,
  );

  // Handle input changes
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  // Clear fields after successful registration
  useEffect(() => {
    if (state.success) {
      setFormData(initialFormData);
    }
  }, [state]);

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center px-4 py-10">
      <div className="w-full max-w-lg rounded-xl bg-white p-8 shadow-lg">
        <h1 className="mb-2 text-center text-3xl font-bold text-gray-800">
          Create Account
        </h1>

        <p className="mb-7 text-center text-gray-500">
          Register to get started
        </p>

        {/* Success / Error Message */}
        {state.message && (
          <div
            className={`mb-5 rounded-lg p-3 text-sm ${
              state.success
                ? "bg-green-100 text-green-700"
                : "bg-red-100 text-red-700"
            }`}
          >
            {state.message}
          </div>
        )}

        <form action={formAction} className="space-y-4">
          {/* Full Name */}
          <div>
            <label className="text-left mb-1 block text-sm font-medium text-gray-700">
              Full Name
            </label>

            <input
              type="text"
              name="fullName"
              value={formData.fullName}
              onChange={handleChange}
              placeholder="Enter your full name"
              className="w-full rounded-lg border border-gray-300 px-4 py-2.5 outline-none focus:border-blue-500"
            />

            {state.errors.fullName && (
              <p className="mt-1 text-sm text-red-500">
                {state.errors.fullName}
              </p>
            )}
          </div>

          {/* Email */}
          <div>
            <label className="text-left mb-1 block text-sm font-medium text-gray-700">
              Email Address
            </label>

            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter your email"
              className="w-full rounded-lg border border-gray-300 px-4 py-2.5 outline-none focus:border-blue-500"
            />

            {state.errors.email && (
              <p className="mt-1 text-sm text-red-500">{state.errors.email}</p>
            )}
          </div>

          {/* Phone */}
          <div>
            <label className="text-left mb-1 block text-sm font-medium text-gray-700">
              Phone Number
            </label>

            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              placeholder="10 digit phone number"
              className="w-full rounded-lg border border-gray-300 px-4 py-2.5 outline-none focus:border-blue-500"
            />

            {state.errors.phone && (
              <p className="mt-1 text-sm text-red-500">{state.errors.phone}</p>
            )}
          </div>

          {/* Password */}
          <div>
            <label className="text-left mb-1 block text-sm font-medium text-gray-700">
              Password
            </label>

            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Minimum 8 characters"
              className="w-full rounded-lg border border-gray-300 px-4 py-2.5 outline-none focus:border-blue-500"
            />

            {state.errors.password && (
              <p className="mt-1 text-sm text-red-500">
                {state.errors.password}
              </p>
            )}
          </div>

          {/* Confirm Password */}
          <div>
            <label className="text-left mb-1 block text-sm font-medium text-gray-700">
              Confirm Password
            </label>

            <input
              type="password"
              name="confirmPassword"
              value={formData.confirmPassword}
              onChange={handleChange}
              placeholder="Re-enter your password"
              className="w-full rounded-lg border border-gray-300 px-4 py-2.5 outline-none focus:border-blue-500"
            />

            {state.errors.confirmPassword && (
              <p className="mt-1 text-sm text-red-500">
                {state.errors.confirmPassword}
              </p>
            )}
          </div>

          {/* Terms and Conditions */}
          <div>
            <label className="flex items-center gap-2 text-sm text-gray-600">
              <input
                type="checkbox"
                name="terms"
                checked={formData.terms}
                onChange={handleChange}
                className="h-4 w-4"
              />
              I accept the Terms and Conditions
            </label>

            {state.errors.terms && (
              <p className="mt-1 text-sm text-red-500">{state.errors.terms}</p>
            )}
          </div>

          {/* Submit Button */}
          <SubmitButton />
        </form>
      </div>
    </div>
  );
};

export default Registration;
