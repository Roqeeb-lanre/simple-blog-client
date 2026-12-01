import { useForm } from "react-hook-form";
import { Link, useNavigate, useParams } from "react-router";
import toast from "react-hot-toast";
import { useAuth } from "../../context/useAuth";
import AuthCard, { inputClass, buttonClass, FieldError } from "./AuthCard";

function ResetPassword() {
  const { token } = useParams(); // from /reset-password/:token
  const { resetPassword } = useAuth();
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    getValues,
    formState: { errors, isSubmitting },
  } = useForm();

  const onSubmit = async ({ password }) => {
    try {
      await resetPassword(token, password);
      toast.success("Password updated. You're now logged in.");
      navigate("/");
    } catch (err) {
      toast.error(err.message);
    }
  };

  return (
    <AuthCard
      title="Reset password"
      subtitle="Choose a new password for your account."
      footer={
        <>
          Link expired?{" "}
          <Link to="/forgot-password" className="font-semibold text-indigo-600 hover:underline">
            Request a new one
          </Link>
        </>
      }
    >
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
        <div>
          <input
            type="password"
            placeholder="New password (at least 8 characters)"
            autoComplete="new-password"
            className={inputClass}
            {...register("password", {
              required: "Password is required",
              minLength: { value: 8, message: "Password must be at least 8 characters" },
            })}
          />
          <FieldError error={errors.password} />
        </div>

        <div>
          <input
            type="password"
            placeholder="Confirm new password"
            autoComplete="new-password"
            className={inputClass}
            {...register("confirmPassword", {
              required: "Please confirm your password",
              validate: (value) => value === getValues("password") || "Passwords do not match",
            })}
          />
          <FieldError error={errors.confirmPassword} />
        </div>

        <button disabled={isSubmitting} className={buttonClass}>
          {isSubmitting ? "Saving..." : "Reset password"}
        </button>
      </form>
    </AuthCard>
  );
}

export default ResetPassword;
