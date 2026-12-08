const TRANSFORMERS_CDN = 'https://cdn.jsdelivr.net/npm/@huggingface/transformers@4.3.2';
const MODEL_ID = 'onnx-community/Qwen2.5-0.5B-Instruct';

export type WorkerRequest =
  | { type: 'load' }
  | {
      type: 'generate';
      id: string;
      messages: Array<{ role: 'system' | 'user' | 'assistant'; content: string }>;
    };

export type WorkerResponse =
  | {
      type: 'progress';
      status: string;
      file?: string;
      progress?: number;
      loaded?: number;
      total?: number;
    }
  | { type: 'ready'; device: 'webgpu' | 'wasm' }
  | { type: 'token'; id: string; token: string }
  | { type: 'done'; id: string; fullText: string }
  | { type: 'error'; id?: string; message: string };

// eslint-disable-next-line @typescript-eslint/no-explicit-any
let transformersModule: any = null;
// eslint-disable-next-line @typescript-eslint/no-explicit-any
let generator: any = null;
let activeDevice: 'webgpu' | 'wasm' = 'wasm';
let isLoading = false;

async function getTransformers() {
  if (!transformersModule) {
    transformersModule = await import(/* @vite-ignore */ TRANSFORMERS_CDN);
    // Always fetch models from Hugging Face Hub and cache them in the browser Cache API.
    transformersModule.env.allowLocalModels = false;
  }
  return transformersModule;
}

async function detectWebGPU(): Promise<boolean> {
  try {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const nav = self.navigator as any;
    if (!nav || !nav.gpu) return false;
    const adapter = await nav.gpu.requestAdapter();
    return Boolean(adapter);
  } catch {
    return false;
  }
}

async function ensureModelLoaded() {
  if (generator) {
    self.postMessage({ type: 'ready', device: activeDevice } satisfies WorkerResponse);
    return;
  }
  if (isLoading) return;
  isLoading = true;

  try {
    const { pipeline } = await getTransformers();
    const hasWebGPU = await detectWebGPU();
    activeDevice = hasWebGPU ? 'webgpu' : 'wasm';

    // Track per-file progress so we can emit a smooth overall percentage
    const fileProgress = new Map<string, { loaded: number; total: number }>();

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const onProgress = (info: any) => {
      if (info?.status === 'progress' && info?.file) {
        fileProgress.set(info.file, {
          loaded: info.loaded ?? 0,
          total: info.total ?? 0,
        });

        let totalLoaded = 0;
        let totalSize = 0;
        fileProgress.forEach((v) => {
          totalLoaded += v.loaded;
          totalSize += v.total;
        });

        const overallPct =
          totalSize > 0
            ? Math.min(99, Math.round((totalLoaded / totalSize) * 100))
            : info.progress ?? 0;

        self.postMessage({
          type: 'progress',
          status: info.status,
          file: info.file,
          progress: overallPct,
          loaded: totalLoaded,
          total: totalSize,
        } satisfies WorkerResponse);
      } else if (info?.status) {
        self.postMessage({
          type: 'progress',
          status: info.status,
          file: info.file,
        } satisfies WorkerResponse);
      }
    };

    try {
      generator = await pipeline('text-generation', MODEL_ID, {
        dtype: 'q4',
        device: activeDevice,
        progress_callback: onProgress,
      });
    } catch (webgpuErr) {
      // If WebGPU fails on a particular driver/device, gracefully fall back to WASM
      if (activeDevice === 'webgpu') {
        activeDevice = 'wasm';
        generator = await pipeline('text-generation', MODEL_ID, {
          dtype: 'q4',
          device: 'wasm',
          progress_callback: onProgress,
        });
      } else {
        throw webgpuErr;
      }
    }

    self.postMessage({ type: 'ready', device: activeDevice } satisfies WorkerResponse);
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Failed to initialize local LLM.';
    self.postMessage({ type: 'error', message } satisfies WorkerResponse);
  } finally {
    isLoading = false;
  }
}

async function handleGenerate(
  id: string,
  messages: Array<{ role: 'system' | 'user' | 'assistant'; content: string }>
) {
  try {
    if (!generator) {
      await ensureModelLoaded();
    }
    if (!generator) {
      throw new Error('Model failed to load.');
    }

    const { TextStreamer } = await getTransformers();
    let streamedText = '';
    const streamer = new TextStreamer(generator.tokenizer, {
      skip_prompt: true,
      skip_special_tokens: true,
      callback_function: (token: string) => {
        streamedText += token;
        self.postMessage({ type: 'token', id, token } satisfies WorkerResponse);
      },
    });

    await generator(messages, {
      max_new_tokens: 260,
      temperature: 0.25,
      top_p: 0.9,
      do_sample: true,
      repetition_penalty: 1.12,
      streamer,
    });

    self.postMessage({
      type: 'done',
      id,
      fullText: streamedText.trim(),
    } satisfies WorkerResponse);
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Failed to generate response.';
    self.postMessage({ type: 'error', id, message } satisfies WorkerResponse);
  }
}

self.addEventListener('message', (event: MessageEvent<WorkerRequest>) => {
  const data = event.data;
  if (data.type === 'load') {
    void ensureModelLoaded();
  } else if (data.type === 'generate') {
    void handleGenerate(data.id, data.messages);
  }
});
