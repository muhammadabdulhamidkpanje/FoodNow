// components/ui/SearchInput.tsx
// URL-synced search with debounce + explicit Search button

import { useNavigate, useSearch } from "@tanstack/react-router"
import { Search, X } from "lucide-react"
import { useEffect, useState } from "react"

interface SearchInputProps {
  placeholder?: string
  delay?: number
}

export default function SearchInput({
  placeholder = "Search restaurants or dishes",
  delay = 300,
}: SearchInputProps) {
  const navigate = useNavigate()
  const search = useSearch({ strict: false }) as { q?: string }

  const [value, setValue] = useState(search.q ?? "")

  // Sync local state when URL changes (back/forward navigation)
  useEffect(() => {
    setValue(search.q ?? "")
  }, [search.q])

  // Debounced URL update (typing)
  useEffect(() => {
    const id = setTimeout(() => {
      navigate({
        search: prev => ({ ...prev, q: value.trim() || undefined }),
        replace: true,
      })
    }, delay)

    return () => clearTimeout(id)
  }, [value, delay, navigate])

  // Immediate search on button click
  const handleSearchClick = () => {
    navigate({
      search: prev => ({ ...prev, q: value.trim() || undefined }),
      replace: true,
    })
  }

  return (
    <div className=" w-full flex items-center justify-between gap-4">
      <div className="relative flex-1 w-[80%] items-center">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />

        <input
          type="text"
          value={value}
          onChange={e => setValue(e.target.value)}
          placeholder={placeholder}
          aria-label="Search restaurants and menu items"
          className="w-full pl-9 pr-9 py-2 rounded border-gray-800 border bg-white focus:outline-none "
        />

        {value && ( 
          <button
            type="button"
            aria-label="Clear search"
            onClick={() => setValue("")}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-black"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>

      <button
        type="button"
        onClick={handleSearchClick}
        className="px-5 w-fit py-2 rounded bg-red-600 text-white text-md font-medium hover:bg-red-800 focus:outline-none focus:ring-2 focus:ring-red-800"
      >
        Search
      </button>
    </div>
  )
}
