import { NextResponse } from "next/server";
import { blobServiceClient } from "@/lib/providers/azure/server-client";
import { BlobItem } from "@azure/storage-blob";
export const dynamic = 'force-dynamic'

// Load environment variables
const AZURE_STORAGE_ACCOUNT = process.env.AZURE_STORAGE_ACCOUNT || "";
const AZURE_STORAGE_CONTAINER = process.env.AZURE_STORAGE_CONTAINER || "";
const AZURE_STORAGE_SAS_TOKEN = process.env.AZURE_STORAGE_SAS_TOKEN || ""; // Use SAS token or Shared Key

export async function GET() {
  try {
    if (!AZURE_STORAGE_ACCOUNT || !AZURE_STORAGE_CONTAINER || !AZURE_STORAGE_SAS_TOKEN) {
      return NextResponse.json({ error: "Missing Azure Storage credentials" }, { status: 500 });
    }

    // Get container client
    const containerClient = blobServiceClient.getContainerClient(AZURE_STORAGE_CONTAINER);
    const blobsList: BlobItem[] = [];
    for await (const blob of containerClient.listBlobsFlat()) {
      blobsList.push(blob);
    }

    // for await (const blob of containerClient.listBlobsFlat()) {
    //   console.log(blob.metadata);
    // }
    return NextResponse.json({ files: blobsList }, { status: 200 });
  } catch (error) {
    console.error("Error fetching Azure Storage blobs:", error);
    return NextResponse.json({ error: "Failed to fetch blobs" }, { status: 500 });
  }
}
