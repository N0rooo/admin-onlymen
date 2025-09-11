'use client';

import React, { useEffect, useState } from 'react';

import { Avatar, AvatarFallback, AvatarImage } from '@/app/components/ui/avatar';
import { Skeleton } from '@/app/components/ui/skeleton';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/app/components/ui/Card';
import Button from '@/app/components/ui/Button';
import FileDialog from './FileDialog';
import { Badge } from '@/app/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/app/components/ui/tabs';
import AlertAction from './AlertAction';
import { useAdminDemand } from '@/app/store/adminDemand';

export default function CreatorDemands() {
  const [filter, setFilter] = useState<'all' | 'agency' | 'independent'>('all');
  const { fetchDemands, demands, isLoading } = useAdminDemand();

  useEffect(() => {
    fetchDemands();
  }, []);

  const filteredDemands = demands.filter((demand) => {
    if (filter === 'all') return true;
    if (filter === 'agency') return demand.has_agency;
    if (filter === 'independent') return !demand.has_agency;
  });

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
          <TabsTrigger value="agency" onClick={() => setFilter('agency')}>
            Agence
          </TabsTrigger>
          <TabsTrigger
            value="independent"
            onClick={() => setFilter('independent')}
          >
            Indépendant
          </TabsTrigger>
        </TabsList>
      </Tabs>
      <div className="flex flex-col gap-y-4">
        {filteredDemands.map((demand) => (
          <Card key={demand.id} className="overflow-hidden">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <Avatar className="size-12">
                    <AvatarImage
                      src={demand.avatar_url ?? ''}
                      alt={`${demand.firstname} ${demand.lastname}`}
                    />
                    <AvatarFallback>
                      {demand.firstname?.[0]}
                      {demand.lastname?.[0]}
                    </AvatarFallback>
                  </Avatar>

                  <div>
                    <CardTitle>
                      {demand.firstname} {demand.lastname}
                    </CardTitle>
                    <CardDescription>{demand.email}</CardDescription>
                  </div>
                </div>
                <Badge variant={demand.has_agency ? 'default' : 'secondary'}>
                  {demand.has_agency ? 'Agence' : 'Indépendant'}
                </Badge>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <p className="font-semibold">Pays</p>
                  <p>{demand.country}</p>
                </div>
                <div>
                  <p className="font-semibold">Téléphone</p>
                  <p>{demand.tel}</p>
                </div>
                <div>
                  <p className="font-semibold">Pseudo</p>
                  <p>{demand.username}</p>
                </div>
              </div>
              <div>
                <p className="mb-2 font-semibold">Description:</p>
                <p className="text-muted-foreground line-clamp-3 text-sm">
                  {demand.description}
                </p>
              </div>
              <div className="space-y-2">
                <p className="font-semibold">Documents:</p>
                <div className="flex flex-wrap gap-4">
                  {demand.avatar_url && (
                    <FileDialog
                      file={{
                        name: 'Avatar',
                        url: demand.avatar_url,
                        type: 'image',
                      }}
                      width={60}
                      height={60}
                      classNameImage="rounded-full"
                    />
                  )}
                  {demand.banner_url && (
                    <FileDialog
                      file={{
                        name: 'Banner',
                        url: demand.banner_url,
                        type: 'image',
                      }}
                      width={120}
                      height={40}
                    />
                  )}
                  {demand.identity_url && (
                    <FileDialog
                      file={{
                        name: 'Document Identité',
                        url: demand.identity_url,
                        type: 'link',
                      }}
                    />
                  )}
                  {demand.identity_agency_url && (
                    <FileDialog
                      file={{
                        name: 'Document Identité Agence',
                        url: demand.identity_agency_url,
                        type: 'link',
                      }}
                    />
                  )}
                  {demand.autorisation_url && (
                    <FileDialog
                      file={{
                        name: 'Autorisation',
                        url: demand.autorisation_url,
                        type: 'link',
                      }}
                    />
                  )}
                </div>
              </div>
            </CardContent>
            <CardFooter className="flex justify-between">
              <p className="text-muted-foreground text-sm">
                Créé le {new Date(demand.created_at).toLocaleDateString()}
              </p>
              <div className="space-x-2">
                <Button
                  variant="outline"
                  asLink
                  href={`/profil/${demand.username}`}
                >
                  Voir le profil
                </Button>
                <AlertAction
                  demandId={demand.id}
                  is_accepting
                  user_id={demand.user_id}
                />
                <AlertAction
                  demandId={demand.id}
                  is_accepting={false}
                  user_id={demand.user_id}
                />
              </div>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}
