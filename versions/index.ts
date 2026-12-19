import type { Version } from "./types";
import { v1 } from "./v1";

/** Newest first. The first entry is what visitors see when the page opens. */
export const VERSIONS: Version[] = [v1];
