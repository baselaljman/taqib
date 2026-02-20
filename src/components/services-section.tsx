import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Globe, FileText, Briefcase, Landmark } from "lucide-react"

const categories = [
  {
    title: "تيسير الإجراءات والخدمات الإدارية",
    description: "تسهيل ومساندة في المعاملات النظامية",
    icon: Landmark,
    services: [
      { name: "تيسير الإجراءات الرسمية والإدارية", description: "دعم إداري شامل لضمان سرعة الإنجاز." },
      { name: "دعم إداري في الإجراءات الرسمية", description: "مساندة كاملة في كافة الخطوات النظامية." },
      { name: "تسهيل استخراج الوثائق الرسمية", description: "متابعة دقيقة لاستخراج كافة المستندات المطلوبة." },
      { name: "مساندة في إنجاز الإجراءات النظامية", description: "حلول إجرائية للملفات المتعثرة والعالقة." },
      { name: "المساعدة في تسوية المخالفات", description: "إدارة وإنهاء الملفات العالقة والمتعثرة." },
      { name: "إنهاء القضايا العالقة", description: "حلول إجرائية لضمان سلامة الملفات." },
    ]
  },
  {
    title: "إدارة وثائق الإقامة والسفر",
    description: "تنظيم وتيسير التنقل والإقامة",
    icon: Globe,
    services: [
      { name: "تيسير الإقامة والتنقل", description: "إدارة وتيسير وثائق الإقامة والتنقل." },
      { name: "تسهيل إصدار وثائق السفر", description: "دعم إجراءات الجوازات والتأشيرات الرسمية." },
      { name: "تسهيل رفع قيود السفر", description: "معالجة الطلبات الرسمية لرفع القيود النظامية." },
      { name: "إدارة وتجديد وثائق الإقامة", description: "تنظيم وتجديد هويات المقيمين." },
    ]
  },
  {
    title: "التوثيق والبيانات الشخصية",
    description: "اعتماد وتوثيق المستندات الرسمية",
    icon: FileText,
    services: [
      { name: "اعتماد وتوثيق المستندات", description: "دعم متطلبات التوثيق والمصادقة لدى الجهات المختصة." },
      { name: "إدارة شؤون الهوية الشخصية", description: "تسهيل استخراج وتجديد الهوية الوطنية والوثائق الأسرية." },
      { name: "دعم إجراءات التوثيق الأسري", description: "توثيق العقود والوثائق العائلية الرسمية." },
      { name: "تسهيل الحصول على رخص القيادة", description: "تنسيق متطلبات رخص القيادة الرسمية." },
      { name: "دعم متطلبات السلامة والأمن", description: "ضمان الامتثال لمعايير السلامة والأمن النظامية." },
    ]
  },
  {
    title: "شؤون العمل وتراخيص الأنشطة",
    description: "تنظيم الأعمال والعلاقات العمالية",
    icon: Briefcase,
    services: [
      { name: "دعم تراخيص الأعمال", description: "تسهيل الحصول على التصاريح المهنية والتجارية." },
      { name: "إدارة وتنظيم شؤون العمل", description: "تنسيق شؤون العمل والموارد البشرية." },
      { name: "دعم تسجيل الأنشطة التجارية", description: "تأسيس وتسجيل الكيانات التجارية رسمياً." },
      { name: "تنسيق العلاقات العمالية", description: "إدارة وتنسيق شؤون الكوادر البشرية." },
      { name: "تصاريح المشاريع والأنشطة", description: "دعم إجراءات الأنشطة التجارية والمشاريع." },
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
