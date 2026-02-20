import { Button } from "@/components/ui/button"
import { ArrowLeft, Sparkles } from "lucide-react"
import Image from "next/image"
import { PlaceHolderImages } from "@/lib/placeholder-images"

export function Hero() {
  const heroImg = PlaceHolderImages.find(img => img.id === 'hero-government')

  return (
    <section className="relative overflow-hidden py-12 md:py-24 bg-gradient-to-b from-secondary to-background">
      <div className="container mx-auto px-4 grid md:grid-cols-2 gap-12 items-center">
        <div className="space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/10 text-accent text-sm font-medium">
            <Sparkles className="h-4 w-4" />
            <span>مدعوم بالذكاء الصناعي</span>
          </div>
          <h1 className="text-4xl md:text-6xl font-bold leading-tight text-primary font-headline">
            مرحباً بك في الموقع الرسمي لخدماتنا الحكومية الإلكترونية
          </h1>
          <p className="text-lg text-muted-foreground max-w-lg">
            نحن هنا لخدمتك! نقدم مجموعة من الخدمات العامة الإلكترونية التي تسهل عليك إنجاز المعاملات الحكومية بكل سلاسة وشفافية، مع ضمان الدقة والسرعة.
          </p>
          <div className="flex flex-wrap gap-4">
            <Button size="lg" className="bg-primary text-white px-8">ابدأ الآن</Button>
            <Button size="lg" variant="outline" className="border-accent text-accent">استكشف الخدمات</Button>
          </div>
        </div>
        <div className="relative aspect-video md:aspect-square rounded-2xl overflow-hidden shadow-2xl border-4 border-white">
          {heroImg && (
            <Image
              src={heroImg.imageUrl}
              alt={heroImg.description}
              fill
              className="object-cover"
              data-ai-hint={heroImg.imageHint}
            />
          )}
        </div>
      </div>
    </section>
  )
}