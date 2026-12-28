import { withBase } from "blume/components/islands/base-path.ts";

import type { Mark } from "../../components/brand/drawings.ts";
import type { Finish } from "../../components/brand/steel.ts";

export const brandFile = (name: string): string =>
  withBase(`/brand/stainless-code/stainless-code-${name}`);

/** Small pictures of every logo in every finish. */
export const steelPicture = (name: string): string =>
  withBase(`/brand/steel/${name}.webp`);

export const MARKS: readonly { mark: Mark; name: string; meaning: string }[] = [
  {
    mark: "stainless",
    name: "Stainless Code",
    meaning: "A steel panel with four screws and a dial.",
  },
  {
    mark: "codemap",
    name: "Codemap",
    meaning: "A C made of files, with the one you asked for in the middle.",
  },
  {
    mark: "persist",
    name: "Persist",
    meaning: "A P with something safe inside.",
  },
  { mark: "layers", name: "Layers", meaning: "An L made of stacked layers." },
  {
    mark: "lossless",
    name: "Lossless",
    meaning: "Older messages get thinner. None of them disappear.",
  },
  { mark: "verdict", name: "Verdict", meaning: "A V that is half tick." },
];

export const FINISHES: readonly {
  finish: Finish;
  name: string;
  use: string;
}[] = [
  { finish: "engraved", name: "Engraved", use: "Cut into a steel plate" },
  { finish: "black", name: "Black steel", use: "For dark backgrounds" },
  { finish: "milled", name: "Milled", use: "Solid steel, one part stands out" },
  {
    finish: "tinted",
    name: "Colored steel",
    use: "The whole piece in one color",
  },
];
