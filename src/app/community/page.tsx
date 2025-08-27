import ComponentCard from '@/components/component-card';
import { communityComponents } from '@/lib/mock-data';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Search } from 'lucide-react';

export default function CommunityPage() {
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

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {communityComponents.map((component) => (
                    <ComponentCard key={component.id} component={component} />
                ))}
            </div>
        </div>
    );
}
