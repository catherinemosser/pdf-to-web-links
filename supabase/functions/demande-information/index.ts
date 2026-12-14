import { createClient } from "npm:@supabase/supabase-js@2";
import { corsHeaders } from "npm:@supabase/supabase-js@2/cors";
import { notifyOwner } from "npm:@lovable.dev/email-js@^0.12.0";
import { schema, INTERETS } from "./schema.ts";

const respond = (body: unknown, status = 200) => new Response(JSON.stringify(body), {
  status, headers: { ...corsHeaders, "Content-Type": "application/json" },
});

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });
  if (req.method !== "POST") return respond({ error: "Méthode non autorisée" }, 405);
  try {
    const raw = await req.text();
    if (raw.length > 20000) return respond({ error: "Demande trop longue" }, 413);
    const parsed = schema.safeParse(JSON.parse(raw));
    if (!parsed.success) return respond({ error: "Informations invalides", fields: parsed.error.flatten().fieldErrors }, 400);
    const values = parsed.data;
    if (values.website_confirm) return respond({ error: "Informations invalides" }, 400);
    const url = Deno.env.get("SUPABASE_URL");
    const key = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
    if (!url || !key) return respond({ error: "Service indisponible" }, 503);
    const admin = createClient(url, key);
    const fingerprint = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
    const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(fingerprint));
    const bucket = Array.from(new Uint8Array(digest), (b) => b.toString(16).padStart(2, "0")).join("");
    const { data: allowed, error: limitError } = await admin.rpc("allow_demande_submission", { bucket_key: bucket });
    if (limitError) return respond({ error: "Service indisponible" }, 503);
    if (!allowed) return respond({ error: "Trop de demandes. Réessayez plus tard." }, 429);
    const id = crypto.randomUUID();
    const { error } = await admin.from("demandes_information").insert({
      id, entreprise: values.entreprise, site_web: values.site_web || null,
      presentation: values.presentation, prenom: values.prenom, nom: values.nom.toUpperCase(),
      fonction: values.fonction || null, email: values.email, telephone: values.telephone || null,
      interet: values.interet, message: values.message || null, consentement: true,
    });
    if (error) return respond({ error: "Impossible d’enregistrer la demande" }, 500);
    const result = await notifyOwner({
      subject: "RoboTech Girls Day — Nouvelle demande entreprise",
      text: `Entreprise : ${values.entreprise}\nSite : ${values.site_web || 'Non renseigné'}\nPrésentation : ${values.presentation}\n\nContact : ${values.prenom} ${values.nom}\nFonction : ${values.fonction || 'Non renseignée'}\nEmail : ${values.email}\nTéléphone : ${values.telephone || 'Non renseigné'}\n\nParticipation : ${INTERETS.find((item) => item.value === values.interet)?.label}\nMessage : ${values.message || 'Aucun'}\n\nRéférence : ${id}`,
      replyTo: values.email,
    }, { apiKey: Deno.env.get("LOVABLE_API_KEY"), idempotencyKey: `demande-information-${id}` });
    // This project has no email event listing tool; log only delivery status, never contact details.
    console.log("owner notification", JSON.stringify(result));
    return respond({ ok: true });
  } catch {
    return respond({ error: "Demande invalide ou service temporairement indisponible" }, 400);
  }
});
