'use client';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Bell, PlusCircle } from 'lucide-react';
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
import ComponentForgeAiIcon from './lovable-icon';
import { auth } from '@/lib/firebase';
import { signOut } from 'firebase/auth';
import { useRouter } from 'next/navigation';

export default function Header() {
    const { user, loading } = useAuth();
    const router = useRouter();

    const handleLogout = async () => {
        await signOut(auth);
        router.push('/login');
    };

    return (
        <header style={{ '--header-height': '64px' } as React.CSSProperties} className="sticky top-5 z-50 w-full">
            <div className="container flex h-16 items-center justify-between border border-white/10 bg-black/10 backdrop-blur-[20px] rounded-[30px]">
                <div className="flex items-center justify-start flex-1">
                    <Link href="/" className="mr-6 flex items-center space-x-2">
                        <ComponentForgeAiIcon />
                        <span className="font-bold text-lg text-foreground">ComponentForge AI</span>
                    </Link>
                </div>

                <nav className="hidden md:flex items-center space-x-6 text-sm font-medium">
                    <Link href="/community" className="transition-colors text-muted-foreground hover:text-foreground">
                        Community
                    </Link>
                    <Link href="#" className="transition-colors text-muted-foreground hover:text-foreground">
                        Pricing
                    </Link>
                    <Link href="#" className="transition-colors text-muted-foreground hover:text-foreground">
                        Enterprise
                    </Link>
                </nav>
                
                <div className="flex flex-1 items-center justify-end space-x-2">
                     {loading ? (
                        <div className="h-9 w-48 bg-muted animate-pulse rounded-md" />
                    ) : user ? (
                        <>
                            <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-foreground hover:bg-muted">
                                <Bell className="h-5 w-5" />
                            </Button>
                            <DropdownMenu>
                                <DropdownMenuTrigger asChild>
                                    <Button variant="ghost" className="relative h-9 w-9 rounded-full">
                                      <Avatar className="h-8 w-8 bg-primary/10">
                                          <AvatarImage src={user.photoURL || ''} alt={user.displayName || 'User'} />
                                          <AvatarFallback className="bg-primary/20 text-primary font-semibold">
                                              {user.displayName?.charAt(0).toUpperCase()}
                                          </AvatarFallback>
                                      </Avatar>
                                    </Button>
                                </DropdownMenuTrigger>
                                <DropdownMenuContent className="w-56" align="end" forceMount>
                                    <DropdownMenuLabel className="font-normal">
                                        <div className="flex flex-col space-y-1">
                                            <p className="text-sm font-medium leading-none">{user.displayName}</p>
                                            <p className="text-xs leading-none text-muted-foreground">
                                                {user.email}
                                            </p>
                                        </div>
                                    </DropdownMenuLabel>
                                    <DropdownMenuSeparator />
                                    <DropdownMenuItem>Profile</DropdownMenuItem>
                                    <DropdownMenuItem>My Components</DropdownMenuItem>
                                    <DropdownMenuSeparator />
                                    <DropdownMenuItem onClick={handleLogout}>Log out</DropdownMenuItem>
                                </DropdownMenuContent>
                            </DropdownMenu>
                        </>
                    ) : (
                       <div className="flex items-center gap-2">
                            <Button variant="ghost" asChild>
                                <Link href="/login">Log In</Link>
                            </Button>
                            <Button asChild className="bg-fuchsia-500 hover:bg-fuchsia-600 text-white rounded-full">
                                <Link href="/signup">Sign Up <PlusCircle className="ml-2" /></Link>
                            </Button>
                       </div>
                    )}
                </div>
            </div>
        </header>
    );
}
