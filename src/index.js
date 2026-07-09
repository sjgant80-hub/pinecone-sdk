/**
 * pinecone-sdk · sovereign wrapper for Pinecone
 * Vector DB
 *
 * Auto-generated from target docs · 2026-07-09
 * generic HTTP client
 *
 * Docs (upstream): https://docs.pinecone.io/reference/api/introduction
 * Homepage: https://pinecone.io
 */

export class Pinecone {
  constructor({ apiKey, baseURL = 'https://pinecone.io', headers = {} } = {}) {
    this.apiKey = apiKey;
    this.baseURL = baseURL;
    this.headers = {
      
      
      ...headers
    };
  }

  /** Not yet implemented — this API's OpenAPI spec was not machine-parseable. Use fetch() directly against https://docs.pinecone.io/reference/api/introduction. */
  async request(path, opts = {}) {
    const res = await fetch(this.baseURL + path, { ...opts, headers: { ...this.headers, ...opts.headers } });
    if (!res.ok) throw new Error('pinecone ' + res.status);
    return res.json();
  }
}

export default Pinecone;

// Metadata
export const meta = {
  "name": "Pinecone",
  "category": "Vector DB",
  "homepage": "https://pinecone.io",
  "docs_url": "https://docs.pinecone.io/reference/api/introduction",
  "endpoints_count": 0
};
