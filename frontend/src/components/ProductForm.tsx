import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { Product } from "@/backend";

interface ProductFormData {
  name: string;
  category: string;
  description: string;
  price: string;
  unit: string;
  stockQuantity: string;
  imageFilename: string;
}

interface ProductFormProps {
  initialData?: Product;
  onSubmit: (data: {
    name: string;
    category: string;
    description: string;
    price: number;
    unit: string;
    stockQuantity: bigint;
    imageFilename: string;
  }) => void;
  onCancel: () => void;
  isLoading?: boolean;
}

const CATEGORIES = ["Seeds", "Fertilizers", "Pesticides", "Tools", "Grains"];
const UNITS = ["kg", "liter", "packet", "piece", "bag", "bottle", "box"];

const emptyForm: ProductFormData = {
  name: "",
  category: "",
  description: "",
  price: "",
  unit: "",
  stockQuantity: "",
  imageFilename: "",
};

export default function ProductForm({
  initialData,
  onSubmit,
  onCancel,
  isLoading = false,
}: ProductFormProps) {
  const [form, setForm] = useState<ProductFormData>(emptyForm);
  const [errors, setErrors] = useState<Partial<ProductFormData>>({});

  useEffect(() => {
    if (initialData) {
      setForm({
        name: initialData.name,
        category: initialData.category,
        description: initialData.description,
        price: String(initialData.price),
        unit: initialData.unit,
        stockQuantity: String(initialData.stockQuantity),
        imageFilename: initialData.imageFilename,
      });
    } else {
      setForm(emptyForm);
    }
  }, [initialData]);

  const validate = (): boolean => {
    const newErrors: Partial<ProductFormData> = {};
    if (!form.name.trim()) newErrors.name = "Name is required";
    if (!form.category) newErrors.category = "Category is required";
    if (!form.unit) newErrors.unit = "Unit is required";
    if (!form.price || isNaN(Number(form.price)) || Number(form.price) < 0)
      newErrors.price = "Valid price is required";
    if (
      !form.stockQuantity ||
      isNaN(Number(form.stockQuantity)) ||
      Number(form.stockQuantity) < 0
    )
      newErrors.stockQuantity = "Valid stock quantity is required";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    onSubmit({
      name: form.name.trim(),
      category: form.category,
      description: form.description.trim(),
      price: Number(form.price),
      unit: form.unit,
      stockQuantity: BigInt(Math.floor(Number(form.stockQuantity))),
      imageFilename: form.imageFilename.trim(),
    });
  };

  const set = (field: keyof ProductFormData) => (value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* Name */}
        <div className="sm:col-span-2 space-y-1">
          <Label htmlFor="name">Product Name *</Label>
          <Input
            id="name"
            value={form.name}
            onChange={(e) => set("name")(e.target.value)}
            placeholder="e.g., Hybrid Tomato Seeds"
            disabled={isLoading}
          />
          {errors.name && <p className="text-xs text-destructive">{errors.name}</p>}
        </div>

        {/* Category */}
        <div className="space-y-1">
          <Label>Category *</Label>
          <Select value={form.category} onValueChange={set("category")} disabled={isLoading}>
            <SelectTrigger>
              <SelectValue placeholder="Select category" />
            </SelectTrigger>
            <SelectContent>
              {CATEGORIES.map((cat) => (
                <SelectItem key={cat} value={cat}>
                  {cat}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          {errors.category && <p className="text-xs text-destructive">{errors.category}</p>}
        </div>

        {/* Unit */}
        <div className="space-y-1">
          <Label>Unit *</Label>
          <Select value={form.unit} onValueChange={set("unit")} disabled={isLoading}>
            <SelectTrigger>
              <SelectValue placeholder="Select unit" />
            </SelectTrigger>
            <SelectContent>
              {UNITS.map((u) => (
                <SelectItem key={u} value={u}>
                  {u}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          {errors.unit && <p className="text-xs text-destructive">{errors.unit}</p>}
        </div>

        {/* Price */}
        <div className="space-y-1">
          <Label htmlFor="price">Price (₹) *</Label>
          <Input
            id="price"
            type="number"
            min="0"
            step="0.01"
            value={form.price}
            onChange={(e) => set("price")(e.target.value)}
            placeholder="0.00"
            disabled={isLoading}
          />
          {errors.price && <p className="text-xs text-destructive">{errors.price}</p>}
        </div>

        {/* Stock */}
        <div className="space-y-1">
          <Label htmlFor="stock">Stock Quantity *</Label>
          <Input
            id="stock"
            type="number"
            min="0"
            step="1"
            value={form.stockQuantity}
            onChange={(e) => set("stockQuantity")(e.target.value)}
            placeholder="0"
            disabled={isLoading}
          />
          {errors.stockQuantity && (
            <p className="text-xs text-destructive">{errors.stockQuantity}</p>
          )}
        </div>

        {/* Description */}
        <div className="sm:col-span-2 space-y-1">
          <Label htmlFor="description">Description</Label>
          <Textarea
            id="description"
            value={form.description}
            onChange={(e) => set("description")(e.target.value)}
            placeholder="Brief product description..."
            rows={3}
            disabled={isLoading}
          />
        </div>

        {/* Image Filename */}
        <div className="sm:col-span-2 space-y-1">
          <Label htmlFor="imageFilename">Image Filename</Label>
          <Input
            id="imageFilename"
            value={form.imageFilename}
            onChange={(e) => set("imageFilename")(e.target.value)}
            placeholder="e.g., tomato-seeds.jpg"
            disabled={isLoading}
          />
          <p className="text-xs text-muted-foreground">
            Place image in /assets/generated/ folder and enter filename here.
          </p>
        </div>
      </div>

      <div className="flex gap-3 pt-2">
        <Button
          type="submit"
          className="bg-forest-green hover:bg-forest-green/90 text-white"
          disabled={isLoading}
        >
          {isLoading ? (
            <span className="flex items-center gap-2">
              <span className="h-4 w-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              Saving...
            </span>
          ) : initialData ? (
            "Update Product"
          ) : (
            "Add Product"
          )}
        </Button>
        <Button type="button" variant="outline" onClick={onCancel} disabled={isLoading}>
          Cancel
        </Button>
      </div>
    </form>
  );
}
