import { Button } from "@/components/ui/button"
import { ArrowLeft, Sparkles, MessageCircle, ShieldCheck } from "lucide-react"
import Image from "next/image"

export function Hero() {
  const whatsappUrl = "https://wa.me/966582684192";
  const heroImgUrl = "https://www.alahli.com/-/media/project/snb/snb-web/02-2-al-wessam-gold/resized/component-02--priority--wessam-rmwelcoming-male-dsc0143-edited-desktop-506--348.jpg?h=348&iar=0&w=506&hash=70AA906D5C9071AF5F1EF617F6946526";

  return (
    <section className="relative overflow-hidden py-12 md:py-24 bg-gradient-to-b from-secondary to-background">
      <div className="container mx-auto px-4 grid md:grid-cols-2 gap-12 items-center">
        <div className="space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/10 text-accent text-sm font-medium border border-accent/20">
            <ShieldCheck className="h-4 w-4" />
            <span>حلول استشارية وإدارية مستقلة</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold leading-tight text-primary font-headline">
            تيسير المسارات الإجرائية والخدمات الإدارية العامة
          </h1>
          <p className="text-lg text-muted-foreground max-w-lg">
            نقدم مساندة مهنية من خلال مكتبنا الاستشاري في تنظيم المعاملات الرسمية، ودعم استيفاء الوثائق، ومساندة المؤسسات في كافة المتطلبات الإدارية المعتمدة.
          </p>
          <div className="flex flex-wrap gap-4">
            <Button size="lg" className="bg-primary text-white px-8">استكشف خدماتنا الاستشارية</Button>
            <Button size="lg" variant="outline" className="border-green-600 text-green-600 hover:bg-green-50 flex gap-2" asChild>
              <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                <MessageCircle className="h-5 w-5" />
                تواصل للاستفسار عبر واتساب
              </a>
            </Button>
          </div>
        </div>
        <div className="relative aspect-video md:aspect-square rounded-2xl overflow-hidden shadow-2xl border-4 border-white">
          <Image
            src={heroImgUrl}
            alt="الشمري للخدمات الاستشارية"
            fill
            className="object-cover"
            priority
            data-ai-hint="professional consultant"
          />
        </div>
      </div>
    </section>
  )
}
