import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Clock, Users, Sun, Megaphone, Calendar } from "lucide-react";
import { temples, generateRandomWaitTime, generateCrowdStatus, generateWeatherData } from "@/lib/mock-data";

interface LiveData {
  waitTimes: { [templeId: string]: number };
  crowdStatus: { [templeId: string]: 'low' | 'medium' | 'high' };
  weather: any;
  lastUpdated: Date;
}

export default function Dashboard() {
  const { t } = useTranslation();
  const [liveData, setLiveData] = useState<LiveData>({
    waitTimes: {},
    crowdStatus: {},
    weather: generateWeatherData(),
    lastUpdated: new Date(),
  });

  // Simulate real-time updates
  useEffect(() => {
    const updateData = () => {
      const newWaitTimes: { [key: string]: number } = {};
      const newCrowdStatus: { [key: string]: 'low' | 'medium' | 'high' } = {};
      
      temples.forEach(temple => {
        newWaitTimes[temple.id] = generateRandomWaitTime();
        newCrowdStatus[temple.id] = generateCrowdStatus();
      });

      setLiveData({
        waitTimes: newWaitTimes,
        crowdStatus: newCrowdStatus,
        weather: generateWeatherData(),
        lastUpdated: new Date(),
      });
    };

    // Initial data load
    updateData();

    // Update every 30 seconds
    const interval = setInterval(updateData, 30000);
    return () => clearInterval(interval);
  }, []);

  const getCrowdColor = (status: string) => {
    switch (status) {
      case 'low': return 'bg-green-500';
      case 'medium': return 'bg-yellow-500';
      case 'high': return 'bg-red-500';
      default: return 'bg-gray-500';
    }
  };

  const getCrowdVariant = (status: string): "default" | "secondary" | "destructive" | "outline" => {
    switch (status) {
      case 'low': return 'default';
      case 'medium': return 'secondary';
      case 'high': return 'destructive';
      default: return 'outline';
    }
  };

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="text-center mb-12">
        <h1 className="text-3xl lg:text-4xl font-bold text-foreground mb-4" data-testid="page-title">
          Live Information Dashboard
        </h1>
        <p className="text-xl text-muted-foreground">
          Real-time updates for your pilgrimage planning
        </p>
        <p className="text-sm text-muted-foreground mt-2" data-testid="last-updated">
          Last updated: {liveData.lastUpdated.toLocaleTimeString()}
        </p>
      </div>

      <div className="grid lg:grid-cols-3 gap-8 mb-8">
        {/* Wait Times Widget */}
        <Card className="temple-shadow">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Clock className="h-5 w-5 text-primary" />
              Live Wait Times
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {temples.map((temple) => (
              <div key={temple.id} className="flex justify-between items-center">
                <span className="text-muted-foreground">{temple.name}</span>
                <Badge variant="outline" className="bg-primary/10 text-primary" data-testid={`wait-time-${temple.id}`}>
                  {liveData.waitTimes[temple.id] || 0} mins
                </Badge>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Crowd Status Widget */}
        <Card className="temple-shadow">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Users className="h-5 w-5 text-secondary" />
              Crowd Status
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {temples.map((temple) => {
              const status = liveData.crowdStatus[temple.id] || 'low';
              return (
                <div key={temple.id} className="flex justify-between items-center">
                  <span className="text-muted-foreground">{temple.name}</span>
                  <div className="flex items-center gap-2">
                    <div className={`w-3 h-3 rounded-full ${getCrowdColor(status)}`}></div>
                    <Badge variant={getCrowdVariant(status)} data-testid={`crowd-status-${temple.id}`}>
                      {status.charAt(0).toUpperCase() + status.slice(1)}
                    </Badge>
                  </div>
                </div>
              );
            })}
          </CardContent>
        </Card>

        {/* Weather Widget */}
        <Card className="temple-shadow">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Sun className="h-5 w-5 text-accent" />
              Weather Forecast
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-center">
              <div className="text-3xl font-bold text-accent mb-2" data-testid="current-temperature">
                {liveData.weather.current}°C
              </div>
              <div className="text-muted-foreground mb-4" data-testid="weather-condition">
                {liveData.weather.condition}
              </div>
              <div className="grid grid-cols-3 gap-2 text-xs">
                {liveData.weather.forecast.map((day: any, index: number) => (
                  <div key={index} className="text-center">
                    <div className="font-medium">{day.day}</div>
                    <div className="text-muted-foreground" data-testid={`forecast-${index}`}>
                      {day.high}°/{day.low}°
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Temple Schedule */}
      <Card className="temple-shadow mb-8">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Calendar className="h-5 w-5" />
            Today's Temple Schedule
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-3 gap-6">
            {temples.map((temple) => {
              const timings = JSON.parse(temple.timings);
              const specialEvents = JSON.parse(temple.specialEvents || '[]');
              
              return (
                <div key={temple.id}>
                  <h4 className="font-semibold text-primary mb-3" data-testid={`schedule-temple-${temple.id}`}>
                    {temple.name}
                  </h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Morning Darshan:</span>
                      <span data-testid={`morning-timing-${temple.id}`}>{timings.morning}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Evening Darshan:</span>
                      <span data-testid={`evening-timing-${temple.id}`}>{timings.evening}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Aarti:</span>
                      <span data-testid={`aarti-timing-${temple.id}`}>{timings.aarti}</span>
                    </div>
                    {specialEvents.length > 0 && (
                      <div className="mt-3 p-2 bg-accent/10 rounded text-xs">
                        <strong>Special Event:</strong> {specialEvents[0].name} at {specialEvents[0].time}
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* Announcements Banner */}
      <Card className="bg-primary/10 border-primary/20 temple-shadow">
        <CardContent className="p-6">
          <div className="flex items-center gap-3">
            <Megaphone className="h-5 w-5 text-primary flex-shrink-0" />
            <div>
              <strong className="text-primary">Latest Announcement:</strong>
              <span className="text-foreground ml-2" data-testid="announcement-text">
                Due to special prayers, Somnath Temple darshan will close 30 minutes early today. Plan your visit accordingly.
              </span>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
