export type ColorMagicPallete = {
    id: string
    text: string
    colors: string[]
    tags: string[]
    likesCount: number
    isLiked: boolean
    createdAt: string
    normalizedHash: string
}

export type ColorPallete = Omit<ColorMagicPallete, "likesCount" | "isLiked" | "createdAt" | "normalizedHash">