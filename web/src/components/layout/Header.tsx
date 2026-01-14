"use client"

import { Bell, Search, ChevronDown } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

export function DashboardHeader() {
    return (
        <header className="sticky top-0 z-40 flex h-20 w-full items-center border-b-2 border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80 px-8">
            {/* Search */}
            <div className="flex items-center gap-4 flex-1">
                <div className="relative w-full max-w-md">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                        type="search"
                        placeholder="Search candidates, jobs, applications..."
                        className="pl-10 h-11 border-2 bg-background focus-visible:ring-primary focus-visible:ring-2 focus-visible:border-primary"
                    />
                </div>
            </div>

            {/* Right Section */}
            <div className="flex items-center gap-2">
                {/* Quick Actions */}
                <div className="hidden lg:flex items-center gap-1 mr-2">
                    <button className="px-3 py-2 text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-accent/50 rounded-sm transition-colors">
                        Post Job
                    </button>
                    <button className="px-3 py-2 text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-accent/50 rounded-sm transition-colors">
                        Schedule
                    </button>
                </div>

                <div className="h-8 w-px bg-border mx-2" />

                {/* Notifications */}
                <button className="relative p-2 hover:bg-accent/50 rounded-sm transition-colors group">
                    <Bell className="h-5 w-5 text-muted-foreground group-hover:text-foreground" />
                    <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-primary ring-2 ring-background"></span>
                </button>

                {/* User Menu */}
                <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                        <button className="flex items-center gap-3 px-2 py-1.5 hover:bg-accent/50 rounded-sm transition-colors">
                            <Avatar className="h-8 w-8 border-2 border-border">
                                <AvatarImage src="/avatars/01.png" alt="@user" />
                                <AvatarFallback className="bg-primary text-primary-foreground font-semibold text-sm">
                                    JD
                                </AvatarFallback>
                            </Avatar>
                            <div className="hidden md:flex flex-col items-start">
                                <span className="text-sm font-medium leading-none">John Doe</span>
                                <span className="text-xs text-muted-foreground leading-none mt-1">HR Admin</span>
                            </div>
                            <ChevronDown className="h-4 w-4 text-muted-foreground hidden md:block" />
                        </button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent className="w-56 border-2" align="end" forceMount>
                        <DropdownMenuLabel className="font-normal">
                            <div className="flex flex-col space-y-1">
                                <p className="text-sm font-semibold leading-none">John Doe</p>
                                <p className="text-xs leading-none text-muted-foreground">
                                    john@hirenow.com
                                </p>
                            </div>
                        </DropdownMenuLabel>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem className="cursor-pointer">
                            <span>Profile</span>
                        </DropdownMenuItem>
                        <DropdownMenuItem className="cursor-pointer">
                            <span>Settings</span>
                        </DropdownMenuItem>
                        <DropdownMenuItem className="cursor-pointer">
                            <span>Billing</span>
                        </DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem className="text-destructive cursor-pointer">
                            <span>Log out</span>
                        </DropdownMenuItem>
                    </DropdownMenuContent>
                </DropdownMenu>
            </div>
        </header>
    )
}
