import { useQuery, useMutation } from "@tanstack/react-query";
import { queryClient, apiRequest } from "@/lib/queryClient";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { Check, X, AlertCircle } from "lucide-react";
import type { Appointment } from "@shared/schema";

export default function AppointmentsManagement() {
  const { toast } = useToast();

  const { data: appointments, isLoading } = useQuery<Appointment[]>({
    queryKey: ["/api/admin/appointments"],
  });

  const updateMutation = useMutation({
    mutationFn: async ({ id, status }: { id: string; status: string }) => {
      return await apiRequest("PATCH", `/api/admin/appointments/${id}`, { status });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/appointments"] });
      toast({ title: "Statut du rendez-vous mis à jour" });
    },
  });

  const approveModificationMutation = useMutation({
    mutationFn: async (id: string) => {
      return await apiRequest("PUT", `/api/admin/appointments/${id}/approve-modification`, {});
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/appointments"] });
      toast({ title: "Modification approuvée" });
    },
  });

  const rejectModificationMutation = useMutation({
    mutationFn: async (id: string) => {
      return await apiRequest("PUT", `/api/admin/appointments/${id}/reject-modification`, {});
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/appointments"] });
      toast({ title: "Modification rejetée" });
    },
  });

  const approveCancellationMutation = useMutation({
    mutationFn: async (id: string) => {
      return await apiRequest("PUT", `/api/admin/appointments/${id}/approve-cancellation`, {});
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/appointments"] });
      toast({ title: "Annulation approuvée" });
    },
  });

  const rejectCancellationMutation = useMutation({
    mutationFn: async (id: string) => {
      return await apiRequest("PUT", `/api/admin/appointments/${id}/reject-cancellation`, {});
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/appointments"] });
      toast({ title: "Annulation rejetée" });
    },
  });

  const getStatusBadge = (status: string) => {
    const variants: Record<string, "default" | "secondary" | "destructive"> = {
      pending: "secondary",
      confirmed: "default",
      completed: "default",
      cancelled: "destructive",
    };
    return <Badge variant={variants[status] || "default"}>{status}</Badge>;
  };

  if (isLoading) {
    return <div>Chargement...</div>;
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Gestion des Rendez-vous</CardTitle>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Client</TableHead>
              <TableHead>Contact</TableHead>
              <TableHead>Appareil</TableHead>
              <TableHead>Réparation</TableHead>
              <TableHead>Date</TableHead>
              <TableHead>Prix</TableHead>
              <TableHead>Statut</TableHead>
              <TableHead>Demandes</TableHead>
              <TableHead>Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {appointments?.map((appointment) => (
              <TableRow key={appointment.id} className={
                appointment.modificationStatus === "pending" || appointment.cancellationStatus === "pending"
                  ? "bg-orange-500/5"
                  : ""
              }>
                <TableCell>
                  <div>
                    <div className="font-medium">{appointment.firstName} {appointment.lastName}</div>
                    <div className="text-sm text-muted-foreground">{appointment.email}</div>
                  </div>
                </TableCell>
                <TableCell>{appointment.phone}</TableCell>
                <TableCell>
                  <div>
                    <div className="font-medium">{appointment.device}</div>
                    <div className="text-sm text-muted-foreground">{appointment.brand} {appointment.model}</div>
                  </div>
                </TableCell>
                <TableCell>{appointment.repairType}</TableCell>
                <TableCell>
                  <div>
                    <div>{appointment.appointmentDate}</div>
                    <div className="text-sm text-muted-foreground">{appointment.appointmentTime}</div>
                  </div>
                </TableCell>
                <TableCell>{appointment.repairPrice} €</TableCell>
                <TableCell>{getStatusBadge(appointment.status)}</TableCell>
                <TableCell>
                  <div className="space-y-2">
                    {appointment.modificationStatus === "pending" && (
                      <div className="space-y-1">
                        <Badge variant="outline" className="bg-blue-500/10 text-blue-700 dark:text-blue-400 flex items-center gap-1 w-fit">
                          <AlertCircle className="h-3 w-3" />
                          Modification
                        </Badge>
                        {appointment.modificationRequest && (
                          <p className="text-xs text-muted-foreground max-w-xs">{appointment.modificationRequest}</p>
                        )}
                        <div className="flex gap-1">
                          <Button
                            size="sm"
                            variant="outline"
                            className="h-7 text-xs"
                            onClick={() => approveModificationMutation.mutate(appointment.id)}
                            disabled={approveModificationMutation.isPending}
                            data-testid={`button-approve-modification-${appointment.id}`}
                          >
                            <Check className="h-3 w-3 mr-1" />
                            Approuver
                          </Button>
                          <Button
                            size="sm"
                            variant="outline"
                            className="h-7 text-xs"
                            onClick={() => rejectModificationMutation.mutate(appointment.id)}
                            disabled={rejectModificationMutation.isPending}
                            data-testid={`button-reject-modification-${appointment.id}`}
                          >
                            <X className="h-3 w-3 mr-1" />
                            Refuser
                          </Button>
                        </div>
                      </div>
                    )}
                    {appointment.cancellationStatus === "pending" && (
                      <div className="space-y-1">
                        <Badge variant="outline" className="bg-red-500/10 text-red-700 dark:text-red-400 flex items-center gap-1 w-fit">
                          <AlertCircle className="h-3 w-3" />
                          Annulation
                        </Badge>
                        <div className="flex gap-1">
                          <Button
                            size="sm"
                            variant="outline"
                            className="h-7 text-xs"
                            onClick={() => approveCancellationMutation.mutate(appointment.id)}
                            disabled={approveCancellationMutation.isPending}
                            data-testid={`button-approve-cancellation-${appointment.id}`}
                          >
                            <Check className="h-3 w-3 mr-1" />
                            Approuver
                          </Button>
                          <Button
                            size="sm"
                            variant="outline"
                            className="h-7 text-xs"
                            onClick={() => rejectCancellationMutation.mutate(appointment.id)}
                            disabled={rejectCancellationMutation.isPending}
                            data-testid={`button-reject-cancellation-${appointment.id}`}
                          >
                            <X className="h-3 w-3 mr-1" />
                            Refuser
                          </Button>
                        </div>
                      </div>
                    )}
                  </div>
                </TableCell>
                <TableCell>
                  <Select
                    value={appointment.status}
                    onValueChange={(value) => {
                      updateMutation.mutate({ id: appointment.id, status: value });
                    }}
                  >
                    <SelectTrigger data-testid={`select-appointment-status-${appointment.id}`} className="w-32">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="pending">En attente</SelectItem>
                      <SelectItem value="confirmed">Confirmé</SelectItem>
                      <SelectItem value="completed">Terminé</SelectItem>
                      <SelectItem value="cancelled">Annulé</SelectItem>
                    </SelectContent>
                  </Select>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
