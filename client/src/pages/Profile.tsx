import { useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import {
  User,
  Mail,
  Phone,
  MapPin,
  Package,
  Heart,
  Settings,
  LogOut,
  Edit,
  ShoppingBag,
  Truck,
  CheckCircle,
  FileText,
  Download,
  CalendarCheck,
  Clock,
  XCircle,
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useLocation } from "wouter";
import smartphoneImg from "@assets/generated_images/Smartphone_product_photo_823b41b7.png";
import { useQuery, useMutation } from "@tanstack/react-query";
import { apiRequest, queryClient } from "@/lib/queryClient";
import type { Appointment } from "@shared/schema";
import { useAuth } from "@/context/AuthContext";

interface Order {
  id: string;
  date: string;
  status: "pending" | "shipped" | "delivered";
  total: number;
  items: {
    name: string;
    image: string;
    quantity: number;
    price: number;
  }[];
}

interface Invoice {
  id: string;
  orderId: string;
  date: string;
  dueDate: string;
  items: {
    name: string;
    quantity: number;
    price: number;
    total: number;
  }[];
  subtotal: number;
  tax: number;
  total: number;
  customer: {
    name: string;
    email: string;
    address: string;
    city: string;
    postalCode: string;
    country: string;
  };
}

export default function Profile() {
  const { toast } = useToast();
  const [, setLocation] = useLocation();
  const [isEditing, setIsEditing] = useState(false);
  const { user } = useAuth();
  const [modifyDialogOpen, setModifyDialogOpen] = useState(false);
  const [cancelDialogOpen, setCancelDialogOpen] = useState(false);
  const [selectedAppointment, setSelectedAppointment] = useState<Appointment | null>(null);
  const [modificationRequest, setModificationRequest] = useState("");
  
  const [userData, setUserData] = useState({
    firstName: "Jean",
    lastName: "Dupont",
    email: "jean.dupont@email.com",
    phone: "+33 6 12 34 56 78",
    address: "123 Rue de la République",
    city: "Paris",
    postalCode: "75001",
    country: "France",
  });

  const { data: appointments = [], isLoading: appointmentsLoading } = useQuery<Appointment[]>({
    queryKey: user ? [`/api/appointments/user/${user.id}`] : [],
    enabled: !!user,
  });

  const modifyMutation = useMutation({
    mutationFn: async ({ id, request }: { id: string; request: string }) => {
      const response = await apiRequest("PUT", `/api/appointments/${id}/request-modification`, {
        modificationRequest: request,
      });
      return response.json();
    },
    onSuccess: () => {
      if (user) {
        queryClient.invalidateQueries({ queryKey: [`/api/appointments/user/${user.id}`] });
      }
      toast({
        title: "Demande envoyée",
        description: "Votre demande de modification a été envoyée à l'administrateur",
      });
      setModifyDialogOpen(false);
      setModificationRequest("");
      setSelectedAppointment(null);
    },
    onError: () => {
      toast({
        title: "Erreur",
        description: "Une erreur s'est produite lors de la demande",
        variant: "destructive",
      });
    },
  });

  const cancelMutation = useMutation({
    mutationFn: async (id: string) => {
      const response = await apiRequest("PUT", `/api/appointments/${id}/request-cancellation`, {});
      return response.json();
    },
    onSuccess: () => {
      if (user) {
        queryClient.invalidateQueries({ queryKey: [`/api/appointments/user/${user.id}`] });
      }
      toast({
        title: "Demande envoyée",
        description: "Votre demande d'annulation a été envoyée à l'administrateur",
      });
      setCancelDialogOpen(false);
      setSelectedAppointment(null);
    },
    onError: () => {
      toast({
        title: "Erreur",
        description: "Une erreur s'est produite lors de la demande",
        variant: "destructive",
      });
    },
  });

  const orders: Order[] = [
    {
      id: "CMD-2024-001",
      date: "15 Jan 2024",
      status: "delivered",
      total: 899,
      items: [
        {
          name: "iPhone 14 Pro Max 256GB",
          image: smartphoneImg,
          quantity: 1,
          price: 899,
        },
      ],
    },
    {
      id: "CMD-2024-002",
      date: "02 Feb 2024",
      status: "shipped",
      total: 1599,
      items: [
        {
          name: "MacBook Pro M3 14\" 512GB",
          image: smartphoneImg,
          quantity: 1,
          price: 1599,
        },
      ],
    },
  ];

  const invoices: Invoice[] = [
    {
      id: "INV-2024-001",
      orderId: "CMD-2024-001",
      date: "15 Jan 2024",
      dueDate: "15 Feb 2024",
      items: [
        {
          name: "iPhone 14 Pro Max 256GB",
          quantity: 1,
          price: 899,
          total: 899,
        },
      ],
      subtotal: 899,
      tax: 179.8,
      total: 1078.8,
      customer: {
        name: `${userData.firstName} ${userData.lastName}`,
        email: userData.email,
        address: userData.address,
        city: userData.city,
        postalCode: userData.postalCode,
        country: userData.country,
      },
    },
    {
      id: "INV-2024-002",
      orderId: "CMD-2024-002",
      date: "02 Feb 2024",
      dueDate: "02 Mar 2024",
      items: [
        {
          name: "MacBook Pro M3 14\" 512GB",
          quantity: 1,
          price: 1599,
          total: 1599,
        },
      ],
      subtotal: 1599,
      tax: 319.8,
      total: 1918.8,
      customer: {
        name: `${userData.firstName} ${userData.lastName}`,
        email: userData.email,
        address: userData.address,
        city: userData.city,
        postalCode: userData.postalCode,
        country: userData.country,
      },
    },
  ];

  const handleModifyClick = (appointment: Appointment) => {
    setSelectedAppointment(appointment);
    setModifyDialogOpen(true);
  };

  const handleCancelClick = (appointment: Appointment) => {
    setSelectedAppointment(appointment);
    setCancelDialogOpen(true);
  };

  const handleModifySubmit = () => {
    if (!selectedAppointment || !modificationRequest.trim()) {
      toast({
        title: "Champ manquant",
        description: "Veuillez décrire les modifications souhaitées",
        variant: "destructive",
      });
      return;
    }
    modifyMutation.mutate({ id: selectedAppointment.id, request: modificationRequest });
  };

  const handleCancelSubmit = () => {
    if (!selectedAppointment) return;
    cancelMutation.mutate(selectedAppointment.id);
  };

  const getAppointmentStatusBadge = (appointment: Appointment) => {
    if (appointment.cancellationRequested && appointment.cancellationStatus === "pending") {
      return <Badge variant="outline" className="bg-orange-500/10 text-orange-700 dark:text-orange-400">Annulation en attente</Badge>;
    }
    if (appointment.cancellationStatus === "approved") {
      return <Badge variant="outline" className="bg-red-500/10 text-red-700 dark:text-red-400">Annulé</Badge>;
    }
    if (appointment.modificationStatus === "pending") {
      return <Badge variant="outline" className="bg-blue-500/10 text-blue-700 dark:text-blue-400">Modification en attente</Badge>;
    }
    if (appointment.status === "confirmed") {
      return <Badge variant="outline" className="bg-green-500/10 text-green-700 dark:text-green-400">Confirmé</Badge>;
    }
    return <Badge variant="outline">{appointment.status}</Badge>;
  };

  const canModifyOrCancel = (appointment: Appointment) => {
    return !appointment.cancellationRequested && 
           !appointment.modificationRequest && 
           appointment.status === "confirmed";
  };

  const handleSave = () => {
    setIsEditing(false);
    toast({
      title: "Profil mis à jour",
      description: "Vos informations ont été enregistrées avec succès",
    });
  };

  const handleLogout = () => {
    toast({
      title: "Déconnexion",
      description: "À bientôt sur SYS-PHONE",
    });
    setLocation("/");
  };

  const handleDownloadInvoice = (invoice: Invoice) => {
    const invoiceContent = `
SYS-PHONE - FACTURE
=====================================

Facture N°: ${invoice.id}
Commande N°: ${invoice.orderId}
Date: ${invoice.date}
Date d'échéance: ${invoice.dueDate}

INFORMATIONS CLIENT
-------------------------------------
${invoice.customer.name}
${invoice.customer.email}
${invoice.customer.address}
${invoice.customer.postalCode} ${invoice.customer.city}
${invoice.customer.country}

DÉTAILS DE LA COMMANDE
-------------------------------------
${invoice.items.map(item => `
${item.name}
  Quantité: ${item.quantity}
  Prix unitaire: ${item.price.toFixed(2)}€
  Total: ${item.total.toFixed(2)}€
`).join('\n')}

-------------------------------------
Sous-total: ${invoice.subtotal.toFixed(2)}€
TVA (20%): ${invoice.tax.toFixed(2)}€
TOTAL: ${invoice.total.toFixed(2)}€
=====================================

Merci pour votre commande !
SYS-PHONE - contact@sys-phone.ma
    `.trim();

    const blob = new Blob([invoiceContent], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${invoice.id}.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    toast({
      title: "Facture téléchargée",
      description: `La facture ${invoice.id} a été téléchargée`,
    });
  };

  const getStatusBadge = (status: Order["status"]) => {
    switch (status) {
      case "delivered":
        return <Badge variant="secondary" className="gap-1"><CheckCircle className="h-3 w-3" /> Livré</Badge>;
      case "shipped":
        return <Badge variant="default" className="gap-1"><Truck className="h-3 w-3" /> En cours</Badge>;
      case "pending":
        return <Badge variant="outline" className="gap-1"><Package className="h-3 w-3" /> En préparation</Badge>;
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <div className="border-b bg-muted/30">
          <div className="container mx-auto px-4 py-12">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
                <User className="h-8 w-8 text-primary" />
              </div>
              <div>
                <h1 className="text-3xl md:text-4xl font-bold">
                  {userData.firstName} {userData.lastName}
                </h1>
                <p className="text-lg text-muted-foreground">
                  {userData.email}
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="container mx-auto px-4 py-12">
          <Tabs defaultValue="orders" className="space-y-8">
            <TabsList className="grid w-full grid-cols-2 md:grid-cols-5 max-w-4xl">
              <TabsTrigger value="orders" className="gap-2" data-testid="tab-orders">
                <Package className="h-4 w-4" />
                Commandes
              </TabsTrigger>
              <TabsTrigger value="invoices" className="gap-2" data-testid="tab-invoices">
                <FileText className="h-4 w-4" />
                Factures
              </TabsTrigger>
              <TabsTrigger value="account" className="gap-2" data-testid="tab-account">
                <Settings className="h-4 w-4" />
                Mon compte
              </TabsTrigger>
              <TabsTrigger value="appointments" className="gap-2" data-testid="tab-appointments">
                <CalendarCheck className="h-4 w-4" />
                Rendez-vous
              </TabsTrigger>
              <TabsTrigger value="wishlist" className="gap-2" data-testid="tab-wishlist">
                <Heart className="h-4 w-4" />
                Favoris
              </TabsTrigger>
            </TabsList>

            <TabsContent value="orders" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle>Mes commandes</CardTitle>
                  <CardDescription>
                    Suivez l'état de vos commandes
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  {orders.length === 0 ? (
                    <div className="text-center py-12">
                      <ShoppingBag className="h-16 w-16 mx-auto mb-4 text-muted-foreground/30" />
                      <h3 className="text-lg font-semibold mb-2">Aucune commande</h3>
                      <p className="text-muted-foreground mb-4">
                        Vous n'avez pas encore passé de commande
                      </p>
                      <Button onClick={() => setLocation("/products")} data-testid="button-browse-products">
                        Découvrir nos produits
                      </Button>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {orders.map((order) => (
                        <Card key={order.id} data-testid={`card-order-${order.id}`}>
                          <CardContent className="p-6">
                            <div className="flex justify-between items-start mb-4">
                              <div>
                                <h3 className="font-semibold mb-1">{order.id}</h3>
                                <p className="text-sm text-muted-foreground">
                                  Commandé le {order.date}
                                </p>
                              </div>
                              {getStatusBadge(order.status)}
                            </div>

                            <Separator className="my-4" />

                            <div className="space-y-3">
                              {order.items.map((item, index) => (
                                <div key={index} className="flex gap-4">
                                  <div className="w-16 h-16 rounded-lg overflow-hidden bg-muted/30 flex-shrink-0">
                                    <img
                                      src={item.image}
                                      alt={item.name}
                                      className="w-full h-full object-cover"
                                    />
                                  </div>
                                  <div className="flex-1">
                                    <h4 className="font-medium">{item.name}</h4>
                                    <p className="text-sm text-muted-foreground">
                                      Quantité: {item.quantity}
                                    </p>
                                  </div>
                                  <div className="font-semibold">
                                    {item.price}€
                                  </div>
                                </div>
                              ))}
                            </div>

                            <Separator className="my-4" />

                            <div className="flex justify-between items-center">
                              <span className="font-semibold">Total</span>
                              <span className="text-xl font-bold text-primary">
                                {order.total}€
                              </span>
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="invoices" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle>Mes factures</CardTitle>
                  <CardDescription>
                    Téléchargez vos factures à tout moment
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  {invoices.length === 0 ? (
                    <div className="text-center py-12">
                      <FileText className="h-16 w-16 mx-auto mb-4 text-muted-foreground/30" />
                      <h3 className="text-lg font-semibold mb-2">Aucune facture</h3>
                      <p className="text-muted-foreground mb-4">
                        Vos factures apparaîtront ici après vos achats
                      </p>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {invoices.map((invoice) => (
                        <Card key={invoice.id} data-testid={`card-invoice-${invoice.id}`}>
                          <CardContent className="p-6">
                            <div className="flex justify-between items-start mb-4">
                              <div>
                                <div className="flex items-center gap-3 mb-1">
                                  <FileText className="h-5 w-5 text-primary" />
                                  <h3 className="font-semibold">{invoice.id}</h3>
                                </div>
                                <p className="text-sm text-muted-foreground">
                                  Commande: {invoice.orderId}
                                </p>
                                <p className="text-sm text-muted-foreground">
                                  Date: {invoice.date}
                                </p>
                              </div>
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() => handleDownloadInvoice(invoice)}
                                className="gap-2"
                                data-testid={`button-download-${invoice.id}`}
                              >
                                <Download className="h-4 w-4" />
                                Télécharger
                              </Button>
                            </div>

                            <Separator className="my-4" />

                            <div className="space-y-3">
                              {invoice.items.map((item, index) => (
                                <div key={index} className="flex justify-between items-start">
                                  <div className="flex-1">
                                    <h4 className="font-medium">{item.name}</h4>
                                    <p className="text-sm text-muted-foreground">
                                      Quantité: {item.quantity} × {item.price.toFixed(2)}€
                                    </p>
                                  </div>
                                  <div className="font-semibold">
                                    {item.total.toFixed(2)}€
                                  </div>
                                </div>
                              ))}
                            </div>

                            <Separator className="my-4" />

                            <div className="space-y-2">
                              <div className="flex justify-between text-sm">
                                <span className="text-muted-foreground">Sous-total</span>
                                <span>{invoice.subtotal.toFixed(2)}€</span>
                              </div>
                              <div className="flex justify-between text-sm">
                                <span className="text-muted-foreground">TVA (20%)</span>
                                <span>{invoice.tax.toFixed(2)}€</span>
                              </div>
                              <Separator className="my-2" />
                              <div className="flex justify-between items-center">
                                <span className="font-semibold">Total</span>
                                <span className="text-xl font-bold text-primary">
                                  {invoice.total.toFixed(2)}€
                                </span>
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="appointments" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle>Mes rendez-vous</CardTitle>
                  <CardDescription>
                    Consultez vos rendez-vous de réparation
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  {appointmentsLoading ? (
                    <div className="text-center py-12">
                      <p className="text-muted-foreground">Chargement...</p>
                    </div>
                  ) : appointments.length === 0 ? (
                    <div className="text-center py-12">
                      <CalendarCheck className="h-16 w-16 mx-auto mb-4 text-muted-foreground/30" />
                      <h3 className="text-lg font-semibold mb-2">Aucun rendez-vous</h3>
                      <p className="text-muted-foreground mb-4">
                        Vous n'avez pas encore de rendez-vous de réparation
                      </p>
                      <Button onClick={() => setLocation("/reparation")} data-testid="button-book-repair">
                        Prendre rendez-vous
                      </Button>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {appointments.map((appointment) => (
                        <Card key={appointment.id} data-testid={`card-appointment-${appointment.id}`}>
                          <CardContent className="p-6">
                            <div className="flex flex-wrap items-start justify-between gap-2 mb-4">
                              <div>
                                <div className="flex items-center gap-3 mb-1">
                                  <CalendarCheck className="h-5 w-5 text-primary" />
                                  <h3 className="font-semibold">{appointment.device} - {appointment.brand}</h3>
                                </div>
                                <p className="text-sm text-muted-foreground">
                                  {appointment.model}
                                </p>
                              </div>
                              {getAppointmentStatusBadge(appointment)}
                            </div>

                            <Separator className="my-4" />

                            <div className="space-y-3">
                              <div className="flex justify-between text-sm">
                                <span className="text-muted-foreground">Type de réparation:</span>
                                <span className="font-medium">{appointment.repairType}</span>
                              </div>
                              <div className="flex justify-between text-sm">
                                <span className="text-muted-foreground">Prix:</span>
                                <span className="font-medium">{appointment.repairPrice}</span>
                              </div>
                              <div className="flex justify-between text-sm">
                                <span className="text-muted-foreground">Date:</span>
                                <span className="font-medium">
                                  {new Date(appointment.appointmentDate).toLocaleDateString('fr-FR')}
                                </span>
                              </div>
                              <div className="flex justify-between text-sm">
                                <span className="text-muted-foreground">Heure:</span>
                                <span className="font-medium">{appointment.appointmentTime}</span>
                              </div>
                            </div>

                            <Separator className="my-4" />

                            <div className="space-y-2">
                              <h4 className="font-semibold text-sm">Informations de contact</h4>
                              <div className="flex justify-between text-sm">
                                <span className="text-muted-foreground">Nom:</span>
                                <span>{appointment.firstName} {appointment.lastName}</span>
                              </div>
                              <div className="flex justify-between text-sm">
                                <span className="text-muted-foreground">Email:</span>
                                <span>{appointment.email}</span>
                              </div>
                              <div className="flex justify-between text-sm">
                                <span className="text-muted-foreground">Téléphone:</span>
                                <span>{appointment.phone}</span>
                              </div>
                            </div>

                            {appointment.modificationRequest && (
                              <>
                                <Separator className="my-4" />
                                <div>
                                  <p className="text-sm font-medium mb-1">Demande de modification:</p>
                                  <p className="text-sm text-muted-foreground">{appointment.modificationRequest}</p>
                                  {appointment.modificationStatus === "pending" && (
                                    <p className="text-xs text-orange-600 dark:text-orange-400 mt-1">En attente d'approbation</p>
                                  )}
                                </div>
                              </>
                            )}

                            {canModifyOrCancel(appointment) && (
                              <>
                                <Separator className="my-4" />
                                <div className="flex flex-wrap gap-2">
                                  <Button 
                                    variant="outline" 
                                    size="sm"
                                    onClick={() => handleModifyClick(appointment)}
                                    data-testid={`button-modify-${appointment.id}`}
                                  >
                                    <Edit className="h-4 w-4 mr-2" />
                                    Modifier
                                  </Button>
                                  <Button 
                                    variant="outline" 
                                    size="sm"
                                    onClick={() => handleCancelClick(appointment)}
                                    data-testid={`button-cancel-${appointment.id}`}
                                  >
                                    <XCircle className="h-4 w-4 mr-2" />
                                    Annuler
                                  </Button>
                                </div>
                              </>
                            )}
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="account" className="space-y-4">
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle>Informations personnelles</CardTitle>
                      <CardDescription>
                        Gérez vos informations de compte
                      </CardDescription>
                    </div>
                    {!isEditing ? (
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setIsEditing(true)}
                        className="gap-2"
                        data-testid="button-edit-profile"
                      >
                        <Edit className="h-4 w-4" />
                        Modifier
                      </Button>
                    ) : (
                      <div className="flex gap-2">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => setIsEditing(false)}
                          data-testid="button-cancel-edit"
                        >
                          Annuler
                        </Button>
                        <Button
                          size="sm"
                          onClick={handleSave}
                          data-testid="button-save-profile"
                        >
                          Enregistrer
                        </Button>
                      </div>
                    )}
                  </div>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="firstName">Prénom</Label>
                      <div className="relative">
                        <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                        <Input
                          id="firstName"
                          value={userData.firstName}
                          onChange={(e) =>
                            setUserData({ ...userData, firstName: e.target.value })
                          }
                          className="pl-10"
                          disabled={!isEditing}
                          data-testid="input-first-name"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="lastName">Nom</Label>
                      <div className="relative">
                        <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                        <Input
                          id="lastName"
                          value={userData.lastName}
                          onChange={(e) =>
                            setUserData({ ...userData, lastName: e.target.value })
                          }
                          className="pl-10"
                          disabled={!isEditing}
                          data-testid="input-last-name"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                      <Input
                        id="email"
                        type="email"
                        value={userData.email}
                        onChange={(e) =>
                          setUserData({ ...userData, email: e.target.value })
                        }
                        className="pl-10"
                        disabled={!isEditing}
                        data-testid="input-email"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="phone">Téléphone</Label>
                    <div className="relative">
                      <Phone className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                      <Input
                        id="phone"
                        type="tel"
                        value={userData.phone}
                        onChange={(e) =>
                          setUserData({ ...userData, phone: e.target.value })
                        }
                        className="pl-10"
                        disabled={!isEditing}
                        data-testid="input-phone"
                      />
                    </div>
                  </div>

                  <Separator />

                  <div className="space-y-4">
                    <h3 className="font-semibold flex items-center gap-2">
                      <MapPin className="h-4 w-4" />
                      Adresse de livraison
                    </h3>

                    <div className="space-y-2">
                      <Label htmlFor="address">Adresse</Label>
                      <Input
                        id="address"
                        value={userData.address}
                        onChange={(e) =>
                          setUserData({ ...userData, address: e.target.value })
                        }
                        disabled={!isEditing}
                        data-testid="input-address"
                      />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="city">Ville</Label>
                        <Input
                          id="city"
                          value={userData.city}
                          onChange={(e) =>
                            setUserData({ ...userData, city: e.target.value })
                          }
                          disabled={!isEditing}
                          data-testid="input-city"
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="postalCode">Code postal</Label>
                        <Input
                          id="postalCode"
                          value={userData.postalCode}
                          onChange={(e) =>
                            setUserData({ ...userData, postalCode: e.target.value })
                          }
                          disabled={!isEditing}
                          data-testid="input-postal-code"
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="country">Pays</Label>
                        <Input
                          id="country"
                          value={userData.country}
                          onChange={(e) =>
                            setUserData({ ...userData, country: e.target.value })
                          }
                          disabled={!isEditing}
                          data-testid="input-country"
                        />
                      </div>
                    </div>
                  </div>

                  <Separator />

                  <Button
                    variant="destructive"
                    onClick={handleLogout}
                    className="gap-2"
                    data-testid="button-logout"
                  >
                    <LogOut className="h-4 w-4" />
                    Se déconnecter
                  </Button>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="wishlist" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle>Ma liste de favoris</CardTitle>
                  <CardDescription>
                    Retrouvez tous vos produits favoris ici
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="text-center py-12">
                    <Heart className="h-16 w-16 mx-auto mb-4 text-muted-foreground/30" />
                    <h3 className="text-lg font-semibold mb-2">
                      Gérez vos favoris
                    </h3>
                    <p className="text-muted-foreground mb-4">
                      Accédez à votre liste de favoris complète
                    </p>
                    <Button
                      onClick={() => setLocation("/favorites")}
                      className="gap-2"
                      data-testid="button-view-favorites"
                    >
                      <Heart className="h-4 w-4" />
                      Voir mes favoris
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>

        <Dialog open={modifyDialogOpen} onOpenChange={setModifyDialogOpen}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Demande de modification</DialogTitle>
              <DialogDescription>
                Décrivez les modifications souhaitées pour votre rendez-vous
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div>
                <Label htmlFor="modification-request">Votre demande</Label>
                <Textarea
                  id="modification-request"
                  placeholder="Ex: Je souhaiterais changer la date du rendez-vous..."
                  value={modificationRequest}
                  onChange={(e) => setModificationRequest(e.target.value)}
                  rows={4}
                  data-testid="textarea-modification-request"
                />
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setModifyDialogOpen(false)} data-testid="button-cancel-modify">
                Annuler
              </Button>
              <Button 
                onClick={handleModifySubmit} 
                disabled={modifyMutation.isPending}
                data-testid="button-submit-modify"
              >
                {modifyMutation.isPending ? "Envoi..." : "Envoyer"}
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        <Dialog open={cancelDialogOpen} onOpenChange={setCancelDialogOpen}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Demande d'annulation</DialogTitle>
              <DialogDescription>
                Êtes-vous sûr de vouloir demander l'annulation de ce rendez-vous ?
              </DialogDescription>
            </DialogHeader>
            <DialogFooter>
              <Button variant="outline" onClick={() => setCancelDialogOpen(false)} data-testid="button-cancel-dialog">
                Non, garder
              </Button>
              <Button 
                variant="destructive" 
                onClick={handleCancelSubmit}
                disabled={cancelMutation.isPending}
                data-testid="button-confirm-cancel"
              >
                {cancelMutation.isPending ? "Envoi..." : "Oui, annuler"}
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </main>
      <Footer />
    </div>
  );
}
