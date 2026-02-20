import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { FileText, Globe, UserCheck, SearchCode, Building2, Gavel, FileCheck, RefreshCw } from "lucide-react"

const categories = [
  {
    title: "الخدمات العامة",
    description: "استشارات وحلول متكاملة",
    icon: Building2,
    services: [
      { name: "الاستشارات القانونية", description: "استشارات متخصصة في القضايا الحكومية مثل الضرائب والتراخيص." },
      { name: "خدمات التسجيل الإلكتروني", description: "تسجيل الشركات والأفراد وطلبات التراخيص عبر الإنترنت." },
      { name: "خدمات الحصول على التصاريح", description: "توفير وسيلة إلكترونية للحصول على التصاريح الحكومية." },
    ]
  },
  {
    title: "خدمات إلكترونية",
    description: "منصة واحدة لجميع احتياجاتك",
    icon: Globe,
    services: [
      { name: "إصدار الشهادات والتراخيص", description: "استخراج شهادات الميلاد، الجنسية، والتراخيص التجارية." },
      { name: "التقارير الحكومية", description: "رفع التقارير المتعلقة بالمعاملات بشكل آمن." },
      { name: "إدارة الحسابات الحكومية", description: "متابعة وإدارة حساباتك على الأنظمة الحكومية المختلفة." },
    ]
  },
  {
    title: "خدمات التعقيب",
    description: "متابعة دقيقة لمعاملاتك",
    icon: UserCheck,
    services: [
      { name: "متابعة المعاملات الحكومية", description: "متابعة التأشيرات، الإقامات، والتراخيص في الدوائر الرسمية." },
      { name: "تقديم الاستفسارات الحكومية", description: "التفاعل المباشر مع الدوائر الحكومية وتقديم الاستفسارات." },
    ]
  },
  {
    title: "مراجعة الدوائر الحكومية",
    description: "تحليل وضمان نجاح المعاملات",
    icon: SearchCode,
    services: [
      { name: "مراجعة الوثائق الحكومية", description: "التأكد من صحة الوثائق وتوافقها مع القوانين المحلية." },
      { name: "تحليل المعاملات الحكومية", description: "تحليل شامل لحالة معاملتك مع حلول ذكية للنجاح." },
      { name: "خدمة تحويل المعاملات", description: "تسهيل تحويل المعاملات بين الدوائر المختلفة بكفاءة." },
    ]
  }
]

export function ServicesSection() {
  return (
    <section id="services" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-3xl md:text-4xl font-bold text-primary font-headline">خدماتنا الشاملة</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">نقدم مجموعة واسعة من الحلول لمساعدتك في إنجاز معاملاتك الحكومية بكل يسر وسهولة.</p>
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