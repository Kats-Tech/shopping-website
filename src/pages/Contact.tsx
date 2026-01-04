import { useState } from "react"
import { Mail, Phone, MapPin, Clock, Send } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { useToast } from "@/hooks/use-toast"
import { useSettings } from "@/hooks/useSettings"
import { supabase } from "@/integrations/supabase/client"

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  })

  const [submitting, setSubmitting] = useState(false)
  const { toast } = useToast()
  const { settings, loading } = useSettings()

  const contactInfo = {
    phone: settings?.store_phone || "+91 9996616153",
    email: settings?.store_email || "contact@tdacollections.com",
    address:
      settings?.store_address ||
      "TDA Collections Studio, Haryana, India",
    storeName: settings?.store_name || "TDA Collections",
    businessHoursStart: settings?.business_hours_start || "10:00",
    businessHoursEnd: settings?.business_hours_end || "19:00",
  }

  const formatTime = (time: string) => {
    const [h, m] = time.split(":")
    const hour = parseInt(h)
    const ampm = hour >= 12 ? "PM" : "AM"
    return `${hour % 12 || 12}:${m} ${ampm}`
  }

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!formData.name || !formData.email || !formData.subject || !formData.message) {
      toast({
        title: "Missing information",
        description: "Please fill in all required fields.",
        variant: "destructive",
      })
      return
    }

    setSubmitting(true)

    try {
      const { error } = await supabase.from("contact_messages").insert([
        {
          name: formData.name.trim(),
          email: formData.email.trim(),
          phone: formData.phone.trim() || null,
          subject: formData.subject.trim(),
          message: formData.message.trim(),
          status: "new",
        },
      ])

      if (error) throw error

      toast({
        title: "Message sent",
        description:
          "Thanks for reaching out to TDA Collections. We’ll get back to you shortly.",
      })

      setFormData({
        name: "",
        email: "",
        phone: "",
        subject: "",
        message: "",
      })
    } catch (err) {
      toast({
        title: "Something went wrong",
        description: "Please try again or contact us directly.",
        variant: "destructive",
      })
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="container mx-auto px-4 py-12">
      {/* HEADER */}
      <div className="text-center max-w-2xl mx-auto mb-14">
        <h1 className="text-4xl font-extrabold tracking-tight mb-4">
          Contact TDA Collections
        </h1>
        <p className="text-muted-foreground text-lg">
          Questions about drops, sizing, orders or collaborations?  
          Drop us a message — we’re always listening.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* INFO */}
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Phone className="h-5 w-5" /> Phone
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="font-medium">
                {loading ? "Loading..." : contactInfo.phone}
              </p>
              <p className="text-sm text-muted-foreground">
                Mon–Sat · {formatTime(contactInfo.businessHoursStart)} –{" "}
                {formatTime(contactInfo.businessHoursEnd)}
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Mail className="h-5 w-5" /> Email
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="font-medium">
                {loading ? "Loading..." : contactInfo.email}
              </p>
              <p className="text-sm text-muted-foreground">
                We reply within 24 hours
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <MapPin className="h-5 w-5" /> Studio
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground whitespace-pre-line">
                {contactInfo.address}
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Clock className="h-5 w-5" /> Working Hours
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p>Monday – Saturday</p>
              <p className="text-sm text-muted-foreground">
                {formatTime(contactInfo.businessHoursStart)} –{" "}
                {formatTime(contactInfo.businessHoursEnd)}
              </p>
            </CardContent>
          </Card>
        </div>

        {/* FORM */}
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle>Send a Message</CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <Label>Full Name *</Label>
                    <Input
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Your name"
                      required
                    />
                  </div>
                  <div>
                    <Label>Email *</Label>
                    <Input
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="you@email.com"
                      required
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <Label>Phone</Label>
                    <Input
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="+91 XXXXX XXXXX"
                    />
                  </div>
                  <div>
                    <Label>Subject *</Label>
                    <Input
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      placeholder="Order / Size / Collaboration"
                      required
                    />
                  </div>
                </div>

                <div>
                  <Label>Message *</Label>
                  <Textarea
                    name="message"
                    rows={6}
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tell us what’s on your mind…"
                    required
                  />
                </div>

                <Button type="submit" size="lg" disabled={submitting} className="w-full">
                  <Send className="h-4 w-4 mr-2" />
                  {submitting ? "Sending..." : "Send Message"}
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}

export default Contact
