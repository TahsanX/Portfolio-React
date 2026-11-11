import { useState } from "react";
import SectionHead from "../components/SectionHead";
import Arrow from "../components/Arrow";
import { profile } from "../data/profile";
import { validate } from "../../api/contact.js";

const channels = [
  { label: "GitHub", value: "github.com/TahsanX", href: profile.github, external: true },
  profile.leetcode && { label: "LeetCode", value: "Shershaah", href: profile.leetcode, external: true },
  profile.kaggle && { label: "Kaggle", value: "tahsanzahid", href: profile.kaggle, external: true },
  profile.linkedin && { label: "LinkedIn", value: "Tahsan Zahid", href: profile.linkedin, external: true },
  profile.email && { label: "Email", value: profile.email, href: `mailto:${profile.email}` },
  { label: "Resume", value: "Download PDF", href: profile.resume, download: true },
].filter(Boolean);

function Field({ id, label, error, children }) {
  return (
    <div>
      <label htmlFor={id} className="mono text-[10px] text-muted">
        {label}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="mono mt-2 text-[10px] text-accent">
          {error}
        </p>
      )}
    </div>
  );
}

export default function Contact() {
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error
  const [errors, setErrors] = useState({});
  const [formError, setFormError] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    const fields = Object.fromEntries(new FormData(e.currentTarget));

    // Same rules the server enforces, so most mistakes never leave the browser.
    const { errors: clientErrors } = validate(fields);
    setErrors(clientErrors);
    setFormError("");
    if (Object.keys(clientErrors).length) return;

    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(fields),
      });
      const body = await res.json().catch(() => ({}));
      if (!res.ok) {
        setErrors(body.errors ?? {});
        setFormError(body.error ?? "Something went wrong. Please try again.");
        setStatus("error");
        return;
      }
      setStatus("sent");
    } catch {
      setFormError("Network error — check your connection and try again.");
      setStatus("error");
    }
  }

  const invalid = (name) =>
    errors[name] ? { "aria-invalid": true, "aria-describedby": `${name}-error` } : {};

  return (
    <section id="contact" className="relative bg-gradient-to-b from-[#f8f8f8] to-paper">
      <SectionHead
        index="05"
        kicker="Contact"
        title={
          <>
            Let’s <span className="outline-type">talk</span>
          </>
        }
        desc="Have a project, a role, or a question about something I built? Send a message — it lands straight in my inbox."
      />

      <div className="wrap grid items-start gap-[clamp(40px,5vw,90px)] pb-[clamp(52px,7vw,100px)] md:grid-cols-[1.15fr_0.85fr]">
        <div data-reveal>
          {status === "sent" ? (
            <div className="border border-line p-[30px]" role="status">
              <span className="kicker">
                <span className="kicker-idx">OK</span>Message sent
              </span>
              <p className="mt-6 text-[clamp(20px,1.9vw,28px)] font-medium leading-[1.3] tracking-[-0.015em]">
                Thanks for your message! I’ll get back to you soon.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-[30px]">
              {/* Honeypot — hidden from people, filled in by bots. */}
              <div className="absolute -left-[9999px] h-px w-px overflow-hidden" aria-hidden="true">
                <label htmlFor="company">Company</label>
                <input id="company" name="company" type="text" tabIndex={-1} autoComplete="off" />
              </div>

              <div className="grid gap-[30px] sm:grid-cols-2">
                <Field id="name" label="Name" error={errors.name}>
                  <input id="name" name="name" type="text" autoComplete="name" maxLength={100} className="field" placeholder="Your name" {...invalid("name")} />
                </Field>
                <Field id="email" label="Email" error={errors.email}>
                  <input id="email" name="email" type="email" autoComplete="email" maxLength={200} className="field" placeholder="you@company.com" {...invalid("email")} />
                </Field>
              </div>
              <Field id="message" label="Message" error={errors.message}>
                <textarea id="message" name="message" rows={5} maxLength={5000} className="field" placeholder="Tell me a little about it" {...invalid("message")} />
              </Field>

              {formError && (
                <p role="alert" className="mono text-[10.5px] text-accent">
                  {formError}
                  {profile.email && (
                    <>
                      {" "}Or email me at <a href={`mailto:${profile.email}`} className="underline">{profile.email}</a>.
                    </>
                  )}
                </p>
              )}

              <div>
                <button type="submit" disabled={status === "sending"} className="btn btn--accent">
                  {status === "sending" ? "Sending…" : "Send message"} <Arrow size={14} />
                </button>
              </div>
            </form>
          )}
        </div>

        <aside data-reveal>
          <div className="border border-line p-[30px]">
            <span className="kicker">Good reasons to write</span>
            <ul className="mt-5 space-y-2 text-[15px]">
              <li>— A project you want built</li>
              <li>— A role you think I’d fit</li>
              <li>— Feedback on something I made</li>
            </ul>
          </div>
          <div className="mt-8">
            {channels.map((c) => (
              <a
                key={c.label}
                href={c.href}
                className="channel"
                {...(c.external ? { target: "_blank", rel: "noreferrer" } : {})}
                {...(c.download ? { download: true } : {})}
              >
                <span className="mono text-muted">{c.label}</span>
                <span className="truncate text-[15.5px] font-semibold">{c.value}</span>
                <span className="channel-arrow">
                  <Arrow size={16} />
                </span>
              </a>
            ))}
          </div>
        </aside>
      </div>
    </section>
  );
}
