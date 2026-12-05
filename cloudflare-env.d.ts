declare namespace Cloudflare {
  interface Env {
    DB?: D1Database;
    GSC_SERVICE_ACCOUNT_JSON?: string;
    GSC_PROPERTY?: string;
    OPENAI_API_KEY?: string;
    GEO_OPENAI_ENABLED?: string;
    GEO_OPENAI_MODEL?: string;
    BUCKET?: R2Bucket;
  }
}
