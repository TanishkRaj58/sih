import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { MapPin, Car, Clock, Bus } from "lucide-react";
import { parkingLots } from "@/lib/mock-data";

export default function Parking() {
  const { t } = useTranslation();
  const [parkingData, setParkingData] = useState(parkingLots);

  // Simulate real-time parking updates
  useEffect(() => {
    const updateParkingData = () => {
      setParkingData(current => 
        current.map(lot => {
          const occupancyRate = Math.random();
          const newAvailable = Math.floor(lot.totalSpots * (1 - occupancyRate));
          let status = "available";
          
          if (newAvailable === 0) status = "full";
          else if (newAvailable < lot.totalSpots * 0.2) status = "filling";
          
          return {
            ...lot,
            availableSpots: newAvailable,
            status
          };
        })
      );
    };

    // Update every 45 seconds
    const interval = setInterval(updateParkingData, 45000);
    return () => clearInterval(interval);
  }, []);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'available': return 'bg-green-500';
      case 'filling': return 'bg-orange-500';
      case 'full': return 'bg-red-500';
      default: return 'bg-gray-500';
    }
  };

  const getStatusVariant = (status: string): "default" | "secondary" | "destructive" | "outline" => {
    switch (status) {
      case 'available': return 'default';
      case 'filling': return 'secondary';
      case 'full': return 'destructive';
      default: return 'outline';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'available': return 'Available';
      case 'filling': return 'Filling Fast';
      case 'full': return 'Full';
      default: return 'Unknown';
    }
  };

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="text-center mb-12">
        <h1 className="text-3xl lg:text-4xl font-bold text-foreground mb-4" data-testid="page-title">
          Traffic & Parking Guide
        </h1>
        <p className="text-xl text-muted-foreground">
          Find the best parking spots with real-time availability
        </p>
      </div>

      <div className="grid lg:grid-cols-2 gap-8 mb-8">
        {/* Map Section */}
        <Card className="temple-shadow">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <MapPin className="h-5 w-5" />
              Temple Location & Parking Areas
            </CardTitle>
          </CardHeader>
          <CardContent>
            {/* Placeholder for embedded map */}
            <div className="bg-muted rounded-lg h-64 flex items-center justify-center mb-4">
              <div className="text-center">
                <MapPin className="h-12 w-12 text-muted-foreground mx-auto mb-2" />
                <p className="text-muted-foreground">Interactive Map</p>
                <p className="text-sm text-muted-foreground">
                  Temple complex with parking locations
                </p>
              </div>
            </div>
            <div className="flex items-center text-sm text-muted-foreground">
              <div className="w-2 h-2 bg-primary rounded-full mr-2"></div>
              Click on parking areas for detailed information and directions
            </div>
          </CardContent>
        </Card>

        {/* Live Parking Availability */}
        <div className="space-y-4">
          <h3 className="text-xl font-semibold text-foreground mb-4">Live Parking Availability</h3>
          
          {parkingData.map((lot) => {
            const occupancyPercentage = ((lot.totalSpots - lot.availableSpots) / lot.totalSpots) * 100;
            
            return (
              <Card key={lot.id} className="temple-shadow" data-testid={`parking-lot-${lot.id}`}>
                <CardContent className="p-6">
                  <div className="flex justify-between items-start mb-3">
                    <div>
                      <h4 className="font-semibold text-card-foreground" data-testid={`lot-name-${lot.id}`}>
                        {lot.name}
                      </h4>
                      <p className="text-sm text-muted-foreground">{lot.description}</p>
                    </div>
                    <Badge variant={getStatusVariant(lot.status)} data-testid={`lot-status-${lot.id}`}>
                      {getStatusText(lot.status)}
                    </Badge>
                  </div>
                  
                  <div className="flex justify-between items-center mb-3">
                    <span className="text-2xl font-bold text-foreground" data-testid={`lot-availability-${lot.id}`}>
                      {lot.availableSpots}/{lot.totalSpots}
                    </span>
                    <span className="text-sm text-muted-foreground">spots available</span>
                  </div>
                  
                  <Progress 
                    value={occupancyPercentage} 
                    className="h-2"
                    data-testid={`lot-progress-${lot.id}`}
                  />
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>

      {/* Shuttle Service Info */}
      <Card className="bg-secondary/10 temple-shadow">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-secondary">
            <Bus className="h-5 w-5" />
            Shuttle Service Information
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Route:</span>
                <span data-testid="shuttle-route">Parking C → Temple → Parking C</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Frequency:</span>
                <span data-testid="shuttle-frequency">Every 10 minutes</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Operating Hours:</span>
                <span data-testid="shuttle-hours">5:00 AM - 10:00 PM</span>
              </div>
            </div>
            
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Travel Time:</span>
                <span>5-7 minutes</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Capacity:</span>
                <span>40 passengers</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Cost:</span>
                <span className="text-green-600 font-medium">Free</span>
              </div>
            </div>
            
            <div className="p-4 bg-accent/10 rounded-lg">
              <h5 className="font-semibold text-accent-foreground mb-2">Live Shuttle Status</h5>
              <div className="space-y-1 text-sm">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span>Next shuttle: 3 minutes</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                  <span>Service running normally</span>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
