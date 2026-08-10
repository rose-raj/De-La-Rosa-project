import { useState } from "react";
import { User, Mail, Phone, Save } from "lucide-react";
import Footer from "../components/Footer";

function Profile() {
  // Get previously saved profile
  const savedProfile = JSON.parse(
    localStorage.getItem("deLaRosaProfile") || "{}"
  );

  const [name, setName] = useState(savedProfile.name || "");
  const [email, setEmail] = useState(savedProfile.email || "");
  const [phone, setPhone] = useState(savedProfile.phone || "");

  const [saved, setSaved] = useState(false);

  const handleSave = (e) => {
    e.preventDefault();

    const profileData = {
      name,
      email,
      phone,
    };

    // Save to localStorage
    localStorage.setItem(
      "deLaRosaProfile",
      JSON.stringify(profileData)
    );

    // Show saved message
    setSaved(true);

    // Hide message after 2 seconds
    setTimeout(() => {
      setSaved(false);
    }, 2000);
  };

  return (
    <>
      <main className="max-w-4xl mx-auto px-6 py-16">

        {/* Header */}
        <div className="mb-10">
          <p className="text-sm uppercase tracking-[0.3em] text-gray-500">
            De La Rosa
          </p>

          <h1 className="text-4xl md:text-5xl font-bold mt-2">
            My Profile
          </h1>

          <p className="text-gray-500 mt-3">
            Manage your personal information.
          </p>
        </div>

        {/* Profile Form */}
        <div className="border rounded-2xl p-6 md:p-8">

          <form onSubmit={handleSave} className="space-y-6">

            {/* Name */}
            <div>
              <label className="block font-medium mb-2">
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
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter your name"
                  className="w-full border rounded-xl py-3 pl-11 pr-4 outline-none focus:border-black"
                  required
                />
              </div>
            </div>

            {/* Email */}
            <div>
              <label className="block font-medium mb-2">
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
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  className="w-full border rounded-xl py-3 pl-11 pr-4 outline-none focus:border-black"
                  required
                />
              </div>
            </div>

            {/* Phone */}
            <div>
              <label className="block font-medium mb-2">
                Phone Number
              </label>

              <div className="relative">
                <Phone
                  size={19}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                />

                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="Enter your phone number"
                  className="w-full border rounded-xl py-3 pl-11 pr-4 outline-none focus:border-black"
                />
              </div>
            </div>

            {/* Save Button */}
            <div className="flex items-center gap-4 pt-4">

              <button
                type="submit"
                className="bg-black text-white px-8 py-3 rounded-full flex items-center gap-2 hover:bg-gray-800 transition"
              >
                <Save size={18} />
                Save Changes
              </button>

              {saved && (
                <span className="text-green-600 font-medium">
                  ✓ Profile saved successfully
                </span>
              )}

            </div>

          </form>

        </div>

        {/* Saved Profile Preview */}
        {name && (
          <div className="mt-8 border rounded-2xl p-6">

            <p className="text-sm text-gray-500 uppercase tracking-wider">
              Profile Information
            </p>

            <h2 className="text-2xl font-bold mt-3">
              {name}
            </h2>

            {email && (
              <p className="text-gray-600 mt-2">
                {email}
              </p>
            )}

            {phone && (
              <p className="text-gray-600 mt-1">
                {phone}
              </p>
            )}

          </div>
        )}

      </main>

      <Footer />
    </>
  );
}

export default Profile;