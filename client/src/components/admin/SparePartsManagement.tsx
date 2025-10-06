import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Plus, Pencil, Trash2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useQuery, useMutation } from "@tanstack/react-query";
import { queryClient, apiRequest } from "@/lib/queryClient";

interface SparePart {
  id: string;
  name: string;
  category: string;
  type: string;
  imageUrl: string;
  price: string;
  originalPrice?: string;
  compatibility: string;
  inStock: boolean;
  stockQuantity: number;
  description: string;
  createdAt?: string;
}

export default function SparePartsManagement() {
  const { toast } = useToast();
  const [open, setOpen] = useState(false);
  const [editingPart, setEditingPart] = useState<SparePart | null>(null);

  const { data: spareParts, isLoading } = useQuery<SparePart[]>({
    queryKey: ["/api/admin/spare-parts"],
  });

  const [formData, setFormData] = useState({
    name: "",
    category: "",
    type: "",
    imageUrl: "",
    price: "",
    originalPrice: "",
    compatibility: "",
    inStock: true,
    stockQuantity: "",
    description: "",
  });

  const addMutation = useMutation({
    mutationFn: async (data: any) => {
      return await apiRequest("POST", "/api/admin/spare-parts", data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/spare-parts"] });
      queryClient.invalidateQueries({ queryKey: ["/api/spare-parts"] });
      toast({ title: "Pièce ajoutée avec succès" });
      setOpen(false);
      resetForm();
    },
    onError: () => {
      toast({ title: "Erreur lors de l'ajout de la pièce", variant: "destructive" });
    },
  });

  const updateMutation = useMutation({
    mutationFn: async ({ id, data }: { id: string; data: any }) => {
      return await apiRequest("PATCH", `/api/admin/spare-parts/${id}`, data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/spare-parts"] });
      queryClient.invalidateQueries({ queryKey: ["/api/spare-parts"] });
      toast({ title: "Pièce mise à jour avec succès" });
      setOpen(false);
      setEditingPart(null);
      resetForm();
    },
    onError: () => {
      toast({ title: "Erreur lors de la mise à jour de la pièce", variant: "destructive" });
    },
  });

  const deleteMutation = useMutation({
    mutationFn: async (id: string) => {
      return await apiRequest("DELETE", `/api/admin/spare-parts/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/spare-parts"] });
      queryClient.invalidateQueries({ queryKey: ["/api/spare-parts"] });
      toast({ title: "Pièce supprimée avec succès" });
    },
    onError: () => {
      toast({ title: "Erreur lors de la suppression de la pièce", variant: "destructive" });
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.price || formData.price.trim() === '') {
      toast({ 
        title: "Erreur de validation", 
        description: "Le prix est obligatoire",
        variant: "destructive" 
      });
      return;
    }
    
    if (!formData.stockQuantity || formData.stockQuantity.trim() === '') {
      toast({ 
        title: "Erreur de validation", 
        description: "La quantité en stock est obligatoire",
        variant: "destructive" 
      });
      return;
    }
    
    const price = parseFloat(formData.price);
    const stockQuantity = parseInt(formData.stockQuantity);
    
    if (isNaN(price) || price <= 0) {
      toast({ 
        title: "Erreur de validation", 
        description: "Le prix doit être un nombre positif valide",
        variant: "destructive" 
      });
      return;
    }
    
    if (isNaN(stockQuantity) || stockQuantity < 0) {
      toast({ 
        title: "Erreur de validation", 
        description: "La quantité en stock doit être un nombre entier positif ou zéro",
        variant: "destructive" 
      });
      return;
    }
    
    let originalPrice = null;
    if (formData.originalPrice && formData.originalPrice.trim() !== '') {
      const parsedOriginalPrice = parseFloat(formData.originalPrice);
      if (isNaN(parsedOriginalPrice) || parsedOriginalPrice <= 0) {
        toast({ 
          title: "Erreur de validation", 
          description: "Le prix original doit être un nombre positif valide",
          variant: "destructive" 
        });
        return;
      }
      originalPrice = parsedOriginalPrice;
    }
    
    const data = {
      name: formData.name,
      category: formData.category,
      type: formData.type,
      imageUrl: formData.imageUrl,
      price,
      originalPrice,
      compatibility: formData.compatibility,
      inStock: formData.inStock,
      stockQuantity,
      description: formData.description,
    };

    if (editingPart) {
      updateMutation.mutate({ id: editingPart.id, data });
    } else {
      addMutation.mutate(data);
    }
  };

  const handleEdit = (part: SparePart) => {
    setEditingPart(part);
    setFormData({
      name: part.name,
      category: part.category,
      type: part.type,
      imageUrl: part.imageUrl,
      price: part.price.toString(),
      originalPrice: part.originalPrice?.toString() || "",
      compatibility: part.compatibility,
      inStock: part.inStock,
      stockQuantity: part.stockQuantity.toString(),
      description: part.description,
    });
    setOpen(true);
  };

  const handleDelete = (id: string) => {
    if (confirm("Êtes-vous sûr de vouloir supprimer cette pièce ?")) {
      deleteMutation.mutate(id);
    }
  };

  const resetForm = () => {
    setFormData({
      name: "",
      category: "",
      type: "",
      imageUrl: "",
      price: "",
      originalPrice: "",
      compatibility: "",
      inStock: true,
      stockQuantity: "",
      description: "",
    });
  };

  if (isLoading) {
    return (
      <Card>
        <CardContent className="p-6">
          <p>Chargement...</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between gap-4 space-y-0 pb-4">
        <CardTitle>Gestion des Pièces Détachées</CardTitle>
        <Dialog open={open} onOpenChange={(isOpen) => {
          setOpen(isOpen);
          if (!isOpen) {
            setEditingPart(null);
            resetForm();
          }
        }}>
          <DialogTrigger asChild>
            <Button data-testid="button-add-spare-part">
              <Plus className="h-4 w-4 mr-2" />
              Ajouter une pièce
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>
                {editingPart ? "Modifier la pièce" : "Ajouter une pièce"}
              </DialogTitle>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Nom *</Label>
                  <Input
                    id="name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                    data-testid="input-spare-part-name"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="category">Catégorie *</Label>
                  <Select
                    value={formData.category}
                    onValueChange={(value) => setFormData({ ...formData, category: value })}
                    required
                  >
                    <SelectTrigger data-testid="select-spare-part-category">
                      <SelectValue placeholder="Sélectionner" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Smartphone">Smartphone</SelectItem>
                      <SelectItem value="Ordinateur">Ordinateur</SelectItem>
                      <SelectItem value="Tablette">Tablette</SelectItem>
                      <SelectItem value="Console">Console</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="type">Type *</Label>
                  <Select
                    value={formData.type}
                    onValueChange={(value) => setFormData({ ...formData, type: value })}
                    required
                  >
                    <SelectTrigger data-testid="select-spare-part-type">
                      <SelectValue placeholder="Sélectionner" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Écran">Écran</SelectItem>
                      <SelectItem value="Batterie">Batterie</SelectItem>
                      <SelectItem value="Connecteur">Connecteur</SelectItem>
                      <SelectItem value="Caméra">Caméra</SelectItem>
                      <SelectItem value="Châssis">Châssis</SelectItem>
                      <SelectItem value="Bouton">Bouton</SelectItem>
                      <SelectItem value="Haut-parleur">Haut-parleur</SelectItem>
                      <SelectItem value="Vibreur">Vibreur</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="compatibility">Compatibilité *</Label>
                  <Input
                    id="compatibility"
                    value={formData.compatibility}
                    onChange={(e) => setFormData({ ...formData, compatibility: e.target.value })}
                    placeholder="iPhone 13, iPhone 14"
                    required
                    data-testid="input-spare-part-compatibility"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="imageUrl">URL de l'image *</Label>
                <Input
                  id="imageUrl"
                  type="url"
                  value={formData.imageUrl}
                  onChange={(e) => setFormData({ ...formData, imageUrl: e.target.value })}
                  placeholder="https://example.com/image.jpg"
                  required
                  data-testid="input-spare-part-image"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="price">Prix (€) *</Label>
                  <Input
                    id="price"
                    type="number"
                    step="0.01"
                    value={formData.price}
                    onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                    required
                    data-testid="input-spare-part-price"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="originalPrice">Prix original (€)</Label>
                  <Input
                    id="originalPrice"
                    type="number"
                    step="0.01"
                    value={formData.originalPrice}
                    onChange={(e) => setFormData({ ...formData, originalPrice: e.target.value })}
                    data-testid="input-spare-part-original-price"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="description">Description *</Label>
                <Textarea
                  id="description"
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  rows={3}
                  required
                  data-testid="textarea-spare-part-description"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="stockQuantity">Quantité en stock *</Label>
                  <Input
                    id="stockQuantity"
                    type="number"
                    min="0"
                    value={formData.stockQuantity}
                    onChange={(e) => setFormData({ ...formData, stockQuantity: e.target.value })}
                    required
                    data-testid="input-spare-part-stock-quantity"
                  />
                </div>
                <div className="flex items-end pb-2">
                  <div className="flex items-center space-x-2">
                    <input
                      type="checkbox"
                      id="inStock"
                      checked={formData.inStock}
                      onChange={(e) => setFormData({ ...formData, inStock: e.target.checked })}
                      data-testid="checkbox-spare-part-stock"
                    />
                    <Label htmlFor="inStock">En stock</Label>
                  </div>
                </div>
              </div>

              <div className="flex justify-end gap-2">
                <Button type="button" variant="outline" onClick={() => setOpen(false)}>
                  Annuler
                </Button>
                <Button 
                  type="submit" 
                  data-testid="button-submit-spare-part"
                  disabled={addMutation.isPending || updateMutation.isPending}
                >
                  {addMutation.isPending || updateMutation.isPending ? "En cours..." : (editingPart ? "Mettre à jour" : "Ajouter")}
                </Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Image</TableHead>
              <TableHead>Nom</TableHead>
              <TableHead>Catégorie</TableHead>
              <TableHead>Type</TableHead>
              <TableHead>Prix</TableHead>
              <TableHead>Stock</TableHead>
              <TableHead>Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {spareParts && spareParts.length > 0 ? (
              spareParts.map((part) => (
                <TableRow key={part.id}>
                  <TableCell>
                    <img
                      src={part.imageUrl}
                      alt={part.name}
                      className="w-12 h-16 object-cover rounded"
                    />
                  </TableCell>
                  <TableCell className="font-medium">{part.name}</TableCell>
                  <TableCell>{part.category}</TableCell>
                  <TableCell>{part.type}</TableCell>
                  <TableCell>
                    <div>
                      <span className="font-bold">{part.price}€</span>
                      {part.originalPrice && (
                        <span className="text-sm text-muted-foreground line-through ml-2">
                          {part.originalPrice}€
                        </span>
                      )}
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex flex-col">
                      <span className={part.inStock ? "text-green-600" : "text-red-600"}>
                        {part.inStock ? "En stock" : "Rupture"}
                      </span>
                      <span className="text-sm text-muted-foreground">
                        {part.stockQuantity} unité{part.stockQuantity > 1 ? 's' : ''}
                      </span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex gap-2">
                      <Button
                        variant="outline"
                        size="icon"
                        onClick={() => handleEdit(part)}
                        data-testid={`button-edit-spare-part-${part.id}`}
                      >
                        <Pencil className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="outline"
                        size="icon"
                        onClick={() => handleDelete(part.id)}
                        disabled={deleteMutation.isPending}
                        data-testid={`button-delete-spare-part-${part.id}`}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={7} className="text-center text-muted-foreground">
                  Aucune pièce détachée trouvée
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
