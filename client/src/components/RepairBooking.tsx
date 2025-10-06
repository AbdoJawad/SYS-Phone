import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Smartphone, Laptop, Tablet, Gamepad2, Wrench, Battery, Monitor, Camera, Zap, Calendar, Clock } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useMutation } from "@tanstack/react-query";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { useAuth } from "@/context/AuthContext";
import { useLocation } from "wouter";

interface RepairType {
  id: string;
  name: string;
  icon: any;
  price: string;
  duration: string;
  popular?: boolean;
}

interface DeviceBrand {
  id: string;
  name: string;
  models: string[];
}

export default function RepairBooking() {
  const [selectedDevice, setSelectedDevice] = useState<string>("");
  const [selectedBrand, setSelectedBrand] = useState<string>("");
  const [selectedModel, setSelectedModel] = useState<string>("");
  const [selectedRepair, setSelectedRepair] = useState<string>("");
  const [dialogOpen, setDialogOpen] = useState(false);
  const [appointmentData, setAppointmentData] = useState({
    date: "",
    time: "",
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
  });
  const { toast } = useToast();
  const { user } = useAuth();
  const [, setLocation] = useLocation();

  const devices = [
    { id: "smartphone", name: "Smartphone", icon: Smartphone },
    { id: "laptop", name: "Ordinateur", icon: Laptop },
    { id: "tablet", name: "Tablette", icon: Tablet },
    { id: "console", name: "Console", icon: Gamepad2 },
  ];

  const brandsByDevice: Record<string, DeviceBrand[]> = {
    smartphone: [
      { id: "apple", name: "Apple", models: ["iPhone 15 Pro Max", "iPhone 15 Pro", "iPhone 15 Plus", "iPhone 15", "iPhone 14 Pro Max", "iPhone 14 Pro", "iPhone 14 Plus", "iPhone 14", "iPhone 13 Pro Max", "iPhone 13 Pro", "iPhone 13", "iPhone 12 Pro Max", "iPhone 12", "iPhone 11"] },
      { id: "samsung", name: "Samsung", models: ["Galaxy S24 Ultra", "Galaxy S24+", "Galaxy S24", "Galaxy S23 Ultra", "Galaxy S23+", "Galaxy S23", "Galaxy S22 Ultra", "Galaxy S22+", "Galaxy S22", "Galaxy Z Fold 5", "Galaxy Z Flip 5", "Galaxy A54", "Galaxy A34"] },
      { id: "huawei", name: "Huawei", models: ["P60 Pro", "P50 Pro", "Mate 50 Pro", "Mate 40 Pro", "P40 Pro", "P30 Pro", "Nova 11", "Nova 10"] },
      { id: "oppo", name: "Oppo", models: ["Find X6 Pro", "Find X5 Pro", "Reno 10 Pro", "Reno 9 Pro", "A98", "A78"] },
      { id: "vivo", name: "Vivo", models: ["X90 Pro", "X80 Pro", "V29 Pro", "V27 Pro", "Y78", "Y36"] },
      { id: "xiaomi", name: "Xiaomi", models: ["13 Ultra", "13 Pro", "13", "12 Pro", "12", "11T Pro", "Redmi Note 13 Pro", "Redmi Note 12 Pro"] },
      { id: "google", name: "Google", models: ["Pixel 8 Pro", "Pixel 8", "Pixel 7 Pro", "Pixel 7", "Pixel 6 Pro", "Pixel 6"] },
      { id: "oneplus", name: "OnePlus", models: ["11", "10 Pro", "10T", "9 Pro", "Nord 3", "Nord CE 3"] },
    ],
    laptop: [
      { id: "apple", name: "Apple", models: ["MacBook Pro 16\" M3", "MacBook Pro 14\" M3", "MacBook Air 15\" M2", "MacBook Air 13\" M2", "MacBook Pro 16\" M2", "MacBook Pro 14\" M2", "MacBook Air M1", "Mac Mini M2", "Mac Mini M1"] },
      { id: "dell", name: "Dell", models: ["XPS 15", "XPS 13", "XPS 17", "Inspiron 15", "Inspiron 14", "Latitude 5420", "Latitude 7420", "Precision 5560"] },
      { id: "hp", name: "HP", models: ["Pavilion 15", "Pavilion 14", "Envy 13", "Envy 15", "Spectre x360", "EliteBook 840", "ProBook 450"] },
      { id: "lenovo", name: "Lenovo", models: ["ThinkPad X1 Carbon", "ThinkPad T14", "ThinkPad P15", "IdeaPad 5", "Legion 5 Pro", "Yoga 9i"] },
      { id: "asus", name: "Asus", models: ["ZenBook 14", "ZenBook 13", "VivoBook 15", "ROG Zephyrus G14", "ROG Strix G15", "TUF Gaming A15"] },
      { id: "acer", name: "Acer", models: ["Swift 3", "Swift 5", "Aspire 5", "Aspire 7", "Predator Helios 300", "Nitro 5"] },
      { id: "msi", name: "MSI", models: ["Prestige 14", "Modern 15", "GF63 Thin", "GP66 Leopard", "GE76 Raider"] },
    ],
    tablet: [
      { id: "apple", name: "Apple", models: ["iPad Pro 12.9\" M2", "iPad Pro 11\" M2", "iPad Air M1", "iPad 10", "iPad 9", "iPad Mini 6"] },
      { id: "samsung", name: "Samsung", models: ["Galaxy Tab S9 Ultra", "Galaxy Tab S9+", "Galaxy Tab S9", "Galaxy Tab S8 Ultra", "Galaxy Tab S8+", "Galaxy Tab S8", "Galaxy Tab A8"] },
      { id: "huawei", name: "Huawei", models: ["MatePad Pro", "MatePad 11", "MatePad SE"] },
      { id: "xiaomi", name: "Xiaomi", models: ["Pad 6 Pro", "Pad 6", "Pad 5"] },
      { id: "lenovo", name: "Lenovo", models: ["Tab P11 Pro", "Tab P11", "Tab M10"] },
    ],
    console: [
      { id: "sony", name: "PlayStation", models: ["PlayStation 5", "PlayStation 5 Digital", "PlayStation 4 Pro", "PlayStation 4 Slim", "PlayStation 4"] },
      { id: "microsoft", name: "Xbox", models: ["Xbox Series X", "Xbox Series S", "Xbox One X", "Xbox One S", "Xbox One"] },
      { id: "nintendo", name: "Nintendo", models: ["Nintendo Switch OLED", "Nintendo Switch", "Nintendo Switch Lite"] },
    ],
  };

  const repairTypes: RepairType[] = [
    { id: "screen", name: "Écran cassé", icon: Monitor, price: "À partir de 29€", duration: "1-2h", popular: true },
    { id: "battery", name: "Batterie", icon: Battery, price: "À partir de 19€", duration: "1h", popular: true },
    { id: "camera", name: "Caméra", icon: Camera, price: "À partir de 39€", duration: "2-3h" },
    { id: "charging", name: "Port de charge", icon: Zap, price: "À partir de 24€", duration: "1-2h" },
  ];

  const handleDeviceChange = (deviceId: string) => {
    setSelectedDevice(deviceId);
    setSelectedBrand("");
    setSelectedModel("");
    setSelectedRepair("");
  };

  const handleBrandChange = (brandId: string) => {
    setSelectedBrand(brandId);
    setSelectedModel("");
    setSelectedRepair("");
  };

  const getCurrentBrands = () => {
    return brandsByDevice[selectedDevice] || [];
  };

  const getCurrentModels = () => {
    const brands = getCurrentBrands();
    const brand = brands.find(b => b.id === selectedBrand);
    return brand?.models || [];
  };

  const createAppointmentMutation = useMutation({
    mutationFn: async (data: any) => {
      const response = await apiRequest("POST", "/api/appointments", data);
      return response.json();
    },
    onSuccess: (data) => {
      if (user) {
        queryClient.invalidateQueries({ queryKey: [`/api/appointments/user/${user.id}`] });
      }

      toast({
        title: "Rendez-vous confirmé !",
        description: `Votre rendez-vous est prévu le ${new Date(appointmentData.date).toLocaleDateString('fr-FR')} à ${appointmentData.time}`,
      });

      setDialogOpen(false);
      setAppointmentData({
        date: "",
        time: "",
        firstName: "",
        lastName: "",
        email: "",
        phone: "",
      });
    },
    onError: () => {
      toast({
        title: "Erreur",
        description: "Une erreur s'est produite lors de la création du rendez-vous",
        variant: "destructive",
      });
    },
  });

  const handleBookingClick = () => {
    if (!user) {
      toast({
        title: "Connexion requise",
        description: "Veuillez vous connecter pour prendre rendez-vous",
      });
      setLocation("/login");
      return;
    }
    setDialogOpen(true);
  };

  const handleAppointmentSubmit = () => {
    if (!user) {
      return;
    }

    if (!appointmentData.date || !appointmentData.time || !appointmentData.firstName || 
        !appointmentData.lastName || !appointmentData.email || !appointmentData.phone) {
      toast({
        title: "Champs manquants",
        description: "Veuillez remplir tous les champs requis",
        variant: "destructive",
      });
      return;
    }

    const deviceName = devices.find(d => d.id === selectedDevice)?.name || "";
    const brandName = getCurrentBrands().find(b => b.id === selectedBrand)?.name || "";
    const repairTypeName = repairTypes.find(r => r.id === selectedRepair)?.name || "";
    const repairPrice = repairTypes.find(r => r.id === selectedRepair)?.price || "";

    createAppointmentMutation.mutate({
      userId: user.id,
      device: deviceName,
      brand: brandName,
      model: selectedModel,
      repairType: repairTypeName,
      repairPrice: repairPrice,
      appointmentDate: appointmentData.date,
      appointmentTime: appointmentData.time,
      firstName: appointmentData.firstName,
      lastName: appointmentData.lastName,
      email: appointmentData.email,
      phone: appointmentData.phone,
      status: "confirmed",
    });
  };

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
                    onClick={() => handleDeviceChange(device.id)}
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
                <CardTitle>2. Choisissez la marque</CardTitle>
                <CardDescription>Sélectionnez la marque de votre appareil</CardDescription>
              </CardHeader>
              <CardContent>
                <Select value={selectedBrand} onValueChange={handleBrandChange}>
                  <SelectTrigger className="w-full" data-testid="select-brand">
                    <SelectValue placeholder="Sélectionnez une marque" />
                  </SelectTrigger>
                  <SelectContent>
                    {getCurrentBrands().map((brand) => (
                      <SelectItem key={brand.id} value={brand.id} data-testid={`option-brand-${brand.id}`}>
                        {brand.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </CardContent>
            </Card>
          )}

          {selectedDevice && selectedBrand && (
            <Card>
              <CardHeader>
                <CardTitle>3. Choisissez le modèle</CardTitle>
                <CardDescription>Sélectionnez le modèle exact de votre appareil</CardDescription>
              </CardHeader>
              <CardContent>
                <Select value={selectedModel} onValueChange={setSelectedModel}>
                  <SelectTrigger className="w-full" data-testid="select-model">
                    <SelectValue placeholder="Sélectionnez un modèle" />
                  </SelectTrigger>
                  <SelectContent>
                    {getCurrentModels().map((model, index) => (
                      <SelectItem key={index} value={model} data-testid={`option-model-${index}`}>
                        {model}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </CardContent>
            </Card>
          )}

          {selectedDevice && selectedBrand && selectedModel && (
            <Card>
              <CardHeader>
                <CardTitle>4. Type de réparation</CardTitle>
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

          {selectedDevice && selectedBrand && selectedModel && selectedRepair && (
            <Card className="border-primary/50">
              <CardHeader>
                <CardTitle>5. Finaliser la réservation</CardTitle>
                <CardDescription>Vérifiez votre sélection et confirmez</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="bg-muted/50 p-4 rounded-lg space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Appareil:</span>
                    <span className="font-medium">{devices.find(d => d.id === selectedDevice)?.name}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Marque:</span>
                    <span className="font-medium">{getCurrentBrands().find(b => b.id === selectedBrand)?.name}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Modèle:</span>
                    <span className="font-medium">{selectedModel}</span>
                  </div>
                </div>

                <Separator />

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

                <Button 
                  size="lg" 
                  className="w-full" 
                  onClick={handleBookingClick}
                  data-testid="button-confirm-booking"
                >
                  Prendre rendez-vous
                </Button>
              </CardContent>
            </Card>
          )}
        </div>
      </div>

      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle>Prendre rendez-vous</DialogTitle>
            <DialogDescription>
              Choisissez votre date et heure de rendez-vous et renseignez vos coordonnées
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4 py-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="date">Date *</Label>
                <div className="relative">
                  <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    id="date"
                    type="date"
                    min={new Date().toISOString().split('T')[0]}
                    value={appointmentData.date}
                    onChange={(e) => setAppointmentData({ ...appointmentData, date: e.target.value })}
                    className="pl-10"
                    data-testid="input-appointment-date"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="time">Heure *</Label>
                <div className="relative">
                  <Clock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    id="time"
                    type="time"
                    value={appointmentData.time}
                    onChange={(e) => setAppointmentData({ ...appointmentData, time: e.target.value })}
                    className="pl-10"
                    data-testid="input-appointment-time"
                  />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="firstName">Prénom *</Label>
                <Input
                  id="firstName"
                  placeholder="Jean"
                  value={appointmentData.firstName}
                  onChange={(e) => setAppointmentData({ ...appointmentData, firstName: e.target.value })}
                  data-testid="input-first-name"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="lastName">Nom *</Label>
                <Input
                  id="lastName"
                  placeholder="Dupont"
                  value={appointmentData.lastName}
                  onChange={(e) => setAppointmentData({ ...appointmentData, lastName: e.target.value })}
                  data-testid="input-last-name"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="email">Email *</Label>
              <Input
                id="email"
                type="email"
                placeholder="jean.dupont@exemple.com"
                value={appointmentData.email}
                onChange={(e) => setAppointmentData({ ...appointmentData, email: e.target.value })}
                data-testid="input-email"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="phone">Téléphone *</Label>
              <Input
                id="phone"
                type="tel"
                placeholder="+33 6 12 34 56 78"
                value={appointmentData.phone}
                onChange={(e) => setAppointmentData({ ...appointmentData, phone: e.target.value })}
                data-testid="input-phone"
              />
            </div>
          </div>

          <DialogFooter>
            <Button 
              variant="outline" 
              onClick={() => setDialogOpen(false)}
              data-testid="button-cancel-appointment"
            >
              Annuler
            </Button>
            <Button 
              onClick={handleAppointmentSubmit}
              data-testid="button-submit-appointment"
            >
              Confirmer le rendez-vous
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </section>
  );
}
