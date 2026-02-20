import { Navbar } from "@/components/navbar"
import { Hero } from "@/components/hero"
import { ServicesSection } from "@/components/services-section"
import { AITools } from "@/components/ai-tools"
import { Shield, CheckCircle, Zap, Headphones, MessageCircle } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      
      <main className="flex-1">
        <Hero />
        
        <ServicesSection />
        
        <section className="py-12 bg-white border-y">
          <div className="container mx-auto px-4 text-center space-y-6">
            <h2 className="text-2xl md:text-3xl font-bold text-primary">نستقبل جميع الاستفسارات من الأفراد والمؤسسات</h2>
            <p className="text-muted-foreground">فريقنا جاهز للرد على تساؤلاتكم حول كافة الإجراءات والنظم الرسمية.</p>
            <Button size="lg" className="bg-green-600 hover:bg-green-700 text-white gap-3 px-12 py-6 text-xl rounded-2xl shadow-lg">
              <MessageCircle className="h-6 w-6" />
              أرسل لنا الآن واتساب
            </Button>
          </div>
        </section>

        <AITools />

        <section className="py-20 bg-primary text-white overflow-hidden relative">
          <div className="absolute top-0 right-0 w-64 h-64 bg-accent/20 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl" />
          <div className="container mx-auto px-4 relative">
            <div className="text-center mb-16 space-y-4">
              <h2 className="text-3xl md:text-4xl font-bold font-headline">لماذا تختار Muneer؟</h2>
              <p className="text-primary-foreground/70 max-w-2xl mx-auto">نلتزم بدعم متطلبات السلامة والأمن وتوثيق المستندات بأعلى المعايير النظامية والإدارية.</p>
            </div>

            <div className="grid md:grid-cols-4 gap-8">
              <div className="text-center space-y-4">
                <div className="mx-auto w-16 h-16 flex items-center justify-center rounded-2xl bg-white/10 backdrop-blur-md">
                  <Shield className="h-8 w-8 text-accent" />
                </div>
                <h3 className="text-xl font-bold">دعم إداري متخصص</h3>
                <p className="text-primary-foreground/60 text-sm">مساندة شاملة في كافة الإجراءات الرسمية والإدارية.</p>
              </div>
              <div className="text-center space-y-4">
                <div className="mx-auto w-16 h-16 flex items-center justify-center rounded-2xl bg-white/10 backdrop-blur-md">
                  <CheckCircle className="h-8 w-8 text-accent" />
                </div>
                <h3 className="text-xl font-bold">المصادقة والتوثيق</h3>
                <p className="text-primary-foreground/60 text-sm">اعتماد المستندات وضمان صحتها لدى الجهات المختصة.</p>
              </div>
              <div className="text-center space-y-4">
                <div className="mx-auto w-16 h-16 flex items-center justify-center rounded-2xl bg-white/10 backdrop-blur-md">
                  <Zap className="h-8 w-8 text-accent" />
                </div>
                <h3 className="text-xl font-bold">تيسير التنقل</h3>
                <p className="text-primary-foreground/60 text-sm">تسهيل إصدار وثائق السفر ورفع قيود السفر بكفاءة.</p>
              </div>
              <div className="text-center space-y-4">
                <div className="mx-auto w-16 h-16 flex items-center justify-center rounded-2xl bg-white/10 backdrop-blur-md">
                  <Headphones className="h-8 w-8 text-accent" />
                </div>
                <h3 className="text-xl font-bold">تنسيق مستمر</h3>
                <p className="text-primary-foreground/60 text-sm">تنسيق شؤون العمل والموارد البشرية على مدار الساعة.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="py-20 container mx-auto px-4">
          <div className="bg-secondary rounded-3xl p-8 md:p-16 flex flex-col md:flex-row items-center gap-12">
            <div className="flex-1 space-y-6">
              <h2 className="text-3xl font-bold text-primary font-headline">جاهزون لإنجاز معاملاتك؟</h2>
              <p className="text-muted-foreground text-lg">انضم إلى آلاف المستفيدين من خدمات تيسير الإجراءات الرسمية.</p>
              <ul className="space-y-3">
                <li className="flex items-center gap-3">
                  <div className="h-6 w-6 rounded-full bg-accent flex items-center justify-center text-white text-xs font-bold">1</div>
                  <span>تحديد نوع الإجراء المطلوب</span>
                </li>
                <li className="flex items-center gap-3">
                  <div className="h-6 w-6 rounded-full bg-accent flex items-center justify-center text-white text-xs font-bold">2</div>
                  <span>تقديم المتطلبات والمستندات</span>
                </li>
                <li className="flex items-center gap-3">
                  <div className="h-6 w-6 rounded-full bg-accent flex items-center justify-center text-white text-xs font-bold">3</div>
                  <span>متابعة إنجاز المعاملة نظامياً</span>
                </li>
              </ul>
              <div className="flex gap-4 mt-6">
                <Button size="lg" className="bg-primary hover:bg-primary/90">سجل حسابك</Button>
                <Button size="lg" variant="outline" className="border-green-600 text-green-600">تواصل واتساب</Button>
              </div>
            </div>
            <div className="flex-1 grid grid-cols-2 gap-4">
               <div className="bg-white p-6 rounded-2xl shadow-sm space-y-2">
                 <h4 className="font-bold text-primary">تيسير شامل</h4>
                 <p className="text-sm text-muted-foreground">لأكثر من 50 إجراء</p>
               </div>
               <div className="bg-white p-6 rounded-2xl shadow-sm space-y-2 translate-y-8">
                 <h4 className="font-bold text-primary">دعم التراخيص</h4>
                 <p className="text-sm text-muted-foreground">للأنشطة المهنية</p>
               </div>
               <div className="bg-white p-6 rounded-2xl shadow-sm space-y-2">
                 <h4 className="font-bold text-primary">إدارة الوثائق</h4>
                 <p className="text-sm text-muted-foreground">بأمان تام</p>
               </div>
               <div className="bg-white p-6 rounded-2xl shadow-sm space-y-2 translate-y-8">
                 <h4 className="font-bold text-primary">إنجاز دقيق</h4>
                 <p className="text-sm text-muted-foreground">للمعاملات النظامية</p>
               </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-white border-t py-12">
        <div className="container mx-auto px-4 grid md:grid-cols-4 gap-8">
          <div className="space-y-4">
            <h3 className="font-bold text-xl text-primary font-headline">Muneer للخدمات</h3>
            <p className="text-sm text-muted-foreground">منصتكم الموثوقة لتيسير الإجراءات الرسمية والإدارية في المملكة.</p>
          </div>
          <div>
            <h4 className="font-bold mb-4">روابط الوصول</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><a href="#" className="hover:text-primary">عن المنصة</a></li>
              <li><a href="#services" className="hover:text-primary">الخدمات الإجرائية</a></li>
              <li><a href="#" className="hover:text-primary">الاستفسارات العامة</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-4">الدعم والتوثيق</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><a href="#" className="hover:text-primary">سياسة الخصوصية</a></li>
              <li><a href="#" className="hover:text-primary">شروط الخدمة</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-4">تواصل معنا</h4>
            <p className="text-sm text-muted-foreground">info@muneer.io</p>
            <p className="text-sm text-muted-foreground flex items-center gap-2">
              <MessageCircle className="h-4 w-4 text-green-600" />
              تواصل عبر واتساب
            </p>
          </div>
        </div>
        <div className="container mx-auto px-4 mt-12 pt-8 border-t text-center text-sm text-muted-foreground">
          &copy; {new Date().getFullYear()} Muneer. جميع الحقوق محفوظة.
        </div>
      </footer>
    </div>
  )
}
