import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { User, Mail, Lock, UserPlus } from "lucide-react";

import { useAuth } from "../context/AuthContext";

function Signup() {
  const navigate = useNavigate();

  const { signup } = useAuth();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] =
    useState("");

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    if (password.length < 6) {
      setError(
        "Password must be at least 6 characters."
      );
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    const result = signup(
      name,
      email,
      password
    );

    if (!result.success) {
      setError(result.message);
      return;
    }

    setSuccess(
      "Account created successfully! Redirecting to login..."
    );

    setTimeout(() => {
      navigate("/login");
    }, 1200);
  };

  return (
    <main className="min-h-screen flex items-center justify-center bg-gray-50 px-5 py-16">

      <div className="w-full max-w-md">

        {/* Heading */}
        <div className="text-center mb-8">

          <p className="text-sm uppercase tracking-[0.3em] text-gray-500">
            De La Rosa
          </p>

          <h1 className="text-4xl font-bold mt-3">
            Create Account
          </h1>

          <p className="text-gray-500 mt-3">
            Join the De La Rosa community.
          </p>

        </div>

        {/* Card */}
        <div className="bg-white rounded-2xl shadow-sm border p-7">

          <form
            onSubmit={handleSubmit}
            className="space-y-5"
          >

            {/* Error */}
            {error && (
              <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-xl text-sm">
                {error}
              </div>
            )}

            {/* Success */}
            {success && (
              <div className="bg-green-50 border border-green-200 text-green-600 px-4 py-3 rounded-xl text-sm">
                {success}
              </div>
            )}

            {/* Name */}
            <div>

              <label className="block text-sm font-medium mb-2">
                Full Name
              </label>

              <div className="relative">

                <User
                  size={19}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                />

                <input
                  type="text"
                  value={name}
                  onChange={(e) =>
                    setName(e.target.value)
                  }
                  placeholder="Enter your name"
                  required
                  className="w-full border border-gray-300 rounded-xl py-3 pl-11 pr-4 outline-none focus:border-black"
                />

              </div>

            </div>

            {/* Email */}
            <div>

              <label className="block text-sm font-medium mb-2">
                Email Address
              </label>

              <div className="relative">

                <Mail
                  size={19}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                />

                <input
                  type="email"
                  value={email}
                  onChange={(e) =>
                    setEmail(e.target.value)
                  }
                  placeholder="Enter your email"
                  required
                  className="w-full border border-gray-300 rounded-xl py-3 pl-11 pr-4 outline-none focus:border-black"
                />

              </div>

            </div>

            {/* Password */}
            <div>

              <label className="block text-sm font-medium mb-2">
                Password
              </label>

              <div className="relative">

                <Lock
                  size={19}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                />

                <input
                  type="password"
                  value={password}
                  onChange={(e) =>
                    setPassword(e.target.value)
                  }
                  placeholder="Create a password"
                  required
                  className="w-full border border-gray-300 rounded-xl py-3 pl-11 pr-4 outline-none focus:border-black"
                />

              </div>

            </div>

            {/* Confirm Password */}
            <div>

              <label className="block text-sm font-medium mb-2">
                Confirm Password
              </label>

              <div className="relative">

                <Lock
                  size={19}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                />

                <input
                  type="password"
                  value={confirmPassword}
                  onChange={(e) =>
                    setConfirmPassword(e.target.value)
                  }
                  placeholder="Confirm your password"
                  required
                  className="w-full border border-gray-300 rounded-xl py-3 pl-11 pr-4 outline-none focus:border-black"
                />

              </div>

            </div>

            {/* Signup */}
            <button
              type="submit"
              className="w-full bg-black text-white py-4 rounded-full flex items-center justify-center gap-2 hover:bg-gray-800 transition"
            >
              <UserPlus size={18} />
              Create Account
            </button>

          </form>

          {/* Login */}
          <div className="text-center mt-6 text-sm text-gray-500">

            Already have an account?{" "}

            <Link
              to="/login"
              className="text-black font-semibold hover:underline"
            >
              Login
            </Link>

          </div>

        </div>

      </div>

    </main>
  );
}

export default Signup;