import { useState, useRef } from "react";
import { Link } from "react-router";
import InputField from "../shared/InputField";
const countries = [
  "Egypt",
  "Saudi Arabia",
  "United Arab Emirates",
  "Kuwait",
  "Jordan",
];
const services = ["Dine-in", "Takeaway"];

const initialForm = {
  email: "",
  password: "",
  services: [],
  gender: "",
  comment: "",
  country: "",
};

export default function Login() {
  const inputRef = useRef({});
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const register = (el) => {
    if (el) inputRef.current[el.name] ??= el;
  };
  const handleChange = (e) => {
    const { name } = e.target;
    let { value } = e.target;
    if (name === "email") value = value.trim();
    if (name === "comment") value = value.trimStart();
    setForm((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: "" }));
    setSubmitted(false);
  };

  const handleServiceChange = (e) => {
    const { value, checked } = e.target;
    setForm((prev) => ({
      ...prev,
      services: checked
        ? [...prev.services, value]
        : prev.services.filter((s) => s !== value),
    }));
    setErrors((prev) => ({ ...prev, services: "" }));
    setSubmitted(false);
  };

  const validate = () => {
    const newErrors = {};
    if (!form.email) newErrors.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      newErrors.email = "Enter a valid email address";
    if (!form.password) newErrors.password = "Password is required";
    if (form.services.length === 0)
      newErrors.services = "Choose at least one option";
    if (!form.gender) newErrors.gender = "Gender is required";
    if (!form.country) newErrors.country = "Country is required";
    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = validate();
    setErrors(newErrors);
    const firstError = Object.keys(newErrors)[0];
    if (firstError) {
      setSubmitted(false);
      inputRef.current[firstError]?.focus();
      return;
    }
    setSubmitted(true);
  };

  return (
    <main className="flex min-h-screen flex-col justify-center gap-6 bg-orange-50 px-4 py-10 sm:px-[10%] md:px-[20%] lg:px-[30%]">
      <div>
        <Link
          to="/"
          className="inline-flex min-h-11 items-center gap-1 rounded-md px-1 py-2 text-sm font-medium text-orange-700 transition-colors hover:text-orange-800 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-700"
        >
          Back to Home
        </Link>
      </div>
      <h1 className="text-2xl font-bold text-gray-800 md:text-3xl">
        Sign In to <span className="text-orange-700">Baladi Kitchen</span>
      </h1>
      <form
        onSubmit={handleSubmit}
        noValidate
        className=" rounded-2xl bg-white p-6 shadow-lg sm:p-8 flex flex-col gap-4"
      >
        {submitted ? (
          <div
            role="status"
            aria-live="polite"
            className="rounded-lg border border-green-200 bg-green-50 p-4 text-sm text-green-800"
          >
            <p className="font-semibold">
              Signed in! Your Baladi Kitchen preferences were submitted (preview
              mode).
            </p>
            <Link
              to="/"
              className="inline-flex mt-1 underline-offset-4 min-h-11 items-center gap-1 rounded-md py-2 font-medium text-orange-700 underline hover:text-orange-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-700"
            >
              Continue to Home
            </Link>
          </div>
        ): (
          <>
            <InputField id="email" label="Email" error={errors.email} required>
              <input
                id="email"
                type="email"
                name="email"
                ref={register}
                value={form.email}
                onChange={handleChange}
                placeholder="you@example.com"
                aria-required="true"
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? "email-error" : undefined}
                className="input-class"
              />
            </InputField>

            <InputField
              id="password"
              label="Password"
              error={errors.password}
              required
            >
              <input
                id="password"
                type="password"
                name="password"
                ref={register}
                value={form.password}
                onChange={handleChange}
                placeholder="Your password"
                aria-required="true"
                aria-invalid={Boolean(errors.password)}
                aria-describedby={
                  errors.password ? "password-error" : undefined
                }
                className="input-class"
              />
            </InputField>

            <InputField
              id="services"
              label="Service"
              error={errors.services}
              required
              isGroup
            >
              <div className="flex flex-wrap gap-4">
                {services.map((service) => (
                  <div className="flex gap-4 items-center" key={service}>
                    <label className="flex gap-1 md:gap-2 justify-center items-center min-h-11 cursor-pointer px-1 py-2 text-gray-700">
                      <input
                        type="checkbox"
                        name="services"
                        ref={register}
                        value={service}
                        checked={form.services.includes(service)}
                        onChange={handleServiceChange}
                        aria-required="true"
                        aria-invalid={Boolean(errors.services)}
                        className="h-5 w-5 accent-orange-700 focus:outline-2 focus:outline-offset-2 focus:outline-orange-700"
                      />
                      {service}
                    </label>
                  </div>
                ))}
              </div>
            </InputField>

            <InputField
              id="gender"
              label="Gender"
              error={errors.gender}
              required
              isGroup
            >
              <div className="flex gap-4 items-center">
                {["Male", "Female"].map((g) => (
                  <div className="flex flex-wrap  " key={g}>
                    <label className="flex gap-1 md:gap-2 justify-center items-center min-h-11 cursor-pointer px-1 py-2 text-gray-700">
                      <input
                        type="radio"
                        name="gender"
                        ref={register}
                        value={g}
                        checked={form.gender === g}
                        onChange={handleChange}
                        aria-required="true"
                        aria-invalid={Boolean(errors.gender)}
                        className="h-5 w-5 accent-orange-700 focus:outline-2 focus:outline-offset-2 focus:outline-orange-700"
                      />
                      {g}
                    </label>
                  </div>
                ))}
              </div>
            </InputField>

            <InputField
              id="country"
              label="Country"
              error={errors.country}
              required
            >
              <select
                id="country"
                name="country"
                ref={register}
                value={form.country}
                onChange={handleChange}
                aria-required="true"
                aria-invalid={Boolean(errors.country)}
                aria-describedby={errors.country ? "country-error" : undefined}
                className="input-class"
              >
                <option value="" disabled>
                  Select your country
                </option>
                {countries.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </InputField>

            <InputField id="comment" label="Comment" error={errors.comment}>
              <textarea
                id="comment"
                name="comment"
                ref={register}
                value={form.comment}
                onChange={handleChange}
                rows={3}
                placeholder="Write your comment..."
                aria-required="false"
                className="input-class"
              />
            </InputField>

            <button
              type="submit"
              className="min-h-11 w-full rounded-lg bg-orange-700 py-3 font-medium text-white transition hover:bg-orange-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-700"
            >
              Sign In
            </button>
          </>
        )}
      </form>
    </main>
  );
}
