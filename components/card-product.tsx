import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardAction,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import Image from "next/image"
import { ReactNode } from "react"

type Props = {
    name: string
    description: string
    image: string
    price: number
    stock?: number
    actions?: ReactNode
}

export function CardProduct({ name, description, image, price, stock, actions }: Props) {
  return (
    <Card className="group relative overflow-hidden border border-border bg-background shadow-sm transition hover:-translate-y-1 hover:shadow-md">
      <div className="relative">
        <Image
          src={`${process.env.NEXT_PUBLIC_IMAGE_URL}/${image}`}
          width={100}
          height={100}
          alt={name}
          className="aspect-video w-full object-cover transition duration-300 group-hover:scale-105"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent" />
        <div className="absolute left-4 top-4 flex flex-wrap gap-2">
          <Badge variant="secondary">Rp {price}</Badge>
          {typeof stock === "number" && <Badge variant="outline">Stok {stock}</Badge>}
        </div>
      </div>

      <CardHeader className="pt-4">
        <CardTitle>{name}</CardTitle>
        <CardDescription className="line-clamp-3 text-sm text-muted-foreground">
          {description}
        </CardDescription>
      </CardHeader>

      <CardFooter className="flex flex-col gap-3">
        {actions ? actions : <Button className="w-full">Lihat Detail</Button>}
      </CardFooter>
    </Card>
  )
}