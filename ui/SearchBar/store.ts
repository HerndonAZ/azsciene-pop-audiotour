import { create } from 'zustand'
import { Files, SiteFile } from "@/app/page"

interface SearchState {
  searchTerm: string
  searchResults: { files: Files }
  isOpen: boolean
  isInputFocused: boolean
  setSearchTerm: (term: string) => void
  setSearchResults: (results: { files: Files }) => void
  setIsOpen: (isOpen: boolean) => void
  setIsInputFocused: (isFocused: boolean) => void
  search: (term: string, files: Files) => void
}

export const useSearchStore = create<SearchState>((set) => ({
  searchTerm: '',
  searchResults: { files: [] },
  isOpen: false,
  isInputFocused: false,
  setSearchTerm: (term) => set({ searchTerm: term }),
  setSearchResults: (results) => set({ searchResults: results }),
  setIsOpen: (isOpen) => set({ isOpen }),
  setIsInputFocused: (isFocused) => set({ isInputFocused: isFocused }),
  search: (term, files) => {
    const filteredFiles = files.filter((file: SiteFile) =>
      file.formalTitle.toLowerCase().includes(term.toLowerCase())
    );
    set({ searchResults: { files: filteredFiles }, isOpen: true });
  }
}))