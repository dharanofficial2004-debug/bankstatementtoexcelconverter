export interface WorkerMessage {
  type: "EXTRACT_PDF";
  fileBuffer: ArrayBuffer;
  maxPages: number;
  maxChars: number;
  password?: string;
}

export interface ProgressMessage {
  type: "DOWNLOAD_PROGRESS" | "PAGE_PROGRESS";
  page?: number;
  total?: number;
  percent?: number;
}

export interface ChunkMessage {
  type: "TEXT_CHUNK";
  chunk: string;
  chunkIndex: number;
  totalChunks: number;
  pages: number;
}

export interface ErrorMessage {
  type: "ERROR";
  error: string;
  code?: string;
}

export interface CompleteMessage {
  type: "COMPLETE";
  totalText: string;
  totalPages: number;
  chunks: string[];
}

export type WorkerResponse = ProgressMessage | ChunkMessage | ErrorMessage | CompleteMessage;
