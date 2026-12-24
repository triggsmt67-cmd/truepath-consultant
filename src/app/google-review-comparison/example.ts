import type { Options, Query, Row } from "@/lib/review-comparison";

export const exampleQuery: Query = {
  name: "Juniper Plumbing",
  town: "Missoula, MT",
  service: "Water heater",
};
function shop(
  name: string,
  total: number,
  rating: number,
  days: number[],
  written: number,
  mentions: number,
  replies: number,
  topics: number[],
): Row {
  return {
    id: name,
    name,
    domain: "",
    category: "Plumber",
    total,
    rating,
    sample: {
      size: days.length,
      days,
      written,
      mentions,
      matches: ["water heater"],
      latestMention: null,
      replies,
      topics,
      incomplete: true,
    },
  };
}
const data = [
  shop(
    "Juniper Plumbing",
    84,
    4.9,
    [3, 7, 16, 19, 22, 26, 34, 47, 61, 69, 77, 81, 86, 94, 110, 118, 130, 154, 160, 191],
    18,
    6,
    15,
    [11, 9, 5, 3],
  ),
  shop(
    "Basin Pipeworks",
    218,
    4.7,
    [19, 51, 62, 104, 109, 128, 142, 170, 190, 200, 210, 235, 258, 276, 297, 308, 356, 389, 402, 420],
    17,
    2,
    6,
    [6, 7, 3, 2],
  ),
  shop(
    "Alder Creek Plumbing",
    127,
    4.8,
    [2, 6, 21, 28, 33, 42, 44, 52, 56, 80, 95, 116, 132, 134, 178, 186, 199, 215, 230, 251],
    19,
    3,
    13,
    [7, 12, 8, 2],
  ),
  shop(
    "Copper Bend Services",
    62,
    4.6,
    [39, 64, 72, 96, 104, 112, 124, 152, 165, 193, 270, 280, 300, 330, 360, 420, 480, 510, 550, 590],
    15,
    1,
    11,
    [9, 5, 4, 1],
  ),
  shop(
    "Larch Hill Plumbing",
    46,
    4.9,
    [4, 12, 20, 21, 23, 30, 32, 49, 60, 62, 63, 65, 72, 78, 95, 100, 121, 124, 130, 134],
    20,
    8,
    16,
    [7, 6, 4, 4],
  ),
];
export const exampleOptions: Options = { token: "example", matches: data.slice(0, 1), peers: data.slice(1) };
export const exampleRows = data;
