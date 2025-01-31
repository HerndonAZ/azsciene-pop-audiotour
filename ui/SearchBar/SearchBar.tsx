"use client"
import { Files } from "@/app/page"
import { useHandleOutsideClick } from "@/lib/hooks/handleOutsideClick"
import { useRef, useEffect } from "react"
import { useSearchStore } from "./store"


function SearchBar({files}: {files: Files}) {
  const searchInputRef = useRef<HTMLInputElement>(null)
  const { 
    searchTerm,
    searchResults,
    isOpen,
    setSearchTerm,
    setSearchResults,
    setIsOpen,
    search
  } = useSearchStore()

  useEffect(() => {
    if (searchTerm?.length >= 2 && searchInputRef?.current) {
      search(files)
    } else {
      setSearchResults({ files: [] })
      setIsOpen(!isOpen)
    }
  }, [searchTerm, files])

  const handleInputFocus = () => setIsOpen(!isOpen)

  useHandleOutsideClick(isOpen, setIsOpen, "search-results")

  return (
    <div className="mx-auto relative w-full border rounded-lg bg-gray-950 border-zinc-800 px-4">
      <form className="block">
        <div className="relative z-0">
          <input
            autoComplete="off"
            type="text"
            id="default_standard"
            className="block py-2.5 px-0 w-full text-sm text-zinc-950 bg-transparent border-0 border-b-2 border-zinc-300 appearance-none dark:text-white dark:border-zinc-800 focus:outline-none focus:ring-0 focus:border-[#7fcbad] peer"
            placeholder=" "
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            required
            onFocus={handleInputFocus}
            ref={searchInputRef}
          />
          <label
            htmlFor="default_standard"
            className="absolute text-xs font-work-sans md:text-sm text-zinc-500 dark:text-zinc-400 duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-focus:left-0 peer-focus:text-[#e7f1cd] peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6"
          >
            Buscar Las Guías
          </label>
        </div>
      </form>

      {/* {isOpen && (
        <div className="absolute max-w-md w-full top-10 left-0 mt-4 bg-white max-h-[300px] overflow-y-scroll dark:bg-zinc-950 border-zinc-200 dark:border-zinc-800 shadow-2xl rounded-md z-[99990] shadow-zinc-300 dark:shadow-black search-results mx-auto">
          {searchResults?.files?.length > 0 && (
            <div className="mt-4">
              <div className="p-1 pl-4 bg-zinc-100 dark:bg-black">
                <h1 className="text-sm font-bold">files</h1>
              </div>
              {searchResults.files.map((file: {name: string}) => (
                <div
                  key={file.name}
                  className="flex items-center p-2 border-b border-zinc-300 dark:border-zinc-800 hover:bg-zinc-100 dark:hover:bg-zinc-800 cursor-pointer"
                >
                  <div>
                    <p className="text-black dark:text-white font-medium text-sm">
                      {file.name} -{" "}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )} */}
    </div>
  )
}

export default SearchBar