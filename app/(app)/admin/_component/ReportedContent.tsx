'use client';

import { useEffect, useState } from 'react';
import { Avatar, AvatarFallback, AvatarImage } from '@/app/components/ui/avatar';
import { Skeleton } from '@/app/components/ui/skeleton';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter,
} from '@/app/components/ui/Card';
import { Tabs, TabsList, TabsTrigger } from '@/app/components/ui/tabs';
  import { useAdminReports } from '@/app/store/adminReports';
  import { formatDateHour } from '@/app/utils/date/date';
import AlertReportAction from './AlertReportAction';
import FileDialog from './FileDialog';

export default function ReportedContent() {
  const [filter, setFilter] = useState<'all' | 'post' | 'comment'>('all');
  const { fetchReports, reports, isLoading } = useAdminReports();

  useEffect(() => {
    fetchReports();
  }, [fetchReports]);

  if (isLoading) {
    return (
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {[...Array(6)].map((_, index) => (
          <Card key={index}>
            <CardHeader className="space-y-2">
              <Skeleton className="h-6 w-1/2" />
              <Skeleton className="h-4 w-1/3" />
            </CardHeader>
            <CardContent className="space-y-4">
              <Skeleton className="h-20 w-full" />
              <Skeleton className="h-4 w-2/3" />
              <Skeleton className="h-4 w-1/2" />
            </CardContent>
          </Card>
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <Tabs defaultValue="all" className="w-full">
        <TabsList>
          <TabsTrigger value="all" onClick={() => setFilter('all')}>
            Tous
          </TabsTrigger>
        </TabsList>
      </Tabs>
      <div className="space-y-4">
        {reports.map((report) => (
          <Card key={report.id}>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <Avatar className="size-10">
                    <AvatarImage
                      className="object-cover"
                      src={report.reported_user?.avatar_url ?? ''}
                      alt={report.reported_user?.username}
                    />
                    <AvatarFallback>
                      {report.reported_user?.username[0]}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <CardTitle>{report.reported_user?.username}</CardTitle>
                    <CardDescription>
                      a été signalé par {report.reported_by?.username}
                    </CardDescription>
                  </div>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground mb-2 font-bold">
                Raison du signalement:
              </p>
              <p className="font-[500] text-primary">{report.reason}</p>
              <p className="text-sm">{report.reason_details}</p>
              <p className="text-sm italic">
                {report.message ? `Commentaire : "${report.message}"` : ''}
              </p>
            </CardContent>
            <div className="mx-6">
              {Array.isArray(report.media) && report.media.length > 0 && (
                <p className="mb-2 text-sm">Documents joints :</p>
              )}

              {Array.isArray(report.media) &&
                report.media.map((media, index) => (
                  <FileDialog
                    key={index}
                    file={{
                      name: 'Media',
                      url: (media as { publicUrl: string }).publicUrl ?? '',
                      type: 'image',
                    }}
                    width={120}
                    height={40}
                  />
                ))}
            </div>

            <CardFooter className="flex justify-between">
              <p className="text-muted-foreground text-sm">
                Signalé le {formatDateHour(report.created_at)}
              </p>
              <div className="flex flex-wrap gap-y-2 space-x-2">
                <AlertReportAction
                  reportId={report.id}
                  is_accepting
                  username={report.reported_user?.username ?? ''}
                  user_id={report.reported_user?.id ?? ''}
                />
                <AlertReportAction
                  reportId={report.id}
                  username={report.reported_user?.username ?? ''}
                  is_accepting={false}
                  user_id={report.reported_user?.id ?? ''}
                />
              </div>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}
