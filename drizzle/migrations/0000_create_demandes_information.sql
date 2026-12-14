CREATE TABLE public.demandes_information (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
 created_at timestamptz NOT NULL DEFAULT now(),
 entreprise text NOT NULL CHECK (char_length(btrim(entreprise)) BETWEEN 2 AND 150),
 site_web text CHECK (site_web IS NULL OR (char_length(site_web) <= 500 AND site_web ~ '^https?://')),
 presentation text NOT NULL CHECK (char_length(btrim(presentation)) BETWEEN 30 AND 1500),
 prenom text NOT NULL CHECK (char_length(btrim(prenom)) BETWEEN 1 AND 80),
 nom text NOT NULL CHECK (char_length(btrim(nom)) BETWEEN 1 AND 80),
 fonction text CHECK (char_length(fonction) <= 120),
 email text NOT NULL CHECK (char_length(email) <= 200 AND email ~ '^[^[:space:]@]+@[^[:space:]@]+\.[^[:space:]@]+$'),
 telephone text CHECK (telephone IS NULL OR telephone ~ '^[0-9+().[:space:]-]{0,20}$'),
 interet text NOT NULL CHECK (interet IN ('atelier','stand','partenariat','indecis')),
 message text CHECK (char_length(message) <= 2000),
 consentement boolean NOT NULL CHECK (consentement = true),
 statut text NOT NULL DEFAULT 'nouveau'
);
GRANT ALL ON public.demandes_information TO service_role;
ALTER TABLE public.demandes_information ENABLE ROW LEVEL SECURITY;
CREATE TABLE public.demande_rate_limits (
 bucket text PRIMARY KEY,
 count integer NOT NULL DEFAULT 1,
 expires_at timestamptz NOT NULL
);
GRANT ALL ON public.demande_rate_limits TO service_role;
ALTER TABLE public.demande_rate_limits ENABLE ROW LEVEL SECURITY;
CREATE FUNCTION public.allow_demande_submission(bucket_key text) RETURNS boolean LANGUAGE plpgsql SET search_path = public AS $$
DECLARE attempts integer;
BEGIN
 INSERT INTO public.demande_rate_limits(bucket, count, expires_at) VALUES(bucket_key, 1, now() + interval '1 hour')
 ON CONFLICT (bucket) DO UPDATE SET count = CASE WHEN demande_rate_limits.expires_at < now() THEN 1 ELSE demande_rate_limits.count + 1 END,
 expires_at = CASE WHEN demande_rate_limits.expires_at < now() THEN now() + interval '1 hour' ELSE demande_rate_limits.expires_at END
 RETURNING count INTO attempts;
 RETURN attempts <= 5;
END;
$$;
REVOKE ALL ON FUNCTION public.allow_demande_submission(text) FROM public, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.allow_demande_submission(text) TO service_role;