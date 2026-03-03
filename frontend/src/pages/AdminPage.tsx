import { useState } from "react";
import { Plus, LogOut, Settings, Package, KeyRound } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { toast } from "sonner";
import AdminLoginForm from "@/components/AdminLoginForm";
import AdminProductList from "@/components/AdminProductList";
import ProductForm from "@/components/ProductForm";
import ChangeCredentialsForm from "@/components/ChangeCredentialsForm";
import { useAdminAuth } from "@/hooks/useAdminAuth";
import { useGetAllProducts, useAddProduct, useEditProduct, useRemoveProduct } from "@/hooks/useQueries";
import type { Product } from "@/backend";

export default function AdminPage() {
  const { isAuthenticated, isLoading: authLoading, error: authError, login, logout } = useAdminAuth();
  const [showForm, setShowForm] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [showChangeCredentials, setShowChangeCredentials] = useState(false);

  const { data: products = [], isLoading: productsLoading } = useGetAllProducts();
  const addProduct = useAddProduct();
  const editProduct = useEditProduct();
  const removeProduct = useRemoveProduct();

  if (!isAuthenticated) {
    return (
      <AdminLoginForm
        onLogin={login}
        isLoading={authLoading}
        error={authError}
      />
    );
  }

  const handleSubmit = async (data: {
    name: string;
    category: string;
    description: string;
    price: number;
    unit: string;
    stockQuantity: bigint;
    imageFilename: string;
  }) => {
    try {
      if (editingProduct) {
        await editProduct.mutateAsync({ id: editingProduct.id, ...data });
        toast.success("Product updated successfully!");
      } else {
        await addProduct.mutateAsync(data);
        toast.success("Product added successfully!");
      }
      setShowForm(false);
      setEditingProduct(null);
    } catch (err) {
      toast.error("Failed to save product. Please try again.");
    }
  };

  const handleEdit = (product: Product) => {
    setEditingProduct(product);
    setShowForm(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDelete = async (id: bigint) => {
    try {
      await removeProduct.mutateAsync(id);
      toast.success("Product deleted successfully!");
    } catch (err) {
      toast.error("Failed to delete product. Please try again.");
    }
  };

  const handleCancelForm = () => {
    setShowForm(false);
    setEditingProduct(null);
  };

  return (
    <div className="min-h-screen bg-warm-cream">
      {/* Admin Header */}
      <div className="bg-forest-green text-white py-4 px-4 shadow-md">
        <div className="container mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Package className="h-6 w-6 text-golden-wheat" />
            <div>
              <h1 className="font-heading font-bold text-xl">Admin Panel</h1>
              <p className="text-xs text-white/70">Amar Agro Product Management</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="sm"
              className="text-white hover:bg-white/10"
              onClick={() => setShowChangeCredentials(!showChangeCredentials)}
            >
              <KeyRound className="h-4 w-4 mr-1" />
              <span className="hidden sm:inline">Change Credentials</span>
            </Button>
            <Button
              variant="ghost"
              size="sm"
              className="text-white hover:bg-white/10"
              onClick={logout}
            >
              <LogOut className="h-4 w-4 mr-1" />
              <span className="hidden sm:inline">Logout</span>
            </Button>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8 space-y-6">
        {/* Change Credentials Form */}
        {showChangeCredentials && (
          <ChangeCredentialsForm
            onSuccess={() => {
              setShowChangeCredentials(false);
              toast.success("Credentials updated successfully!");
            }}
          />
        )}

        {/* Add/Edit Product Form */}
        {showForm ? (
          <Card className="shadow-card">
            <CardHeader className="pb-3">
              <CardTitle className="font-heading text-xl text-near-black flex items-center gap-2">
                <Settings className="h-5 w-5 text-forest-green" />
                {editingProduct ? "Edit Product" : "Add New Product"}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ProductForm
                initialData={editingProduct ?? undefined}
                onSubmit={handleSubmit}
                onCancel={handleCancelForm}
                isLoading={addProduct.isPending || editProduct.isPending}
              />
            </CardContent>
          </Card>
        ) : (
          <div className="flex justify-between items-center">
            <div>
              <h2 className="font-heading text-2xl font-bold text-near-black">
                Products
              </h2>
              <p className="text-muted-foreground text-sm">
                {products.length} product{products.length !== 1 ? "s" : ""} total
              </p>
            </div>
            <Button
              className="bg-forest-green hover:bg-forest-green/90 text-white"
              onClick={() => {
                setEditingProduct(null);
                setShowForm(true);
              }}
            >
              <Plus className="h-4 w-4 mr-2" />
              Add Product
            </Button>
          </div>
        )}

        {/* Product List */}
        <Card className="shadow-card">
          <CardContent className="pt-6">
            <AdminProductList
              products={products}
              isLoading={productsLoading}
              onEdit={handleEdit}
              onDelete={handleDelete}
              isDeleting={removeProduct.isPending}
            />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
