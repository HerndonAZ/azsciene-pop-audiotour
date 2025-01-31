'use client'
import { SiteFile } from '@/app/page'
import React, { useEffect, useMemo } from 'react'
import PlayButton from '../PlayButton'
import { BG79 } from '@/styles/fonts'
import { useSearchStore } from '../SearchBar/store'
import { useSubportPlayer } from '@/app/context'

function CardPreview({ files }: { files: SiteFile[] }) {
  const { 
    searchTerm,
    searchResults,
    setSearchResults,
    search
  } = useSearchStore()

  const { metaData } = useSubportPlayer()

  useEffect(() => {
    if (searchTerm) {
      search(searchTerm, files);
    } else {
      setSearchResults({ files });
    }
  }, [searchTerm, files, search, setSearchResults, metaData]);

  const results = useMemo(() => {
    return searchResults?.files?.length > 0 ? searchResults.files : files;
  }, [searchResults, files]);

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-9 place-items-center">
      {results.map((file: SiteFile, index) => {
        const isPlaying = metaData?.rawTitle === file?.rawTitle;
        return (
          <div
            key={index}
            className={`flex flex-col items-center justify-between max-w-1/2 h-52 aspect-square w-full bg-gray-950 rounded-xl shadow-xl p-4 relative border border-gray-800`}
          >
            {/* Decorative Header */}
            <div className="absolute top-3 left-3 text-xs md:text-base text-[#e7f1cd] uppercase tracking-wider">
              El Poder Del Veneno
            </div>
          
            {/* Audio Title */}
            <p className={`text-base font-medium text-left text-gray-100 pl-2 absolute top-12 right-6 left-0 ${BG79.className}`}>
              {file.formalTitle.trim()}
            </p>
          
            {/* Play Button */}
            <div className="absolute right-4 bottom-4">
              <PlayButton file={file as SiteFile} />
            </div>

            {/* Ring Animation */}
            {isPlaying && (
              <div className="absolute inset-0 rounded-xl ring-4 ring-[#ae0e43] animate-pulse duration-300 ease-in-out pointer-events-none"></div>
            )}
          </div>
        )
      })}
    </div>
  )
}

export default CardPreview