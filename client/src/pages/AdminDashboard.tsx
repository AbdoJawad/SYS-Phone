import { useEffect, useState } from "react";
import { useLocation } from "wouter";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { LogOut } from "lucide-react";
import ProductsManagement from "@/components/admin/ProductsManagement";
import SparePartsManagement from "@/components/admin/SparePartsManagement";
import AppointmentsManagement from "@/components/admin/AppointmentsManagement";
import OrdersManagement from "@/components/admin/OrdersManagement";
import HeroSlidesManagement from "@/components/admin/HeroSlidesManagement";
import AdminSettings from "@/components/admin/AdminSettings";

export default function AdminDashboard() {
  const [, navigate] = useLocation();
  const [adminUser, setAdminUser] = useState<any>(null);

  useEffect(() => {
    const stored = localStorage.getItem("adminUser");
    if (!stored) {
      navigate("/admin/login");
      return;
    }
    setAdminUser(JSON.parse(stored));
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem("adminUser");
    navigate("/admin/login");
  };

  if (!adminUser) {
    return null;
  }

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b bg-card">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold">Panneau d'Administration</h1>
            <p className="text-sm text-muted-foreground">Connecté en tant que {adminUser.username}</p>
          </div>
          <Button
            data-testid="button-admin-logout"
            variant="outline"
            onClick={handleLogout}
          >
            <LogOut className="w-4 h-4 mr-2" />
            Déconnexion
          </Button>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <Tabs defaultValue="products" className="space-y-6">
          <TabsList className="grid w-full grid-cols-6">
            <TabsTrigger value="products" data-testid="tab-products">
              Produits
            </TabsTrigger>
            <TabsTrigger value="spare-parts" data-testid="tab-spare-parts">
              Pièces détachées
            </TabsTrigger>
            <TabsTrigger value="appointments" data-testid="tab-appointments">
              Rendez-vous
            </TabsTrigger>
            <TabsTrigger value="orders" data-testid="tab-orders">
              Commandes
            </TabsTrigger>
            <TabsTrigger value="hero-slides" data-testid="tab-hero-slides">
              Slides Hero
            </TabsTrigger>
            <TabsTrigger value="settings" data-testid="tab-settings">
              Paramètres
            </TabsTrigger>
          </TabsList>

          <TabsContent value="products">
            <ProductsManagement />
          </TabsContent>

          <TabsContent value="spare-parts">
            <SparePartsManagement />
          </TabsContent>

          <TabsContent value="appointments">
            <AppointmentsManagement />
          </TabsContent>

          <TabsContent value="orders">
            <OrdersManagement />
          </TabsContent>

          <TabsContent value="hero-slides">
            <HeroSlidesManagement />
          </TabsContent>

          <TabsContent value="settings">
            <AdminSettings />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
