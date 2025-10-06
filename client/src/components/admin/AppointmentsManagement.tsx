import { useQuery, useMutation } from "@tanstack/react-query";
import { queryClient, apiRequest } from "@/lib/queryClient";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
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
              <TableHead>Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {appointments?.map((appointment) => (
              <TableRow key={appointment.id}>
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
                  <Select
                    value={appointment.status}
                    onValueChange={(value) => {
                      updateMutation.mutate({ id: appointment.id, status: value });
                    }}
                  >
                    <SelectTrigger data-testid={`select-appointment-status-${appointment.id}`} className="w-40">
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
