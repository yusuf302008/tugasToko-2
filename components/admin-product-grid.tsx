"use client"

import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { CardProduct } from "@/components/card-product"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

export interface Product {
  id: number
  nama_barang: string
  deskripsi: string
  stok: number
  harga: number
  image: string
}

type ProductDraft = {
  id: number
  nama_barang: string
  deskripsi: string
  harga: number
  stok: number
}

export function AdminProductGrid() {
  const [items, setItems] = useState<Product[]>([])
  const [editingId, setEditingId] = useState<number | null>(null)
  const [draft, setDraft] = useState<ProductDraft | null>(null)
  const [busyId, setBusyId] = useState<number | null>(null)
  const [errorMessage, setErrorMessage] = useState<string | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let active = true

    async function fetchProducts() {
      try {
        const response = await fetch("/api/admin/getbarang")
        const data = await response.json()

        if (!active) return

        if (!response.ok || data?.status === false) {
          throw new Error(data?.message || `HTTP ${response.status}: ${response.statusText}`)
        }

        setItems(data?.data ?? [])
      } catch (error) {
        console.error("Failed to load products:", error)
        setErrorMessage(error instanceof Error ? error.message : "Terjadi kesalahan saat memuat produk")
      } finally {
        if (active) setLoading(false)
      }
    }

    fetchProducts()
    return () => {
      active = false
    }
  }, [])

  const openEditor = (product: Product) => {
    setEditingId(product.id)
    setDraft({
      id: product.id,
      nama_barang: product.nama_barang,
      deskripsi: product.deskripsi,
      harga: product.harga,
      stok: product.stok,
    })
    setErrorMessage(null)
  }

  const closeEditor = () => {
    setEditingId(null)
    setDraft(null)
    setErrorMessage(null)
  }

  const handleDelete = async (id: number) => {
    const confirmed = window.confirm("Yakin ingin menghapus produk ini?")
    if (!confirmed) {
      return
    }

    setBusyId(id)
    try {
      const response = await fetch("/api/admin/deletebarang", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ id }),
      })

      const result = await response.json()
      if (!response.ok || result?.status === false) {
        throw new Error(result?.message || "Hapus produk gagal")
      }

      setItems((current) => current.filter((product) => product.id !== id))
      if (editingId === id) {
        closeEditor()
      }
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : "Terjadi kesalahan")
    } finally {
      setBusyId(null)
    }
  }

  const handleSave = async () => {
    if (!draft) {
      return
    }

    setBusyId(draft.id)
    try {
      const response = await fetch("/api/admin/updatebarang", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(draft),
      })

      const result = await response.json()
      if (!response.ok || result?.status === false) {
        throw new Error(result?.message || "Pembaruan produk gagal")
      }

      setItems((current) =>
        current.map((product) =>
          product.id === draft.id
            ? {
                ...product,
                nama_barang: draft.nama_barang,
                deskripsi: draft.deskripsi,
                harga: draft.harga,
                stok: draft.stok,
              }
            : product
        )
      )
      closeEditor()
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : "Terjadi kesalahan")
    } finally {
      setBusyId(null)
    }
  }

  const updateDraft = (field: keyof Omit<ProductDraft, "id">, value: string | number) => {
    if (!draft) {
      return
    }
    setDraft({ ...draft, [field]: value } as ProductDraft)
  }

  return (
    <div className="space-y-4">
      {loading ? (
        <div className="rounded-3xl border border-border bg-muted px-6 py-10 text-center text-sm text-muted-foreground">
          Memuat produk...
        </div>
      ) : errorMessage ? (
        <div className="rounded-3xl border border-destructive/20 bg-destructive/10 px-6 py-10 text-center text-sm text-destructive">
          {errorMessage}
        </div>
      ) : items.length === 0 ? (
        <div className="rounded-3xl border border-border bg-muted px-6 py-10 text-center text-sm text-muted-foreground">
          Tidak ada produk yang dapat ditampilkan. Tambahkan produk baru terlebih dahulu.
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {items.map((product) => (
            <CardProduct
              key={`product-${product.id}`}
              name={product.nama_barang}
              description={product.deskripsi}
              image={product.image}
              price={product.harga}
              stock={product.stok}
              actions={
                <div className="space-y-3">
                  <div className="flex flex-wrap gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => openEditor(product)}
                      disabled={busyId === product.id}
                    >
                      Edit
                    </Button>
                    <Button
                      variant="destructive"
                      size="sm"
                      onClick={() => handleDelete(product.id)}
                      disabled={busyId === product.id}
                    >
                      Hapus
                    </Button>
                  </div>

                  {editingId === product.id && draft ? (
                    <div className="rounded-3xl border border-border bg-surface p-4 shadow-sm">
                      <div className="space-y-3">
                        <div>
                          <Label htmlFor={`name-${product.id}`}>Nama Produk</Label>
                          <Input
                            id={`name-${product.id}`}
                            value={draft.nama_barang}
                            onChange={(event) => updateDraft("nama_barang", event.target.value)}
                          />
                        </div>
                        <div>
                          <Label htmlFor={`desc-${product.id}`}>Deskripsi</Label>
                          <Input
                            id={`desc-${product.id}`}
                            value={draft.deskripsi}
                            onChange={(event) => updateDraft("deskripsi", event.target.value)}
                          />
                        </div>
                        <div className="grid gap-3 sm:grid-cols-2">
                          <div>
                            <Label htmlFor={`price-${product.id}`}>Harga</Label>
                            <Input
                              id={`price-${product.id}`}
                              type="number"
                              value={draft.harga}
                              onChange={(event) => updateDraft("harga", Number(event.target.value))}
                            />
                          </div>
                          <div>
                            <Label htmlFor={`stock-${product.id}`}>Stok</Label>
                            <Input
                              id={`stock-${product.id}`}
                              type="number"
                              value={draft.stok}
                              onChange={(event) => updateDraft("stok", Number(event.target.value))}
                            />
                          </div>
                        </div>

                        <div className="flex flex-wrap gap-2">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={closeEditor}
                            disabled={busyId === product.id}
                          >
                            Batal
                          </Button>
                          <Button
                            size="sm"
                            onClick={handleSave}
                            disabled={busyId === product.id}
                          >
                            Simpan
                          </Button>
                        </div>
                      </div>
                    </div>
                  ) : null}
                </div>
              }
            />
          ))}
        </div>
      )}
    </div>
  )
}
