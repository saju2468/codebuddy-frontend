import { useState } from "react";
import axios from "axios";
import { Upload, User } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { BASE_URL } from "@/utils/constants";
import { addUser } from "@/utils/userSlice";
import UserCard from "@/components/userCard";

const inputClassName =
  "w-full rounded-lg border border-zinc-800 bg-zinc-900/80 px-3.5 py-2.5 text-sm text-zinc-100 shadow-xs transition outline-none placeholder:text-zinc-500 focus:border-red-500 focus:ring-3 focus:ring-red-500/20";

const EditProfileForm = ({ user }) => {
  const dispatch = useDispatch();
  const [firstName, setFirstName] = useState(user?.firstName || "");
  const [lastName, setLastName] = useState(user?.lastName || "");
  const [profileImage, setProfileImage] = useState(user?.photoURL || "");
  const [age, setAge] = useState(user?.age ?? "");
  const [gender, setGender] = useState(user?.gender || "");
  const [about, setAbout] = useState(user?.about || "");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [saving, setSaving] = useState(false);

  const handleImageChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setError("");
    setSuccess("");
    const reader = new FileReader();
    reader.onloadend = () => {
      if (typeof reader.result === "string") {
        setProfileImage(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    setSaving(true);

    try {
      const parsedAge =
        age !== "" && !Number.isNaN(Number(age)) ? Number(age) : age;

      const res = await axios.patch(
        BASE_URL + "/profile/edit",
        {
          firstName,
          lastName,
          photoURL: profileImage,
          age: parsedAge,
          gender,
          about,
        },
        { withCredentials: true },
      );

      dispatch(addUser(res.data?.data ?? res.data));
      setSuccess("Profile updated successfully.");
    } catch (err) {
      const message =
        err.response?.data?.message ||
        err.response?.data?.error ||
        (typeof err.response?.data === "string" ? err.response.data : null) ||
        err.message ||
        "Failed to save profile";
      setError(message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="mx-auto grid max-w-5xl grid-cols-1 items-start gap-8 lg:grid-cols-12">
      <div className="profile_edit rounded-2xl border border-red-500/20 bg-zinc-950/90 p-6 shadow-[0_0_40px_-15px_rgba(220,38,38,0.25)] sm:p-8 lg:col-span-7">
        <div className="mb-6 border-b border-zinc-800/80 pb-4">
          <p className="text-xs font-semibold uppercase tracking-widest text-red-500">
            Settings
          </p>
          <h1 className="text-2xl font-bold tracking-tight text-zinc-50">
            Edit Profile
          </h1>
          <p className="mt-1 text-sm text-zinc-400">
            Update your profile details and photo.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="grid grid-cols-1 gap-5 sm:grid-cols-2"
        >
          <div className="input_field col-span-full flex items-center gap-5 rounded-xl border border-zinc-800 bg-zinc-900/60 p-4">
            <div className="image_box flex size-24 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-red-500/30 bg-zinc-900 shadow-xs">
              {profileImage ? (
                <img
                  src={profileImage}
                  alt="Profile preview"
                  onError={() =>
                    setError(
                      "Unable to preview this image. Please choose a PNG, JPG, or WEBP file.",
                    )
                  }
                  className="h-full w-full object-cover"
                />
              ) : (
                <User className="size-10 text-zinc-600" />
              )}
            </div>

            <div className="space-y-2">
              <label
                htmlFor="profileImage"
                className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-red-500/30 bg-red-600/15 px-4 py-2 text-sm font-medium text-red-400 shadow-xs transition hover:border-red-500/60 hover:bg-red-600/25 hover:text-red-300"
              >
                <Upload className="size-4" />
                <span>{profileImage ? "Change photo" : "Upload photo"}</span>
              </label>
              <input
                id="profileImage"
                type="file"
                accept="image/png,image/jpeg,image/webp,image/gif"
                onChange={handleImageChange}
                className="sr-only"
              />
              <p className="text-xs text-zinc-500">
                PNG, JPG, or WEBP. Square image works best.
              </p>
            </div>
          </div>

          <div className="input_field space-y-1.5">
            <label
              htmlFor="firstName"
              className="block text-sm font-medium text-zinc-300"
            >
              First Name
            </label>
            <input
              id="firstName"
              className={inputClassName}
              placeholder="First name"
              type="text"
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
            />
          </div>

          <div className="input_field space-y-1.5">
            <label
              htmlFor="lastName"
              className="block text-sm font-medium text-zinc-300"
            >
              Last Name
            </label>
            <input
              id="lastName"
              className={inputClassName}
              type="text"
              placeholder="Last name"
              value={lastName}
              onChange={(e) => setLastName(e.target.value)}
            />
          </div>

          <div className="input_field space-y-1.5">
            <label
              htmlFor="age"
              className="block text-sm font-medium text-zinc-300"
            >
              Age
            </label>
            <input
              id="age"
              className={inputClassName}
              placeholder="Age"
              type="text"
              value={age}
              onChange={(e) => setAge(e.target.value)}
            />
          </div>

          <div className="input_field space-y-1.5">
            <label
              htmlFor="gender"
              className="block text-sm font-medium text-zinc-300"
            >
              Gender
            </label>
            <input
              id="gender"
              className={inputClassName}
              type="text"
              placeholder="Gender"
              value={gender}
              onChange={(e) => setGender(e.target.value)}
            />
          </div>

          <div className="input_field col-span-full space-y-1.5">
            <label
              htmlFor="about"
              className="block text-sm font-medium text-zinc-300"
            >
              About
            </label>
            <textarea
              id="about"
              rows={3}
              className={`${inputClassName} resize-none`}
              placeholder="Tell others a little about yourself..."
              value={about}
              onChange={(e) => setAbout(e.target.value)}
            />
          </div>

          {error && (
            <div className="error_wrapper col-span-full rounded-lg border border-red-500/40 bg-red-950/60 px-4 py-2.5 text-sm text-red-300">
              {error}
            </div>
          )}

          {success && (
            <div className="col-span-full rounded-lg border border-emerald-500/30 bg-emerald-950/50 px-4 py-2.5 text-sm text-emerald-300">
              {success}
            </div>
          )}

          <div className="save_btn col-span-full flex justify-end border-t border-zinc-800/80 pt-4">
            <button
              type="submit"
              disabled={saving}
              className="cursor-pointer rounded-lg bg-red-600 px-6 py-2.5 text-sm font-semibold text-white shadow-[0_0_24px_-6px_rgba(220,38,38,0.8)] transition hover:bg-red-500 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-50"
            >
              {saving ? "Saving..." : "Save Changes"}
            </button>
          </div>
        </form>
      </div>

      <div className="rounded-2xl border border-red-500/20 bg-zinc-950/90 p-5 shadow-sm lg:sticky lg:top-22 lg:col-span-5">
        <div className="mb-4 flex items-center justify-between border-b border-zinc-800/80 pb-3">
          <h2 className="text-xs font-semibold uppercase tracking-widest text-red-500">
            Live Preview
          </h2>
          <span className="size-2 rounded-full bg-red-500 shadow-[0_0_8px_rgba(239,68,68,0.9)]" />
        </div>
        <UserCard
          user={{
            firstName,
            lastName,
            age,
            gender,
            photoURL: profileImage,
            about,
          }}
        />
      </div>
    </div>
  );
};

const EditProfile = () => {
  const user = useSelector((store) => store.user);

  return <EditProfileForm key={user?._id || "empty"} user={user} />;
};

export default EditProfile;
