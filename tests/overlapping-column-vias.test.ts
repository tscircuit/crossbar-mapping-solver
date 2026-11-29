import { expect, test } from "bun:test"
import { planCrossbarMapping } from "../lib/plan-crossbar-mapping"

test("rejects vertically overlapping vias in the same crossbar column", () => {
  expect(() =>
    planCrossbarMapping({
      columns: [
        { x: 0, vias: [{ y: -2, diameter: 0.8, netId: "UNUSED_0" }] },
        {
          x: 4,
          vias: [
            { y: -2, diameter: 0.8, netId: "N1" },
            { y: -2, diameter: 0.8, netId: "N2" },
          ],
        },
        { x: 8, vias: [{ y: -2, diameter: 0.8, netId: "UNUSED_2" }] },
      ],
      fanoutPoints: [
        { x: 1, y: 2, netId: "N1" },
        { x: 7, y: 2, netId: "N2" },
      ],
    }),
  ).toThrow(/overlap vertically/)
})
