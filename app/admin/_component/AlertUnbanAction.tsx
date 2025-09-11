'use client';

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/app/components/ui/alert-dialog';
import Button from '@/app/components/ui/Button';
import { unBanUser} from '../admin-actions';
import { toast } from 'sonner';

import { useAdminUsersBaned } from '@/app/store/adminUsersBaned';

export default function AlertReportAction({
  username,
  user_id,
}: {
  username: string;
  user_id: string;
}) {
  const { fetchUsersBanned, setIsLoading } = useAdminUsersBaned();
  const handleClick = async () => {
    setIsLoading(true);
    const { data, error } = await unBanUser({
      userId: user_id,
    });

    if (error) {
      toast.error('Une erreur est survenue');
      return;
    }
    fetchUsersBanned();
  };

  return (
    <AlertDialog>
      <AlertDialogTrigger asChild>
        <Button>Débannir l'utilisateur</Button>
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>{"Débannir l'utilisateur"}</AlertDialogTitle>
          <AlertDialogDescription>
            {`L'utilisateur ${username} sera débanni et pourra se connecter à nouveau.`}
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Annuler</AlertDialogCancel>
          <Button onClick={handleClick}>Accepter</Button>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
