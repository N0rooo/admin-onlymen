'use client';

import React, { useState } from 'react';
import { Dialog, DialogContent, DialogTrigger } from '@/app/components/ui/dialog';
import Image from 'next/image';
import Link from 'next/link';
import { FileText } from 'lucide-react';
  import Loader from '@/app/components/Loader';
import { DialogTitle } from '@radix-ui/react-dialog';
import { cn } from '@/app/utils/functions/utils';

type Props = {
  classNameImage?: string;
  width?: number;
  height?: number;
  file: {
    name: string | null;
    type: string | null;
    url: string | null;
  } | null;
};

export default function FileDialog({
  file,
  classNameImage,
  width = 200,
  height = 110,
}: Props) {
  const [isFileLoading, setIsFileLoading] = useState(true);
  const [isZoomedImgLoading, setIsZoomedImgLoading] = useState(true);

  if (!file?.url) return null;

  const isImage = file.type?.includes('image');

  const FilePreview = () => (
    <div className="bg-muted hover:bg-muted/80 relative flex size-[100px] items-center justify-center rounded-lg border transition-all">
      {isImage ? (
        <Image
          src={file.url ?? ''}
          alt={file.name || 'image'}
          width={width}
          height={height}
          className={cn(
            'h-full w-full rounded-lg object-cover',
            classNameImage
          )}
          onLoadingComplete={() => setIsFileLoading(false)}
          onError={() => setIsFileLoading(false)}
        />
      ) : (
        <FileText strokeWidth={1} size={58} />
      )}
    </div>
  );

  return isImage ? (
    <Dialog>
      <DialogTrigger>
        <FilePreview />
      </DialogTrigger>
      <DialogContent className="flex w-fit max-w-full items-center justify-center border-0 bg-transparent">
        <DialogTitle className="sr-only">
          {file.name || 'Image preview'}
        </DialogTitle>
        {isZoomedImgLoading && (
          <div className="absolute flex w-full items-center justify-center">
            <Loader />
          </div>
        )}
        <Image
          src={file.url}
          alt={file.name || 'image'}
          width={800}
          height={800}
          className="max-h-[80vh] w-auto"
          onLoadingComplete={() => setIsZoomedImgLoading(false)}
          onError={() => setIsZoomedImgLoading(false)}
        />
      </DialogContent>
    </Dialog>
  ) : (
    <Link
      href={file.url}
      target="_blank"
      rel="noopener noreferrer"
      className="flex h-full w-[100px] flex-col items-center"
    >
      <FilePreview />
    </Link>
  );
}
