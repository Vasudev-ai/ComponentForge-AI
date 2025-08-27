import Link from 'next/link';
import Image from 'next/image';
import { Heart, GitFork, Eye } from 'lucide-react';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import type { Component } from '@/lib/mock-data';
import { Button } from './ui/button';

interface ComponentCardProps {
  component: Component;
}

export default function ComponentCard({ component }: ComponentCardProps) {
  return (
    <Card className="flex flex-col overflow-hidden transition-all hover:shadow-lg hover:-translate-y-1">
      <Link href={`/c/${component.id}`} className="block group">
        <div className="aspect-video overflow-hidden">
          <Image
            src={component.previewUrl}
            alt={component.name}
            width={600}
            height={400}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
            data-ai-hint={component.dataAiHint}
          />
        </div>
      </Link>
      <CardHeader>
        <CardTitle className="truncate font-headline text-xl">{component.name}</CardTitle>
        <div className="flex items-center gap-2 pt-2">
          <Avatar className="h-6 w-6">
            <AvatarImage src={component.creatorAvatar} alt={component.creatorName} />
            <AvatarFallback>{component.creatorName?.charAt(0)}</AvatarFallback>
          </Avatar>
          <span className="text-sm text-muted-foreground">by {component.creatorName}</span>
        </div>
      </CardHeader>
      <CardContent className="flex-grow">
        <div className="flex flex-wrap gap-2">
          {component.tags.map((tag) => (
            <Badge key={tag} variant="secondary" className="font-normal">{tag}</Badge>
          ))}
        </div>
      </CardContent>
      <CardFooter className="flex justify-between items-center text-muted-foreground">
        <div className="flex gap-4">
          <Button variant="ghost" size="sm" className="flex items-center gap-1.5 px-2">
            <Heart className="h-4 w-4" />
            <span>{component.likes.toLocaleString()}</span>
          </Button>
          <Button variant="ghost" size="sm" className="flex items-center gap-1.5 px-2">
            <GitFork className="h-4 w-4" />
            <span>{component.remixes.toLocaleString()}</span>
          </Button>
        </div>
        <Button asChild variant="secondary" size="sm">
          <Link href={`/c/${component.id}`}>
            <Eye className="mr-2 h-4 w-4" />
            View
          </Link>
        </Button>
      </CardFooter>
    </Card>
  );
}
