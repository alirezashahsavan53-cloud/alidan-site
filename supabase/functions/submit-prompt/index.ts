import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const cors = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: cors });
  const json = (body: unknown, status = 200) =>
    new Response(JSON.stringify(body), { status, headers: { ...cors, "Content-Type": "application/json" } });
  if (req.method !== "POST") return json({ ok: false, error: "Method not allowed" }, 405);

  try {
    const body = await req.json();
    const expected = Deno.env.get("SUBMISSION_PASSWORD");
    if (!expected || typeof body.password !== "string" || body.password !== expected)
      return json({ ok: false, error: "رمز عبور نادرست است." }, 401);

    const title = String(body.title || "").trim();
    const prompt = String(body.prompt || "").trim();
    const category = String(body.category || "سایر").trim();
    const description = String(body.description || "").trim();
    if (!title || !prompt || title.length > 100 || prompt.length > 20000 || description.length > 500)
      return json({ ok: false, error: "اطلاعات واردشده معتبر نیست." }, 400);

    const url = Deno.env.get("SUPABASE_URL")!;
    const key = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
    const db = createClient(url, key);
    let image_url: string | null = null;

    if (body.image) {
      const match = /^data:(image\/(png|jpeg|webp));base64,([A-Za-z0-9+/=]+)$/.exec(String(body.image));
      if (!match) return json({ ok: false, error: "فرمت تصویر مجاز نیست." }, 400);
      const bytes = Uint8Array.from(atob(match[3]), c => c.charCodeAt(0));
      if (bytes.length > 5 * 1024 * 1024) return json({ ok: false, error: "تصویر بیش از حد بزرگ است." }, 400);
      const ext = match[2] === "jpeg" ? "jpg" : match[2];
      const path = `${crypto.randomUUID()}.${ext}`;
      const { error: uploadError } = await db.storage.from("prompt-submissions").upload(path, bytes, { contentType: match[1], upsert: false });
      if (uploadError) throw uploadError;
      image_url = path;
    }

    const { error } = await db.from("prompt_submissions").insert({
      title, category, description, prompt, image_url, status: "pending"
    });
    if (error) throw error;
    return json({ ok: true });
  } catch (e) {
    console.error(e);
    return json({ ok: false, error: "خطا در پردازش درخواست." }, 500);
  }
});
