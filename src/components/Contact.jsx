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
    name: "name",
    type: "text",
    autoComplete: "name",
  },
  {
    name: "email",
    type: "email",
    autoComplete: "email",
  },
  {
    name: "phone",
    type: "tel",
    autoComplete: "tel",
  },
];

const initialForm = { name: "", email: "", phone: "", message: "" };

async function requestCaptcha(fallbackError) {
  const response = await fetch("/api/captcha", { cache: "no-store" });
  const result = await response.json();

  if (!response.ok) {
    throw new Error(fallbackError);
  }

  return result;
}

export default function Contact({ content }) {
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
      const result = await requestCaptcha(content.captchaLoadError);

      if (sequence === verifySequence.current) {
        setCaptcha(result);
      }
    } catch (error) {
      if (sequence === verifySequence.current) {
        setCaptchaError(
          error.message || content.captchaLoadError,
        );
      }
    } finally {
      if (sequence === verifySequence.current) {
        setIsLoadingCaptcha(false);
      }
    }
  }, [content.captchaLoadError]);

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

    requestCaptcha(content.captchaLoadError)
      .then((result) => {
        if (active) {
          setCaptcha(result);
        }
      })
      .catch((error) => {
        if (active) {
          setCaptchaError(
            error.message || content.captchaLoadError,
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
  }, [content.captchaLoadError]);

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
        throw new Error(content.captchaVerifyError);
      }

      setCaptchaValid(result.valid);
      if (!result.valid) {
        setCaptchaError(content.captchaMismatch);
      }
    } catch (error) {
      if (sequence === verifySequence.current) {
        setCaptchaError(error.message || content.captchaVerifyError);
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
        throw new Error(content.submitError);
      }

      setStatus({ type: "success" });
      setForm(initialForm);
      await refreshCaptcha();
    } catch (error) {
      setStatus({
        type: "error",
        message: error.message || content.submitError,
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section aria-labelledby="contact-heading" className="mycontainer py-16">
      <div className="grid min-w-0 grid-cols-1 items-center gap-10 lg:grid-cols-[40fr_48fr] lg:gap-16">
        {/* Left: content */}
        <div>
          <h2
            id="contact-heading"
            className="text-3xl font-extrabold sm:text-4xl lg:text-5xl"
          >
            {content.heading}
          </h2>
          <p className="mt-4 max-w-md text-base sm:text-lg lg:text-xl">
            {content.intro}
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
                {content.successLabel}
              </p>
              <h3 className="mt-2 text-2xl font-extrabold sm:text-3xl">
                {content.successTitle}
              </h3>
              <p className="mt-3 max-w-sm text-base leading-7 text-gray-600">
                {content.successBody}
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
                {content.fields[field.name].label}
              </label>
              <input
                id={field.name}
                name={field.name}
                type={field.type}
                placeholder={content.fields[field.name].placeholder}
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
              {content.messageLabel}
            </label>
            <textarea
              id="message"
              name="message"
              rows={4}
              placeholder={content.messagePlaceholder}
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
              {content.securityLabel}
            </label>
            <p id="captcha-help" className="mt-1 text-sm text-gray-600">
              {content.securityHelp}
            </p>
            <div className="mt-3 flex w-full min-w-0 flex-nowrap items-center gap-2 rounded-2xl border border-[#FDC425]/50 bg-[#FBFFEE] p-2 sm:gap-3 sm:p-3">
              <div
                role="img"
                aria-label={content.captchaAlt}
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
                aria-label={content.refreshCaptcha}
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
                placeholder={content.codePlaceholder}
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
                  ? content.captchaVerified
                  : isVerifyingCaptcha
                    ? content.captchaChecking
                    : isLoadingCaptcha
                      ? content.captchaLoading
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
            {isSubmitting ? content.submitting : content.submit}
          </button>
            </>
          )}
        </form>
      </div>
    </section>
  );
}
