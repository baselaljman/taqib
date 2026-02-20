import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Globe, FileText, Briefcase, Landmark, ShieldCheck } from "lucide-react"

const categories = [
  {
    title: "تسهيل الإجراءات الرسمية والإدارية",
    description: "مساندة مهنية في المعاملات الإجرائية الرسمية",
    icon: Landmark,
    services: [
      { name: "تسهيل الإجراءات الرسمية والإدارية", description: "دعم إشرافي وتنظيمي لضمان سلاسة المسار الإداري." },
      { name: "دعم إداري في الإجراءات النظامية", description: "مساندة في التحضير والاستيفاء الكامل للمتطلبات الرسمية." },
      { name: "تسهيل استخراج الوثائق الرسمية", description: "متابعة مهنية وتنسيقية لضمان إصدار المستندات." },
      { name: "مساندة في إنجاز الإجراءات النظامية", description: "حلول استشارية لتنظيم الملفات الإدارية المعقدة." },
      { name: "المساعدة في تسوية المخالفات الإدارية", description: "استشارات مهنية لتسوية الملفات العالقة والمتعثرة." },
      { name: "إنهاء القضايا والملفات العالقة", description: "دعم إداري مهني لرفع القيود وتسوية الوضع الإجرائي." },
    ]
  },
  {
    title: "إدارة وثائق الإقامة والسفر",
    description: "تنسيق وتيسير مسارات التنقل النظامية",
    icon: Globe,
    services: [
      { name: "تيسير الإقامة والتنقل", description: "إدارة استشارية وتيسير لوثائق الإقامة والتنقل الشخصي." },
      { name: "تسهيل إصدار وثائق السفر", description: "دعم في تحضير وتجهيز متطلبات وثائق السفر." },
      { name: "تسهيل رفع قيود السفر الإجرائية", description: "استشارات مهنية لمعالجة طلبات رفع القيود الإدارية." },
      { name: "إدارة وتجديد وثائق الإقامة", description: "تنظيم إداري لمواعيد وتجديد هويات المقيمين." },
    ]
  },
  {
    title: "دعم متطلبات التوثيق والمصادقة",
    description: "دعم متطلبات المصادقة والبيانات الرسمية",
    icon: FileText,
    services: [
      { name: "اعتماد وتوثيق المستندات", description: "مساندة في استيفاء شروط المصادقة لدى مكاتب التوثيق." },
      { name: "إدارة شؤون الهوية الشخصية", description: "تنسيق مهني لاستخراج وتجديد بيانات الهوية الشخصية." },
      { name: "دعم إجراءات التوثيق الأسري", description: "مساندة في توثيق العقود والوثائق الشخصية الرسمية." },
      { name: "تسهيل الحصول على رخص القيادة", description: "تنسيق متطلبات ومواعيد رخص القيادة المهنية." },
      { name: "دعم متطلبات السلامة والأمن", description: "إرشادات مهنية لضمان الامتثال لمعايير السلامة النظامية." },
    ]
  },
  {
    title: "تنظيم شؤون العمل والتراخيص",
    description: "تنظيم مسارات الأعمال والأنشطة المهنية",
    icon: Briefcase,
    services: [
      { name: "دعم تراخيص الأعمال والأنشطة", description: "تسهيل متطلبات الحصول على التصاريح المهنية." },
      { name: "إدارة وتنظيم شؤون العمل", description: "تنسيق إداري لشؤون الكوادر والموارد البشرية." },
      { name: "دعم تسجيل الأنشطة التجارية", description: "مساندة في إجراءات تأسيس وتسجيل الكيانات المهنية." },
      { name: "تنسيق العلاقات العمالية والموارد البشرية", description: "تنظيم استشاري لشؤون العمل والعلاقات المهنية." },
      { name: "تصاريح المشاريع والأنشطة المتخصصة", description: "دعم إجرائي للحصول على تراخيص الأنشطة المتخصصة." },
    ]
  }
]

export function ServicesSection() {
  return (
    <section id="services" className="py-20 bg-background">
      <div className="container mx-auto px-4 text-center mb-12">
        <h2 className="text-3xl font-bold text-primary mb-4 flex items-center justify-center gap-3">
          <ShieldCheck className="h-8 w-8 text-accent" />
          نقدم الخدمات الاستشارية التالية
        </h2>
        <p className="text-muted-foreground">نقدم الدعم المهني من خلال مكتبنا المستقل لتيسير مساراتكم الإدارية والنظامية.</p>
      </div>
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {categories.map((cat, idx) => (
            <div key={idx} className="space-y-6 text-right">
              <div className="flex items-center gap-3 text-primary justify-start border-b pb-2">
                <div className="p-2 rounded-lg bg-primary/10">
                  <cat.icon className="h-6 w-6" />
                </div>
                <h3 className="font-bold text-lg">{cat.title}</h3>
              </div>
              <div className="grid gap-3">
                {cat.services.map((svc, sidx) => (
                  <Card key={sidx} className="hover:shadow-md transition-shadow border-none bg-secondary/30">
                    <CardHeader className="p-4">
                      <CardTitle className="text-sm font-bold">{svc.name}</CardTitle>
                      <CardDescription className="text-xs">{svc.description}</CardDescription>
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
