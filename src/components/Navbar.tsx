"use client";

import { useState } from "react";
import {
  Search,
  Menu,
  X,
  Users,
  BookOpen,
  User,
  Bell,
  MessageSquare,
  Heart,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ClerkLoaded, ClerkLoading } from "@clerk/nextjs";
import { SignedIn, SignedOut, UserButton } from "@clerk/clerk-react";
import Link from "next/link";

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <>
      <nav className="bg-white border-b border-gray-200 sticky top-0 z-50 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <div className="flex-shrink-0">
              <img className="w-28" src="../images/logo.png" alt="" />
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8">
              <a
                href="/friends"
                className="flex items-center space-x-2 text-gray-700 hover:text-indigo-600 transition-colors duration-200 font-medium"
              >
                <Users className="h-4 w-4" />
                <span>Friends</span>
              </a>
              <a
                href="/stories"
                className="flex items-center space-x-2 text-gray-700 hover:text-indigo-600 transition-colors duration-200 font-medium"
              >
                <BookOpen className="h-4 w-4" />
                <span>Stories</span>
              </a>
            </div>

            {/* Search Bar */}
            <div className="hidden md:flex flex-1 max-w-md mx-8">
              <div className="relative w-full">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Search className="h-4 w-4 text-gray-400" />
                </div>
                <Input
                  type="text"
                  placeholder="Search InnoLink..."
                  className="pl-10 pr-4 py-2 w-full border-gray-300 rounded-full focus:ring-2 focus:ring-indigo-500 focus:border-transparent bg-gray-50 hover:bg-white transition-colors duration-200"
                />
              </div>
            </div>

            {/* Desktop Auth Buttons */}
            <ClerkLoading>
              <div className="flex flex-row gap-2">
                <div className="w-4 h-4 rounded-full bg-blue-700 animate-bounce"></div>
                <div className="w-4 h-4 rounded-full bg-blue-700 animate-bounce [animation-delay:-.3s]"></div>
                <div className="w-4 h-4 rounded-full bg-blue-700 animate-bounce [animation-delay:-.5s]"></div>
              </div>
            </ClerkLoading>
            <ClerkLoaded>
              <SignedIn>
                <div className="hidden md:flex items-center space-x-4">
                  <a
                    href="/notifications"
                    className="text-gray-700 hover:text-indigo-600 transition-colors duration-200"
                    title="Notifications"
                  >
                    <Bell className="h-5 w-5" />
                  </a>
                  <a
                    href="/messages"
                    className="text-gray-700 hover:text-indigo-600 transition-colors duration-200"
                    title="Messages"
                  >
                    <MessageSquare className="h-5 w-5" />
                  </a>
                  <a
                    href="/followers"
                    className="text-gray-700 hover:text-indigo-600 transition-colors duration-200"
                    title="Followers"
                  >
                    <Heart className="h-5 w-5" />
                  </a>
                  <UserButton afterSignOutUrl="/sign-in" />
                </div>
              </SignedIn>
              <SignedOut>
                <div className="hidden md:flex items-center space-x-4">
                  <Link href={"/sign-in"}>
                    <Button
                      variant="ghost"
                      className="text-gray-700 hover:text-indigo-600 hover:bg-indigo-50 transition-all duration-200"
                    >
                      Login
                    </Button>
                  </Link>
                  <Link href={"/sign-up"}>
                    <Button className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-2 rounded-full transition-all duration-200 shadow-md hover:shadow-lg">
                      Sign Up
                    </Button>
                  </Link>
                </div>
              </SignedOut>
            </ClerkLoaded>

            {/* Mobile menu button and UserButton */}
            <div className="md:hidden flex items-center space-x-2">
              <ClerkLoaded>
                <SignedIn>
                  <UserButton afterSignOutUrl="/sign-in" />
                </SignedIn>
              </ClerkLoaded>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="text-gray-700 hover:text-indigo-600 cursor-pointer"
              >
                {isMenuOpen ? (
                  <X className="h-6 w-6" />
                ) : (
                  <Menu className="h-6 w-6" />
                )}
              </Button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Sidebar */}
      <div
        className={`fixed top-0 right-0 h-full w-80 bg-white shadow-xl z-50 md:hidden transform transition-transform duration-300 ease-in-out ${
          isMenuOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex flex-col h-full">
          {/* Sidebar Header */}
          <div className="flex items-center justify-end p-4 border-b border-gray-200">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsMenuOpen(false)}
              className="text-gray-700 hover:text-indigo-600 cursor-pointer"
            >
              <X className="h-6 w-6" />
            </Button>
          </div>

          {/* Sidebar Content */}
          <div className="flex-1 overflow-y-auto p-4">
            {/* Mobile Search */}
            <div className="mb-6">
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Search className="h-4 w-4 text-gray-400" />
                </div>
                <Input
                  type="text"
                  placeholder="Search InnoLink..."
                  className="pl-10 pr-4 py-2 w-full border-gray-300 rounded-full focus:ring-2 focus:ring-indigo-500 focus:border-transparent bg-gray-50"
                />
              </div>
            </div>

            {/* Navigation Links */}
            <div className="space-y-2 mb-6">
              <a
                href="/friends"
                className="flex items-center space-x-3 px-4 py-3 rounded-lg text-gray-700 hover:text-indigo-600 hover:bg-indigo-50 transition-all duration-200"
                onClick={() => setIsMenuOpen(false)}
              >
                <Users className="h-5 w-5" />
                <span className="font-medium">Friends</span>
              </a>
              <a
                href="/stories"
                className="flex items-center space-x-3 px-4 py-3 rounded-lg text-gray-700 hover:text-indigo-600 hover:bg-indigo-50 transition-all duration-200"
                onClick={() => setIsMenuOpen(false)}
              >
                <BookOpen className="h-5 w-5" />
                <span className="font-medium">Stories</span>
              </a>
            </div>

            {/* Auth Buttons */}
            <ClerkLoaded>
              <SignedIn>
                <div className="space-y-2 mb-6">
                  <a
                    href="/notifications"
                    className="flex items-center space-x-3 px-4 py-3 rounded-lg text-gray-700 hover:text-indigo-600 hover:bg-indigo-50 transition-all duration-200"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    <Bell className="h-5 w-5" />
                    <span className="font-medium">Notifications</span>
                  </a>
                  <a
                    href="/messages"
                    className="flex items-center space-x-3 px-4 py-3 rounded-lg text-gray-700 hover:text-indigo-600 hover:bg-indigo-50 transition-all duration-200"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    <MessageSquare className="h-5 w-5" />
                    <span className="font-medium">Messages</span>
                  </a>
                  <a
                    href="/followers"
                    className="flex items-center space-x-3 px-4 py-3 rounded-lg text-gray-700 hover:text-indigo-600 hover:bg-indigo-50 transition-all duration-200"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    <Heart className="h-5 w-5" />
                    <span className="font-medium">Followers</span>
                  </a>
                </div>
              </SignedIn>
              <SignedOut>
                <div className="space-y-3">
                  <Link href="/sign-in">
                    <Button
                      className="group w-full cursor-pointer rounded-full relative h-12 overflow-hidden overflow-x-hidden bg-[#38BDF8] px-8 py-2 text-neutral-50"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      <span className="relative z-10">Login</span>
                      <span className="absolute inset-0 overflow-hidden rounded-md bg-[#38BDF8]">
                        <span className="absolute left-0 aspect-square w-full origin-center -translate-x-full rounded-full bg-indigo-600 transition-all duration-500 group-hover:-translate-x-0 group-hover:scale-150"></span>
                      </span>
                    </Button>
                  </Link>
                  <Link href="/sign-up">
                    <Button
                      className="group w-full cursor-pointer rounded-full relative h-12 overflow-hidden overflow-x-hidden bg-indigo-600 px-8 py-2 text-neutral-50"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      <span className="relative z-10">Sign Up</span>
                      <span className="absolute inset-0 overflow-hidden rounded-md bg-indigo-600">
                        <span className="absolute left-0 aspect-square w-full origin-center -translate-x-full rounded-full bg-[#38BDF8] transition-all duration-500 group-hover:-translate-x-0 group-hover:scale-150"></span>
                      </span>
                    </Button>
                  </Link>
                </div>
              </SignedOut>
            </ClerkLoaded>
          </div>
        </div>
      </div>
    </>
  );
}