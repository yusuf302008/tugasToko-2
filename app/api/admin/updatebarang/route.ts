import { NextResponse } from "next/server"
import { getCookie } from "@/lib/server/cookies"

export async function POST(req: Request) {
  try {
    const body = await req.json()
    const token = await getCookie("token")

    if (!token) {
      return NextResponse.json(
        { status: false, message: "Token tidak ditemukan" },
        { status: 401 }
      )
    }

    const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/admin/updatebarang`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(body),
    })

    // Check if response is JSON
    const contentType = response.headers.get("content-type")
    if (!contentType || !contentType.includes("application/json")) {
      return NextResponse.json(
        { status: false, message: "Server mengembalikan response yang tidak valid" },
        { status: 500 }
      )
    }

    const data = await response.json()
    return NextResponse.json(data, { status: response.status })
  } catch (error) {
    console.error("Update product error:", error)
    return NextResponse.json(
      { status: false, message: "Terjadi kesalahan saat memperbarui produk" },
      { status: 500 }
    )
  }
}
