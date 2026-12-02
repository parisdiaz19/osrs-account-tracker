export type ModelResult =
  | { status: "found"; data: ArrayBuffer }
  | { status: "missing" }
  | { status: "unavailable" };
