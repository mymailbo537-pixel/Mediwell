import type { APIRoute } from "astro";
import { getCollection } from "../../lib/mongodb.js";

export const prerender = false;

export const POST: APIRoute = async ({ request }) => {
  try {
    const data = await request.json();
    const name = (data.name || "").trim();
    const email = (data.email || "").trim();
    const phone = (data.phone || "").trim();
    const message = (data.message || "").trim();

    if (!name || !email || !phone) {
      return json({ ok: false, error: "Name, email and phone are required." }, 400);
    }

    const col = await getCollection("contact_messages");
    const result = await col.insertOne({
      name,
      email,
      phone,
      message,
      createdAt: new Date(),
      source: "contact-us",
    });

    return json({ ok: true, id: result.insertedId });
  } catch (err) {
    console.error("contact endpoint error:", err);
    return json({ ok: false, error: "Something went wrong. Please try again." }, 500);
  }
};

function json(body: unknown, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json" },
  });
}
