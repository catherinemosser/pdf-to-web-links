// Formulaire « Demande d'information » — Robotech Girls Day (Alsace Digitale)
// Stack Lovable : React + TypeScript + Tailwind + shadcn/ui + react-hook-form + zod + Supabase
// À placer dans src/components/DemandeInformationRobotech.tsx

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage,
} from "@/components/ui/form";
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from "@/components/ui/select";

import { INTERETS, schema, type FormValues } from "@/lib/demande-information";

export default function DemandeInformationRobotech() {
  const [envoye, setEnvoye] = useState(false);
  const [erreur, setErreur] = useState<string | null>(null);

  const form = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      entreprise: "", site_web: "", presentation: "", prenom: "", nom: "",
      fonction: "", email: "", telephone: "", message: "", website_confirm: "",
    },
  });

  const onSubmit = async (values: FormValues) => {
    setErreur(null);
    try {
      const { data, error } = await supabase.functions.invoke("demande-information", { body: values });
      if (error || !data?.ok) {
        setErreur("Votre demande n’a pas pu être enregistrée. Merci de réessayer dans quelques instants.");
        return;
      }
    } catch {
      setErreur("La connexion a été interrompue. Merci de réessayer.");
      return;
    }
    setEnvoye(true);
    form.reset();
  };

  if (envoye) {
    return (
      <Card className="max-w-2xl mx-auto rounded-lg">
        <CardHeader>
          <CardTitle>Merci pour votre message !</CardTitle>
          <CardDescription>
            Votre demande a bien été enregistrée pour l’équipe d’Alsace Digitale.
          </CardDescription>
        </CardHeader>
      </Card>
    );
  }

  return (
    <Card className="max-w-2xl mx-auto rounded-lg">
      <CardHeader>
        <CardTitle className="text-2xl">Participer au Robotech Girls Day</CardTitle>
        <CardDescription>
          Votre entreprise souhaite faire découvrir ses métiers aux jeunes filles ?
          Présentez-vous en quelques lignes, nous vous recontactons pour vous expliquer
          comment participer.
        </CardDescription>
      </CardHeader>

      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8" noValidate>

            {/* Entreprise */}
            <section className="space-y-4">
              <h3 className="text-lg font-semibold">Votre entreprise</h3>
              <FormField control={form.control} name="entreprise" render={({ field }) => (
                <FormItem>
                  <FormLabel>Nom de l'entreprise *</FormLabel>
                  <FormControl><Input maxLength={150} autoComplete="organization" {...field} /></FormControl>
                  <FormMessage />
                </FormItem>
              )} />
              <FormField control={form.control} name="site_web" render={({ field }) => (
                <FormItem>
                  <FormLabel>Site web</FormLabel>
                  <FormControl><Input maxLength={500} type="url" placeholder="https://" {...field} /></FormControl>
                  <FormMessage />
                </FormItem>
              )} />
              <FormField control={form.control} name="presentation" render={({ field }) => (
                <FormItem>
                  <FormLabel>Présentation de l'entreprise *</FormLabel>
                  <FormControl><Textarea maxLength={1500} rows={4} {...field} /></FormControl>
                  <FormDescription>
                    Votre activité et les métiers du numérique ou de la tech présents chez vous.
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              )} />
            </section>

            {/* Contact */}
            <section className="space-y-4">
              <h3 className="text-lg font-semibold">Vos coordonnées</h3>
              <div className="grid gap-4 sm:grid-cols-2">
                <FormField control={form.control} name="prenom" render={({ field }) => (
                  <FormItem>
                    <FormLabel>Prénom *</FormLabel>
                    <FormControl><Input maxLength={80} autoComplete="given-name" {...field} /></FormControl>
                    <FormMessage />
                  </FormItem>
                )} />
                <FormField control={form.control} name="nom" render={({ field }) => (
                  <FormItem>
                    <FormLabel>Nom *</FormLabel>
                    <FormControl><Input maxLength={80} autoComplete="family-name" {...field} /></FormControl>
                    <FormMessage />
                  </FormItem>
                )} />
              </div>
              <FormField control={form.control} name="fonction" render={({ field }) => (
                <FormItem>
                  <FormLabel>Fonction</FormLabel>
                  <FormControl><Input maxLength={120} autoComplete="organization-title" {...field} /></FormControl>
                  <FormMessage />
                </FormItem>
              )} />
              <div className="grid gap-4 sm:grid-cols-2">
                <FormField control={form.control} name="email" render={({ field }) => (
                  <FormItem>
                    <FormLabel>Adresse mail *</FormLabel>
                    <FormControl><Input maxLength={200} type="email" autoComplete="email" {...field} /></FormControl>
                    <FormMessage />
                  </FormItem>
                )} />
                <FormField control={form.control} name="telephone" render={({ field }) => (
                  <FormItem>
                    <FormLabel>Téléphone</FormLabel>
                    <FormControl><Input maxLength={20} type="tel" autoComplete="tel" {...field} /></FormControl>
                    <FormMessage />
                  </FormItem>
                )} />
              </div>
            </section>

            {/* Demande */}
            <section className="space-y-4">
              <h3 className="text-lg font-semibold">Votre demande</h3>
              <FormField control={form.control} name="interet" render={({ field }) => (
                <FormItem>
                  <FormLabel>Vous souhaitez… *</FormLabel>
                  <Select onValueChange={field.onChange} value={field.value}>
                    <FormControl>
                      <SelectTrigger><SelectValue placeholder="Choisir une option" /></SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {INTERETS.map((i) => (
                        <SelectItem key={i.value} value={i.value}>{i.label}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )} />
              <FormField control={form.control} name="message" render={({ field }) => (
                <FormItem>
                  <FormLabel>Vos questions ou idées</FormLabel>
                  <FormControl><Textarea maxLength={2000} rows={4} {...field} /></FormControl>
                  <FormMessage />
                </FormItem>
              )} />
            </section>

            {/* Champ anti-spam invisible pour les humains */}
            <input
              type="text" tabIndex={-1} autoComplete="off" aria-hidden="true"
              className="hidden" {...form.register("website_confirm")}
            />

            <FormField control={form.control} name="consentement" render={({ field }) => (
              <FormItem className="flex flex-row items-start gap-3 space-y-0">
                <FormControl>
                  <Checkbox checked={field.value === true} onCheckedChange={(c) => field.onChange(c === true)} />
                </FormControl>
                <div className="space-y-1 leading-snug">
                  <FormLabel className="font-normal">
                    J'accepte qu'Alsace Digitale utilise ces informations pour me recontacter au sujet
                    du Robotech Girls Day. *
                  </FormLabel>
                  <FormMessage />
                </div>
              </FormItem>
            )} />

            {erreur && <p role="alert" className="text-sm text-destructive">{erreur}</p>}

            <Button type="submit" className="w-full" disabled={form.formState.isSubmitting}>
              {form.formState.isSubmitting ? "Envoi en cours…" : "Envoyer ma demande"}
            </Button>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
