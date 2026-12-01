import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router";
import toast from "react-hot-toast";
import { useAuth } from "../../context/useAuth";
import AuthCard, { inputClass, buttonClass, FieldError } from "./AuthCard";

function Signup() {
  const { signup } = useAuth();
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    getValues,
    formState: { errors, isSubmitting },
  } = useForm();

  const onSubmit = async ({ name, email, password }) => {
    try {
      const user = await signup(name, email, password);
      toast.success(`Welcome to Bloggify, ${user.name}!`);
      navigate("/");
    } catch (err) {
      toast.error(err.message);
    }
  };

  return (
    <AuthCard
      title="Create an account"
      subtitle="Join Bloggify to start reading and writing."
      footer={
        <>
          Already have an account?{" "}
          <Link to="/login" className="font-semibold text-indigo-600 hover:underline">
            Log in
          </Link>
        </>
      }
    >
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
        <div>
          <input
            placeholder="Full name"
            autoComplete="name"
            className={inputClass}
            {...register("name", { required: "Name is required" })}
          />
          <FieldError error={errors.name} />
        </div>

        <div>
          <input
            type="email"
            placeholder="Email"
            autoComplete="email"
            className={inputClass}
            {...register("email", {
              required: "Email is required",
              pattern: { value: /^\S+@\S+\.\S+$/, message: "Enter a valid email" },
            })}
          />
          <FieldError error={errors.email} />
        </div>

        <div>
          <input
            type="password"
            placeholder="Password (at least 8 characters)"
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
            placeholder="Confirm password"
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
          {isSubmitting ? "Creating account..." : "Sign up"}
        </button>
      </form>
    </AuthCard>
  );
}

export default Signup;
