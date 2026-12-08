"use client";
import { useEffect, useState } from "react";
import { Skeleton } from "@mui/material";
import { User, Mail, Phone, Shield, Edit2, Save, X } from "lucide-react";
import userService from "@/api/userService";
import { useParams } from "next/navigation";

export default function ProfilePage() {
  const params = useParams();
  const userId = params?.id;

  const [profileUser, setProfileUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    phone_number: "",
  });
  const [updateMessage, setUpdateMessage] = useState("");
  const [updateError, setUpdateError] = useState("");

  useEffect(() => {
    if (!userId) return;

    const fetchUserProfile = async () => {
      try {
        const data = await userService.getUserById(userId);
        const user = data.user || data;
        setProfileUser(user);
        setFormData({
          username: user.username || "",
          email: user.email || "",
          phone_number: user.phone_number || "",
        });
      } catch (err) {
        console.log("Error fetching user profile:", err);
        setError("Failed to load user data or user does not exist.");
      } finally {
        setLoading(false);
      }
    };

    fetchUserProfile();
  }, [userId]);

  const handleUpdateSubmit = async (e) => {
    e.preventDefault();
    setUpdateError("");
    setUpdateMessage("");

    try {
      const response = await userService.UpdateUser(userId, formData);
      const updatedUser = response.user || response;
      setProfileUser(updatedUser);
      setUpdateMessage("Profile updated successfully!");
      setIsEditing(false);
    } catch (err) {
      console.log("Error updating profile:", err);
      setUpdateError(err.message || "Failed to update profile.");
    }
  };

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-12 max-w-2xl">
        <div className="bg-white shadow-md rounded-2xl p-8 border border-gray-100">
          <Skeleton
            variant="circular"
            width={80}
            height={80}
            className="mb-4"
          />
          <Skeleton variant="text" height={40} width="60%" className="mb-2" />
          <Skeleton variant="text" height={30} width="40%" className="mb-6" />
          <div className="space-y-3">
            <Skeleton
              variant="rectangular"
              height={45}
              className="rounded-lg"
            />
            <Skeleton
              variant="rectangular"
              height={45}
              className="rounded-lg"
            />
          </div>
        </div>
      </div>
    );
  }

  if (error || !profileUser) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <div className="bg-red-50 text-red-600 p-6 rounded-xl max-w-md mx-auto shadow-sm border border-red-100">
          <h2 className="text-xl font-bold mb-2">Oops!</h2>
          <p>{error || "User data could not be found."}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-12 max-w-3xl">
      <div className="bg-white shadow-[0px_0px_5px_2px] shadow-gray-500 rounded-2xl p-6 md:p-8">
        {updateMessage && (
          <div className="mb-4 p-3 bg-green-50 border border-green-200 text-green-700 rounded-xl text-sm font-medium">
            {updateMessage}
          </div>
        )}
        {updateError && (
          <div className="mb-4 p-3 bg-red-50 border border-red-200 text-red-700 rounded-xl text-sm font-medium">
            {updateError}
          </div>
        )}

        <div className="flex flex-col sm:flex-row gap-5 items-center justify-between pb-6 mb-6 border-b border-gray-100">
          <div className="flex flex-col sm:flex-row items-center gap-4 bg-gradient-to-r from-yellow-100/10 to-orange-500/70 p-3 rounded-md">
            <div className="text-black p-4 rounded-full">
              <User className="sm:w-10 sm:h-10 w-6 w-6" />
            </div>
            <div className="flex flex-row sm:flex-col items-center gap-4">
              <h1 className="sm:text-2xl text-md font-bold text-gray-800">
                {profileUser.username || "Store User"}
              </h1>
              <span className="inline-block text-black text-md px-2.5 py-1 rounded-full font-bold capitalize mt-1">
                {profileUser.role || "user"}
              </span>
            </div>
          </div>

          <button
            onClick={() => setIsEditing(!isEditing)}
            className="flex items-center gap-2 bg-gradient-to-r from-yellow-100/10 to-orange-500/70 text-black px-4 py-2 rounded-xl sm:text-lg text-xs font-bold transition shadow-sm"
          >
            {isEditing ? (
              <div className="flex items-center gap-3">
                <X className="w-4 h-4" /> Cancel
              </div>
            ) : (
              <div className="flex items-center gap-3">
                <Edit2 className="w-4 h-4" /> Edit Profile
              </div>
            )}
          </button>
        </div>

        {!isEditing ? (
          <div className="space-y-4">
            <div className="flex items-center gap-3 bg-gradient-to-r from-yellow-100/10 to-orange-500/70 p-4 rounded-xl">
              <Mail className="w-8 h-8 bg-[#ff8716]/30 rounded-full px-2 text-[#ff8716] shrink-0" />
              <div>
                <span className="block sm:text-sm text-xs text-[#ff8716] font-bold">
                  Email Address:
                </span>
                <span className="font-bold sm:text-md text-[12px] text-gray-700 text-center">
                  {profileUser.email}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-3 bg-gradient-to-r from-yellow-100/10 to-orange-500/70 p-4 rounded-xl">
              <Phone className="w-8 h-8 bg-[#ff8716]/30 rounded-full px-2 text-[#ff8716] shrink-0" />
              <div>
                <span className="block sm:text-sm text-xs text-[#ff8716] font-bold">
                  Phone Number:
                </span>
                <span className="font-bold sm:text-md text-[12px] text-gray-700">
                  {profileUser.phone_number || "N/A"}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-3 bg-gradient-to-r from-yellow-100/10 to-orange-500/70 p-4 rounded-xl">
              <Shield className="w-8 h-8 bg-[#ff8716]/30 rounded-full px-2 text-[#ff8716] shrink-0" />
              <div>
                <span className="block sm:text-sm text-xs text-[#ff8716] font-bold">
                  Create Date:
                </span>
                <span className="font-bold sm:text-md text-[12px] text-gray-700">
                  {new Date(profileUser.created_at)
                    .toLocaleString()
                    .replace(",", " ,")}
                </span>
              </div>
            </div>
          </div>
        ) : (
          <form onSubmit={handleUpdateSubmit} className="space-y-4">
            <div>
              <label className="block text-sm text-[#ff8716] font-bold mb-1">
                Username:
              </label>
              <input
                type="text"
                value={formData.username}
                onChange={(e) =>
                  setFormData({ ...formData, username: e.target.value })
                }
                className="w-full p-3 bg-gray-50 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#ff8716] text-gray-800 font-semibold"
                required
              />
            </div>

            <div>
              <label className="block text-sm text-[#ff8716] font-bold mb-1">
                Email Address:
              </label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) =>
                  setFormData({ ...formData, email: e.target.value })
                }
                className="w-full p-3 bg-gray-50 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#ff8716] text-gray-800 font-semibold"
                required
              />
            </div>

            <div>
              <label className="block text-sm text-[#ff8716] font-bold mb-1">
                Phone Number:
              </label>
              <input
                type="text"
                value={formData.phone_number}
                onChange={(e) =>
                  setFormData({ ...formData, phone_number: e.target.value })
                }
                className="w-full p-3 bg-gray-50 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#ff8716] text-gray-800 font-semibold"
              />
            </div>

            <div className="flex justify-end gap-3 pt-4">
              <button
                type="submit"
                className="flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white px-6 py-2.5 rounded-xl font-bold transition shadow-sm"
              >
                <Save className="w-4 h-4" /> Save Changes
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
