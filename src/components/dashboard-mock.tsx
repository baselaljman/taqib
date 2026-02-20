import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Clock, CheckCircle2, AlertTriangle, ArrowRight } from "lucide-react"

const transactions = [
  { id: "TX-10293", service: "تجديد إقامة", status: "تحت المعالجة", date: "2024-03-20", progress: 65, type: "processing" },
  { id: "TX-10295", service: "طلب تأشيرة سياحية", status: "مكتمل", date: "2024-03-18", progress: 100, type: "completed" },
  { id: "TX-10301", service: "تراخيص تجارية", status: "بانتظار وثائق", date: "2024-03-22", progress: 30, type: "pending" },
]

export function DashboardMock() {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="bg-primary text-white">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">إجمالي المعاملات</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">12</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">نشطة حالياً</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-primary">3</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">تم إنجازها</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">9</div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-lg">المعاملات النشطة</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {transactions.map((tx) => (
              <div key={tx.id} className="flex items-center justify-between p-4 rounded-lg border bg-secondary/10 group cursor-pointer hover:bg-secondary/20 transition-colors">
                <div className="flex items-center gap-4">
                  <div className={`p-2 rounded-full ${tx.type === 'completed' ? 'bg-green-100 text-green-600' : tx.type === 'pending' ? 'bg-amber-100 text-amber-600' : 'bg-blue-100 text-blue-600'}`}>
                    {tx.type === 'completed' ? <CheckCircle2 className="h-5 w-5" /> : tx.type === 'pending' ? <AlertTriangle className="h-5 w-5" /> : <Clock className="h-5 w-5" />}
                  </div>
                  <div>
                    <h4 className="font-bold">{tx.service}</h4>
                    <p className="text-xs text-muted-foreground">رقم المعاملة: {tx.id} • {tx.date}</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <Badge variant={tx.type === 'completed' ? 'default' : tx.type === 'pending' ? 'destructive' : 'secondary'}>
                    {tx.status}
                  </Badge>
                  <ArrowRight className="h-4 w-4 text-muted-foreground group-hover:text-primary transition-colors" />
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}