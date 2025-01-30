import { BlobServiceClient } from "@azure/storage-blob";
const AZURE_STORAGE_ACCOUNT = process.env.AZURE_STORAGE_ACCOUNT || "";
//const AZURE_STORAGE_CONTAINER = process.env.AZURE_STORAGE_CONTAINER || "";
const AZURE_STORAGE_SAS_TOKEN = process.env.AZURE_STORAGE_SAS_TOKEN || ""; // Use SAS token or Shared Key

export const blobServiceClient = new BlobServiceClient(
      `https://${AZURE_STORAGE_ACCOUNT}.blob.core.windows.net?${AZURE_STORAGE_SAS_TOKEN}`
    );