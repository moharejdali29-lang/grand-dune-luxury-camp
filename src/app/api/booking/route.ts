import { db } from "@/db";
import { bookingInquiries } from "@/db/schema";

export const dynamic = "force-dynamic";

type BookingPayload = {
  name?: string;
  email?: string;
  phone?: string;
  checkin?: string;
  guests?: string;
  message?: string;
};

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as BookingPayload;
    const required = [body.name, body.email];
    if (required.some((value) => !value?.trim())) return Response.json({ ok: false, message: "Please complete your name and email address." }, { status: 400 });
    if (!body.email?.includes("@")) return Response.json({ ok: false, message: "Please enter a valid email address." }, { status: 400 });
    await db.insert(bookingInquiries).values({
      arrival: body.checkin?.trim() || "", departure: "", guests: body.guests?.trim() || "2", room: "", name: body.name!.trim(), email: body.email!.trim(), phone: body.phone?.trim() || "", message: body.message?.trim() || null,
    });
    return Response.json({ ok: true });
  } catch {
    return Response.json({ ok: false, message: "Unable to save your enquiry." }, { status: 500 });
  }
}
