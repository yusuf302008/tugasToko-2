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
import { saveAuthToCookie } from "@/app/actions/auth";
import { parseResponseMessage } from "@/lib/utils/response";

export function LoginForm({
  className,
  ...props
}: React.ComponentProps<"form">) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (loading) return;

    setLoading(true);
    const loadingToast = toast.loading("Sedang login...");

    try {
      const formData = new FormData();
      formData.append("email", email);
      formData.append("password", password);

      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/auth/login`,
        {
          method: "POST",
          body: formData,
        }
      );

      const data = await res.json();

      const isSuccess =
        data.success === true || data.status === true || data.token;

      if (isSuccess) {
        toast.success("Login berhasil 🎉", {
          id: loadingToast,
        });

        if (data.token && data.user) {
          await saveAuthToCookie(data.token, data.user);
        }

        const role = data.user?.role;

        setTimeout(() => {
          window.location.replace(
            role === "admin"
              ? "/dashboard/admin/product"
              : "/dashboard"
          );
        }, 1200);
      } else {
        toast.error("Login gagal", {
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
        <h1 className="text-xl font-bold text-center">Login</h1>

        <Field>
          <FieldLabel>Email</FieldLabel>
          <Input value={email} onChange={(e) => setEmail(e.target.value)} />
        </Field>

        <Field>
          <FieldLabel>Password</FieldLabel>
          <Input type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
        </Field>

        <Button type="submit" disabled={loading}>
          {loading ? "Loading..." : "Login"}
        </Button>

        <FieldDescription className="text-center">
          Belum punya akun? <a href="/signup">Signup</a>
        </FieldDescription>
      </FieldGroup>
    </form>
  );
}