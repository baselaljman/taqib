import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Building2, Globe, UserCheck, SearchCode, ShieldCheck, FileText, Briefcase, Landmark } from "lucide-react"

const categories = [
  {
    title: "الإجراءات الرسمية والإدارية",
    description: "تسهيل ومساندة في المعاملات النظامية",
    icon: Landmark,
    services: [
      { name: "تيسير الإجراءات الرسمية والإدارية", description: "دعم إداري شامل لضمان سرعة الإنجاز." },
      { name: "مساندة في إنجاز الإجراءات العامة", description: "متابعة دقيقة لكافة الخطوات المطلوبة لدى الجهات." },
      { name: "المساعدة في تسوية المخالفات", description: "إدارة وإنهاء القضايا العالقة والمتعثرة." },
      { name: "إنهاء القضايا العالقة", description: "حلول إجرائية للملفات المتعثرة." },
    ]
  },
  {
    title: "وثائق الإقامة والسفر",
    description: "إدارة وتيسير التنقل والإقامة",
    icon: Globe,
    services: [
      { name: "تيسير الإقامة والتنقل", description: "إدارة وتيسير وثائق الإقامة والتنقل." },
      { name: "تسهيل إصدار وثائق السفر", description: "دعم إجراءات الجوازات والتأشيرات الرسمية." },
      { name: "تسهيل رفع قيود السفر", description: "معالجة الطلبات الرسمية لرفع القيود النظامية." },
      { name: "إدارة وتجديد وثائق الإقامة", description: "تنظيم وتجديد هويات المقيمين." },
    ]
  },
  {
    title: "التوثيق والمصادقة",
    description: "اعتماد وتوثيق المستندات الرسمية",
    icon: FileText,
    services: [
      { name: "دعم متطلبات التوثيق والمصادقة", description: "اعتماد وتوثيق المستندات لدى الجهات المختصة." },
      { name: "إدارة الوثائق الرسمية", description: "تسهيل استخراج وتجديد الهوية والوثائق الأسرية." },
      { name: "إدارة شؤون الهوية الشخصية", description: "تنظيم وتنسيق متطلبات الهوية الوطنية." },
      { name: "دعم إجراءات التوثيق الأسري", description: "توثيق العقود والوثائق العائلية الرسمية." },
    ]
  },
  {
    title: "شؤون العمل والتراخيص",
    description: "تنظيم الأعمال والعلاقات العمالية",
    icon: Briefcase,
    services: [
      { name: "تنظيم شؤون العمل والتراخيص", description: "دعم تراخيص الأعمال وإجراءات الأنشطة التجارية." },
      { name: "تنسيق شؤون العمل والموارد البشرية", description: "إدارة وتنسيق شؤون الكوادر البشرية." },
      { name: "تصاريح المشاريع والأنشطة", description: "تسهيل الحصول على التصاريح المهنية والتجارية." },
      { name: "دعم تسجيل الأنشطة التجارية", description: "تأسيس وتسجيل الكيانات التجارية رسمياً." },
    ]
  }
]

export function ServicesSection() {
  return (
    <section id="services" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-3xl md:text-4xl font-bold text-primary font-headline">إنجاز المعاملات الرسمية</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">نعمل على تيسير كافة الإجراءات الإدارية والنظامية بكفاءة عالية ومهنية متخصصة.</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {categories.map((cat, idx) => (
            <div key={idx} className="space-y-6">
              <div className="flex items-center gap-3 text-primary">
                <div className="p-2 rounded-lg bg-primary/10">
                  <cat.icon className="h-6 w-6" />
                </div>
                <h3 className="font-bold text-xl">{cat.title}</h3>
              </div>
              <div className="grid gap-4">
                {cat.services.map((svc, sidx) => (
                  <Card key={sidx} className="hover:shadow-md transition-shadow border-none bg-secondary/30">
                    <CardHeader className="p-4">
                      <CardTitle className="text-base">{svc.name}</CardTitle>
                      <CardDescription className="text-xs line-clamp-2">{svc.description}</CardDescription>
                    </CardHeader>
                  </Card>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
