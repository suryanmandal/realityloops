export type TrackingState = "idle" | "searching" | "tracked" | "lost";
export type TryOnErrorEvent = { code: string; message: string; recoverable: boolean };
export interface TryOnInstance {
  initialize(): Promise<void>;
  setModel(modelId: string): Promise<void>;
  startCamera(): Promise<void>;
  stopCamera(): Promise<void>;
  capture(): Promise<Blob>;
  dispose(): Promise<void>;
  on(event: "tracking", handler: (detail: { state: TrackingState }) => void): () => void;
  on(event: "error", handler: (detail: TryOnErrorEvent) => void): () => void;
}
export function createTryOn(options: {
  container: HTMLElement;
  modelId: string;
  trackerBaseUrl: string;
  allowDevelopmentAssets: true;
  requestCamera?(context: { signal: AbortSignal }): Promise<MediaStream>;
  resolveModel(modelId: string, context: { signal: AbortSignal }): Promise<{
    kind: "local-development";
    modelId: string;
    bytes: Uint8Array;
    sha256: string;
    byteLength: number;
    adapter: "studio-v1";
  }>;
}): TryOnInstance;
