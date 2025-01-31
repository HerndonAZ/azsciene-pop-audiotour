import { BG35, BG79 } from "@/styles/fonts";
import PlayButton from "@/ui/PlayButton";
import SearchBar from "@/ui/SearchBar";
import Image from "next/image";
import filebase from "@/lib/file-base.json";
import CardPreview from "@/ui/CardPreview/CardPreview";
import { useSearchStore } from "@/ui/SearchBar/store";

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

      <CardPreview files={files} />
    
    </div>
  );
}