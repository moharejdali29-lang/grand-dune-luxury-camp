"use client";

import { FormEvent, useState } from "react";
import { Icon } from "@/components/icons";

export function BookingForm({ compact = false }: { compact?: boolean }) {
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [message, setMessage] = useState("");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("sending");
    setMessage("");
    const form = event.currentTarget;
    const payload = Object.fromEntries(new FormData(form).entries());
    try {
      const response = await fetch("/api/booking", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
      if (!response.ok) throw new Error("Request failed");
      setStatus("success");
      setMessage("Thank you. Our desert concierge will reply shortly with availability and a tailored proposal.");
      form.reset();
    } catch {
      setStatus("error");
      setMessage("We could not send your request. Please try WhatsApp or email us directly.");
    }
  }

  return <form className={`booking-form ${compact ? "booking-form-compact" : ""}`} onSubmit={submit} aria-describedby="booking-status">
    <div className="form-grid">
      <label>Full name<input id="name" name="name" type="text" placeholder="Your name" required /></label>
      <label>Email address<input id="email" name="email" type="email" placeholder="you@email.com" required /></label>
      <label>Phone number<input id="phone" name="phone" type="tel" placeholder="+212 ..." /></label>
      <label>Preferred check-in<input id="checkin" name="checkin" type="date" /></label>
      <label className="form-full">Number of guests<input id="guests" name="guests" type="number" min="1" defaultValue="2" /></label>
      <label className="form-full">Message<textarea id="message" name="message" rows={3} placeholder="Camel trek at sunset, dietary wishes, transfers…" /></label>
    </div>
    <div className="form-actions"><button className="button button-dark" type="submit" disabled={status === "sending"}>{status === "sending" ? "Sending…" : "Book Your Stay"} <Icon name="arrow" size={16} /></button><span className="form-note"><Icon name="check" size={14} /> No obligation · Personal reply</span></div>
    <p id="booking-status" className={`form-status ${status}`} role="status">{message}</p>
  </form>;
}
