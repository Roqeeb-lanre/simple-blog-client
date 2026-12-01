import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { FaRegUserCircle } from "react-icons/fa";
import { useAuth } from "../../context/useAuth";
import { inputClass, FieldError } from "../auth/AuthCard";
import { PageHeader, Panel, RoleBadge } from "./shared";
import { useApi, formatDate, primaryButton } from "./dashboardUtils";

function ProfileForm() {
  const { user, refreshUser } = useAuth();
  const api = useApi();
  const {
    register,
    handleSubmit,
    watch,
    reset,
    formState: { errors, isSubmitting, isDirty },
  } = useForm({
    defaultValues: { name: user.name || "", photo: user.photo || "", bio: user.bio || "" },
  });

  const photo = watch("photo");
  const bio = watch("bio") || "";

  const onSubmit = async (form) => {
    try {
      await api("/users/me", { method: "PATCH", body: form });
      await refreshUser();
      reset(form);
      toast.success("Profile updated");
    } catch (err) {
      toast.error(err.message);
    }
  };

  return (
    <Panel title="Profile">
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
        <div className="flex items-center gap-4">
          {photo ? (
            <img src={photo} alt="" className="h-16 w-16 rounded-full object-cover" />
          ) : (
            <FaRegUserCircle className="h-16 w-16 text-slate-300" />
          )}
          <div className="text-sm text-slate-500">
            <p>{user.email}</p>
            <div className="mt-1 flex items-center gap-2">
              <RoleBadge role={user.role} />
              {user.createdAt && <span>Joined {formatDate(user.createdAt)}</span>}
            </div>
          </div>
        </div>

        <div>
          <label className="mb-1 block text-sm font-medium text-slate-700">Name</label>
          <input
            className={inputClass}
            {...register("name", {
              required: "Name is required",
              maxLength: { value: 60, message: "Name must be 60 characters or less" },
            })}
          />
          <FieldError error={errors.name} />
        </div>

        <div>
          <label className="mb-1 block text-sm font-medium text-slate-700">Photo URL</label>
          <input className={inputClass} placeholder="https://..." {...register("photo")} />
        </div>

        <div>
          <div className="mb-1 flex justify-between text-sm">
            <label className="font-medium text-slate-700">Bio</label>
            <span className={bio.length > 200 ? "text-red-500" : "text-slate-400"}>{bio.length}/200</span>
          </div>
          <textarea
            rows={3}
            className={inputClass}
            placeholder="A line or two about you"
            {...register("bio", { maxLength: { value: 200, message: "Bio must be 200 characters or less" } })}
          />
          <FieldError error={errors.bio} />
        </div>

        <button disabled={isSubmitting || !isDirty} className={primaryButton}>
          {isSubmitting ? "Saving..." : "Save profile"}
        </button>
      </form>
    </Panel>
  );
}

function PasswordForm() {
  const api = useApi();
  const { saveSession } = useAuth();
  const {
    register,
    handleSubmit,
    reset,
    watch,
    formState: { errors, isSubmitting },
  } = useForm();

  const onSubmit = async ({ currentPassword, newPassword }) => {
    try {
      const data = await api("/users/update-password", {
        method: "PATCH",
        body: { currentPassword, newPassword },
      });
      // The server gives a fresh token after a password change
      if (data.token) saveSession(data);
      reset();
      toast.success("Password changed");
    } catch (err) {
      toast.error(err.message);
    }
  };

  return (
    <Panel title="Change password">
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
        <div>
          <input
            type="password"
            placeholder="Current password"
            autoComplete="current-password"
            className={inputClass}
            {...register("currentPassword", { required: "Enter your current password" })}
          />
          <FieldError error={errors.currentPassword} />
        </div>
        <div>
          <input
            type="password"
            placeholder="New password (at least 8 characters)"
            autoComplete="new-password"
            className={inputClass}
            {...register("newPassword", {
              required: "Enter a new password",
              minLength: { value: 8, message: "Password must be at least 8 characters" },
            })}
          />
          <FieldError error={errors.newPassword} />
        </div>
        <div>
          <input
            type="password"
            placeholder="Confirm new password"
            autoComplete="new-password"
            className={inputClass}
            {...register("confirm", {
              validate: (v) => v === watch("newPassword") || "Passwords don't match",
            })}
          />
          <FieldError error={errors.confirm} />
        </div>
        <button disabled={isSubmitting} className={primaryButton}>
          {isSubmitting ? "Updating..." : "Update password"}
        </button>
      </form>
    </Panel>
  );
}

function Settings() {
  return (
    <>
      <PageHeader title="Settings" subtitle="Update your profile and password." />
      <div className="grid gap-6 lg:grid-cols-2">
        <ProfileForm />
        <PasswordForm />
      </div>
    </>
  );
}

export default Settings;
