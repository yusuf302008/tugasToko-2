"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";
import { parseResponseMessage } from "@/lib/utils/response";

export function SignupForm({
  className,
  ...props
}: React.ComponentProps<"form">) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [role, setRole] = useState("user");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (password !== confirmPassword) {
      toast.error("Password tidak sama");
      return;
    }

    setLoading(true);
    const loadingToast = toast.loading("Membuat akun...");

    try {
      const formData = new FormData();
      formData.append("name", name);
      formData.append("email", email);
      formData.append("password", password);
      formData.append("role", role);

      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/auth/register`,
        {
          method: "POST",
          body: formData,
        }
      );

      const data = await res.json();

      if (data.status === true || data.success === true) {
        toast.success("Akun berhasil dibuat 🎉", {
          description: "Silakan login...",
          id: loadingToast,
        });

        // 🔥 PENTING: hapus cookie biar gak auto login
        document.cookie =
          "token=; path=/; expires=Thu, 01 Jan 1970 00:00:00 UTC;";
        document.cookie =
          "user=; path=/; expires=Thu, 01 Jan 1970 00:00:00 UTC;";

        setTimeout(() => {
          window.location.replace("/login");
        }, 1200);
      } else {
        toast.error("Signup gagal", {
          description: parseResponseMessage(data.message),
          id: loadingToast,
        });
      }
    } catch {
      toast.error("Server error", {
        id: loadingToast,
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className={cn("flex flex-col gap-4", className)} {...props}>
      <FieldGroup>
        <h1 className="text-xl font-bold text-center">Signup</h1>

        <Field>
          <FieldLabel>Name</FieldLabel>
          <Input value={name} onChange={(e) => setName(e.target.value)} />
        </Field>

        <Field>
          <FieldLabel>Email</FieldLabel>
          <Input value={email} onChange={(e) => setEmail(e.target.value)} />
        </Field>

        <Field>
          <FieldLabel>Password</FieldLabel>
          <Input type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
        </Field>

        <Field>
          <FieldLabel>Confirm Password</FieldLabel>
          <Input
            type="password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
          />
        </Field>

        {/* ROLE (untuk belajar) */}
        <Field>
          <FieldLabel>Role</FieldLabel>
          <select
            value={role}
            onChange={(e) => setRole(e.target.value)}
            className="border rounded-md px-3 py-2"
          >
            <option value="user">User</option>
            <option value="admin">Admin</option>
          </select>
        </Field>

        <Button type="submit" disabled={loading}>
          {loading ? "Loading..." : "Create Account"}
        </Button>

        <FieldDescription className="text-center">
          Sudah punya akun? <a href="/login">Login</a>
        </FieldDescription>
      </FieldGroup>
    </form>
  );
}