import type { DemoContent } from "./types";
import content from "../../data/content.json";

export function getContent(): DemoContent {
  return content as DemoContent;
}
