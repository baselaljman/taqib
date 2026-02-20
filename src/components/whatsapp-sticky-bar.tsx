"use client"

import { MessageCircle } from "lucide-react"
import { Button } from "@/components/ui/button"

export function WhatsappStickyBar() {
  const whatsappUrl = "https://wa.me/966582684192";

  return (
    <div className="fixed bottom-0 left-0 right-0 z-[100] p-4 md:p-6 bg-transparent pointer-events-none">
      <div className="container mx-auto max-w-5xl pointer-events-auto">
        <Button 
          size="lg" 
          className="w-full bg-green-600 hover:bg-green-700 text-white shadow-2xl rounded-2xl py-7 text-lg md:text-xl font-bold gap-3 border-2 border-white/20 animate-in slide-in-from-bottom-10 duration-500"
          asChild
        >
          <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
            <MessageCircle className="h-6 w-6 md:h-7 md:w-7" />
            نستقبل جميع الاستفسارات من الأفراد والمؤسسات - تواصل معنا عبر واتساب الآن
          </a>
        </Button>
      </div>
    </div>
  )
}
