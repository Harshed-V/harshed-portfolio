import { type FormEvent, useEffect, useState } from "react";

import { Icon } from "./Icon";

type SubmissionState = "idle" | "loading" | "success" | "error";

const BUTTON_LABELS: Record<SubmissionState, string> = {
  idle: "SEND MESSAGE",
  loading: "TRANSMITTING...",
  success: "MESSAGE SENT",
  error: "TRANSMISSION FAILED",
};

const BUTTON_STATES: SubmissionState[] = ["idle", "loading", "success", "error"];

export function Contact() {
  const [submissionState, setSubmissionState] = useState<SubmissionState>("idle");
  const [statusMessage, setStatusMessage] = useState("");

  useEffect(() => {
    if (submissionState !== "success" && submissionState !== "error") {
      return;
    }

    const timeout = window.setTimeout(() => {
      setSubmissionState("idle");
      setStatusMessage("");
    }, submissionState === "success" ? 2600 : 3200);

    return () => window.clearTimeout(timeout);
  }, [submissionState]);

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (submissionState === "loading") {
      return;
    }

    const form = event.currentTarget;
    const formData = new FormData(form);
    const name = String(formData.get("name") ?? "").trim();
    const email = String(formData.get("email") ?? "").trim();
    const message = String(formData.get("message") ?? "").trim();
    const payload = {
      name,
      email,
      message,
    };

    setSubmissionState("loading");
    setStatusMessage("Transmitting message to the inbox...");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      const result = (await response.json().catch(() => null)) as
        | { message?: string; error?: string }
        | null;

      if (!response.ok) {
        throw new Error(result?.error ?? result?.message ?? "Transmission failed.");
      }

      form.reset();
      setSubmissionState("success");
      setStatusMessage(result?.message ?? "Message sent. I'll reply as soon as possible.");
    } catch (error) {
      setSubmissionState("error");
      setStatusMessage(
        error instanceof Error ? error.message : "Transmission failed. Please try again.",
      );
    }
  };

  const isBusy = submissionState === "loading";
  const isSuccess = submissionState === "success";

  return (
    <section id="contact" className="relative px-6 pt-24 pb-12 md:pt-28 md:pb-16 lg:pt-32 lg:pb-14">
      <div className="mx-auto max-w-[1400px] grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-16 items-start">
        <div className="space-y-8 lg:space-y-10">
          <h2 className="font-headline text-6xl md:text-[7.5rem] font-extrabold tracking-tighter leading-[0.82]">
            SAY<br />
            <span className="text-sakura italic font-light">HELLO.</span>
          </h2>
          <p className="max-w-md text-on-surface-variant leading-relaxed text-base md:text-lg">
            Currently looking for opportunities to build something remarkable. Let&apos;s collaborate.
          </p>
          <div className="flex gap-6 text-sakura">
            <a href="#contact" aria-label="Jump to contact form" className="hover:scale-110 transition-transform">
              <Icon name="alternate_email" />
            </a>
            <a href="https://github.com/Harshed-V" target="_blank" rel="noreferrer" className="hover:scale-110 transition-transform">
              <Icon name="terminal" />
            </a>
            <a href="https://www.linkedin.com/in/harshed-v4/" target="_blank" rel="noreferrer" className="hover:scale-110 transition-transform">
              <Icon name="person" />
            </a>
          </div>
        </div>
        <form
          className={`space-y-5 glass-premium p-7 md:p-8 lg:p-9 ${
            isSuccess ? "shadow-[0_0_0_1px_rgba(221,189,190,0.22),0_24px_90px_rgba(221,189,190,0.14)]" : ""
          }`}
          onSubmit={onSubmit}
          aria-busy={isBusy}
        >
          <div>
            <label className="font-mono-jb text-[10px] tracking-[0.4em] text-on-surface-variant block mb-2">
              YOUR NAME
            </label>
            <input
              name="name"
              type="text"
              required
              autoComplete="name"
              className="w-full bg-transparent border-b border-border focus:border-sakura outline-none py-3 font-body text-foreground transition-colors"
            />
          </div>
          <div>
            <label className="font-mono-jb text-[10px] tracking-[0.4em] text-on-surface-variant block mb-2">
              EMAIL ADDRESS
            </label>
            <input
              name="email"
              type="email"
              placeholder="hello@world.com"
              required
              autoComplete="email"
              className="w-full bg-transparent border-b border-border focus:border-sakura outline-none py-3 font-body text-foreground transition-colors placeholder:text-muted-foreground"
            />
          </div>
          <div>
            <label className="font-mono-jb text-[10px] tracking-[0.4em] text-on-surface-variant block mb-2">
              MESSAGE
            </label>
            <textarea
              name="message"
              rows={4}
              required
              aria-describedby="contact-status"
              className="w-full bg-transparent border-b border-border focus:border-sakura outline-none py-3 font-body text-foreground transition-colors resize-none"
            />
          </div>
          <div className="space-y-3">
            <button
              type="submit"
              disabled={isBusy}
              className={`group relative w-full overflow-hidden border border-sakura/30 bg-sakura/12 px-5 py-4 font-mono-jb text-xs tracking-[0.4em] text-foreground transition-all duration-500 ease-out ${
                isBusy ? "cursor-wait opacity-80" : "hover:border-sakura/60 hover:bg-sakura/18"
              } ${isSuccess ? "border-sakura/50 bg-sakura/18 shadow-[0_0_34px_rgba(221,189,190,0.18)]" : ""}`}
            >
              <span
                className={`absolute inset-0 bg-gradient-to-r from-transparent via-sakura/12 to-transparent transition-opacity duration-500 ${
                  isSuccess ? "opacity-100" : "opacity-0"
                }`}
              />
              <span className="relative flex min-h-4 items-center justify-center gap-3">
                <span
                  className={`h-1.5 w-1.5 rounded-full transition-all duration-500 ${
                    isBusy
                      ? "bg-sakura/85 shadow-[0_0_18px_rgba(221,189,190,0.5)]"
                      : isSuccess
                        ? "bg-sakura/70 shadow-[0_0_16px_rgba(221,189,190,0.32)]"
                        : "bg-sakura/50 group-hover:bg-sakura/80"
                  }`}
                />
                <span className="relative inline-flex min-w-[12ch] items-center justify-center">
                  {BUTTON_STATES.map((state) => (
                    <span
                      key={state}
                      className={`absolute inset-0 flex items-center justify-center transition-opacity duration-300 ${
                        submissionState === state ? "opacity-100" : "opacity-0"
                      }`}
                    >
                      {BUTTON_LABELS[state]}
                    </span>
                  ))}
                </span>
              </span>
            </button>
            <p
              id="contact-status"
              aria-live="polite"
              className={`min-h-5 font-mono-jb text-[10px] tracking-[0.28em] uppercase transition-opacity duration-500 ${
                submissionState === "error"
                  ? "text-destructive/90 opacity-100"
                  : isSuccess
                    ? "text-sakura/90 opacity-100"
                    : "text-on-surface-variant/60 opacity-80"
              }`}
            >
              {statusMessage || "Message transmitted securely through the server channel."}
            </p>
          </div>
        </form>
      </div>

      <div className="contact-bridge mx-auto mt-12 lg:mt-14 flex max-w-[1400px] items-center gap-4">
        <span className="h-px flex-1 bg-gradient-to-r from-transparent via-sakura/18 to-transparent" />
        <span className="font-mono-jb text-[9px] tracking-[0.42em] text-on-surface-variant/50 uppercase">
          open channel
        </span>
        <span className="h-px flex-1 bg-gradient-to-r from-transparent via-sakura/18 to-transparent" />
      </div>
    </section>
  );
}
