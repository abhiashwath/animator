//# sourceMappingURL=examples.mjs.map
import { List$Empty$const as $List$Empty$const, prepend as listPrepend } from "./gleam.mjs";

export const all = /* @__PURE__ */ listPrepend(
  [
    "fan",
    "fn draw(shape_slider: Int) -> List(Path) {\n  fan(30, Point(-200, -200))\n}\n\nfn fan(n: Int, start: Point) -> List(Path) {\n  case n > 0 {\n    True -> [Path(Line(start, Point(n * 10, 200)), 0, 30, 3), ..fan(n - 1, start)]\n    False -> []\n  }\n}\n",
  ],
  listPrepend(
    [
      "square_spiral",
      "fn draw(shape_slider: Int) -> List(Path) {\n  let turns = 20 + shape_slider / 4\n  spiral(Point(0, 0), Point(1, 0), 0, turns)\n}\n\nfn spiral(p: Point, d: Point, i: Int, n: Int) -> List(Path) {\n  case i == n {\n    True -> []\n    False -> {\n      let len = { i / 2 + 1 } * 24\n      let q = Point(p.x + d.x * len, p.y + d.y * len)\n      [\n        Path(Line(p, q), i * 3, i * 3 + 3, 3),\n        ..spiral(q, Point(0 - d.y, d.x), i + 1, n)\n      ]\n    }\n  }\n}\n",
    ],
    listPrepend(
      [
        "string_art",
        "fn draw(shape_slider: Int) -> List(Path) {\n  let n = 8 + shape_slider / 10\n  list.flatten([\n    quadrant(1, 1, n, 0),\n    quadrant(-1, 1, n, n + 1),\n    quadrant(-1, -1, n, { n + 1 } * 2),\n    quadrant(1, -1, n, { n + 1 } * 3),\n  ])\n}\n\nfn quadrant(sx: Int, sy: Int, n: Int, base: Int) -> List(Path) {\n  strings(0, sx, sy, n, base)\n}\n\nfn strings(i: Int, sx: Int, sy: Int, n: Int, base: Int) -> List(Path) {\n  case i > n {\n    True -> []\n    False -> {\n      let a = Point(sx * 420 * i / n, 0)\n      let b = Point(0, sy * 420 * { n - i } / n)\n      let t = { base + i } * 2\n      [Path(Line(a, b), t, t + 8, 2), ..strings(i + 1, sx, sy, n, base)]\n    }\n  }\n}\n",
      ],
      listPrepend(
        [
          "tree",
          "fn draw(shape_slider: Int) -> List(Path) {\n  let depth = 4 + shape_slider / 20\n  branch(Point(0, 420), Point(0, -220), 0, depth)\n}\n\nfn branch(p: Point, d: Point, level: Int, depth: Int) -> List(Path) {\n  case level == depth {\n    True -> []\n    False -> {\n      let q = Point(p.x + d.x, p.y + d.y)\n      let left = Point({ d.x - d.y } / 2, { d.y + d.x } / 2)\n      let right = Point({ d.x + d.y } / 2, { d.y - d.x } / 2)\n      [\n        Path(Line(p, q), level * 4, level * 4 + 4, depth - level),\n        ..list.append(\n          branch(q, left, level + 1, depth),\n          branch(q, right, level + 1, depth),\n        )\n      ]\n    }\n  }\n}\n",
        ],
        listPrepend(
          [
            "melody",
            "// Sound Painter: each line plays the note at its height. note(d) is the\n// height of scale degree d, so this spells out a tune. The shape slider\n// transposes it up the scale.\nfn draw(shape_slider: Int) -> List(Path) {\n  let tune = [\n    [0, 1], [0, 1], [4, 1], [4, 1], [5, 1], [5, 1], [4, 2],\n    [3, 1], [3, 1], [2, 1], [2, 1], [1, 1], [1, 1], [0, 2],\n  ]\n  play(tune, shape_slider / 15, 0)\n}\n\n// Each [degree, beats] pair becomes a line beats * 52 wide, drawn over\n// beats * 4 tenths of a second, so it sounds for that long.\nfn play(notes: List(List(Int)), shift: Int, beat: Int) -> List(Path) {\n  case notes {\n    [] -> []\n    [[degree, beats], ..rest] -> {\n      let y = note(degree + shift)\n      let x = -420 + beat * 52\n      [\n        Path(Line(Point(x, y), Point(x + beats * 52 - 12, y)), beat * 4, { beat + beats } * 4, 6),\n        ..play(rest, shift, beat + beats)\n      ]\n    }\n    _ -> []\n  }\n}\n",
          ],
          listPrepend(
            [
              "harp",
              "// Sound Painter: a harp whose strings climb the scale. Watch it tune up,\n// then drag across the strings to strum it. The shape slider adds strings.\nfn draw(shape_slider: Int) -> List(Path) {\n  let n = 4 + shape_slider / 15\n  strings(0 - n, n)\n}\n\nfn strings(i: Int, n: Int) -> List(Path) {\n  case i > n {\n    True -> []\n    False -> {\n      let x = i * 420 / n\n      let y = note(i)\n      [\n        Path(Line(Point(x, y - 90), Point(x, y + 90)), { i + n } * 2, { i + n } * 2 + 2, 3),\n        ..strings(i + 1, n)\n      ]\n    }\n  }\n}\n",
            ],
            listPrepend(
              [
                "piano",
                "// Sound Painter: an upright piano. Each key is a thick bar at the height\n// of its note, low keys at the bottom. It plays a glissando as it appears;\n// then click a key to play it, or drag up and down across the keys. The\n// longer keys mark each octave's root. The shape slider adds keys.\nfn draw(shape_slider: Int) -> List(Path) {\n  let reach = 7 + shape_slider / 25\n  keys(0 - reach, reach, 0)\n}\n\nfn keys(degree: Int, top: Int, i: Int) -> List(Path) {\n  case degree > top {\n    True -> []\n    False -> {\n      let y = note(degree)\n      let left = case degree % 7 == 0 {\n        True -> -380\n        False -> -320\n      }\n      [\n        Path(Line(Point(left, y), Point(320, y)), i * 2, i * 2 + 2, 30),\n        ..keys(degree + 1, top, i + 1)\n      ]\n    }\n  }\n}\n",
              ],
              listPrepend(
                [
                  "mendelssohn",
                  "// music: key=E scale=minor sound=sawtooth\n//\n// Sound Painter: the opening of Mendelssohn's Violin Concerto in E minor,\n// Op. 64: the first 5 seconds of the violin's melody. The music line above\n// sets the key to E and the scale to minor when this drawing opens.\n//\n// The orchestra's pulsing E-minor eighth notes are the thin lines along the\n// bottom; the violin's melody is the thick line above. note(0) is E4, so the melody (degrees 4 to 12) sits an octave\n// below the real violin part to fit on the canvas. Each beat is 4 tenths of\n// a second (150 beats per minute), and x is time, left to right.\nfn draw(shape_slider: Int) -> List(Path) {\n  // [scale degree, beats] for each violin note.\n  let violin = [[4, 3], [5, 1], [4, 2], [7, 2], [9, 2], [11, 3]]\n  // The orchestra: E, G, B, G in eighth notes, under all 13 beats.\n  list.append(pulse(0, 26), melody(violin, 0))\n}\n\n// The x position for a time in tenths of a second.\nfn x_at(t: Int) -> Int {\n  -440 + t * 16\n}\n\n// Accompaniment eighth notes i up to n, each 2 tenths long, low and thin.\nfn pulse(i: Int, n: Int) -> List(Path) {\n  case i >= n {\n    True -> []\n    False -> {\n      let degree = case i % 4 {\n        0 -> -7\n        1 -> -5\n        2 -> -3\n        _ -> -5\n      }\n      let t = i * 2\n      let y = note(degree)\n      [\n        Path(Line(Point(x_at(t), y), Point(x_at(t) + 16, y)), t, t + 2, 2),\n        ..pulse(i + 1, n)\n      ]\n    }\n  }\n}\n\n// The violin line, starting at the given beat.\nfn melody(notes: List(List(Int)), beat: Int) -> List(Path) {\n  case notes {\n    [] -> []\n    [[degree, beats], ..rest] -> {\n      let start = beat * 4\n      let end = { beat + beats } * 4\n      let y = note(degree)\n      [\n        Path(Line(Point(x_at(start), y), Point(x_at(end) - 6, y)), start, end, 8),\n        ..melody(rest, beat + beats)\n      ]\n    }\n    _ -> []\n  }\n}\n",
                ],
                $List$Empty$const,
              ),
            ),
          ),
        ),
      ),
    ),
  ),
);
