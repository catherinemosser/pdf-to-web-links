import { z } from "npm:zod@3.25.76";

export const INTERETS = [
  { value: "atelier", label: "Animer un atelier" },
  { value: "stand", label: "Tenir un stand" },
  { value: "partenariat", label: "Soutenir l'évènement (partenariat, mécénat)" },
  { value: "indecis", label: "Je ne sais pas encore, je souhaite en savoir plus" },
] as const;

export const schema = z.object({
  entreprise: z.string().trim().min(2, "Indiquez le nom de votre entreprise").max(150),
  site_web: z.string().trim().max(500).url("Lien invalide (commencez par https://)").refine((value) => /^https?:\/\//i.test(value), "Utilisez un lien http:// ou https://").optional().or(z.literal("")),
  presentation: z.string().trim()
    .min(30, "Présentez votre entreprise en quelques phrases (30 caractères minimum)")
    .max(1500, "1500 caractères maximum"),
  prenom: z.string().trim().min(1, "Indiquez votre prénom").max(80),
  nom: z.string().trim().min(1, "Indiquez votre nom").max(80),
  fonction: z.string().trim().max(120).optional().or(z.literal("")),
  email: z.string().trim().email("Adresse mail invalide").max(200),
  telephone: z.string().trim()
    .regex(/^[0-9+().\s-]{0,20}$/, "Numéro invalide").optional().or(z.literal("")),
  interet: z.enum(["atelier", "stand", "partenariat", "indecis"], {
    required_error: "Choisissez une option",
  }),
  message: z.string().trim().max(2000).optional().or(z.literal("")),
  consentement: z.literal(true, {
    errorMap: () => ({ message: "Votre accord est nécessaire pour que nous puissions vous recontacter" }),
  }),
  website_confirm: z.string().max(0).optional(), // champ anti-spam invisible
});

export type FormValues = z.infer<typeof schema>;

