import type { Version } from "./types";
import { v1 } from "./v1";
import { v2 } from "./v2";

/** Newest first. The first entry is what visitors see when the page opens. */
export const VERSIONS: Version[] = [v2, v1];
