import { useTranslation } from "react-i18next";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Calendar, Clock, Car, Bell } from "lucide-react";

export default function Home() {
  const { t } = useTranslation();

  const features = [
    {
      icon: Calendar,
      title: t("preBookSlots"),
      description: "Skip the queues with advance booking and guaranteed darshan times",
    },
    {
      icon: Clock,
      title: t("liveWaitTimes"),
      description: "Real-time updates on queue lengths and waiting periods",
    },
    {
      icon: Car,
      title: t("smartParkingInfo"),
      description: "Find available parking spots with live availability updates",
    },
    {
      icon: Bell,
      title: t("realTimeAlerts"),
      description: "Important announcements and updates for your visit",
    },
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1582510003544-4d00b7f74220?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&h=1200"
            alt="Beautiful temple architecture at sunset"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/50 to-black/20"></div>
        </div>

        <div className="relative z-10 container mx-auto px-4 py-24 lg:py-32">
          <div className="max-w-3xl">
            <h1 className="text-4xl lg:text-6xl font-bold text-white mb-6 leading-tight" data-testid="hero-title">
              {t("heroTitle")}
              <br />
              <span className="text-accent">{t("heroSubtitle")}</span>
            </h1>
            <p className="text-xl text-white/90 mb-8 leading-relaxed" data-testid="hero-description">
              {t("heroDescription")}
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/booking">
                <Button
                  size="lg"
                  className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-4 text-lg font-semibold shadow-lg transform hover:scale-105 transition-all"
                  data-testid="button-book-darshan"
                >
                  <Calendar className="mr-2 h-5 w-5" />
                  {t("bookDarshanPass")}
                </Button>
              </Link>
              <Link href="/dashboard">
                <Button
                  size="lg"
                  variant="secondary"
                  className="bg-secondary hover:bg-secondary/90 text-secondary-foreground px-8 py-4 text-lg font-semibold shadow-lg transform hover:scale-105 transition-all"
                  data-testid="button-view-dashboard"
                >
                  <Clock className="mr-2 h-5 w-5" />
                  {t("viewLiveDashboard")}
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4" data-testid="features-title">
              {t("featuresTitle")}
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto" data-testid="features-subtitle">
              {t("featuresSubtitle")}
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <Card
                key={index}
                className="temple-shadow hover:shadow-xl transition-all duration-300 text-center"
                data-testid={`feature-card-${index}`}
              >
                <CardContent className="p-8">
                  <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                    <feature.icon className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold text-card-foreground mb-4" data-testid={`feature-title-${index}`}>
                    {feature.title}
                  </h3>
                  <p className="text-muted-foreground" data-testid={`feature-description-${index}`}>
                    {feature.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
