import { getAllFiles } from "@/db/functions";
import PlayButton from "@/ui/PlayButton";
import SearchBar from "@/ui/SearchBar";
import Link from "next/link";

export const revalidate = 3600; // Revalidate every hour
export const dynamic = 'force-dynamic'; // Force dynamic rendering

export default async function Home() {
  let files;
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
        <SearchBar />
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

  return (
    <div className="min-h-screen p-8 pb-20 sm:p-20 font-[family-name:var(--font-geist-sans)] max-w-7xl mx-auto">
      <h2 className="text-lg font-semibold text-center mb-8 hidden">Azure Storage Files</h2>
      <SearchBar />
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-9">
        {sortedFiles.map((file: {name: string}, index: number) => (
          <Link href={`/file/${encodeURIComponent(file.name)}`} key={file.name}>
            <div className="flex flex-col items-center justify-center min-w-40 min-h-40 aspect-square bg-gray-200 dark:bg-gray-800 rounded-lg shadow-lg p-4 relative">
              <p className="text-xs text-center truncate w-full">{file.name.trim()}</p>
              <div className="absolute right-4 bottom-4">
                <div className="isolate">
                  <PlayButton file={file} />
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}