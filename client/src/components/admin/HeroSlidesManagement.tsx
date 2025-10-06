import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { queryClient, apiRequest } from "@/lib/queryClient";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Switch } from "@/components/ui/switch";
import { useToast } from "@/hooks/use-toast";
import { Plus, Pencil, Trash2 } from "lucide-react";
import type { HeroSlide } from "@shared/schema";

export default function HeroSlidesManagement() {
  const { toast } = useToast();
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [editingSlide, setEditingSlide] = useState<HeroSlide | null>(null);
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    badge: "",
    imageUrl1: "",
    imageUrl2: "",
    imageUrl3: "",
    imageUrl4: "",
    order: "1",
    isActive: true,
  });

  const { data: slides, isLoading } = useQuery<HeroSlide[]>({
    queryKey: ["/api/admin/hero-slides"],
  });

  const addMutation = useMutation({
    mutationFn: async (data: any) => {
      return await apiRequest("POST", "/api/admin/hero-slides", data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/hero-slides"] });
      queryClient.invalidateQueries({ queryKey: ["/api/hero-slides"] });
      toast({ title: "Slide ajouté avec succès" });
      setIsAddOpen(false);
      resetForm();
    },
  });

  const updateMutation = useMutation({
    mutationFn: async ({ id, data }: { id: string; data: any }) => {
      return await apiRequest("PATCH", `/api/admin/hero-slides/${id}`, data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/hero-slides"] });
      queryClient.invalidateQueries({ queryKey: ["/api/hero-slides"] });
      toast({ title: "Slide modifié avec succès" });
      setEditingSlide(null);
      resetForm();
    },
  });

  const deleteMutation = useMutation({
    mutationFn: async (id: string) => {
      return await apiRequest("DELETE", `/api/admin/hero-slides/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/hero-slides"] });
      queryClient.invalidateQueries({ queryKey: ["/api/hero-slides"] });
      toast({ title: "Slide supprimé avec succès" });
    },
  });

  const resetForm = () => {
    setFormData({
      title: "",
      description: "",
      badge: "",
      imageUrl1: "",
      imageUrl2: "",
      imageUrl3: "",
      imageUrl4: "",
      order: "1",
      isActive: true,
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const data = {
      ...formData,
      order: parseInt(formData.order),
    };

    if (editingSlide) {
      updateMutation.mutate({ id: editingSlide.id, data });
    } else {
      addMutation.mutate(data);
    }
  };

  const handleEdit = (slide: HeroSlide) => {
    setEditingSlide(slide);
    setFormData({
      title: slide.title,
      description: slide.description,
      badge: slide.badge,
      imageUrl1: slide.imageUrl1,
      imageUrl2: slide.imageUrl2 || "",
      imageUrl3: slide.imageUrl3 || "",
      imageUrl4: slide.imageUrl4 || "",
      order: slide.order.toString(),
      isActive: slide.isActive,
    });
  };

  if (isLoading) {
    return <div>Chargement...</div>;
  }

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between gap-2">
        <CardTitle>Gestion des Slides du Carrousel</CardTitle>
        <Dialog open={isAddOpen} onOpenChange={setIsAddOpen}>
          <DialogTrigger asChild>
            <Button data-testid="button-add-slide">
              <Plus className="w-4 h-4 mr-2" />
              Ajouter un slide
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Ajouter un nouveau slide</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="title">Titre</Label>
                <Input
                  id="title"
                  data-testid="input-slide-title"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="description">Description</Label>
                <Textarea
                  id="description"
                  data-testid="input-slide-description"
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="badge">Badge</Label>
                  <Input
                    id="badge"
                    data-testid="input-slide-badge"
                    value={formData.badge}
                    onChange={(e) => setFormData({ ...formData, badge: e.target.value })}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="order">Ordre</Label>
                  <Input
                    id="order"
                    data-testid="input-slide-order"
                    type="number"
                    value={formData.order}
                    onChange={(e) => setFormData({ ...formData, order: e.target.value })}
                    required
                  />
                </div>
              </div>

              <div className="space-y-4">
                <Label>URLs des images</Label>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="imageUrl1">Image 1 (Principale)</Label>
                    <Input
                      id="imageUrl1"
                      data-testid="input-slide-image1"
                      value={formData.imageUrl1}
                      onChange={(e) => setFormData({ ...formData, imageUrl1: e.target.value })}
                      required
                      placeholder="URL de l'image 1"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="imageUrl2">Image 2</Label>
                    <Input
                      id="imageUrl2"
                      data-testid="input-slide-image2"
                      value={formData.imageUrl2}
                      onChange={(e) => setFormData({ ...formData, imageUrl2: e.target.value })}
                      placeholder="URL de l'image 2"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="imageUrl3">Image 3</Label>
                    <Input
                      id="imageUrl3"
                      data-testid="input-slide-image3"
                      value={formData.imageUrl3}
                      onChange={(e) => setFormData({ ...formData, imageUrl3: e.target.value })}
                      placeholder="URL de l'image 3"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="imageUrl4">Image 4</Label>
                    <Input
                      id="imageUrl4"
                      data-testid="input-slide-image4"
                      value={formData.imageUrl4}
                      onChange={(e) => setFormData({ ...formData, imageUrl4: e.target.value })}
                      placeholder="URL de l'image 4"
                    />
                  </div>
                </div>
              </div>

              <div className="flex items-center space-x-2">
                <Switch
                  id="isActive"
                  data-testid="switch-slide-active"
                  checked={formData.isActive}
                  onCheckedChange={(checked) => setFormData({ ...formData, isActive: checked })}
                />
                <Label htmlFor="isActive">Slide actif</Label>
              </div>

              <Button data-testid="button-submit-slide" type="submit" className="w-full">
                Ajouter le slide
              </Button>
            </form>
          </DialogContent>
        </Dialog>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Ordre</TableHead>
              <TableHead>Titre</TableHead>
              <TableHead>Description</TableHead>
              <TableHead>Badge</TableHead>
              <TableHead>Actif</TableHead>
              <TableHead>Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {slides?.map((slide) => (
              <TableRow key={slide.id}>
                <TableCell>{slide.order}</TableCell>
                <TableCell data-testid={`text-slide-title-${slide.id}`} className="font-medium">{slide.title}</TableCell>
                <TableCell className="max-w-md truncate">{slide.description}</TableCell>
                <TableCell>{slide.badge}</TableCell>
                <TableCell>
                  <Switch
                    checked={slide.isActive}
                    onCheckedChange={(checked) => {
                      updateMutation.mutate({ id: slide.id, data: { isActive: checked } });
                    }}
                  />
                </TableCell>
                <TableCell>
                  <div className="flex gap-2">
                    <Dialog
                      open={editingSlide?.id === slide.id}
                      onOpenChange={(open) => {
                        if (!open) {
                          setEditingSlide(null);
                          resetForm();
                        }
                      }}
                    >
                      <DialogTrigger asChild>
                        <Button
                          data-testid={`button-edit-slide-${slide.id}`}
                          variant="outline"
                          size="sm"
                          onClick={() => handleEdit(slide)}
                        >
                          <Pencil className="w-4 h-4" />
                        </Button>
                      </DialogTrigger>
                      <DialogContent className="max-w-2xl">
                        <DialogHeader>
                          <DialogTitle>Modifier le slide</DialogTitle>
                        </DialogHeader>
                        <form onSubmit={handleSubmit} className="space-y-4">
                          <div className="space-y-2">
                            <Label htmlFor="edit-title">Titre</Label>
                            <Input
                              id="edit-title"
                              value={formData.title}
                              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                              required
                            />
                          </div>

                          <div className="space-y-2">
                            <Label htmlFor="edit-description">Description</Label>
                            <Textarea
                              id="edit-description"
                              value={formData.description}
                              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                              required
                            />
                          </div>

                          <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-2">
                              <Label htmlFor="edit-badge">Badge</Label>
                              <Input
                                id="edit-badge"
                                value={formData.badge}
                                onChange={(e) => setFormData({ ...formData, badge: e.target.value })}
                                required
                              />
                            </div>
                            <div className="space-y-2">
                              <Label htmlFor="edit-order">Ordre</Label>
                              <Input
                                id="edit-order"
                                type="number"
                                value={formData.order}
                                onChange={(e) => setFormData({ ...formData, order: e.target.value })}
                                required
                              />
                            </div>
                          </div>

                          <div className="space-y-4">
                            <Label>URLs des images</Label>
                            <div className="grid grid-cols-2 gap-4">
                              <div className="space-y-2">
                                <Label htmlFor="edit-imageUrl1">Image 1 (Principale)</Label>
                                <Input
                                  id="edit-imageUrl1"
                                  value={formData.imageUrl1}
                                  onChange={(e) => setFormData({ ...formData, imageUrl1: e.target.value })}
                                  required
                                  placeholder="URL de l'image 1"
                                />
                              </div>
                              <div className="space-y-2">
                                <Label htmlFor="edit-imageUrl2">Image 2</Label>
                                <Input
                                  id="edit-imageUrl2"
                                  value={formData.imageUrl2}
                                  onChange={(e) => setFormData({ ...formData, imageUrl2: e.target.value })}
                                  placeholder="URL de l'image 2"
                                />
                              </div>
                              <div className="space-y-2">
                                <Label htmlFor="edit-imageUrl3">Image 3</Label>
                                <Input
                                  id="edit-imageUrl3"
                                  value={formData.imageUrl3}
                                  onChange={(e) => setFormData({ ...formData, imageUrl3: e.target.value })}
                                  placeholder="URL de l'image 3"
                                />
                              </div>
                              <div className="space-y-2">
                                <Label htmlFor="edit-imageUrl4">Image 4</Label>
                                <Input
                                  id="edit-imageUrl4"
                                  value={formData.imageUrl4}
                                  onChange={(e) => setFormData({ ...formData, imageUrl4: e.target.value })}
                                  placeholder="URL de l'image 4"
                                />
                              </div>
                            </div>
                          </div>

                          <div className="flex items-center space-x-2">
                            <Switch
                              id="edit-isActive"
                              checked={formData.isActive}
                              onCheckedChange={(checked) => setFormData({ ...formData, isActive: checked })}
                            />
                            <Label htmlFor="edit-isActive">Slide actif</Label>
                          </div>

                          <Button type="submit" className="w-full">
                            Modifier le slide
                          </Button>
                        </form>
                      </DialogContent>
                    </Dialog>
                    <Button
                      data-testid={`button-delete-slide-${slide.id}`}
                      variant="outline"
                      size="sm"
                      onClick={() => {
                        if (confirm("Voulez-vous vraiment supprimer ce slide ?")) {
                          deleteMutation.mutate(slide.id);
                        }
                      }}
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
