'use client';

import { useEffect } from 'react';
import Link from 'next/link';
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
import { useAdminUsersBaned } from '@/app/store/adminUsersBaned';
import AlertUnbanAction from './AlertUnbanAction';
import { Badge } from '@/app/components/ui/badge';

export default function BannedUsers() {
  const { fetchUsersBanned, bannedUsers, isLoading } = useAdminUsersBaned();

  useEffect(() => {
    fetchUsersBanned();
  }, [fetchUsersBanned]);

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
      <div className="space-y-4">
        {bannedUsers.map((user) => (
          <Card key={user.id}>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <Avatar className="size-10">
                    <AvatarImage
                      src={user.avatar_url ?? ''}
                      alt={user.username}
                    />
                    <AvatarFallback>{user.username[0]}</AvatarFallback>
                  </Avatar>
                  <div>
                    <CardTitle>{user.username}</CardTitle>
                    <CardDescription>{user.email}</CardDescription>
                  </div>
                </div>
                <Badge variant="destructive">Banni</Badge>
              </div>
            </CardHeader>

            <CardFooter className="flex justify-between">
              <div className="space-x-2">
                <Link
                  href={`/profil/${user.username}`}
                  className="text-primary hover:underline"
                >
                  Voir le profil
                </Link>
                <AlertUnbanAction user_id={user.id} username={user.username} />
              </div>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}
