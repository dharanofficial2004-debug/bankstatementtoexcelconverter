import { useCallback, useRef, useState } from "react";

// Worker message types (matching public/pdf-worker.js)
interface WorkerMessage {
  type: "EXTRACT_PDF";
  fileBuffer: ArrayBuffer;
  maxPages: number;
  maxChars: number;
  password?: string;
}

interface ProgressMessage {
  type: "DOWNLOAD_PROGRESS" | "PAGE_PROGRESS";
  page?: number;
  total?: number;
  percent?: number;
}

interface ChunkMessage {
  type: "TEXT_CHUNK";
  chunk: string;
  chunkIndex: number;
  totalChunks: number;
  pages: number;
}

interface ErrorMessage {
  type: "ERROR";
  error: string;
  code?: string;
}

interface CompleteMessage {
  type: "COMPLETE";
  totalText: string;
  totalPages: number;
  chunks: string[];
}

type WorkerResponse = ProgressMessage | ChunkMessage | ErrorMessage | CompleteMessage;

export interface ExtractionProgress {
  stage: "idle" | "extracting" | "complete" | "error";
  downloadPercent?: number;
  currentPage?: number;
  totalPages?: number;
  error?: string;
  errorCode?: string;
}

export interface ExtractionResult {
  chunks: string[];
  totalText: string;
  totalPages: number;
}

export interface UsePdfExtractorReturn {
  extract: (
    file: File,
    maxPages: number,
    maxChars: number,
    password?: string
  ) => Promise<ExtractionResult>;
  progress: ExtractionProgress;
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  cancel: () => void;
  onChunk?: (chunk: string, index: number, total: number) => void;
}

export function usePdfExtractor(
  onChunk?: (chunk: string, index: number, total: number) => void
): UsePdfExtractorReturn {
  const [progress, setProgress] = useState<ExtractionProgress>({ stage: "idle" });
  const workerRef = useRef<Worker | null>(null);
  const resolveRef = useRef<((result: ExtractionResult) => void) | null>(null);
  const rejectRef = useRef<((error: Error) => void) | null>(null);

  const cancel = useCallback(() => {
    if (workerRef.current) {
      workerRef.current.terminate();
      workerRef.current = null;
    }
    setProgress({ stage: "idle" });
    if (rejectRef.current) {
      rejectRef.current(new Error("Extraction cancelled"));
      rejectRef.current = null;
    }
  }, []);

  const extract = useCallback(
    async (
      file: File,
      maxPages: number,
      maxChars: number,
      password?: string
    ): Promise<ExtractionResult> => {
      // Clean up existing worker
      if (workerRef.current) {
        workerRef.current.terminate();
      }

      setProgress({ stage: "extracting", currentPage: 0, totalPages: maxPages });

      return new Promise<ExtractionResult>((resolve, reject) => {
        resolveRef.current = resolve;
        rejectRef.current = reject;

        // Create worker from public directory (not bundled by webpack)
        const worker = new Worker('/pdf-worker.js');
        workerRef.current = worker;

        const chunks: string[] = [];
        let totalText = "";
        let totalPages = 0;

        worker.onmessage = (e: MessageEvent<WorkerResponse>) => {
          const msg = e.data;

          switch (msg.type) {
            case "DOWNLOAD_PROGRESS": {
              const progress = msg as ProgressMessage;
              setProgress((prev) => ({
                ...prev,
                downloadPercent: progress.percent,
              }));
              break;
            }

            case "PAGE_PROGRESS": {
              const progress = msg as ProgressMessage;
              setProgress((prev) => ({
                ...prev,
                currentPage: progress.page,
                totalPages: progress.total,
              }));
              break;
            }

            case "TEXT_CHUNK": {
              const chunk = msg as ChunkMessage;
              chunks.push(chunk.chunk);
              totalPages = chunk.pages;

              // Call onChunk callback if provided
              if (onChunk) {
                onChunk(chunk.chunk, chunk.chunkIndex, chunk.totalChunks);
              }
              break;
            }

            case "COMPLETE": {
              const complete = msg as CompleteMessage;
              totalText = complete.totalText;
              totalPages = complete.totalPages;

              setProgress({ stage: "complete" });
              worker.terminate();
              workerRef.current = null;

              resolve({
                chunks: complete.chunks,
                totalText,
                totalPages,
              });
              break;
            }

            case "ERROR": {
              const error = msg as ErrorMessage;
              setProgress({
                stage: "error",
                error: error.error,
                errorCode: error.code,
              });
              worker.terminate();
              workerRef.current = null;

              reject(new Error(error.error));
              break;
            }
          }
        };

        worker.onerror = (err) => {
          console.error("[usePdfExtractor] Worker error:", err);
          setProgress({
            stage: "error",
            error: "Worker crashed",
          });
          worker.terminate();
          workerRef.current = null;
          reject(new Error("Worker crashed"));
        };

        // Send file to worker
        file.arrayBuffer().then((buffer) => {
          const message: WorkerMessage = {
            type: "EXTRACT_PDF",
            fileBuffer: buffer,
            maxPages,
            maxChars,
            password,
          };
          worker.postMessage(message);
        });
      });
    },
    [onChunk]
  );

  return { extract, progress, cancel };
}
