// Shared layout for the login, signup, forgot and reset pages
export const inputClass =
  "w-full rounded-lg border border-slate-200 bg-white px-4 py-2 outline-none focus:border-indigo-500";

export const buttonClass =
  "w-full rounded-lg bg-indigo-600 px-6 py-2 font-semibold text-white hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-60";

export function FieldError({ error }) {
  return error ? <p className="mt-1 text-sm text-red-500">{error.message}</p> : null;
}

function AuthCard({ title, subtitle, children, footer }) {
  return (
    <section className="flex justify-center px-6 py-16">
      <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-sm ring-1 ring-slate-100">
        <h1 className="text-3xl font-extrabold text-slate-900">{title}</h1>
        {subtitle && <p className="mt-2 text-slate-600">{subtitle}</p>}
        <div className="mt-6">{children}</div>
        {footer && <div className="mt-6 text-center text-sm text-slate-600">{footer}</div>}
      </div>
    </section>
  );
}

export default AuthCard;
