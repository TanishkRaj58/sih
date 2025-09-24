import { useTranslation } from "react-i18next";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { insertContactMessageSchema } from "@shared/schema";
import { HelpCircle, MapPin, Phone, Mail, MessageCircle, Baby, Utensils, Car, Droplets, Cross, Backpack } from "lucide-react";

type ContactFormData = typeof insertContactMessageSchema._type;

export default function Contact() {
  const { t } = useTranslation();
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const form = useForm<ContactFormData>({
    resolver: zodResolver(insertContactMessageSchema),
    defaultValues: {
      name: "",
      email: "",
      category: "",
      message: "",
    },
  });

  const contactMutation = useMutation({
    mutationFn: async (data: ContactFormData) => {
      return apiRequest("POST", "/api/contact-messages", data);
    },
    onSuccess: () => {
      toast({
        title: "Message Sent Successfully!",
        description: "We will get back to you within 24 hours.",
      });
      form.reset();
      queryClient.invalidateQueries({ queryKey: ["/api/contact-messages"] });
    },
    onError: (error) => {
      toast({
        title: "Failed to Send Message",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: ContactFormData) => {
    contactMutation.mutate(data);
  };

  const facilities = [
    { icon: Cross, text: "Restrooms - Near main entrance and parking areas", color: "text-primary" },
    { icon: Droplets, text: "Drinking Water - Multiple points throughout complex", color: "text-secondary" },
    { icon: Cross, text: "First Aid Center - Next to main ticket counter", color: "text-accent" },
    { icon: Utensils, text: "Food Court - Vegetarian meals and snacks", color: "text-primary" },
    { icon: Baby, text: "Baby Care Room - Ground floor, near security", color: "text-secondary" },
    { icon: Backpack, text: "Cloak Room - Secure storage for belongings", color: "text-accent" },
  ];

  const faqItems = [
    {
      question: "What should I bring for darshan?",
      answer: "Carry a valid ID, comfortable footwear, and avoid bringing prohibited items like electronics or leather goods.",
    },
    {
      question: "Is advance booking mandatory?",
      answer: "No, but booking is highly recommended during festivals and weekends to avoid long queues.",
    },
    {
      question: "What are the dress code requirements?",
      answer: "Traditional Indian attire is preferred. Avoid shorts, sleeveless tops, and revealing clothing.",
    },
    {
      question: "Can I cancel my booking?",
      answer: "Yes, bookings can be cancelled up to 24 hours before the scheduled time for a full refund.",
    },
    {
      question: "Are photography and mobile phones allowed?",
      answer: "Photography is not allowed inside the temple premises. Mobile phones should be kept on silent mode.",
    },
    {
      question: "What facilities are available for elderly visitors?",
      answer: "We provide wheelchair access, priority queues, volunteer assistance, and accessible restrooms for elderly and differently-abled visitors.",
    },
  ];

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="text-center mb-12">
        <h1 className="text-3xl lg:text-4xl font-bold text-foreground mb-4" data-testid="page-title">
          Pilgrim Essentials & Contact
        </h1>
        <p className="text-xl text-muted-foreground">
          Everything you need for a comfortable visit
        </p>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* FAQ Section */}
        <Card className="temple-shadow">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <HelpCircle className="h-5 w-5" />
              Frequently Asked Questions
            </CardTitle>
          </CardHeader>
          <CardContent>
            <Accordion type="single" collapsible className="space-y-2">
              {faqItems.map((faq, index) => (
                <AccordionItem key={index} value={`item-${index}`} className="border border-border rounded-lg px-4">
                  <AccordionTrigger 
                    className="text-sm font-medium hover:no-underline"
                    data-testid={`faq-question-${index}`}
                  >
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-sm text-muted-foreground pb-4" data-testid={`faq-answer-${index}`}>
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </CardContent>
        </Card>

        {/* Facilities Map */}
        <Card className="temple-shadow">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <MapPin className="h-5 w-5" />
              Essential Facilities
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4 mb-6">
              {facilities.map((facility, index) => (
                <div key={index} className="flex items-center space-x-3" data-testid={`facility-${index}`}>
                  <facility.icon className={`w-5 h-5 ${facility.color}`} />
                  <span className="text-sm">{facility.text}</span>
                </div>
              ))}
            </div>

            {/* Mini facility map placeholder */}
            <div className="bg-muted rounded-lg h-32 flex items-center justify-center">
              <div className="text-center">
                <MapPin className="h-8 w-8 text-muted-foreground mx-auto mb-1" />
                <p className="text-xs text-muted-foreground">Interactive Facility Map</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Emergency Contacts & Contact Form */}
        <div className="space-y-6">
          {/* Emergency Contacts */}
          <Card className="temple-shadow">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Phone className="h-5 w-5" />
                Emergency Contacts
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">Emergency Helpline</span>
                  <span className="text-sm text-primary font-medium" data-testid="emergency-number">108</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">Temple Administration</span>
                  <span className="text-sm text-primary font-medium" data-testid="temple-admin-number">+91 2876 231254</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">Tourist Helpline</span>
                  <span className="text-sm text-primary font-medium" data-testid="tourist-helpline">1363</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">Medical Emergency</span>
                  <span className="text-sm text-primary font-medium" data-testid="medical-emergency">102</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Contact Form */}
          <Card className="temple-shadow">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <MessageCircle className="h-5 w-5" />
                Contact Us
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                  <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                      <FormItem>
                        <FormControl>
                          <Input
                            {...field}
                            placeholder="Your Name"
                            data-testid="input-contact-form-name"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <FormControl>
                          <Input
                            {...field}
                            type="email"
                            placeholder="Email Address"
                            data-testid="input-contact-form-email"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="category"
                    render={({ field }) => (
                      <FormItem>
                        <Select onValueChange={field.onChange} value={field.value}>
                          <FormControl>
                            <SelectTrigger data-testid="select-contact-category">
                              <SelectValue placeholder="Select inquiry type" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            <SelectItem value="general">General Inquiry</SelectItem>
                            <SelectItem value="booking">Booking Issue</SelectItem>
                            <SelectItem value="accessibility">Accessibility Support</SelectItem>
                            <SelectItem value="technical">Technical Support</SelectItem>
                            <SelectItem value="feedback">Feedback</SelectItem>
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="message"
                    render={({ field }) => (
                      <FormItem>
                        <FormControl>
                          <Textarea
                            {...field}
                            placeholder="Your Message"
                            rows={3}
                            data-testid="textarea-contact-message"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <Button
                    type="submit"
                    className="w-full"
                    disabled={contactMutation.isPending}
                    data-testid="button-send-message"
                  >
                    {contactMutation.isPending ? "Sending..." : "Send Message"}
                  </Button>
                </form>
              </Form>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
