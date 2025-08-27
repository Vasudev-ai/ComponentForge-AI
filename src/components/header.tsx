'use client';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Gift, Bell } from 'lucide-react';
import { useAuth } from '@/hooks/use-auth';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from './ui/dropdown-menu';
import LovableIcon from './lovable-icon';

export default function Header() {
    const { user, loading } = useAuth();
    // Mocking user for display
    const displayUser = {
        uid: '12345',
        email: 'sg.surya@example.com',
        displayName: 'sg surya\'s',
        photoURL: ''
    };


    return (
        <header style={{ '--header-height': '64px' } as React.CSSProperties} className="sticky top-0 z-50 w-full border-b border-white/10 bg-transparent backdrop-blur-sm">
            <div className="container flex h-16 items-center">
                <Link href="/" className="mr-6 flex items-center space-x-2">
                    <LovableIcon />
                    <span className="font-bold text-lg text-white">Lovable</span>
                </Link>
                <nav className="hidden md:flex items-center space-x-6 text-sm font-medium">
                    <Link href="#" className="transition-colors text-gray-300 hover:text-white">
                        Community
                    </Link>
                    <Link href="#" className="transition-colors text-gray-300 hover:text-white">
                        Pricing
                    </Link>
                    <Link href="#" className="transition-colors text-gray-300 hover:text-white">
                        Enterprise
                    </Link>
                    <Link href="#" className="transition-colors text-gray-300 hover:text-white">
                        Learn
                    </Link>
                    <Link href="#" className="transition-colors text-gray-300 hover:text-white">
                        Launched
                    </Link>
                </nav>
                <div className="flex flex-1 items-center justify-end space-x-4">
                     {loading ? (
                        <div className="h-8 w-48 bg-white/10 animate-pulse rounded-md" />
                    ) : (
                        <>
                            <Button variant="ghost" size="icon" className="text-gray-300 hover:text-white hover:bg-white/10">
                                <Gift className="h-5 w-5" />
                            </Button>
                            <Button variant="ghost" size="icon" className="text-gray-300 hover:text-white hover:bg-white/10 relative">
                                <Bell className="h-5 w-5" />
                                <span className="absolute top-1 right-1.5 h-2 w-2 rounded-full bg-red-500"></span>
                            </Button>
                            <DropdownMenu>
                                <DropdownMenuTrigger asChild>
                                    <Button variant="ghost" className="relative h-8 rounded-full px-2 text-white hover:bg-white/10">
                                        <div className="flex items-center gap-2">
                                            <Avatar className="h-7 w-7 bg-purple-500">
                                                <AvatarFallback className="bg-purple-600 text-sm">S</AvatarFallback>
                                            </Avatar>
                                            <span className="text-sm">{displayUser.displayName}</span>
                                        </div>
                                    </Button>
                                </DropdownMenuTrigger>
                                <DropdownMenuContent className="w-56" align="end" forceMount>
                                    <DropdownMenuLabel className="font-normal">
                                        <div className="flex flex-col space-y-1">
                                            <p className="text-sm font-medium leading-none">{displayUser.displayName}</p>
                                            <p className="text-xs leading-none text-muted-foreground">
                                                {displayUser.email}
                                            </p>
                                        </div>
                                    </DropdownMenuLabel>
                                    <DropdownMenuSeparator />
                                    <DropdownMenuItem>Profile</DropdownMenuItem>
                                    <DropdownMenuItem>My Components</DropdownMenuItem>
                                    <DropdownMenuSeparator />
                                    <DropdownMenuItem>Log out</DropdownMenuItem>
                                </DropdownMenuContent>
                            </DropdownMenu>
                        </>
                    )}
                </div>
            </div>
        </header>
    );
}
