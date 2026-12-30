import { User } from "lucide-react";

const userCard = ({ user }) => {
  if (!user) return null;
  const { firstName, lastName, age, gender, photoURL, about } = user;
  const fullName = `${firstName || ""} ${lastName || ""}`.trim() || "Your Name";

  return (
    <div className="feed_card mx-auto w-full max-w-sm overflow-hidden rounded-2xl border border-border bg-card shadow-lg transition-shadow hover:shadow-xl">
      <div className="feed_image flex h-80 w-full items-center justify-center overflow-hidden bg-muted">
        {photoURL ? (
          <img
            src={photoURL}
            alt={firstName || "Profile"}
            className="h-full w-full object-cover"
          />
        ) : (
          <User className="size-16 text-muted-foreground/60" />
        )}
      </div>
      <div className="feed_content space-y-3 p-5">
        <h2 className="flex items-baseline gap-2 text-xl font-bold tracking-tight text-foreground">
          {fullName}{" "}
          <span className="text-base font-normal text-muted-foreground">
            {age}
          </span>
        </h2>
        <p className="text-sm leading-relaxed text-muted-foreground">{about}</p>
        <h3 className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
          {gender}
        </h3>
        <div className="skills pt-1">
          <ul className="flex flex-wrap gap-2">
            <li className="rounded-full bg-secondary px-3 py-1 text-xs font-medium text-secondary-foreground">
              react
            </li>
            <li className="rounded-full bg-secondary px-3 py-1 text-xs font-medium text-secondary-foreground">
              nextjs
            </li>
            <li className="rounded-full bg-secondary px-3 py-1 text-xs font-medium text-secondary-foreground">
              redux
            </li>
          </ul>
        </div>
        <div className="button_wrapper mt-4 flex items-center justify-center gap-6 border-t border-border pt-4">
          <button className="ignore flex size-12 cursor-pointer items-center justify-center rounded-full border border-rose-200 bg-background text-lg shadow-sm transition hover:scale-105 hover:border-rose-300 hover:bg-rose-50 active:scale-95">
            ❌
          </button>
          <button className="like flex size-12 cursor-pointer items-center justify-center rounded-full border border-emerald-200 bg-background text-lg shadow-sm transition hover:scale-105 hover:border-emerald-300 hover:bg-emerald-50 active:scale-95">
            ❤️
          </button>
        </div>
      </div>
    </div>
  );
};

export default userCard;
