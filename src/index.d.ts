/**
 * pinecone-sdk TypeScript declarations
 */
export interface PineconeOptions {
  apiKey?: string;
  baseURL?: string;
  headers?: Record<string, string>;
}

export class Pinecone {
  constructor(options?: PineconeOptions);
  request(path: string, opts?: RequestInit): Promise<any>;
}

export default Pinecone;

export const meta: {
  name: string;
  category: string;
  homepage: string;
  docs_url: string;
  endpoints_count: number;
};
