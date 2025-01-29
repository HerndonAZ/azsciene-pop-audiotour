const baseURL = process.env.BASE_URL || process.env.NEXT_PUBLIC_BASE_URL;

export async function getAllFiles() {
    const data = await fetch(baseURL +"/api/files");
    const { files } = await data.json();
    return files;
}