import { Navbar } from "@/components/navbar"
import { Hero } from "@/components/hero"
import { ServicesSection } from "@/components/services-section"
import { Shield, CheckCircle, Zap, Headphones, MessageCircle, AlertCircle } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function Home() {
  const whatsappUrl = "https://wa.me/966582684192";

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      
      <main className="flex-1">
        {/* إخلاء مسؤولية علوي بارز لضمان الشفافية والامتثال لسياسات الإعلانات */}
        <div className="bg-amber-50 border-b border-amber-200 py-3">
          <div className="container mx-auto px-4 flex items-center justify-center gap-2 text-xs md:text-sm text-amber-900 font-medium text-center">
            <AlertCircle className="h-4 w-4 shrink-0" />
            <span>تنبيه هام: مكتب الشمري هو منصة استشارية إدارية خاصة ومستقلة تماماً، لا ندعي تمثيل أي قطاع رسمي ولسنا جهة تابعة لأي مرفق إداري عام.</span>
          </div>
        </div>

        <Hero />
        
        <ServicesSection />
        
        <section className="py-12 bg-white border-y">
          <div className="container mx-auto px-4 text-center space-y-6">
            <h2 className="text-2xl md:text-3xl font-bold text-primary font-headline">نستقبل جميع الاستفسارات من الأفراد والمؤسسات</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto font-medium">فريقنا الاستشاري جاهز لتقديم الدعم الفني والإداري حول كافة الإجراءات والنظم المعمول بها لضمان جودة معاملاتكم الإدارية الرسمية.</p>
            <Button size="lg" className="bg-green-600 hover:bg-green-700 text-white gap-3 px-12 py-6 text-xl rounded-2xl shadow-lg" asChild>
              <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                <MessageCircle className="h-6 w-6" />
                ارسل لنا الآن واتساب للاستفسارات المهنية
              </a>
            </Button>
          </div>
        </section>

        <section className="py-20 bg-primary text-white overflow-hidden relative">
          <div className="absolute top-0 right-0 w-64 h-64 bg-accent/20 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl" />
          <div className="container mx-auto px-4 relative">
            <div className="text-center mb-16 space-y-4">
              <h2 className="text-3xl md:text-4xl font-bold font-headline">لماذا تختار الشمري للدعم الاستشاري؟</h2>
              <p className="text-primary-foreground/70 max-w-2xl mx-auto">نلتزم بتقديم مساندة إدارية شاملة تضمن استيفاء كافة المتطلبات النظامية بأعلى المعايير المهنية.</p>
            </div>

            <div className="grid md:grid-cols-4 gap-8">
              <div className="text-center space-y-4">
                <div className="mx-auto w-16 h-16 flex items-center justify-center rounded-2xl bg-white/10 backdrop-blur-md">
                  <Shield className="h-8 w-8 text-accent" />
                </div>
                <h3 className="text-xl font-bold">مساندة إدارية متخصصة</h3>
                <p className="text-primary-foreground/60 text-sm">دعم شامل في تنظيم المسارات الإجرائية والملفات الإدارية الرسمية.</p>
              </div>
              <div className="text-center space-y-4">
                <div className="mx-auto w-16 h-16 flex items-center justify-center rounded-2xl bg-white/10 backdrop-blur-md">
                  <CheckCircle className="h-8 w-8 text-accent" />
                </div>
                <h3 className="text-xl font-bold">جودة التوثيق</h3>
                <p className="text-primary-foreground/60 text-sm">مراجعة دقيقة للمستندات لضمان توافقها مع المعايير المطلوبة.</p>
              </div>
              <div className="text-center space-y-4">
                <div className="mx-auto w-16 h-16 flex items-center justify-center rounded-2xl bg-white/10 backdrop-blur-md">
                  <Zap className="h-8 w-8 text-accent" />
                </div>
                <h3 className="text-xl font-bold">تسهيل المسارات</h3>
                <p className="text-primary-foreground/60 text-sm">تيسير إعداد وثائق السفر ومعالجة قيود المسارات الإجرائية بكفاءة.</p>
              </div>
              <div className="text-center space-y-4">
                <div className="mx-auto w-16 h-16 flex items-center justify-center rounded-2xl bg-white/10 backdrop-blur-md">
                  <Headphones className="h-8 w-8 text-accent" />
                </div>
                <h3 className="text-xl font-bold">تنسيق استشاري</h3>
                <p className="text-primary-foreground/60 text-sm">تنسيق شؤون العمل والموارد البشرية بخبرة مهنية واسعة.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="py-20 container mx-auto px-4">
          <div className="bg-secondary rounded-3xl p-8 md:p-16 flex flex-col md:flex-row items-center gap-12">
            <div className="flex-1 space-y-6">
              <h2 className="text-3xl font-bold text-primary font-headline">جاهزون لتنظيم مساراتكم الإدارية؟</h2>
              <p className="text-muted-foreground text-lg">انضم إلى آلاف المستفيدين من خدمات تيسير الإجراءات الرسمية والمهنية عبر مكتبنا الاستشاري المستقل.</p>
              <ul className="space-y-3">
                <li className="flex items-center gap-3">
                  <div className="h-6 w-6 rounded-full bg-accent flex items-center justify-center text-white text-xs font-bold">1</div>
                  <span>تحديد نوع الدعم الاستشاري المطلوب</span>
                </li>
                <li className="flex items-center gap-3">
                  <div className="h-6 w-6 rounded-full bg-accent flex items-center justify-center text-white text-xs font-bold">2</div>
                  <span>تقديم المتطلبات والمستندات للمراجعة الفنية</span>
                </li>
                <li className="flex items-center gap-3">
                  <div className="h-6 w-6 rounded-full bg-accent flex items-center justify-center text-white text-xs font-bold">3</div>
                  <span>تنسيق إنجاز المسار النظامي بكفاءة عالية</span>
                </li>
              </ul>
              <div className="flex gap-4 mt-6">
                <Button size="lg" className="bg-primary hover:bg-primary/90">سجل حسابك</Button>
                <Button size="lg" variant="outline" className="border-green-600 text-green-600" asChild>
                  <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">تواصل واتساب الآن</a>
                </Button>
              </div>
            </div>
            <div className="flex-1 grid grid-cols-2 gap-4">
               <div className="bg-white p-6 rounded-2xl shadow-sm space-y-2">
                 <h4 className="font-bold text-primary">تيسير استشاري</h4>
                 <p className="text-sm text-muted-foreground">لأكثر من 50 مساراً إدارياً</p>
               </div>
               <div className="bg-white p-6 rounded-2xl shadow-sm space-y-2 translate-y-8">
                 <h4 className="font-bold text-primary">دعم التراخيص</h4>
                 <p className="text-sm text-muted-foreground">للأنشطة المهنية والتجارية</p>
               </div>
               <div className="bg-white p-6 rounded-2xl shadow-sm space-y-2">
                 <h4 className="font-bold text-primary">إدارة الوثائق</h4>
                 <p className="text-sm text-muted-foreground">بخصوصية وأمان تام</p>
               </div>
               <div className="bg-white p-6 rounded-2xl shadow-sm space-y-2 translate-y-8">
                 <h4 className="font-bold text-primary">تنظيم دقيق</h4>
                 <p className="text-sm text-muted-foreground">للمسارات الإجرائية النظامية</p>
               </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-white border-t py-12">
        <div className="container mx-auto px-4 grid md:grid-cols-4 gap-8">
          <div className="space-y-4">
            <h3 className="font-bold text-xl text-primary font-headline">الشمري للاستشارات الإدارية</h3>
            <p className="text-sm text-muted-foreground">منصتكم المستقلة لتيسير الإجراءات الرسمية والمهنية والإدارية من خلال دعم استشاري متخصص.</p>
            <div className="p-3 bg-secondary/50 rounded-lg text-[10px] leading-relaxed text-muted-foreground border border-muted">
              تنبيه قانوني: مكتب الشمري هو علامة تجارية مملوكة لمؤسسة خاصة تقدم خدمات استشارية مهنية. نحن لا ندعي تمثيل أي جهة رسمية ولسنا منصة تابعة لأي قطاع إداري عام. خدماتنا تقتصر على الدعم الفني والإداري الاستشاري وتيسير المسارات النظامية.
            </div>
          </div>
          <div>
            <h4 className="font-bold mb-4">روابط الوصول</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><a href="#" className="hover:text-primary">عن المكتب الاستشاري</a></li>
              <li><a href="#services" className="hover:text-primary">الخدمات الاستشارية</a></li>
              <li><a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="hover:text-primary">الاستفسارات المهنية</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-4">الدعم والخصوصية</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><a href="#" className="hover:text-primary">سياسة الخصوصية</a></li>
              <li><a href="#" className="hover:text-primary">شروط الخدمة والاستخدام</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-4">تواصل معنا</h4>
            <p className="text-sm text-muted-foreground">info@alshammari.io</p>
            <p className="text-sm text-muted-foreground flex items-center gap-2">
              <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-green-600 transition-colors">
                <MessageCircle className="h-4 w-4 text-green-600" />
                تواصل عبر واتساب: 0582684192
              </a>
            </p>
          </div>
        </div>
        <div className="container mx-auto px-4 mt-12 pt-8 border-t text-center text-sm text-muted-foreground pb-20 md:pb-8">
          &copy; {new Date().getFullYear()} الشمري. جميع الحقوق محفوظة كعلامة تجارية استشارية مستقلة.
        </div>
      </footer>
    </div>
  )
}
