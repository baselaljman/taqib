"use client"

import Link from "next/link"
import { ShieldCheck, LayoutDashboard, Menu, MessageCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { useState, useEffect } from "react"

export function Navbar() {
  const [mounted, setMounted] = useState(false)
  const whatsappUrl = "https://wa.me/966582684192";

  useEffect(() => {
    setMounted(true)
  }, [])

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/80 backdrop-blur-md">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <div className="flex items-center gap-2">
          <Link href="/" className="flex items-center gap-2 font-headline text-xl font-bold text-primary">
            <ShieldCheck className="h-8 w-8 text-accent" />
            <span>الشمري للخدمات الإجرائية</span>
          </Link>
        </div>

        <nav className="hidden lg:flex items-center gap-6">
          <Link href="/" className="text-sm font-medium hover:text-accent transition-colors">الرئيسية</Link>
          <Link href="#services" className="text-sm font-medium hover:text-accent transition-colors">تيسير الإجراءات</Link>
          <Link href="#tools" className="text-sm font-medium hover:text-accent transition-colors">أدوات الدعم الذكية</Link>
          <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="text-sm font-medium hover:text-accent transition-colors text-green-600 font-bold flex items-center gap-1">
            <MessageCircle className="h-4 w-4" />
            تواصل واتساب
          </a>
        </nav>

        <div className="flex items-center gap-3">
          <Button variant="outline" size="sm" asChild className="hidden sm:flex border-accent text-accent hover:bg-accent hover:text-white">
            <Link href="/dashboard" className="flex items-center gap-2">
              <LayoutDashboard className="h-4 w-4" />
              المعاملات النشطة
            </Link>
          </Button>
          <Button size="sm" className="bg-primary text-white hover:bg-primary/90">
            الدخول للنظام
          </Button>
          
          {mounted ? (
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="lg:hidden">
                  <Menu className="h-6 w-6" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right">
                <nav className="flex flex-col gap-4 mt-8">
                  <Link href="/" className="text-lg font-medium">الرئيسية</Link>
                  <Link href="#services" className="text-lg font-medium">تيسير الإجراءات</Link>
                  <Link href="#tools" className="text-lg font-medium">أدوات الدعم الذكية</Link>
                  <Link href="/dashboard" className="text-lg font-medium">المعاملات النشطة</Link>
                  <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="text-lg font-medium text-green-600 flex items-center gap-2">
                    <MessageCircle className="h-5 w-5" />
                    تواصل واتساب
                  </a>
                </nav>
              </SheetContent>
            </Sheet>
          ) : (
            <Button variant="ghost" size="icon" className="lg:hidden">
              <Menu className="h-6 w-6" />
            </Button>
          )}
        </div>
      </div>
    </header>
  )
}
