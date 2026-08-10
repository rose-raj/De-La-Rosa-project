import { Link, useNavigate } from "react-router-dom";
import {
  User,
  Mail,
  Phone,
  MapPin,
  Package,
  Heart,
  LogOut,
} from "lucide-react";

import { useAuth } from "../context/AuthContext";

import Footer from "../components/Footer";

function Account() {
  const navigate = useNavigate();

  const {
    user,
    logout,
  } = useAuth();

  const savedProfile = JSON.parse(
    localStorage.getItem("userProfile") || "{}"
  );

  const location =
    savedProfile.location || "No location added";

  const phone =
    savedProfile.phone || "No phone number added";

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <>
      <main className="min-h-screen bg-gray-50 px-6 py-16">

        <div className="max-w-5xl mx-auto">

          {/* Header */}
          <div className="mb-10">

            <p className="text-sm uppercase tracking-[0.3em] text-gray-500">
              De La Rosa
            </p>

            <h1 className="text-4xl md:text-5xl font-bold mt-2">
              My Account
            </h1>

            <p className="text-gray-500 mt-3">
              Welcome back, {user?.name}.
            </p>

          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

            {/* Profile Card */}
            <div className="md:col-span-2 bg-white rounded-2xl border p-7">

              <div className="flex items-center gap-5">

                <div className="w-20 h-20 rounded-full bg-black text-white flex items-center justify-center text-2xl font-bold">
                  {user?.name
                    ?.charAt(0)
                    ?.toUpperCase()}
                </div>

                <div>

                  <h2 className="text-2xl font-bold">
                    {user?.name}
                  </h2>

                  <p className="text-gray-500 mt-1">
                    {user?.email}
                  </p>

                </div>

              </div>

              <div className="border-t mt-7 pt-7 space-y-5">

                {/* Email */}
                <div className="flex items-center gap-4">

                  <Mail
                    size={20}
                    className="text-gray-500"
                  />

                  <div>
                    <p className="text-sm text-gray-500">
                      Email
                    </p>

                    <p className="font-medium">
                      {user?.email}
                    </p>
                  </div>

                </div>

                {/* Phone */}
                <div className="flex items-center gap-4">

                  <Phone
                    size={20}
                    className="text-gray-500"
                  />

                  <div>
                    <p className="text-sm text-gray-500">
                      Phone
                    </p>

                    <p className="font-medium">
                      {phone}
                    </p>
                  </div>

                </div>

                {/* Location */}
                <div className="flex items-center gap-4">

                  <MapPin
                    size={20}
                    className="text-gray-500"
                  />

                  <div>
                    <p className="text-sm text-gray-500">
                      Location
                    </p>

                    <p className="font-medium">
                      {location}
                    </p>
                  </div>

                </div>

              </div>

              {/* Edit Profile */}
              <Link
                to="/profile"
                className="inline-block mt-7 bg-black text-white px-7 py-3 rounded-full hover:bg-gray-800 transition"
              >
                Edit Profile
              </Link>

            </div>

            {/* Quick Links */}
            <div className="bg-white rounded-2xl border p-7">

              <h2 className="text-xl font-bold mb-5">
                Quick Links
              </h2>

              <div className="space-y-3">

                <Link
                  to="/orders"
                  className="flex items-center gap-3 p-3 rounded-xl hover:bg-gray-100 transition"
                >
                  <Package size={20} />
                  My Orders
                </Link>

                <Link
                  to="/wishlist"
                  className="flex items-center gap-3 p-3 rounded-xl hover:bg-gray-100 transition"
                >
                  <Heart size={20} />
                  My Wishlist
                </Link>

                <Link
                  to="/address"
                  className="flex items-center gap-3 p-3 rounded-xl hover:bg-gray-100 transition"
                >
                  <MapPin size={20} />
                  My Address
                </Link>

              </div>

              {/* Logout */}
              <button
                onClick={handleLogout}
                className="w-full mt-7 border border-red-200 text-red-600 py-3 rounded-full flex items-center justify-center gap-2 hover:bg-red-50 transition"
              >
                <LogOut size={18} />
                Logout
              </button>

            </div>

          </div>

        </div>

      </main>

      <Footer />
    </>
  );
}

export default Account;