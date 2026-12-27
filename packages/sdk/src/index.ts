export type { Run, RunEvent } from "@ccplus/protocol";

export class SdkClient {
  constructor(private readonly baseUrl: string) {}

  async health(): Promise<{ status: string }> {
    const response = await fetch(`${this.baseUrl}/health`);

    if (!response.ok) {
      throw new Error(`Health check failed: ${response.status}`);
    }

    return response.json();
  }
}
