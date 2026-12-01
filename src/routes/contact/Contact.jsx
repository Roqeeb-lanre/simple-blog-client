import { useForm } from "react-hook-form";
import toast from "react-hot-toast";

function Contact() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const onSubmit = (data) => {
    console.log(data);
    toast.success("Message sent!");
    reset();
  };

  return (
    <section className="mx-auto max-w-xl px-6 py-12">
      <h1 className="text-3xl font-extrabold text-slate-900">Contact</h1>
      <p className="mt-2 text-slate-600">Have a question or an idea? Send us a message.</p>

      <form onSubmit={handleSubmit(onSubmit)} className="mt-6 space-y-4">
        <div>
          <input
            placeholder="Your name"
            className="w-full rounded-lg border border-slate-200 bg-white px-4 py-2 outline-none focus:border-indigo-500"
            {...register("name", { required: "Name is required" })}
          />
          {errors.name && <p className="mt-1 text-sm text-red-500">{errors.name.message}</p>}
        </div>

        <div>
          <input
            type="email"
            placeholder="Your email"
            className="w-full rounded-lg border border-slate-200 bg-white px-4 py-2 outline-none focus:border-indigo-500"
            {...register("email", { required: "Email is required" })}
          />
          {errors.email && <p className="mt-1 text-sm text-red-500">{errors.email.message}</p>}
        </div>

        <div>
          <textarea
            rows="5"
            placeholder="Your message"
            className="w-full rounded-lg border border-slate-200 bg-white px-4 py-2 outline-none focus:border-indigo-500"
            {...register("message", { required: "Message is required" })}
          />
          {errors.message && <p className="mt-1 text-sm text-red-500">{errors.message.message}</p>}
        </div>

        <button className="rounded-lg bg-indigo-600 px-6 py-2 font-semibold text-white hover:bg-indigo-700">
          Send
        </button>
      </form>
    </section>
  );
}

export default Contact;