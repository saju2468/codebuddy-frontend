import { useState } from "react";
import axios from "axios";
import { Upload, User } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { BASE_URL } from "@/utils/constants";
import { addUser } from "@/utils/userSlice";
import UserCard from "@/components/userCard";

const inputClassName =
  "w-full rounded-lg border border-input bg-background px-3.5 py-2.5 text-sm text-foreground shadow-xs transition outline-none placeholder:text-muted-foreground focus:border-ring focus:ring-3 focus:ring-ring/20";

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
      <div className="profile_edit rounded-2xl border border-border bg-card p-6 shadow-sm sm:p-8 lg:col-span-7">
        <div className="mb-6 border-b border-border pb-4">
          <h1 className="text-2xl font-bold tracking-tight text-foreground">
            Edit Profile
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Update your profile details and photo.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="grid grid-cols-1 gap-5 sm:grid-cols-2"
        >
          <div className="input_field col-span-full flex items-center gap-5 rounded-xl border border-border bg-muted/30 p-4">
            <div className="image_box flex size-24 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-border bg-muted shadow-xs">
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
                <User className="size-10 text-muted-foreground" />
              )}
            </div>

            <div className="space-y-2">
              <label
                htmlFor="profileImage"
                className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-input bg-background px-4 py-2 text-sm font-medium text-foreground shadow-xs transition hover:bg-muted"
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
              <p className="text-xs text-muted-foreground">
                PNG, JPG, or WEBP. Square image works best.
              </p>
            </div>
          </div>

          <div className="input_field space-y-1.5">
            <label
              htmlFor="firstName"
              className="block text-sm font-medium text-foreground"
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
              className="block text-sm font-medium text-foreground"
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
              className="block text-sm font-medium text-foreground"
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
              className="block text-sm font-medium text-foreground"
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
              className="block text-sm font-medium text-foreground"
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
            <div className="error_wrapper col-span-full rounded-lg border border-destructive/30 bg-destructive/10 px-4 py-2.5 text-sm text-destructive">
              {error}
            </div>
          )}

          {success && (
            <div className="col-span-full rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-sm text-emerald-700">
              {success}
            </div>
          )}

          <div className="save_btn col-span-full flex justify-end border-t border-border pt-4">
            <button
              type="submit"
              disabled={saving}
              className="cursor-pointer rounded-lg bg-primary px-6 py-2.5 text-sm font-medium text-primary-foreground shadow-sm transition hover:bg-primary/90 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-50"
            >
              {saving ? "Saving..." : "Save Changes"}
            </button>
          </div>
        </form>
      </div>

      <div className="rounded-2xl border border-border bg-card p-5 shadow-sm lg:sticky lg:top-6 lg:col-span-5">
        <div className="mb-4 border-b border-border pb-3">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
            Live Preview
          </h2>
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
