import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { registrationInfo } from "@/lib/registration-info";

const levelLabels = {
  "college-3": "collégiennes de 3ème",
  "lycee-2": "lycéennes de seconde",
};

const RegistrationInfoButton = ({ className }: { className?: string }) => (
  <Dialog>
    <DialogTrigger asChild>
      <Button type="button" className={className}>S'inscrire</Button>
    </DialogTrigger>
    <DialogContent className="max-w-[calc(100%-2rem)] sm:max-w-lg max-h-[calc(100dvh-2rem)] overflow-y-auto rounded-lg">
      <DialogHeader>
        <DialogTitle className="pr-6 font-display text-xl leading-snug tracking-normal">
          Participer au RoboTech Girls Day
        </DialogTitle>
        <DialogDescription className="pt-3 text-base leading-relaxed">
          L’évènement est ouvert à toutes les {registrationInfo.eligibleLevels.map((level) => levelLabels[level]).join(" et ")}
          {registrationInfo.voluntary ? ", sur la base du volontariat" : ""}, en petits groupes de {registrationInfo.groupSize} jeunes filles
          {registrationInfo.schoolSupervisorRequired ? ", accompagnées d’un encadrant de leur structure scolaire." : "."}
        </DialogDescription>
      </DialogHeader>
      <div className="space-y-2 text-base leading-relaxed">
        <p className="font-semibold">Vous êtes intéressé ?</p>
        <p>Vous pouvez contacter le Rectorat :</p>
        <p className="select-text break-words font-semibold text-primary">{registrationInfo.contactEmail}</p>
      </div>
      <DialogFooter>
        <DialogClose asChild><Button type="button" variant="secondary">Fermer</Button></DialogClose>
      </DialogFooter>
    </DialogContent>
  </Dialog>
);

export default RegistrationInfoButton;