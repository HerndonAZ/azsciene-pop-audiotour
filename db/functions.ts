const baseURL = process.env.BASE_URL || process.env.NEXT_PUBLIC_BASE_URL;

export async function getAllFiles() {
    if (!baseURL) {
        throw new Error('BASE_URL is not defined');
    }
    try {
        const data = await fetch(baseURL + "/api/files");
        if (!data.ok) {
            throw new Error(`HTTP error! status: ${data.status}`);
        }
        const { files } = await data.json();
        return files;
    } catch (error) {
        console.error('Error fetching files:', error);
        throw error;
    }
}