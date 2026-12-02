//# sourceMappingURL=music.mjs.map
import * as $list from "../gleam_stdlib/gleam/list.mjs";
import * as $option from "../gleam_stdlib/gleam/option.mjs";
import * as $result from "../gleam_stdlib/gleam/result.mjs";
import * as $string from "../gleam_stdlib/gleam/string.mjs";
import {
  Ok,
  Error,
  toList,
  List$Empty$const as $List$Empty$const,
  prepend as listPrepend,
  CustomType as $CustomType,
} from "./gleam.mjs";
import {
  setKey as set_key,
  setScale as set_scale,
  setInstrument as set_instrument,
  setMuted as set_muted,
} from "./sound.mjs";

export { set_instrument, set_key, set_muted, set_scale };

export class Settings extends $CustomType {
  constructor(key, scale, instrument) {
    super();
    this.key = key;
    this.scale = scale;
    this.instrument = instrument;
  }
}
export const Settings$Settings = (key, scale, instrument) =>
  new Settings(key, scale, instrument);
export const Settings$isSettings = (value) => value instanceof Settings;
export const Settings$Settings$key = (value) => value.key;
export const Settings$Settings$0 = (value) => value.key;
export const Settings$Settings$scale = (value) => value.scale;
export const Settings$Settings$1 = (value) => value.scale;
export const Settings$Settings$instrument = (value) => value.instrument;
export const Settings$Settings$2 = (value) => value.instrument;

/**
 * The sounds a path can make as it's drawn. Strummed lines always pluck.
 */
export const instruments = /* @__PURE__ */ listPrepend(
  "triangle",
  listPrepend(
    "sine",
    listPrepend(
      "square",
      listPrepend("sawtooth", listPrepend("pluck", $List$Empty$const)),
    ),
  ),
);

/**
 * The scales a drawing's heights can snap to.
 */
export const scales = /* @__PURE__ */ listPrepend(
  "major",
  listPrepend(
    "minor",
    listPrepend(
      "pentatonic",
      listPrepend("blues", listPrepend("chromatic", $List$Empty$const)),
    ),
  ),
);

/**
 * The twelve keys, in the order their semitone offsets from C (0 to 11).
 */
export const keys = /* @__PURE__ */ toList([
  "C",
  "C♯",
  "D",
  "E♭",
  "E",
  "F",
  "F♯",
  "G",
  "A♭",
  "A",
  "B♭",
  "B",
]);

function member(name, names) {
  let $ = $list.contains(names, name);
  if ($) {
    return new Ok(name);
  } else {
    return new Error(undefined);
  }
}

function sharp_or_flat_alias(name) {
  if (name === "D♭") {
    return new Ok(1);
  } else if (name === "D♯") {
    return new Ok(3);
  } else if (name === "G♭") {
    return new Ok(6);
  } else if (name === "G♯") {
    return new Ok(8);
  } else if (name === "A♯") {
    return new Ok(10);
  } else {
    return new Error(undefined);
  }
}

function key_index(name) {
  let _block;
  let _pipe = name;
  let _pipe$1 = $string.replace(_pipe, "#", "♯");
  _block = $string.replace(_pipe$1, "b", "♭");
  let name$1 = _block;
  let _pipe$2 = $list.index_map(keys, (key, i) => { return [key, i]; });
  let _pipe$3 = $list.key_find(_pipe$2, name$1);
  return $result.lazy_or(_pipe$3, () => { return sharp_or_flat_alias(name$1); });
}

/**
 * Read the `// music:` line of a drawing's source, if it has one.
 */
export function settings_in(source) {
  let _block;
  let _pipe = $string.split(source, "\n");
  let _pipe$1 = $list.find_map(
    _pipe,
    (line) => {
      let $ = $string.trim(line);
      if ($.startsWith("// music:")) {
        let rest = $.slice(9);
        return new Ok($string.split(rest, " "));
      } else {
        return new Error(undefined);
      }
    },
  );
  let _pipe$2 = $result.unwrap(_pipe$1, $List$Empty$const);
  _block = $list.filter_map(
    _pipe$2,
    (word) => { return $string.split_once(word, "="); },
  );
  let pairs = _block;
  let setting = (name, allowed) => {
    let _pipe$3 = $list.key_find(pairs, name);
    let _pipe$4 = $result.try$(_pipe$3, allowed);
    return $option.from_result(_pipe$4);
  };
  return new Settings(
    setting("key", key_index),
    setting("scale", (_capture) => { return member(_capture, scales); }),
    setting("sound", (_capture) => { return member(_capture, instruments); }),
  );
}
