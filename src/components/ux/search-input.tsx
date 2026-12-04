'use client'

import * as React from "react"
import { useTranslations } from "next-intl"
import { useRouter, useSearchParams } from "next/navigation"
import { Search } from "lucide-react"
import { cn } from "@/lib/utils"

export function SearchInput() {
    const searchParams = useSearchParams()
    const [query, setQuery] = React.useState(searchParams.get("query") || "")
    const t = useTranslations("ui.search")
    const router = useRouter()

    const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        if (query.trim() !== "") {
            router.push(`/search?query=${encodeURIComponent(query)}`)
        }
    }

    return (
        <div className="">
            <form
                onSubmit={onSubmit}
                className="bg-muted px-2 rounded-full border-mesure flex items-center justify-between gap-2"
            >
                <input
                    placeholder={t('placeholder')}
                    className="w-full border-mesure p-none ring-none outline-none border-input-0 bg-transparent p-2"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                />
                <Search className={cn(
                    "h-6 w-6 p-1 rounded-full",
                    query !== "" ? "text-primary bg-background" : "text-muted-foreground"
                )} />
            </form>
        </div>
    )
}
