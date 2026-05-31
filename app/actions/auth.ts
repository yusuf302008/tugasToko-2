"use server"

import { setCookie, removeCookie } from "@/lib/server/cookies"

export async function saveAuthToCookie(token: string, user: any) {
  await setCookie("token", token)
  await setCookie("user", JSON.stringify(user))
}

export async function logout() {
  await removeCookie("token")
  await removeCookie("user")
}