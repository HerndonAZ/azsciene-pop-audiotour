import { getAllFiles } from "@/db/functions";
import { BG35, BG79 } from "@/styles/fonts";
import PlayButton from "@/ui/PlayButton";
import SearchBar from "@/ui/SearchBar";
import Image from "next/image";
import filebase from "@/lib/file-base.json";

export const revalidate = 3600; // Revalidate every hour
export const dynamic = 'force-dynamic'; // Force dynamic rendering
export interface SiteFile {
  id?: number;
  name?: string;
  rawTitle?: string;
  formalTitle?: string;
  slug?: string;
  length?: number | null;
  index?: number;
}

export interface Files extends Array<SiteFile> {}
export default async function Home() {
 // console.log(filebase, "FILEBASE")
  let files: Files = [];
  try {
    files = filebase
  } catch (error) {
    console.error('Error fetching files:', error);
    return (
      <div className="min-h-screen p-8 pb-20 sm:p-20 font-[family-name:var(--font-geist-sans)] max-w-7xl mx-auto">
        <p className="text-center">Error loading files</p>
      </div>
    );
  }

  if (!files) {
    return (
      <div className="min-h-screen p-8 pb-20 sm:p-20 font-[family-name:var(--font-geist-sans)] max-w-7xl mx-auto">
        <p className="text-center">No files found</p>
      </div>
    );
  }

  // // Sort files numerically based on the leading number in the filename
  // const sortedFiles = [...files].sort((a: {name: string}, b: {name: string}) => {
  //   const numA = parseInt(a.name.match(/^\d+/)?.[0] || "0", 10);
  //   const numB = parseInt(b.name.match(/^\d+/)?.[0] || "0", 10);
  //   return numA - numB;
  // });
  return (
    <div className="min-h-screen p-8 pb-20 sm:p-20 font-[family-name:var(--font-geist-sans)] max-w-7xl mx-auto">
      <Image
      className="mx-auto"
      width={300}
      height={100}
      src={'/poderdelvenono-logo.png'}
      alt="poderdelvenono-logo.png"
      />
            <h2 className={`text-xl text-white font-bold text-center uppercase my-8 ${BG79.className}`}>Audioguías</h2>
<p className={`text-gray-200 max-w-5xl mx-auto text-center text-lg mb-8 font-light ${BG35.className} `}>
  {`  Brujas malvadas, cónyuges conspiradores, gobernantes asesinos que se deshacen de sus rivales. El veneno ha capturado nuestra imaginación por años, pero en el mundo natural, tiene otra cara. Innumerables organismos utilizan el veneno en la lucha por sobrevivir y reproducirse. Además, investigaciones revelan que el veneno también puede ser un ingrediente clave en la curación. 
  `}
</p>
      <div className="py-8">
      <SearchBar files={files}/>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-9 place-items-center">
        {files.map((file: SiteFile, index) => {

         // console.log(file.rawTitle, "FILE")
          return (
          // <Link href={`/file/${encodeURIComponent(file.name)}`}
          //  key={file.name}>
          <div
          key={index}
          className="flex flex-col items-center justify-between max-w-1/2  aspect-square w-full bg-gray-950 rounded-xl shadow-xl p-4 relative border border-gray-800"
        >
          {/* Decorative Header */}
          <div className="absolute top-3 left-3 text-base text-[#e7f1cd] uppercase tracking-wider">
           El Poder Del Veneno
          </div>
        
          {/* Audio Title */}
          <p className={`text-xl font-medium text-left text-gray-100 pl-2  absolute top-12 right-6 left-0 ${BG79.className}`}>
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
    </div>
  );
}