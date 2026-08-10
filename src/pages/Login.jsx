import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Mail, Lock, LogIn } from "lucide-react";

import { useAuth } from "../context/AuthContext";

function Login() {
  const navigate = useNavigate();
  const location = useLocation();

  const { login } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const from =
    location.state?.from?.pathname || "/account";

  const handleSubmit = (e) => {
    e.preventDefault();

    setError("");
    setLoading(true);

    const result = login(email, password);

    if (!result.success) {
      setError(result.message);
      setLoading(false);
      return;
    }

    navigate(from, { replace: true });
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
            Welcome Back
          </h1>

          <p className="text-gray-500 mt-3">
            Login to your De La Rosa account.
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
                  placeholder="Enter your password"
                  required
                  className="w-full border border-gray-300 rounded-xl py-3 pl-11 pr-4 outline-none focus:border-black"
                />

              </div>

            </div>

            {/* Login */}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-black text-white py-4 rounded-full flex items-center justify-center gap-2 hover:bg-gray-800 transition disabled:opacity-50"
            >
              <LogIn size={18} />

              {loading ? "Logging in..." : "Login"}
            </button>

          </form>

          {/* Signup */}
          <div className="text-center mt-6 text-sm text-gray-500">

            Don't have an account?{" "}

            <Link
              to="/signup"
              className="text-black font-semibold hover:underline"
            >
              Create Account
            </Link>

          </div>

        </div>

      </div>

    </main>
  );
}

export default Login;