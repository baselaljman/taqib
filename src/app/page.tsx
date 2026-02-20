import { Navbar } from "@/components/navbar"
import { Hero } from "@/components/hero"
import { ServicesSection } from "@/components/services-section"
import { AITools } from "@/components/ai-tools"
import { Shield, CheckCircle, Zap, Headphones, ArrowLeft } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      
      <main className="flex-1">
        <Hero />
        
        <ServicesSection />
        
        <AITools />

        <section className="py-20 bg-primary text-white overflow-hidden relative">
          <div className="absolute top-0 right-0 w-64 h-64 bg-accent/20 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl" />
          <div className="container mx-auto px-4 relative">
            <div className="text-center mb-16 space-y-4">
              <h2 className="text-3xl md:text-4xl font-bold font-headline">لماذا تختار Muneer؟</h2>
              <p className="text-primary-foreground/70 max-w-2xl mx-auto">نلتزم بأعلى معايير الجودة والشفافية في تقديم خدماتنا الحكومية.</p>
            </div>

            <div className="grid md:grid-cols-4 gap-8">
              <div className="text-center space-y-4">
                <div className="mx-auto w-16 h-16 flex items-center justify-center rounded-2xl bg-white/10 backdrop-blur-md">
                  <Shield className="h-8 w-8 text-accent" />
                </div>
                <h3 className="text-xl font-bold">دقة وكفاءة</h3>
                <p className="text-primary-foreground/60 text-sm">نستخدم أحدث تقنيات الذكاء الصناعي لضمان معالجة خالية من الأخطاء.</p>
              </div>
              <div className="text-center space-y-4">
                <div className="mx-auto w-16 h-16 flex items-center justify-center rounded-2xl bg-white/10 backdrop-blur-md">
                  <CheckCircle className="h-8 w-8 text-accent" />
                </div>
                <h3 className="text-xl font-bold">الشفافية</h3>
                <p className="text-primary-foreground/60 text-sm">إجراءات واضحة تماماً وتكاليف محددة دون أي غموض.</p>
              </div>
              <div className="text-center space-y-4">
                <div className="mx-auto w-16 h-16 flex items-center justify-center rounded-2xl bg-white/10 backdrop-blur-md">
                  <Zap className="h-8 w-8 text-accent" />
                </div>
                <h3 className="text-xl font-bold">التزام بالمواعيد</h3>
                <p className="text-primary-foreground/60 text-sm">نحرص على تسريع الإجراءات لمساعدتك في استثمار وقتك بشكل أفضل.</p>
              </div>
              <div className="text-center space-y-4">
                <div className="mx-auto w-16 h-16 flex items-center justify-center rounded-2xl bg-white/10 backdrop-blur-md">
                  <Headphones className="h-8 w-8 text-accent" />
                </div>
                <h3 className="text-xl font-bold">دعم دائم</h3>
                <p className="text-primary-foreground/60 text-sm">فريق متخصص للرد على استفساراتك ومساعدتك في جميع الأوقات.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="py-20 container mx-auto px-4">
          <div className="bg-secondary rounded-3xl p-8 md:p-16 flex flex-col md:flex-row items-center gap-12">
            <div className="flex-1 space-y-6">
              <h2 className="text-3xl font-bold text-primary font-headline">هل أنت جاهز للبدء؟</h2>
              <p className="text-muted-foreground text-lg">انضم إلى آلاف المستخدمين الذين ينجزون معاملاتهم الحكومية بسهولة مع Muneer.</p>
              <ul className="space-y-3">
                <li className="flex items-center gap-3">
                  <div className="h-6 w-6 rounded-full bg-accent flex items-center justify-center text-white text-xs font-bold">1</div>
                  <span>اختر الخدمة المناسبة</span>
                </li>
                <li className="flex items-center gap-3">
                  <div className="h-6 w-6 rounded-full bg-accent flex items-center justify-center text-white text-xs font-bold">2</div>
                  <span>املأ البيانات المطلوبة</span>
                </li>
                <li className="flex items-center gap-3">
                  <div className="h-6 w-6 rounded-full bg-accent flex items-center justify-center text-white text-xs font-bold">3</div>
                  <span>تفاعل مع الذكاء الصناعي</span>
                </li>
              </ul>
              <Button size="lg" className="bg-primary hover:bg-primary/90 mt-4">سجل حسابك الآن</Button>
            </div>
            <div className="flex-1 grid grid-cols-2 gap-4">
               <div className="bg-white p-6 rounded-2xl shadow-sm space-y-2">
                 <h4 className="font-bold text-primary">أكثر من 50+</h4>
                 <p className="text-sm text-muted-foreground">خدمة حكومية</p>
               </div>
               <div className="bg-white p-6 rounded-2xl shadow-sm space-y-2 translate-y-8">
                 <h4 className="font-bold text-primary">دعم 24/7</h4>
                 <p className="text-sm text-muted-foreground">استفسارات ذكية</p>
               </div>
               <div className="bg-white p-6 rounded-2xl shadow-sm space-y-2">
                 <h4 className="font-bold text-primary">سرعة عالية</h4>
                 <p className="text-sm text-muted-foreground">في الإنجاز</p>
               </div>
               <div className="bg-white p-6 rounded-2xl shadow-sm space-y-2 translate-y-8">
                 <h4 className="font-bold text-primary">دقة 100%</h4>
                 <p className="text-sm text-muted-foreground">في مراجعة الملفات</p>
               </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-white border-t py-12">
        <div className="container mx-auto px-4 grid md:grid-cols-4 gap-8">
          <div className="space-y-4">
            <h3 className="font-bold text-xl text-primary font-headline">Muneer الحكومية</h3>
            <p className="text-sm text-muted-foreground">منصتك الموثوقة للخدمات الحكومية الإلكترونية والحلول الذكية في المملكة.</p>
          </div>
          <div>
            <h4 className="font-bold mb-4">روابط سريعة</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><a href="#" className="hover:text-primary">عن الموقع</a></li>
              <li><a href="#" className="hover:text-primary">خدماتنا</a></li>
              <li><a href="#" className="hover:text-primary">الأسئلة الشائعة</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-4">قانوني</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><a href="#" className="hover:text-primary">سياسة الخصوصية</a></li>
              <li><a href="#" className="hover:text-primary">شروط الاستخدام</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-4">اتصل بنا</h4>
            <p className="text-sm text-muted-foreground">info@muneer.gov.sa</p>
            <p className="text-sm text-muted-foreground">920000000</p>
          </div>
        </div>
        <div className="container mx-auto px-4 mt-12 pt-8 border-t text-center text-sm text-muted-foreground">
          &copy; {new Date().getFullYear()} Muneer الحكومية. جميع الحقوق محفوظة.
        </div>
      </footer>
    </div>
  )
}