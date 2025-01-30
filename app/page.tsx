import { getAllFiles } from "@/db/functions";
import { BG79 } from "@/styles/fonts";
import PlayButton from "@/ui/PlayButton";
import SearchBar from "@/ui/SearchBar";
import Image from "next/image";

export const revalidate = 3600; // Revalidate every hour
export const dynamic = 'force-dynamic'; // Force dynamic rendering

export default async function Home() {
  let files: {name: string, length: number}[] = [];
  try {
    files = await getAllFiles();
  } catch (error) {
    console.error('Error fetching files:', error);
    return (
      <div className="min-h-screen p-8 pb-20 sm:p-20 font-[family-name:var(--font-geist-sans)] max-w-7xl mx-auto">
        <p className="text-center">Error loading files</p>
      </div>
    );
  }

  if (!files || files.length === 0) {
    return (
      <div className="min-h-screen p-8 pb-20 sm:p-20 font-[family-name:var(--font-geist-sans)] max-w-7xl mx-auto">
        <p className="text-center">No files found</p>
      </div>
    );
  }

  // Sort files numerically based on the leading number in the filename
  const sortedFiles = [...files].sort((a: {name: string}, b: {name: string}) => {
    const numA = parseInt(a.name.match(/^\d+/)?.[0] || "0", 10);
    const numB = parseInt(b.name.match(/^\d+/)?.[0] || "0", 10);
    return numA - numB;
  });
//console.log(sortedFiles[0])
  return (
    <div className="min-h-screen p-8 pb-20 sm:p-20 font-[family-name:var(--font-geist-sans)] max-w-7xl mx-auto">
      <Image
      className="mx-auto"
      width={300}
      height={100}
      src={'/poderdelvenono-logo.png'}
      alt="poderdelvenono-logo.png"
      />
            <h2 className={`text-xl text-white font-semibold text-center uppercase my-8 ${BG79.className}`}>Audioguías</h2>

      <div className="py-8">
      <SearchBar files={files}/>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-9 place-items-center">
        {sortedFiles.map((file: {name: string}, index: number) => (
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
            {file.name.trim()}
          </p>
        
          {/* Play Button */}
          <div className="absolute right-4 bottom-4">
            <PlayButton file={file} />
          </div>
        </div>
        
          // </Link>
        ))}
      </div>
    </div>
  );
}