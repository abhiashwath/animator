//# sourceMappingURL=data.mjs.map
import * as $json from "../gleam_json/gleam/json.mjs";
import * as $decode from "../gleam_stdlib/gleam/dynamic/decode.mjs";
import * as $list from "../gleam_stdlib/gleam/list.mjs";
import {
  storageGet as storage_get,
  storageSet as storage_set,
  promptDrawingName as prompt_drawing_name,
} from "./data_ffi.mjs";
import * as $examples from "./examples.mjs";
import {
  Ok,
  Empty as $Empty,
  List$Empty$const as $List$Empty$const,
  prepend as listPrepend,
  CustomType as $CustomType,
} from "./gleam.mjs";

export { prompt_drawing_name, storage_get, storage_set };

export class Library extends $CustomType {
  constructor(drawings, current) {
    super();
    this.drawings = drawings;
    this.current = current;
  }
}
export const Library$Library = (drawings, current) =>
  new Library(drawings, current);
export const Library$isLibrary = (value) => value instanceof Library;
export const Library$Library$drawings = (value) => value.drawings;
export const Library$Library$0 = (value) => value.drawings;
export const Library$Library$current = (value) => value.current;
export const Library$Library$1 = (value) => value.current;

export class Drawing extends $CustomType {
  constructor(name, source) {
    super();
    this.name = name;
    this.source = source;
  }
}
export const Drawing$Drawing = (name, source) => new Drawing(name, source);
export const Drawing$isDrawing = (value) => value instanceof Drawing;
export const Drawing$Drawing$name = (value) => value.name;
export const Drawing$Drawing$0 = (value) => value.name;
export const Drawing$Drawing$source = (value) => value.source;
export const Drawing$Drawing$1 = (value) => value.source;

/**
 * The localStorage key that holds the whole library, as JSON.
 * 
 * @ignore
 */
const storage_key = "animator-library";

/**
 * The code a new drawing starts with.
 */
export const new_drawing_source = "fn draw(shape_slider: Int) -> List(Path) {\n  []\n}\n";

/**
 * The library a browser with nothing saved starts with: the examples, with the
 * first one open.
 */
export function default_library() {
  let drawings = $list.map(
    $examples.all,
    (example) => { return new Drawing(example[0], example[1]); },
  );
  let _block;
  if (drawings instanceof $Empty) {
    _block = "";
  } else {
    let first = drawings.head;
    _block = first.name;
  }
  let current = _block;
  return new Library(drawings, current);
}

/**
 * Open the drawing with this name. An unknown name opens the first drawing.
 */
export function select(library, name) {
  let $ = $list.any(library.drawings, (d) => { return d.name === name; });
  let $1 = library.drawings;
  if ($) {
    return new Library(library.drawings, name);
  } else if ($1 instanceof $Empty) {
    return library;
  } else {
    let first = $1.head;
    return new Library(library.drawings, first.name);
  }
}

function with_missing_examples(library) {
  let _block;
  let _pipe = $list.filter(
    $examples.all,
    (example) => {
      return !$list.any(
        library.drawings,
        (d) => { return d.name === example[0]; },
      );
    },
  );
  _block = $list.map(
    _pipe,
    (example) => { return new Drawing(example[0], example[1]); },
  );
  let missing = _block;
  return new Library($list.append(library.drawings, missing), library.current);
}

function library_decoder() {
  let drawing_decoder = $decode.field(
    "name",
    $decode.string,
    (name) => {
      return $decode.field(
        "source",
        $decode.string,
        (source) => { return $decode.success(new Drawing(name, source)); },
      );
    },
  );
  return $decode.field(
    "current",
    $decode.string,
    (current) => {
      return $decode.field(
        "drawings",
        $decode.list(drawing_decoder),
        (drawings) => { return $decode.success(new Library(drawings, current)); },
      );
    },
  );
}

/**
 * The library saved in localStorage, or the default library if there isn't a
 * readable one.
 */
export function load() {
  let $ = storage_get(storage_key);
  if ($ instanceof Ok) {
    let text = $[0];
    let $1 = $json.parse(text, library_decoder());
    if ($1 instanceof Ok) {
      if ($1[0].drawings instanceof $Empty) {
        return default_library();
      } else {
        let library = $1[0];
        let _pipe = library;
        let _pipe$1 = with_missing_examples(_pipe);
        return select(_pipe$1, library.current);
      }
    } else {
      return default_library();
    }
  } else {
    return default_library();
  }
}

function encode_library(library) {
  return $json.object(
    listPrepend(
      ["current", $json.string(library.current)],
      listPrepend(
        [
          "drawings",
          $json.array(
            library.drawings,
            (d) => {
              return $json.object(
                listPrepend(
                  ["name", $json.string(d.name)],
                  listPrepend(
                    ["source", $json.string(d.source)],
                    $List$Empty$const,
                  ),
                ),
              );
            },
          ),
        ],
        $List$Empty$const,
      ),
    ),
  );
}

/**
 * Write the whole library to localStorage.
 */
export function save(library) {
  return storage_set(storage_key, $json.to_string(encode_library(library)));
}

/**
 * The open drawing's code.
 */
export function current_source(library) {
  let $ = $list.find(
    library.drawings,
    (d) => { return d.name === library.current; },
  );
  if ($ instanceof Ok) {
    let drawing = $[0];
    return drawing.source;
  } else {
    return "";
  }
}

/**
 * Replace the open drawing's code.
 */
export function set_current_source(library, source) {
  let drawings = $list.map(
    library.drawings,
    (d) => {
      let $ = d.name === library.current;
      if ($) {
        return new Drawing(d.name, source);
      } else {
        return d;
      }
    },
  );
  return new Library(drawings, library.current);
}

/**
 * Add a new drawing with this name at the end of the menu and open it. If a
 * drawing already has the name, open that one instead.
 */
export function add(library, name) {
  let $ = $list.any(library.drawings, (d) => { return d.name === name; });
  if ($) {
    return select(library, name);
  } else {
    return new Library(
      $list.append(
        library.drawings,
        listPrepend(new Drawing(name, new_drawing_source), $List$Empty$const),
      ),
      name,
    );
  }
}
