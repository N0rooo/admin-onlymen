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
import { updateReport } from '../admin-actions';
import { toast } from 'sonner';
import { useAdminReports } from '@/app/store/adminReports';
import { useAdminUsersBaned } from '@/app/store/adminUsersBaned';

export default function AlertReportAction({
  reportId,
  is_accepting,
  username,
  user_id,
}: {
  reportId: number;
  is_accepting: boolean;
  username: string;
  user_id: string;
}) {
  const { fetchReports, setIsLoading } = useAdminReports();
  const { fetchUsersBanned } = useAdminUsersBaned();
  const handleClick = async () => {
    setIsLoading(true);
    const { data, error } = await updateReport({
      reportId,
      is_accepting,
      user_id,
    });

    if (error) {
      toast.error('Une erreur est survenue');
      return;
    }
    fetchReports();
    fetchUsersBanned();
  };

  return (
    <AlertDialog>
      <AlertDialogTrigger asChild>
        {is_accepting ? (
          <Button>Bannir l'utilisateur</Button>
        ) : (
          <Button variant={'destructive'}>Annuler</Button>
        )}
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>
            {is_accepting
              ? "Bannir l'utilisateur"
              : 'Refuser la demande de signalement'}
          </AlertDialogTitle>
          <AlertDialogDescription>
            {is_accepting
              ? `L'utilisateur ${username} sera banni et son compte supprimé.`
              : 'La demande de signalement sera refusée.'}
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Annuler</AlertDialogCancel>
          {is_accepting ? (
            <Button onClick={handleClick}>Accepter</Button>
          ) : (
            <Button variant={'destructive'} onClick={handleClick}>
              Refuser la demande de signalement
            </Button>
          )}
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
