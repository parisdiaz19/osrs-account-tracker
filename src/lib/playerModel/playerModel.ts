import "server-only";
import { MAX_BYTES, MODEL_URL } from "./constants";
import { ModelResult } from "./playerModel.types";

export const isGlb = (data: ArrayBuffer): boolean => {
  if (data.byteLength < 4) return false;

  const firstFour = new Uint8Array(data, 0, 4);
  const text = new TextDecoder().decode(firstFour);

  const isValid = text === "glTF";

  return isValid;
};

export const getPlayerModel = async (name: string): Promise<ModelResult> => {
  try {
    const res = await fetch(`${MODEL_URL}/${encodeURIComponent(name)}`, {
      next: { revalidate: 60 },
      signal: AbortSignal.timeout(5000),
    });

    if (res.status === 404) return { status: "missing" };
    if (!res.ok) return { status: "unavailable" };

    const data = await res.arrayBuffer();

    if (data.byteLength > MAX_BYTES || !isGlb(data)) {
      return { status: "unavailable" };
    }
    return { status: "found", data };
  } catch (error) {
    if (error instanceof Error) {
      if (error.name === "TimeoutError") {
        console.error("Request timed out after 5 seconds");
      } else {
        console.error("Fetch failed:", error.message);
      }
    } else {
      console.error("An unexpected error occurred:", error);
    }

    return { status: "unavailable" };
  }
};
