"use client";
import React from 'react'
import Link from 'next/link'

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-background border-t border-border py-6 mt-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center">
        <p className="text-sm text-muted-foreground">
          © {year} AnySoft Template. All rights reserved.
        </p>
        <nav className="flex space-x-4 mt-4 md:mt-0">
          <Link href="#" className="text-sm text-muted-foreground hover:text-foreground">
            About
          </Link>
          <Link href="#" className="text-sm text-muted-foreground hover:text-foreground">
            Privacy Policy
          </Link>
          <Link href="#" className="text-sm text-muted-foreground hover:text-foreground">
            Terms of Service
          </Link>
          <Link href="#" className="text-sm text-muted-foreground hover:text-foreground">
            Contact
          </Link>
        </nav>
      </div>
    </footer>
  )
}
