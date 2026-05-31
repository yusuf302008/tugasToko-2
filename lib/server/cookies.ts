"use server"

import { cookies } from "next/headers"

export async function setCookie(label: string, value: string) {
  (await cookies()).set(label, value, {
    httpOnly: true,
    maxAge: 60 * 60 * 24,
    path: "/",
  })
}

export async function getCookie(label: string) {
  return (await cookies()).get(label)?.value || " "
}

export async function removeCookie(label: string) {
  (await cookies()).delete(label)
}