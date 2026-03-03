import { useState } from "react";
import { Eye, EyeOff, KeyRound } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { verifyCurrentPassword, saveCredentials, loadCredentials } from "@/config/adminAuth";

interface ChangeCredentialsFormProps {
  onSuccess?: () => void;
}

export default function ChangeCredentialsForm({ onSuccess }: ChangeCredentialsFormProps) {
  const [currentPassword, setCurrentPassword] = useState("");
  const [newUsername, setNewUsername] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showCurrent, setShowCurrent] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!verifyCurrentPassword(currentPassword)) {
      setError("Current password is incorrect");
      return;
    }

    if (!newUsername.trim() && !newPassword.trim()) {
      setError("Please provide a new username or password");
      return;
    }

    if (newPassword && newPassword !== confirmPassword) {
      setError("New passwords do not match");
      return;
    }

    if (newPassword && newPassword.length < 6) {
      setError("New password must be at least 6 characters");
      return;
    }

    setIsLoading(true);
    await new Promise((r) => setTimeout(r, 300));

    const current = loadCredentials();
    saveCredentials({
      username: newUsername.trim() || current.username,
      password: newPassword.trim() || current.password,
    });

    setIsLoading(false);
    setSuccess(true);
    setCurrentPassword("");
    setNewUsername("");
    setNewPassword("");
    setConfirmPassword("");

    setTimeout(() => {
      setSuccess(false);
      onSuccess?.();
    }, 2000);
  };

  return (
    <Card className="border-forest-green/20">
      <CardHeader className="pb-3">
        <CardTitle className="font-heading text-lg flex items-center gap-2 text-near-black">
          <KeyRound className="h-5 w-5 text-forest-green" />
          Change Credentials
        </CardTitle>
        <CardDescription>Update your admin username or password</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1">
            <Label htmlFor="currentPassword">Current Password *</Label>
            <div className="relative">
              <Input
                id="currentPassword"
                type={showCurrent ? "text" : "password"}
                value={currentPassword}
                onChange={(e) => setCurrentPassword(e.target.value)}
                placeholder="Enter current password"
                disabled={isLoading}
                className="pr-10"
              />
              <button
                type="button"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                onClick={() => setShowCurrent(!showCurrent)}
                tabIndex={-1}
              >
                {showCurrent ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
          </div>

          <div className="space-y-1">
            <Label htmlFor="newUsername">New Username (optional)</Label>
            <Input
              id="newUsername"
              type="text"
              value={newUsername}
              onChange={(e) => setNewUsername(e.target.value)}
              placeholder="Leave blank to keep current"
              disabled={isLoading}
            />
          </div>

          <div className="space-y-1">
            <Label htmlFor="newPassword">New Password (optional)</Label>
            <div className="relative">
              <Input
                id="newPassword"
                type={showNew ? "text" : "password"}
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                placeholder="Leave blank to keep current"
                disabled={isLoading}
                className="pr-10"
              />
              <button
                type="button"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                onClick={() => setShowNew(!showNew)}
                tabIndex={-1}
              >
                {showNew ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
          </div>

          {newPassword && (
            <div className="space-y-1">
              <Label htmlFor="confirmPassword">Confirm New Password</Label>
              <Input
                id="confirmPassword"
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Confirm new password"
                disabled={isLoading}
              />
            </div>
          )}

          {error && (
            <p className="text-sm text-destructive bg-destructive/10 px-3 py-2 rounded-md">
              {error}
            </p>
          )}

          {success && (
            <p className="text-sm text-forest-green bg-forest-green/10 px-3 py-2 rounded-md">
              ✅ Credentials updated successfully!
            </p>
          )}

          <Button
            type="submit"
            className="w-full bg-forest-green hover:bg-forest-green/90 text-white"
            disabled={isLoading || !currentPassword}
          >
            {isLoading ? (
              <span className="flex items-center gap-2">
                <span className="h-4 w-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                Updating...
              </span>
            ) : (
              "Update Credentials"
            )}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
