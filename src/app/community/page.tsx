'use client';
import { useState, useEffect } from 'react';
import ComponentCard from '@/components/component-card';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Search } from 'lucide-react';
import { collection, getDocs, query, orderBy } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import type { Component } from '@/lib/mock-data';
import { Skeleton } from '@/components/ui/skeleton';

export default function CommunityPage() {
    const [components, setComponents] = useState<Component[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const fetchComponents = async () => {
            try {
                const componentsCollection = collection(db, 'components');
                const q = query(componentsCollection, orderBy('createdAt', 'desc'));
                const querySnapshot = await getDocs(q);
                const componentsData = querySnapshot.docs.map(doc => ({
                    id: doc.id,
                    ...doc.data(),
                    // Firestore might not have all fields, so provide defaults
                    name: doc.data().prompt, 
                    creator: doc.data().creatorName,
                    avatar: doc.data().creatorAvatar,
                    previewUrl: doc.data().previewUrl || `https://picsum.photos/seed/${doc.id}/600/400`,
                    likes: doc.data().likes || 0,
                    remixes: doc.data().remixes || 0,
                    tags: doc.data().tags || [],
                    dataAiHint: doc.data().prompt.split(' ').slice(0,2).join(' ') || 'UI component'
                })) as Component[];
                setComponents(componentsData);
            } catch (error) {
                console.error("Error fetching components:", error);
            } finally {
                setIsLoading(false);
            }
        };

        fetchComponents();
    }, []);

    return (
        <div className="container mx-auto px-4 py-8">
            <section className="text-center mb-12">
                <h1 className="text-4xl md:text-5xl font-bold font-headline mb-3">Community Gallery</h1>
                <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                    Explore components crafted by our community. Remix, learn, and get inspired.
                </p>
            </section>
            
            <div className="mb-8 p-4 bg-card border rounded-lg flex flex-col md:flex-row gap-4 items-center">
                <div className="relative w-full md:flex-grow">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                    <Input placeholder="Search components..." className="pl-10 w-full" />
                </div>
                <div className="flex gap-4 w-full md:w-auto">
                    <Select defaultValue="newest">
                        <SelectTrigger className="w-full md:w-[180px]">
                            <SelectValue placeholder="Sort by" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="newest">Newest</SelectItem>
                            <SelectItem value="popular">Most Liked</SelectItem>
                            <SelectItem value="remixed">Most Remixed</SelectItem>
                        </SelectContent>
                    </Select>
                     <Select>
                        <SelectTrigger className="w-full md:w-[180px]">
                            <SelectValue placeholder="Filter by tag" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="all">All Tags</SelectItem>
                            <SelectItem value="card">Card</SelectItem>
                            <SelectItem value="form">Form</SelectItem>
                            <SelectItem value="navbar">Navbar</SelectItem>
                             <SelectItem value="gallery">Gallery</SelectItem>
                        </SelectContent>
                    </Select>
                </div>
            </div>

            {isLoading ? (
                 <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {Array.from({ length: 6 }).map((_, i) => (
                        <div key={i} className="flex flex-col space-y-3">
                            <Skeleton className="h-[225px] w-full rounded-xl" />
                            <div className="space-y-2">
                                <Skeleton className="h-4 w-[250px]" />
                                <Skeleton className="h-4 w-[200px]" />
                            </div>
                        </div>
                    ))}
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {components.map((component) => (
                        <ComponentCard key={component.id} component={component} />
                    ))}
                </div>
            )}
        </div>
    );
}
