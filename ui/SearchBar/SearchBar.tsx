"use client"
import { Files } from "@/app/page"
import { useRef, useEffect, useCallback } from "react"
import { useSearchStore } from "./store"
import useDebounce from "@/lib/hooks/useDebounce"

function SearchBar({ files }: { files: Files }) {
  const searchInputRef = useRef<HTMLInputElement>(null)
  const { 
    searchTerm,
    setSearchTerm,
    setSearchResults,
    search,
  } = useSearchStore()

  const debouncedSearchTerm = useDebounce(searchTerm, 300)

  useEffect(() => {
    if (debouncedSearchTerm?.length >= 2 && searchInputRef?.current) {
      search(debouncedSearchTerm, files)
    } else {
      setSearchResults({ files: [] })
    }
  }, [debouncedSearchTerm, files, search, setSearchResults])

  const handleClearSearch = () => {
    setSearchTerm('')
    setSearchResults({ files: [] })
    if (searchInputRef.current) {
      searchInputRef.current.focus()
    }
  }

  return (
    <div className="mx-auto relative w-full border rounded-lg bg-gray-950 border-zinc-800 px-4 flex items-center">
      <form className="flex-grow">
        <div className="relative z-0">
          <input
            autoComplete="off"
            type="text"
            id="default_standard"
            className="block py-2.5 px-0 w-full text-[16px]  bg-transparent border-0 border-b-2 appearance-none text-white border-zinc-800 focus:outline-none focus:ring-0 focus:border-[#7fcbad] peer"
            placeholder=" "
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            required
            ref={searchInputRef}
            aria-label="Search Guides"
          />
          <label
            htmlFor="default_standard"
            className="absolute text-[16px] font-work-sans md:text-sm text-zinc-400 duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-focus:left-0 peer-focus:text-[#e7f1cd] peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6"
          >
            Buscar Las Guías
          </label>
        </div>
      </form>
      {searchTerm && (
        <button
          type="button"
          onClick={handleClearSearch}
          className="ml-2  text-zinc-400 hover:text-zinc-200 focus:outline-none"
          aria-label="Clear search"
        >
          ✕
        </button>
      )}
    </div>
  )
}

export default SearchBar