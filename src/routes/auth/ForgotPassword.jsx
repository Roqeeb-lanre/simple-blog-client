import { useState } from "react";
import { useForm } from "react-hook-form";
import { Link } from "react-router";
import toast from "react-hot-toast";
import { useAuth } from "../../context/useAuth";
import AuthCard, { inputClass, buttonClass, FieldError } from "./AuthCard";

function ForgotPassword() {
  const { forgotPassword } = useAuth();
  const [sent, setSent] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm();

  const onSubmit = async ({ email }) => {
    try {
      await forgotPassword(email);
      setSent(true);
    } catch (err) {
      toast.error(err.message);
    }
  };

  const backToLogin = (
    <Link to="/login" className="font-semibold text-indigo-600 hover:underline">
      Back to log in
    </Link>
  );

  if (sent) {
    return (
      <AuthCard title="Check your email" footer={backToLogin}>
        <p className="text-slate-600">
          If an account exists for that email, we've sent a link to reset your password. The
          link expires in 10 minutes.
        </p>
      </AuthCard>
    );
  }

  return (
    <AuthCard
      title="Forgot password?"
      subtitle="Enter your email and we'll send you a reset link."
      footer={backToLogin}
    >
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
        <div>
          <input
            type="email"
            placeholder="Email"
            autoComplete="email"
            className={inputClass}
            {...register("email", { required: "Email is required" })}
          />
          <FieldError error={errors.email} />
        </div>

        <button disabled={isSubmitting} className={buttonClass}>
          {isSubmitting ? "Sending..." : "Send reset link"}
        </button>
      </form>
    </AuthCard>
  );
}

export default ForgotPassword;
