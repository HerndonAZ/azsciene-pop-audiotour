import { getAllFiles } from "@/db/functions";
import PlayButton from "@/ui/PlayButton";
import SearchBar from "@/ui/SearchBar";
import Link from "next/link";
import { FaPlay } from "react-icons/fa";

export default async function Home() {
  const files = await getAllFiles();

    // Sort files numerically based on the leading number in the filename
    files.sort((a: any, b: any) => {
      const numA = parseInt(a.name.match(/^\d+/)?.[0] || "0", 10);
      const numB = parseInt(b.name.match(/^\d+/)?.[0] || "0", 10);
      return numA - numB;
    });

  return (
    <div className="min-h-screen p-8 pb-20 sm:p-20 font-[family-name:var(--font-geist-sans)] max-w-7xl mx-auto">
      <h2 className="text-lg font-semibold text-center mb-8 hidden">Azure Storage Files</h2>
      <SearchBar/>
      {!files ? (
        <p className="text-center">Loading files...</p>
      ) : files.length > 0 ? (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-9">
          {files.map((file: any, index: number) => (
            <Link href={`/file/${file.name}`} key={index}>
            <div
         
              key={index}
              className="flex flex-col items-center justify-center min-w-40 min-h-40 aspect-square bg-gray-200 dark:bg-gray-800 rounded-lg shadow-lg p-4 relative"
            >
              <p className="text-xs text-center truncate w-full">{file.name.trim()}</p>
              <div className=" absolute right-4 bottom-4">
           
             <div className="isolate">
              <PlayButton file={file}/> </div>
              </div>
            </div>
            </Link>
          ))}
        </div>
      ) : (
        <p className="text-center">No files found.</p>
      )}
    </div>
  );
}
