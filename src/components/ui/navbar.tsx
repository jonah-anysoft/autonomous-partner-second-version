"use client";

import Link from "next/link";
import { Brain, Bell, Settings, User, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-white shadow-sm px-4 sm:px-6 lg:px-8">
      <div className="container mx-auto px-0 flex h-16 items-center justify-between">
        <div className="flex items-center gap-8">
          <Link href="/" className="flex items-center gap-2">
            <div className="flex items-center space-x-2">
              <Brain className="h-8 w-8 text-blue-600" />
              <span className="font-bold text-xl bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                ChannelForce AI
              </span>
            </div>
          </Link>
          <nav className="hidden lg:flex gap-6">
            <Link href="/" className="text-sm font-medium transition-colors hover:text-blue-600 text-gray-700">
              Dashboard
            </Link>
            <Link href="/partners" className="text-sm font-medium transition-colors hover:text-blue-600 text-gray-500">
              Partners
            </Link>
            <Link href="/deals" className="text-sm font-medium transition-colors hover:text-blue-600 text-gray-500">
              Deals
            </Link>
            <Link href="/analytics" className="text-sm font-medium transition-colors hover:text-blue-600 text-gray-500">
              Analytics
            </Link>
            <Link href="/enablement" className="text-sm font-medium transition-colors hover:text-blue-600 text-gray-500">
              Enablement
            </Link>
            <Link href="/portal" className="text-sm font-medium transition-colors hover:text-blue-600 text-gray-500">
              Portal
            </Link>
          </nav>
        </div>
        
        <div className="flex items-center gap-4">
          {/* AI Search */}
          <div className="hidden md:flex relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
            <Input 
              placeholder="Ask AI anything..." 
              className="pl-10 w-64 bg-gray-50 border-gray-200"
            />
          </div>
          
          {/* Notifications */}
          <Button variant="ghost" size="sm" className="relative">
            <Bell className="h-5 w-5" />
            <Badge className="absolute -top-2 -right-2 h-5 w-5 p-0 text-xs">
              3
            </Badge>
          </Button>
          
          {/* Settings */}
          <Button variant="ghost" size="sm">
            <Settings className="h-5 w-5" />
          </Button>
          
          {/* User Profile */}
          <Button variant="ghost" size="sm" className="flex items-center gap-2">
            <User className="h-5 w-5" />
            <span className="hidden md:inline text-sm">Michelle A.</span>
          </Button>
        </div>
      </div>
    </header>
  );
}
