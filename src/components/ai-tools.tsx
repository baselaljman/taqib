"use client"

import { useState } from "react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { MessageSquare, FileSearch, UserPlus, Send, Loader2, CheckCircle2, AlertCircle } from "lucide-react"
import { governmentalProcessFaq } from "@/ai/flows/governmental-process-faq-flow"
import { documentComplianceReview } from "@/ai/flows/document-compliance-review-flow"
import { intelligentFormCompletion } from "@/ai/flows/intelligent-form-completion-flow"

export function AITools() {
  // FAQ State
  const [faqInput, setFaqInput] = useState("")
  const [faqResponse, setFaqResponse] = useState<string | null>(null)
  const [faqLoading, setFaqLoading] = useState(false)

  // Document Review State
  const [docPurpose, setDocPurpose] = useState("")
  const [docFile, setDocFile] = useState<string | null>(null)
  const [docReview, setDocReview] = useState<any>(null)
  const [docLoading, setDocLoading] = useState(false)

  const handleFaqSubmit = async () => {
    if (!faqInput) return
    setFaqLoading(true)
    try {
      const res = await governmentalProcessFaq(faqInput)
      setFaqResponse(res)
    } catch (e) {
      setFaqResponse("عذراً، حدث خطأ أثناء معالجة طلبك.")
    } finally {
      setFaqLoading(false)
    }
  }

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onloadend = () => {
        setDocFile(reader.result as string)
      }
      reader.readAsDataURL(file)
    }
  }

  const handleDocReview = async () => {
    if (!docFile || !docPurpose) return
    setDocLoading(true)
    try {
      const res = await documentComplianceReview({ documentDataUri: docFile, documentPurpose: docPurpose })
      setDocReview(res)
    } catch (e) {
      setDocReview({ error: "خطأ في المراجعة" })
    } finally {
      setDocLoading(false)
    }
  }

  return (
    <section id="tools" className="py-20 bg-secondary/20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-3xl md:text-4xl font-bold text-primary font-headline">أدواتنا الذكية</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">نستخدم أحدث تقنيات الذكاء الصناعي لتسريع معاملاتك وضمان دقتها.</p>
        </div>

        <Tabs defaultValue="faq" className="max-w-4xl mx-auto">
          <TabsList className="grid w-full grid-cols-3 mb-8">
            <TabsTrigger value="faq" className="flex gap-2">
              <MessageSquare className="h-4 w-4" />
              <span>استفسارات ذكية</span>
            </TabsTrigger>
            <TabsTrigger value="review" className="flex gap-2">
              <FileSearch className="h-4 w-4" />
              <span>مراجعة الوثائق</span>
            </TabsTrigger>
            <TabsTrigger value="form" className="flex gap-2">
              <UserPlus className="h-4 w-4" />
              <span>تعبئة ذكية</span>
            </TabsTrigger>
          </TabsList>

          <TabsContent value="faq">
            <Card className="border-accent/20">
              <CardHeader>
                <CardTitle>الاستفسارات الحكومية الذكية</CardTitle>
                <CardDescription>اسأل أي سؤال حول الإجراءات واللوائح الرسمية في المملكة العربية السعودية.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex gap-2">
                  <Input 
                    placeholder="مثال: ما هي متطلبات تجديد رخصة القيادة؟" 
                    value={faqInput} 
                    onChange={(e) => setFaqInput(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleFaqSubmit()}
                  />
                  <Button onClick={handleFaqSubmit} disabled={faqLoading}>
                    {faqLoading ? <Loader2 className="animate-spin" /> : <Send className="h-4 w-4" />}
                  </Button>
                </div>
                {faqResponse && (
                  <div className="p-4 rounded-lg bg-primary/5 text-primary border border-primary/10 whitespace-pre-wrap leading-relaxed">
                    {faqResponse}
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="review">
            <Card className="border-accent/20">
              <CardHeader>
                <CardTitle>مراجعة الوثائق الآلية</CardTitle>
                <CardDescription>تحليل الوثائق الحكومية للتأكد من اكتمالها وتوافقها مع المعايير قبل التقديم.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-2">
                  <Label>الغرض من الوثيقة</Label>
                  <Input placeholder="مثال: نموذج طلب تأشيرة عمل" value={docPurpose} onChange={e => setDocPurpose(e.target.value)} />
                </div>
                <div className="space-y-2">
                  <Label>تحميل الوثيقة</Label>
                  <Input type="file" onChange={handleFileUpload} className="cursor-pointer" />
                </div>
                <Button className="w-full bg-accent hover:bg-accent/90" onClick={handleDocReview} disabled={docLoading || !docFile || !docPurpose}>
                  {docLoading ? <Loader2 className="animate-spin ml-2" /> : "ابدأ المراجعة الذكية"}
                </Button>

                {docReview && (
                  <div className="space-y-4 border-t pt-4">
                    <div className="flex items-center gap-2 font-bold text-lg">
                      {docReview.isCompliant ? <CheckCircle2 className="text-green-600" /> : <AlertCircle className="text-amber-600" />}
                      <span>{docReview.isCompliant ? "الوثيقة متوافقة" : "توجد ملاحظات على الوثيقة"}</span>
                    </div>
                    <p className="text-sm text-muted-foreground">{docReview.summary}</p>
                    {docReview.issues?.length > 0 && (
                      <div className="space-y-2">
                        <Label className="text-red-600">المشاكل المكتشفة:</Label>
                        <ul className="list-disc pr-5 space-y-1">
                          {docReview.issues.map((issue: any, i: number) => (
                            <li key={i} className="text-sm">
                              <strong>{issue.type}:</strong> {issue.description} <br/>
                              <span className="text-green-700 italic">مقترح: {issue.suggestion}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="form">
             <Card className="border-accent/20">
              <CardHeader>
                <CardTitle>التعبئة الذكية للنماذج</CardTitle>
                <CardDescription>استخدم بياناتك المسجلة مسبقاً لتعبئة النماذج الحكومية المعقدة في ثوانٍ.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="p-8 text-center border-2 border-dashed rounded-xl border-accent/20 bg-accent/5">
                  <UserPlus className="h-12 w-12 mx-auto text-accent mb-4" />
                  <p className="font-medium">قم بربط حسابك الحكومي أو ارفع ملفك الشخصي</p>
                  <p className="text-sm text-muted-foreground mt-2">سيقوم النظام بتحليل بياناتك وتعبئة النماذج المطلوبة تلقائياً.</p>
                  <Button className="mt-6 bg-primary text-white">بدء الربط الذكي</Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </section>
  )
}