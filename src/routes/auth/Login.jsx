import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router";
import toast from "react-hot-toast";
import { useAuth } from "../../context/useAuth";
import AuthCard, { inputClass, buttonClass, FieldError } from "./AuthCard";

function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm();

  const onSubmit = async ({ email, password }) => {
    try {
      const user = await login(email, password);
      toast.success(`Welcome back, ${user.name}!`);
      navigate("/");
    } catch (err) {
      toast.error(err.message);
    }
  };

  return (
    <AuthCard
      title="Log in"
      subtitle="Welcome back to Bloggify."
      footer={
        <>
          Don't have an account?{" "}
          <Link to="/signup" className="font-semibold text-indigo-600 hover:underline">
            Sign up
          </Link>
        </>
      }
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

        <div>
          <input
            type="password"
            placeholder="Password"
            autoComplete="current-password"
            className={inputClass}
            {...register("password", { required: "Password is required" })}
          />
          <FieldError error={errors.password} />
        </div>

        <div className="text-right">
          <Link to="/forgot-password" className="text-sm text-indigo-600 hover:underline">
            Forgot password?
          </Link>
        </div>

        <button disabled={isSubmitting} className={buttonClass}>
          {isSubmitting ? "Logging in..." : "Log in"}
        </button>
      </form>
    </AuthCard>
  );
}

export default Login;
