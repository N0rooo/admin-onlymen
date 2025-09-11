'use client';

import {
  AlertDialog,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/app/components/ui/alert-dialog';
import Button from '@/app/components/ui/Button';
import { updateCreatorDemand } from '../admin-actions';
import { toast } from 'sonner';
import { useAdminDemand } from '@/app/store/adminDemand';

export default function AlertAction({
  demandId,
  is_accepting,
  user_id,
}: {
  demandId: number;
  is_accepting: boolean;
  user_id: string;
}) {
  const { fetchDemands, setIsLoading } = useAdminDemand();
  const handleClick = async () => {
    setIsLoading(true);
    const { data, error } = await updateCreatorDemand({
      demandId,
      is_accepting,
      user_id,
    });

    if (error) {
      toast.error('Une erreur est survenue');
      return;
    }
    fetchDemands();
  };

  return (
    <AlertDialog>
      <AlertDialogTrigger asChild>
        {is_accepting ? (
          <Button>Accepter</Button>
        ) : (
          <Button variant={'destructive'}>Refuser</Button>
        )}
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>
            {is_accepting ? 'Accepter la demande' : 'Refuser la demande'}
          </AlertDialogTitle>
          <AlertDialogDescription>
            {is_accepting
              ? "L'utilisateur sera notifié et son compte créateur sera créé."
              : "La demande sera refusée et l'utilisateur sera notifié."}
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Annuler</AlertDialogCancel>
          {is_accepting ? (
            <Button onClick={handleClick}>Accepter la demande</Button>
          ) : (
            <Button variant={'destructive'} onClick={handleClick}>
              Refuser la demande
            </Button>
          )}
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
