'use client'
import { SiteFile } from '@/app/page'
import React, { useEffect } from 'react'
import PlayButton from '../PlayButton'
import { BG79 } from '@/styles/fonts'
import { useSearchStore } from '../SearchBar/store'

function CardPreview({files}: {files: SiteFile[]}) {
    const { 
        searchTerm,
        searchResults,
        isOpen,
        setSearchTerm,
        setSearchResults,
        setIsOpen,
        search
      } = useSearchStore()

    const results = searchResults?.files?.length > 0 ? searchResults?.files : files

    useEffect(() => {
    }, [searchResults])

    console.log(searchResults, "RESULTS")

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-9 place-items-center">
    {results.map((file: SiteFile, index) => {

     // console.log(file.rawTitle, "FILE")
      return (
      // <Link href={`/file/${encodeURIComponent(file.name)}`}
      //  key={file.name}>
      <div
      key={index}
      className="flex flex-col items-center justify-between max-w-1/2 h-52  aspect-square w-full bg-gray-950 rounded-xl shadow-xl p-4 relative border border-gray-800"
    >
      {/* Decorative Header */}
      <div className="absolute top-3 left-3 text-xs md:text-base text-[#e7f1cd] uppercase tracking-wider">
       El Poder Del Veneno
      </div>
    
      {/* Audio Title */}
      <p className={`text-base font-medium text-left text-gray-100 pl-2  absolute top-12 right-6 left-0 ${BG79.className}`}>
        {file.formalTitle.trim()}
      </p>
    
      {/* Play Button */}
      <div className="absolute right-4 bottom-4">
        <PlayButton file={file as SiteFile} />
      </div>
    </div>
    
      // </Link>
    )})}
  </div>
  )
}

export default CardPreview