import { NextResponse } from "next/server"
import { getCookie } from "@/lib/server/cookies"

export async function GET() {
  try {
    const token = await getCookie("token")

    if (!token) {
      return NextResponse.json(
        { status: false, message: "Token tidak ditemukan" },
        { status: 401 }
      )
    }

    // Increase timeout for external API
    const controller = new AbortController()
    const timeoutId = setTimeout(() => controller.abort(), 30000) // 30 seconds

    const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/admin/getbarang`, {
      method: "GET",
      headers: {
        Authorization: `Bearer ${token}`,
      },
      signal: controller.signal,
    })

    clearTimeout(timeoutId)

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
    console.error("Get products error:", error)

    if (error instanceof Error && error.name === 'AbortError') {
      return NextResponse.json(
        { status: false, message: "Timeout: Server tidak merespons dalam waktu yang ditentukan" },
        { status: 408 }
      )
    }

    return NextResponse.json(
      { status: false, message: "Terjadi kesalahan saat mengambil data produk" },
      { status: 500 }
    )
  }
}
