export function parseResponseMessage(
  msg: string | { [key: string]: any }
): string {
  if (typeof msg === "string") return msg

  if (typeof msg === "object" && msg !== null) {
    const values = Object.values(msg)

    const messages = values.flatMap((val) => {
      if (Array.isArray(val)) return val
      if (typeof val === "string") return [val]
      return []
    })

    return messages.join(", ")
  }

  return "Terjadi kesalahan"
}