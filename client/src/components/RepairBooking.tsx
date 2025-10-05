import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Smartphone, Laptop, Tablet, Wrench, Battery, Monitor, Camera, Zap } from "lucide-react";

interface RepairType {
  id: string;
  name: string;
  icon: any;
  price: string;
  duration: string;
  popular?: boolean;
}

export default function RepairBooking() {
  const [selectedDevice, setSelectedDevice] = useState<string>("");
  const [selectedRepair, setSelectedRepair] = useState<string>("");

  const devices = [
    { id: "smartphone", name: "Smartphone", icon: Smartphone },
    { id: "laptop", name: "Ordinateur", icon: Laptop },
    { id: "tablet", name: "Tablette", icon: Tablet },
  ];

  const repairTypes: RepairType[] = [
    { id: "screen", name: "Écran cassé", icon: Monitor, price: "À partir de 299 DH", duration: "1-2h", popular: true },
    { id: "battery", name: "Batterie", icon: Battery, price: "À partir de 199 DH", duration: "1h", popular: true },
    { id: "camera", name: "Caméra", icon: Camera, price: "À partir de 399 DH", duration: "2-3h" },
    { id: "charging", name: "Port de charge", icon: Zap, price: "À partir de 249 DH", duration: "1-2h" },
  ];

  return (
    <section className="py-16 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Réservez votre réparation
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Service rapide et professionnel. Diagnostic gratuit avant toute réparation.
          </p>
        </div>

        <div className="max-w-4xl mx-auto space-y-8">
          <Card>
            <CardHeader>
              <CardTitle>1. Sélectionnez votre appareil</CardTitle>
              <CardDescription>Choisissez le type d'appareil à réparer</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {devices.map((device) => (
                  <button
                    key={device.id}
                    onClick={() => setSelectedDevice(device.id)}
                    className={`p-6 rounded-lg border-2 transition-all hover-elevate active-elevate-2 ${
                      selectedDevice === device.id
                        ? "border-primary bg-primary/5"
                        : "border-border hover:border-primary/50"
                    }`}
                    data-testid={`button-device-${device.id}`}
                  >
                    <device.icon className="h-12 w-12 mx-auto mb-3 text-primary" />
                    <div className="font-semibold">{device.name}</div>
                  </button>
                ))}
              </div>
            </CardContent>
          </Card>

          {selectedDevice && (
            <Card>
              <CardHeader>
                <CardTitle>2. Type de réparation</CardTitle>
                <CardDescription>Sélectionnez le problème à réparer</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {repairTypes.map((repair) => (
                    <button
                      key={repair.id}
                      onClick={() => setSelectedRepair(repair.id)}
                      className={`p-4 rounded-lg border-2 transition-all text-left hover-elevate active-elevate-2 ${
                        selectedRepair === repair.id
                          ? "border-primary bg-primary/5"
                          : "border-border hover:border-primary/50"
                      }`}
                      data-testid={`button-repair-${repair.id}`}
                    >
                      <div className="flex items-start justify-between mb-3">
                        <repair.icon className="h-6 w-6 text-primary" />
                        {repair.popular && (
                          <Badge variant="secondary" className="text-xs">
                            Populaire
                          </Badge>
                        )}
                      </div>
                      <div className="font-semibold mb-1">{repair.name}</div>
                      <div className="text-sm text-muted-foreground mb-2">{repair.duration}</div>
                      <div className="text-sm font-medium text-primary">{repair.price}</div>
                    </button>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}

          {selectedDevice && selectedRepair && (
            <Card className="border-primary/50">
              <CardHeader>
                <CardTitle>3. Finaliser la réservation</CardTitle>
                <CardDescription>Choisissez votre créneau et confirmez</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-semibold">Réparation sélectionnée</div>
                    <div className="text-sm text-muted-foreground">
                      {repairTypes.find(r => r.id === selectedRepair)?.name}
                    </div>
                  </div>
                  <Badge variant="outline" className="text-lg px-3 py-1">
                    {repairTypes.find(r => r.id === selectedRepair)?.price}
                  </Badge>
                </div>

                <Separator />

                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <Wrench className="h-4 w-4 text-primary" />
                    <span className="text-sm">Diagnostic gratuit inclus</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Wrench className="h-4 w-4 text-primary" />
                    <span className="text-sm">Pièces d'origine garanties</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Wrench className="h-4 w-4 text-primary" />
                    <span className="text-sm">Garantie 6 mois sur la réparation</span>
                  </div>
                </div>

                <Button size="lg" className="w-full" data-testid="button-confirm-booking">
                  Prendre rendez-vous
                </Button>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </section>
  );
}
