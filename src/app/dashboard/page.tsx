import { Navbar } from "@/components/navbar"
import { DashboardMock } from "@/components/dashboard-mock"
import { Shield, Settings, HelpCircle, LogOut } from "lucide-react"

export default function DashboardPage() {
  return (
    <div className="flex flex-col min-h-screen bg-secondary/20">
      <Navbar />
      
      <main className="flex-1 container mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row gap-8">
          <aside className="w-full md:w-64 space-y-2">
             <div className="p-4 bg-white rounded-xl shadow-sm mb-4">
               <div className="flex items-center gap-3">
                 <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold">
                   أ
                 </div>
                 <div>
                   <h3 className="font-bold text-sm">أحمد محمد</h3>
                   <p className="text-xs text-muted-foreground">مستخدم مفعل</p>
                 </div>
               </div>
             </div>
             
             <nav className="space-y-1">
               <button className="w-full flex items-center gap-3 px-4 py-3 text-sm font-medium rounded-lg bg-primary text-white shadow-sm">
                 <Shield className="h-4 w-4" />
                 لوحة المعاملات
               </button>
               <button className="w-full flex items-center gap-3 px-4 py-3 text-sm font-medium rounded-lg text-muted-foreground hover:bg-white hover:text-primary transition-colors">
                 <Settings className="h-4 w-4" />
                 الإعدادات
               </button>
               <button className="w-full flex items-center gap-3 px-4 py-3 text-sm font-medium rounded-lg text-muted-foreground hover:bg-white hover:text-primary transition-colors">
                 <HelpCircle className="h-4 w-4" />
                 مركز المساعدة
               </button>
               <button className="w-full flex items-center gap-3 px-4 py-3 text-sm font-medium rounded-lg text-red-600 hover:bg-red-50 transition-colors mt-8">
                 <LogOut className="h-4 w-4" />
                 تسجيل الخروج
               </button>
             </nav>
          </aside>

          <div className="flex-1 space-y-6">
            <div>
              <h1 className="text-2xl font-bold text-primary font-headline">أهلاً بك، أحمد</h1>
              <p className="text-muted-foreground">تابع معاملاتك الحكومية الحالية وقم بإجراء طلبات جديدة.</p>
            </div>
            
            <DashboardMock />
          </div>
        </div>
      </main>
    </div>
  )
}