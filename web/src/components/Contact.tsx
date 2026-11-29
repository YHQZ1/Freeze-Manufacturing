import { useState, type FormEvent } from "react";
import { Phone, MapPin, Check, Mail, MessageCircle } from "lucide-react";
import SectionLabel from "./SectionLabel";
import {
  EMAIL,
  LOCATION,
  PHONES,
  PRIMARY_PHONE,
  WHATSAPP_URL,
} from "../data/company";
import { COOLANTS, OIL_PRODUCTS } from "../data/products";

const EMPTY_FORM = {
  name: "",
  email: "",
  company: "",
  phone: "",
  product: "",
  message: "",
  // Honeypot: hidden from people, so only bots fill it in.
  hp_check: "",
};

export default function Contact() {
  const [form, setForm] = useState(EMPTY_FORM);
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });

      if (!response.ok) {
        // The server may not return JSON (for example, on a platform error).
        const data = (await response.json().catch(() => null)) as {
          error?: string;
        } | null;

        // 4xx messages explain what the visitor can fix.
        setError(
          response.status < 500 && data?.error
            ? data.error
            : "We couldn't send your inquiry.",
        );
        return;
      }

      setSent(true);
    } catch (err) {
      console.error(err);
      setError("We couldn't send your inquiry. Check your connection.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="w-full bg-white py-16 lg:py-24">
      <div className="w-full px-6 lg:px-12 xl:px-16">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-start">
          <div>
            <SectionLabel>Contact</SectionLabel>

            <h2 className="text-4xl lg:text-5xl font-extrabold text-zinc-900 tracking-tight leading-[1.1] mb-6">
              Let's talk <br /> fluid requirements.
            </h2>

            <p className="text-lg text-zinc-600 leading-relaxed mb-12 max-w-md">
              Whether you need bulk supply, distribution inquiries, or technical
              guidance on the right oil, coolant, gear fluid, or ATF — our team
              is ready to help.
            </p>

            <div className="grid sm:grid-cols-2 gap-8">
              {[
                ...PHONES.map((phone) => ({
                  icon: <Phone className="w-6 h-6 text-zinc-900" />,
                  label: phone.label,
                  value: (
                    <a href={`tel:${phone.e164}`} className="hover:underline">
                      {phone.display}
                    </a>
                  ),
                })),
                {
                  icon: <MessageCircle className="w-6 h-6 text-zinc-900" />,
                  label: "WhatsApp",
                  value: (
                    <a
                      href={WHATSAPP_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:underline"
                    >
                      Chat with us
                    </a>
                  ),
                },
                {
                  icon: <MapPin className="w-6 h-6 text-zinc-900" />,
                  label: "Business",
                  value: LOCATION,
                },
                {
                  icon: <Mail className="w-6 h-6 text-zinc-900" />,
                  label: "Email",
                  value: (
                    <a
                      href={`https://mail.google.com/mail/?view=cm&fs=1&to=${EMAIL}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:underline"
                    >
                      {EMAIL}
                    </a>
                  ),
                },
              ].map((c) => (
                <div key={c.label} className="flex gap-4 items-start">
                  <div className="bg-zinc-50 p-3 rounded-sm border border-zinc-100 shrink-0">
                    {c.icon}
                  </div>

                  <div>
                    <div className="text-xs font-bold text-zinc-400 tracking-widest uppercase mb-1">
                      {c.label}
                    </div>

                    <div className="text-base font-semibold text-zinc-900">
                      {c.value}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-zinc-50 border border-zinc-200 p-8 lg:p-12 shadow-sm">
            {sent ? (
              <div role="status" className="text-center py-16">
                <div className="w-16 h-16 bg-zinc-900 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Check className="w-8 h-8 text-white" />
                </div>

                <h3 className="text-2xl font-bold text-zinc-900 mb-3">
                  Message received.
                </h3>

                <p className="text-zinc-600">
                  Our commercial team will be in touch with you shortly.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <h3 className="text-xl font-bold text-zinc-900 mb-8">
                  Request a Quote
                </h3>

                <div className="grid sm:grid-cols-2 gap-6">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-bold text-zinc-500 uppercase tracking-widest mb-2"
                    >
                      Your Name *
                    </label>

                    <input
                      id="contact-name"
                      name="name"
                      autoComplete="name"
                      maxLength={100}
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) =>
                        setForm({ ...form, name: e.target.value })
                      }
                      className="w-full px-4 py-3 bg-white border border-zinc-300 focus:border-zinc-900 focus:ring-1 focus:ring-zinc-900 outline-none text-sm text-zinc-900"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-bold text-zinc-500 uppercase tracking-widest mb-2"
                    >
                      Email *
                    </label>

                    <input
                      id="contact-email"
                      name="email"
                      autoComplete="email"
                      maxLength={254}
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) =>
                        setForm({ ...form, email: e.target.value })
                      }
                      className="w-full px-4 py-3 bg-white border border-zinc-300 focus:border-zinc-900 focus:ring-1 focus:ring-zinc-900 outline-none text-sm text-zinc-900"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-company"
                    className="block text-xs font-bold text-zinc-500 uppercase tracking-widest mb-2"
                  >
                    Company
                  </label>

                  <input
                    id="contact-company"
                    name="company"
                    autoComplete="organization"
                    maxLength={150}
                    type="text"
                    value={form.company}
                    onChange={(e) =>
                      setForm({ ...form, company: e.target.value })
                    }
                    className="w-full px-4 py-3 bg-white border border-zinc-300 focus:border-zinc-900 focus:ring-1 focus:ring-zinc-900 outline-none text-sm text-zinc-900"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-phone"
                    className="block text-xs font-bold text-zinc-500 uppercase tracking-widest mb-2"
                  >
                    Phone Number *
                  </label>

                  <input
                    id="contact-phone"
                    name="phone"
                    autoComplete="tel"
                    maxLength={30}
                    type="tel"
                    required
                    value={form.phone}
                    onChange={(e) =>
                      setForm({ ...form, phone: e.target.value })
                    }
                    className="w-full px-4 py-3 bg-white border border-zinc-300 focus:border-zinc-900 focus:ring-1 focus:ring-zinc-900 outline-none text-sm text-zinc-900"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-product"
                    className="block text-xs font-bold text-zinc-500 uppercase tracking-widest mb-2"
                  >
                    Product Interest
                  </label>

                  <select
                    id="contact-product"
                    name="product"
                    value={form.product}
                    onChange={(e) =>
                      setForm({ ...form, product: e.target.value })
                    }
                    className="w-full px-4 py-3 bg-white border border-zinc-300 focus:border-zinc-900 focus:ring-1 focus:ring-zinc-900 outline-none text-sm text-zinc-900 cursor-pointer"
                  >
                    <option value="">Select a product</option>
                    {[...OIL_PRODUCTS, ...COOLANTS].map((p) => (
                      <option key={p.id} value={p.formLabel}>
                        {p.formLabel}
                      </option>
                    ))}
                    <option value="Multiple / Unsure">Multiple / Unsure</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-bold text-zinc-500 uppercase tracking-widest mb-2"
                  >
                    Message
                  </label>

                  <textarea
                    id="contact-message"
                    name="message"
                    maxLength={3000}
                    rows={4}
                    value={form.message}
                    onChange={(e) =>
                      setForm({ ...form, message: e.target.value })
                    }
                    placeholder="Tell us about your requirements..."
                    className="w-full px-4 py-3 bg-white border border-zinc-300 focus:border-zinc-900 focus:ring-1 focus:ring-zinc-900 outline-none text-sm text-zinc-900 resize-y"
                  />
                </div>

                <div className="hidden" aria-hidden="true">
                  <label htmlFor="contact-hp-check">Leave this empty</label>
                  <input
                    id="contact-hp-check"
                    name="hp_check"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={form.hp_check}
                    onChange={(e) =>
                      setForm({ ...form, hp_check: e.target.value })
                    }
                  />
                </div>

                {error && (
                  <p
                    role="alert"
                    className="border border-red-300 bg-red-50 px-4 py-3 text-sm text-red-800"
                  >
                    {error} You can also call us on{" "}
                    <a
                      href={`tel:${PRIMARY_PHONE.e164}`}
                      className="font-semibold underline whitespace-nowrap"
                    >
                      {PRIMARY_PHONE.display}
                    </a>
                    .
                  </p>
                )}

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-zinc-900 text-white py-4 font-bold tracking-widest uppercase text-sm hover:bg-zinc-800 cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {loading ? "Sending..." : "Send Inquiry"}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
