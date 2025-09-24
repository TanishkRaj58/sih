import { useState } from "react";
import { useTranslation } from "react-i18next";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { insertBookingSchema } from "@shared/schema";
import { temples, timeSlots } from "@/lib/mock-data";
import { generateQRCodeData, generateQRCodeSVG } from "@/lib/qr-generator";
import { Ticket, Calendar, Clock, Users, Phone, User } from "lucide-react";

const bookingFormSchema = insertBookingSchema.extend({
  bookingDate: z.string().min(1, "Please select a date"),
  timeSlot: z.string().min(1, "Please select a time slot"),
});

type BookingFormData = z.infer<typeof bookingFormSchema>;

export default function Booking() {
  const { t } = useTranslation();
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [selectedTemple, setSelectedTemple] = useState<string>("");
  const [selectedDate, setSelectedDate] = useState<string>("");
  const [generatedPass, setGeneratedPass] = useState<any>(null);

  const form = useForm<BookingFormData>({
    resolver: zodResolver(bookingFormSchema),
    defaultValues: {
      templeId: "",
      devoteeCount: 1,
      contactName: "",
      contactPhone: "",
      bookingDate: "",
      timeSlot: "",
    },
  });

  const bookingMutation = useMutation({
    mutationFn: async (data: BookingFormData) => {
      return apiRequest("POST", "/api/bookings", data);
    },
    onSuccess: async (response) => {
      const booking = await response.json();
      setGeneratedPass(booking);
      toast({
        title: "Booking Successful!",
        description: "Your darshan pass has been generated successfully.",
      });
      form.reset();
      queryClient.invalidateQueries({ queryKey: ["/api/bookings"] });
    },
    onError: (error) => {
      toast({
        title: "Booking Failed",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: BookingFormData) => {
    bookingMutation.mutate(data);
  };

  const getTimeSlotStatus = (time: string) => {
    const slot = timeSlots.find(s => s.time === time);
    return slot?.status || "available";
  };

  if (generatedPass) {
    const qrData = generateQRCodeData(generatedPass);
    const qrSvg = generateQRCodeSVG(qrData);
    
    return (
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-2xl mx-auto">
          <Card className="temple-shadow">
            <CardHeader className="text-center bg-primary text-primary-foreground">
              <CardTitle className="text-2xl flex items-center justify-center gap-2">
                <Ticket className="h-6 w-6" />
                Digital Darshan Pass
              </CardTitle>
            </CardHeader>
            <CardContent className="p-8">
              <div className="text-center mb-6">
                <div 
                  className="mx-auto mb-4"
                  dangerouslySetInnerHTML={{ __html: qrSvg }}
                  data-testid="qr-code"
                />
                <p className="text-sm text-muted-foreground">
                  Scan this QR code at the temple entrance
                </p>
              </div>
              
              <div className="space-y-4 border-t pt-6">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Booking ID:</span>
                  <span className="font-medium" data-testid="booking-id">{generatedPass.id}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Temple:</span>
                  <span className="font-medium">{temples.find(t => t.id === generatedPass.templeId)?.name}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Date:</span>
                  <span className="font-medium">{generatedPass.bookingDate}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Time:</span>
                  <span className="font-medium">{generatedPass.timeSlot}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Devotees:</span>
                  <span className="font-medium">{generatedPass.devoteeCount}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Contact:</span>
                  <span className="font-medium">{generatedPass.contactName}</span>
                </div>
              </div>
              
              <div className="mt-6 p-4 bg-accent/10 rounded-lg">
                <h5 className="font-semibold text-accent-foreground mb-2">Important Instructions:</h5>
                <ul className="text-sm text-accent-foreground space-y-1">
                  <li>• Arrive 15 minutes before your scheduled time</li>
                  <li>• Carry a valid ID for verification</li>
                  <li>• Download or save this pass on your phone</li>
                  <li>• Pass will be sent via SMS/WhatsApp shortly</li>
                </ul>
              </div>
              
              <div className="flex gap-4 mt-6">
                <Button 
                  onClick={() => setGeneratedPass(null)} 
                  variant="outline" 
                  className="flex-1"
                  data-testid="button-book-another"
                >
                  Book Another Pass
                </Button>
                <Button 
                  onClick={() => window.print()} 
                  className="flex-1"
                  data-testid="button-download"
                >
                  Download Pass
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="text-center mb-12">
        <h1 className="text-3xl lg:text-4xl font-bold text-foreground mb-4" data-testid="page-title">
          Book Your Darshan Pass
        </h1>
        <p className="text-xl text-muted-foreground">
          Secure your spiritual journey with advance booking
        </p>
      </div>

      <div className="max-w-4xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Booking Form */}
          <Card className="temple-shadow">
            <CardHeader>
              <CardTitle className="text-2xl">Select Temple & Date</CardTitle>
            </CardHeader>
            <CardContent>
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                  {/* Temple Selection */}
                  <FormField
                    control={form.control}
                    name="templeId"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>{t("selectTemple")}</FormLabel>
                        <Select
                          onValueChange={(value) => {
                            field.onChange(value);
                            setSelectedTemple(value);
                          }}
                          value={field.value}
                        >
                          <FormControl>
                            <SelectTrigger data-testid="select-temple">
                              <SelectValue placeholder="Choose a temple" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            {temples.map((temple) => (
                              <SelectItem key={temple.id} value={temple.id}>
                                {temple.name}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  {/* Date Picker */}
                  <FormField
                    control={form.control}
                    name="bookingDate"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>{t("selectDate")}</FormLabel>
                        <FormControl>
                          <Input
                            type="date"
                            {...field}
                            onChange={(e) => {
                              field.onChange(e.target.value);
                              setSelectedDate(e.target.value);
                            }}
                            min={new Date().toISOString().split('T')[0]}
                            data-testid="input-date"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  {/* Time Slots */}
                  <FormField
                    control={form.control}
                    name="timeSlot"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Available Time Slots</FormLabel>
                        <div className="grid grid-cols-2 gap-3">
                          {timeSlots.map((slot) => {
                            const status = getTimeSlotStatus(slot.time);
                            const isDisabled = status === "full";
                            const isSelected = field.value === slot.time;
                            
                            return (
                              <Button
                                key={slot.time}
                                type="button"
                                variant={isSelected ? "default" : "outline"}
                                disabled={isDisabled}
                                onClick={() => field.onChange(slot.time)}
                                className={`p-3 h-auto ${
                                  isDisabled ? "opacity-50 cursor-not-allowed" : ""
                                }`}
                                data-testid={`time-slot-${slot.time.replace(/[^a-zA-Z0-9]/g, '-')}`}
                              >
                                <div className="text-center">
                                  <div className="font-medium">{slot.time}</div>
                                  <div className="text-xs opacity-75 capitalize">
                                    {t(status)}
                                  </div>
                                </div>
                              </Button>
                            );
                          })}
                        </div>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  {/* Devotee Count */}
                  <FormField
                    control={form.control}
                    name="devoteeCount"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Number of Devotees</FormLabel>
                        <Select onValueChange={(value) => field.onChange(parseInt(value))} value={field.value.toString()}>
                          <FormControl>
                            <SelectTrigger data-testid="select-devotee-count">
                              <SelectValue />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((num) => (
                              <SelectItem key={num} value={num.toString()}>
                                {num}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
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
                            data-testid="input-name"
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
                            data-testid="input-phone"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <Button
                    type="submit"
                    className="w-full"
                    disabled={bookingMutation.isPending}
                    data-testid="button-submit-booking"
                  >
                    {bookingMutation.isPending ? "Generating..." : (
                      <>
                        <Ticket className="mr-2 h-4 w-4" />
                        Generate Darshan Pass
                      </>
                    )}
                  </Button>
                </form>
              </Form>
            </CardContent>
          </Card>

          {/* Booking Summary */}
          <Card className="bg-muted/50">
            <CardHeader>
              <CardTitle>Booking Summary</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Temple:</span>
                  <span className="font-medium" data-testid="summary-temple">
                    {selectedTemple ? temples.find(t => t.id === selectedTemple)?.name : "Not Selected"}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Date:</span>
                  <span className="font-medium" data-testid="summary-date">
                    {selectedDate || "Not Selected"}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Time:</span>
                  <span className="font-medium" data-testid="summary-time">
                    {form.watch("timeSlot") || "Not Selected"}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Devotees:</span>
                  <span className="font-medium" data-testid="summary-devotees">
                    {form.watch("devoteeCount")}
                  </span>
                </div>
              </div>

              <div className="p-4 bg-accent/10 rounded-lg">
                <h5 className="font-semibold text-accent-foreground mb-2">Digital Pass Features:</h5>
                <ul className="text-sm text-accent-foreground space-y-1">
                  <li className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 bg-accent rounded-full"></div>
                    QR Code for entry
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 bg-accent rounded-full"></div>
                    SMS/WhatsApp delivery
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 bg-accent rounded-full"></div>
                    24/7 support
                  </li>
                </ul>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
