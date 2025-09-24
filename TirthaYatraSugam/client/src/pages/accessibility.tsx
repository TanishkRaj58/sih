import { useTranslation } from "react-i18next";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { insertAccessibilityRequestSchema } from "@shared/schema";
import { AccessibilityIcon, HandHeart, Route, Bath, Calendar } from "lucide-react";

type AccessibilityFormData = typeof insertAccessibilityRequestSchema._type;

export default function Accessibility() {
  const { t } = useTranslation();
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const form = useForm<AccessibilityFormData>({
    resolver: zodResolver(insertAccessibilityRequestSchema),
    defaultValues: {
      contactName: "",
      contactPhone: "",
      visitDate: "",
      wheelchairRental: false,
      volunteerAssistance: false,
      priorityAccess: false,
      transportAssistance: false,
      specialRequirements: "",
    },
  });

  const accessibilityMutation = useMutation({
    mutationFn: async (data: AccessibilityFormData) => {
      return apiRequest("POST", "/api/accessibility-requests", data);
    },
    onSuccess: () => {
      toast({
        title: "Request Submitted Successfully!",
        description: "We will contact you shortly to arrange the assistance.",
      });
      form.reset();
      queryClient.invalidateQueries({ queryKey: ["/api/accessibility-requests"] });
    },
    onError: (error) => {
      toast({
        title: "Submission Failed",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: AccessibilityFormData) => {
    accessibilityMutation.mutate(data);
  };

  const facilities = [
    {
      icon: AccessibilityIcon,
      title: "Accessibility Access",
      description: "Dedicated ramps and wheelchair-accessible pathways throughout the temple complex",
      color: "text-primary",
      bgColor: "bg-primary/10",
    },
    {
      icon: HandHeart,
      title: "Volunteer Assistance",
      description: "Trained volunteers available to assist elderly and differently-abled devotees",
      color: "text-secondary",
      bgColor: "bg-secondary/10",
    },
    {
      icon: Route,
      title: "Priority Access Points",
      description: "Special entry points with shorter queues for senior citizens and disabled visitors",
      color: "text-accent",
      bgColor: "bg-accent/10",
    },
    {
      icon: Bath,
      title: "Accessible Restrooms",
      description: "Clean, accessible restroom facilities with proper handrails and space for wheelchairs",
      color: "text-primary",
      bgColor: "bg-primary/10",
    },
  ];

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="text-center mb-12">
        <h1 className="text-3xl lg:text-4xl font-bold text-foreground mb-4" data-testid="page-title">
          Accessibility Services
        </h1>
        <p className="text-xl text-muted-foreground">
          Ensuring comfortable access for all devotees
        </p>
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        {/* Available Facilities */}
        <Card className="temple-shadow">
          <CardHeader>
            <CardTitle className="text-2xl">Available Facilities</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {facilities.map((facility, index) => (
              <div key={index} className="flex items-start space-x-4" data-testid={`facility-${index}`}>
                <div className={`w-12 h-12 ${facility.bgColor} rounded-full flex items-center justify-center flex-shrink-0`}>
                  <facility.icon className={`h-6 w-6 ${facility.color}`} />
                </div>
                <div>
                  <h4 className="font-semibold text-card-foreground mb-2" data-testid={`facility-title-${index}`}>
                    {facility.title}
                  </h4>
                  <p className="text-muted-foreground text-sm" data-testid={`facility-description-${index}`}>
                    {facility.description}
                  </p>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Booking Form */}
        <Card className="temple-shadow">
          <CardHeader>
            <CardTitle className="text-2xl flex items-center gap-2">
              <Calendar className="h-6 w-6" />
              Book Assistance
            </CardTitle>
          </CardHeader>
          <CardContent>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                {/* Service Selection */}
                <div className="space-y-4">
                  <FormLabel className="text-base font-medium">Service Required</FormLabel>
                  
                  <FormField
                    control={form.control}
                    name="wheelchairRental"
                    render={({ field }) => (
                      <FormItem className="flex items-center space-x-2">
                        <FormControl>
                          <Checkbox
                            checked={field.value || false}
                            onCheckedChange={field.onChange}
                            data-testid="checkbox-wheelchair"
                          />
                        </FormControl>
                        <FormLabel className="text-sm font-normal">
                          Accessibility rental
                        </FormLabel>
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="volunteerAssistance"
                    render={({ field }) => (
                      <FormItem className="flex items-center space-x-2">
                        <FormControl>
                          <Checkbox
                            checked={field.value || false}
                            onCheckedChange={field.onChange}
                            data-testid="checkbox-volunteer"
                          />
                        </FormControl>
                        <FormLabel className="text-sm font-normal">
                          Volunteer assistance
                        </FormLabel>
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="priorityAccess"
                    render={({ field }) => (
                      <FormItem className="flex items-center space-x-2">
                        <FormControl>
                          <Checkbox
                            checked={field.value || false}
                            onCheckedChange={field.onChange}
                            data-testid="checkbox-priority"
                          />
                        </FormControl>
                        <FormLabel className="text-sm font-normal">
                          Priority queue access
                        </FormLabel>
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="transportAssistance"
                    render={({ field }) => (
                      <FormItem className="flex items-center space-x-2">
                        <FormControl>
                          <Checkbox
                            checked={field.value || false}
                            onCheckedChange={field.onChange}
                            data-testid="checkbox-transport"
                          />
                        </FormControl>
                        <FormLabel className="text-sm font-normal">
                          Transportation assistance
                        </FormLabel>
                      </FormItem>
                    )}
                  />
                </div>

                {/* Visit Date */}
                <FormField
                  control={form.control}
                  name="visitDate"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Visit Date</FormLabel>
                      <FormControl>
                        <Input
                          type="date"
                          {...field}
                          min={new Date().toISOString().split('T')[0]}
                          data-testid="input-visit-date"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                {/* Contact Details */}
                <FormField
                  control={form.control}
                  name="contactName"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>{t("contactName")}</FormLabel>
                      <FormControl>
                        <Input
                          {...field}
                          placeholder="Full Name"
                          data-testid="input-contact-name"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="contactPhone"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>{t("mobileNumber")}</FormLabel>
                      <FormControl>
                        <Input
                          {...field}
                          placeholder="+91 XXXXX XXXXX"
                          data-testid="input-contact-phone"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                {/* Special Requirements */}
                <FormField
                  control={form.control}
                  name="specialRequirements"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Special Requirements</FormLabel>
                      <FormControl>
                        <Textarea
                          {...field}
                          value={field.value || ""}
                          placeholder="Please describe any specific needs or requirements"
                          rows={3}
                          data-testid="textarea-special-requirements"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <Button
                  type="submit"
                  className="w-full"
                  disabled={accessibilityMutation.isPending}
                  data-testid="button-submit-accessibility"
                >
                  {accessibilityMutation.isPending ? "Submitting..." : (
                    <>
                      <Calendar className="mr-2 h-4 w-4" />
                      Book Assistance
                    </>
                  )}
                </Button>
              </form>
            </Form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
