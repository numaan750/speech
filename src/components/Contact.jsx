"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  LuCircleCheck,
  LuMail,
  LuHouse,
  LuPhone,
  LuRefreshCw,
} from "react-icons/lu";

const details = [
  {
    icon: LuMail,
    text: "akash@devsrank.com",
  },
  {
    icon: LuHouse,
    text: "Office #112, 2nd Floor Kohinoor Plaza 1, Faisalabad, Punjab, Pakistan",
  },
  {
    icon: LuPhone,
    text: "+92 (300) 1234 968",
  },
];

const fields = [
  {
    label: "Full Name",
    name: "name",
    type: "text",
    placeholder: "full name...",
    autoComplete: "name",
  },
  {
    label: "Email",
    name: "email",
    type: "email",
    placeholder: "email...",
    autoComplete: "email",
  },
  {
    label: "Phone Number",
    name: "phone",
    type: "tel",
    placeholder: "xx xxx xxxx...",
    autoComplete: "tel",
  },
];

const initialForm = { name: "", email: "", phone: "", message: "" };

async function requestCaptcha() {
  const response = await fetch("/api/captcha", { cache: "no-store" });
  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.error || "Unable to load the security code.");
  }

  return result;
}

export default function Contact() {
  const [form, setForm] = useState(initialForm);
  const [captcha, setCaptcha] = useState(null);
  const [captchaInput, setCaptchaInput] = useState("");
  const [captchaValid, setCaptchaValid] = useState(false);
  const [captchaError, setCaptchaError] = useState("");
  const [isLoadingCaptcha, setIsLoadingCaptcha] = useState(true);
  const [isVerifyingCaptcha, setIsVerifyingCaptcha] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState(null);
  const verifySequence = useRef(0);

  const loadCaptcha = useCallback(async () => {
    const sequence = ++verifySequence.current;

    try {
      const result = await requestCaptcha();

      if (sequence === verifySequence.current) {
        setCaptcha(result);
      }
    } catch (error) {
      if (sequence === verifySequence.current) {
        setCaptchaError(
          error.message || "Unable to load the security code. Please try again.",
        );
      }
    } finally {
      if (sequence === verifySequence.current) {
        setIsLoadingCaptcha(false);
      }
    }
  }, []);

  const refreshCaptcha = () => {
    verifySequence.current += 1;
    setCaptcha(null);
    setCaptchaInput("");
    setCaptchaValid(false);
    setIsVerifyingCaptcha(false);
    setCaptchaError("");
    setIsLoadingCaptcha(true);
    return loadCaptcha();
  };

  useEffect(() => {
    let active = true;

    requestCaptcha()
      .then((result) => {
        if (active) {
          setCaptcha(result);
        }
      })
      .catch((error) => {
        if (active) {
          setCaptchaError(
            error.message || "Unable to load the security code. Please try again.",
          );
        }
      })
      .finally(() => {
        if (active) {
          setIsLoadingCaptcha(false);
        }
      });

    return () => {
      active = false;
    };
  }, []);

  const handleFieldChange = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
    setStatus(null);
  };

  const handleCaptchaChange = async (event) => {
    const value = event.target.value.slice(0, 6);
    const sequence = ++verifySequence.current;
    setCaptchaInput(value);
    setCaptchaValid(false);
    setCaptchaError("");
    setIsVerifyingCaptcha(false);

    if (value.length !== 6 || !captcha?.token) {
      return;
    }

    setIsVerifyingCaptcha(true);

    try {
      const response = await fetch("/api/captcha", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token: captcha.token, answer: value }),
      });
      const result = await response.json();

      if (sequence !== verifySequence.current) {
        return;
      }

      if (!response.ok) {
        throw new Error(result.error || "Unable to verify the security code.");
      }

      setCaptchaValid(result.valid);
      if (!result.valid) {
        setCaptchaError("That code does not match. Please try again.");
      }
    } catch (error) {
      if (sequence === verifySequence.current) {
        setCaptchaError(error.message || "Unable to verify the security code.");
      }
    } finally {
      if (sequence === verifySequence.current) {
        setIsVerifyingCaptcha(false);
      }
    }
  };

  const isFormComplete =
    form.name.trim().length > 0 &&
    form.name.trim().length <= 100 &&
    form.email.trim().length > 0 &&
    form.email.trim().length <= 254 &&
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim()) &&
    form.phone.trim().length >= 5 &&
    form.phone.trim().length <= 40 &&
    form.message.trim().length > 0 &&
    form.message.trim().length <= 5000;
  const canSubmit =
    isFormComplete && captchaValid && !isSubmitting && !isVerifyingCaptcha;

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!canSubmit) {
      return;
    }

    setIsSubmitting(true);
    setStatus(null);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          captchaToken: captcha.token,
          captchaAnswer: captchaInput,
        }),
      });
      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || "Your message could not be sent.");
      }

      setStatus({ type: "success" });
      setForm(initialForm);
      await refreshCaptcha();
    } catch (error) {
      setStatus({
        type: "error",
        message: error.message || "Your message could not be sent. Please try again.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="mycontainer py-16">
      <div className="grid min-w-0 grid-cols-1 items-center gap-10 lg:grid-cols-[40fr_48fr] lg:gap-16">
        {/* Left: content */}
        <div>
          <h2 className="text-3xl font-extrabold sm:text-4xl lg:text-5xl">
            Contact Us
          </h2>
          <p className="mt-4 max-w-md text-base sm:text-lg lg:text-xl">
            We are committed to processing the information in order to contact
            you and talk about your project.
          </p>

          <div className="mt-8 flex flex-col gap-6">
            {details.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.text} className="flex items-center gap-4">
                  <Icon className="h-6 w-6 shrink-0 text-[#FDC425]" />
                  <p className="text-base sm:text-lg">{item.text}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right: form */}
        <form
          onSubmit={handleSubmit}
          className="w-full min-w-0 rounded-[40px] border border-[#FDC425] p-6 sm:p-8"
        >
          {status?.type === "success" ? (
            <div
              role="status"
              aria-live="polite"
              className="flex min-h-[28rem] flex-col items-center justify-center px-2 py-10 text-center"
            >
              <span className="flex h-16 w-16 items-center justify-center rounded-full bg-green-100 text-green-700">
                <LuCircleCheck aria-hidden="true" className="h-9 w-9" />
              </span>
              <p className="mt-6 text-sm font-bold uppercase tracking-[0.16em] text-green-700">
                Message received
              </p>
              <h3 className="mt-2 text-2xl font-extrabold sm:text-3xl">
                Thank you for reaching out
              </h3>
              <p className="mt-3 max-w-sm text-base leading-7 text-gray-600">
                Your message has been sent successfully. We appreciate you
                contacting Text to Speech.
              </p>
            </div>
          ) : (
            <>
          {fields.map((field) => (
            <div key={field.name} className="mb-5">
              <label
                htmlFor={field.name}
                className="block text-base font-bold sm:text-lg"
              >
                {field.label}
              </label>
              <input
                id={field.name}
                name={field.name}
                type={field.type}
                placeholder={field.placeholder}
                autoComplete={field.autoComplete}
                maxLength={
                  field.name === "name"
                    ? 100
                    : field.name === "email"
                      ? 254
                      : 40
                }
                minLength={field.name === "phone" ? 5 : undefined}
                required
                value={form[field.name]}
                onChange={handleFieldChange}
                className="mt-2 w-full rounded-full border border-gray-200 px-5 py-3 text-base outline-none focus:border-amber-400"
              />
            </div>
          ))}

          <div className="mb-6">
            <label
              htmlFor="message"
              className="block text-base font-bold sm:text-lg"
            >
              Message
            </label>
            <textarea
              id="message"
              name="message"
              rows={4}
              placeholder="message..."
              maxLength={5000}
              required
              value={form.message}
              onChange={handleFieldChange}
              className="mt-2 w-full resize-none rounded-3xl border border-gray-200 px-5 py-3 text-base outline-none focus:border-amber-400"
            />
          </div>

          <div className="mb-6">
            <label
              htmlFor="captcha"
              className="block text-base font-bold sm:text-lg"
            >
              Security check
            </label>
            <p id="captcha-help" className="mt-1 text-sm text-gray-600">
              Enter the 6-character security code shown above. The code is case-sensitive.
            </p>
            <div className="mt-3 flex w-full min-w-0 flex-nowrap items-center gap-2 rounded-2xl border border-[#FDC425]/50 bg-[#FBFFEE] p-2 sm:gap-3 sm:p-3">
              <div
                role="img"
                aria-label="CAPTCHA image with a six-character security code"
                className="h-12 w-[38%] min-w-0 shrink-0 rounded-xl border border-[#FDC425]/35 bg-white bg-contain bg-center bg-no-repeat sm:h-16 sm:w-auto sm:flex-1"
                style={{
                  backgroundImage: captcha
                    ? `url("${captcha.image}")`
                    : undefined,
                }}
              />
              <button
                type="button"
                onClick={refreshCaptcha}
                disabled={isLoadingCaptcha}
                aria-label="Get a new security code"
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#FDC425] text-[#8A5A00] transition hover:bg-[#FDC425]/15 disabled:cursor-not-allowed disabled:opacity-50 sm:h-11 sm:w-11"
              >
                <LuRefreshCw
                  aria-hidden="true"
                  className={`h-5 w-5 ${isLoadingCaptcha ? "animate-spin" : ""}`}
                />
              </button>
              <input
                id="captcha"
                name="captcha"
                type="text"
                inputMode="text"
                autoComplete="off"
                autoCapitalize="off"
                spellCheck="false"
                maxLength={6}
                value={captchaInput}
                onChange={handleCaptchaChange}
                aria-describedby="captcha-help captcha-status"
                aria-invalid={Boolean(captchaError)}
                placeholder="Code"
                className="mt-0 min-w-0 flex-1 rounded-full border border-gray-200 bg-white px-2 py-2 text-sm outline-none focus:border-amber-400 sm:px-5 sm:py-3 sm:text-base"
              />
            </div>
            <p
              id="captcha-status"
              aria-live="polite"
              className={`mt-2 min-h-5 text-sm ${
                captchaError
                  ? "text-red-600"
                  : captchaValid
                    ? "text-green-700"
                    : "text-gray-600"
              }`}
            >
              {captchaError ||
                (captchaValid
                  ? "Security code verified."
                  : isVerifyingCaptcha
                    ? "Checking code..."
                    : isLoadingCaptcha
                      ? "Loading security code..."
                      : "")}
            </p>
          </div>

          {status?.type === "error" && (
            <p
              role="status"
              className="mb-5 rounded-2xl bg-red-50 px-4 py-3 text-sm text-red-700"
            >
              {status.message}
            </p>
          )}

          <button
            type="submit"
            disabled={!canSubmit}
            className="rounded-full bg-gradient-to-r from-[#FEC628] to-[#EDAF02] px-8 py-3 text-lg font-bold text-white transition-opacity disabled:cursor-not-allowed disabled:opacity-50"
          >
            {isSubmitting ? "Sending..." : "Send message"}
          </button>
            </>
          )}
        </form>
      </div>
    </section>
  );
}
