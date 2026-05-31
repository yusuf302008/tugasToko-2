export const dynamic = "force-dynamic"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { AdminProductGrid } from "@/components/admin-product-grid"

export default function ProductPage() {
  return (
    <div className="w-full p-3">
      <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-foreground">Produk Admin</h1>
          <p className="text-sm text-muted-foreground">Lihat, edit, dan hapus produk langsung dari dashboard admin.</p>
        </div>

        <div className="flex flex-wrap gap-2">
          <Button asChild variant="secondary" size="sm">
            <Link href="/dashboard">Dashboard</Link>
          </Button>
          <Button asChild variant="default" size="sm">
            <Link href="/dashboard/admin/add">Tambah Produk</Link>
          </Button>
        </div>
      </div>

      <AdminProductGrid />
    </div>
  )
}
