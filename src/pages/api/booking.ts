import type { APIRoute } from "astro";
import { getCollection } from "../../lib/mongodb.js";

export const prerender = false;

export const POST: APIRoute = async ({ request }) => {
  try {
    const data = await request.json();
    const name = (data.name || "").trim();
    const phone = (data.phone || "").trim();
    const email = (data.email || "").trim();
    const service = (data.service || "").trim();
    const mode = (data.mode || "").trim();
    const date = (data.date || "").trim();
    const notes = (data.notes || "").trim();

    if (!name || !phone) {
      return json({ ok: false, error: "Name and phone are required." }, 400);
    }

    const col = await getCollection("appointments");
    const result = await col.insertOne({
      name,
      phone,
      email,
      service,
      mode,
      preferredDate: date,
      notes,
      status: "new",
      createdAt: new Date(),
      source: "book-now",
    });

    return json({ ok: true, id: result.insertedId });
  } catch (err) {
    console.error("booking endpoint error:", err);
    return json({ ok: false, error: "Something went wrong. Please try again." }, 500);
  }
};

function json(body: unknown, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json" },
  });
}
