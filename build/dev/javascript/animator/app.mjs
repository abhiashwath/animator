//# sourceMappingURL=app.mjs.map
import * as $float from "../gleam_stdlib/gleam/float.mjs";
import * as $int from "../gleam_stdlib/gleam/int.mjs";
import * as $list from "../gleam_stdlib/gleam/list.mjs";
import * as $option from "../gleam_stdlib/gleam/option.mjs";
import * as $result from "../gleam_stdlib/gleam/result.mjs";
import * as $lustre from "../lustre/lustre.mjs";
import * as $attr from "../lustre/lustre/attribute.mjs";
import * as $effect from "../lustre/lustre/effect.mjs";
import * as $element from "../lustre/lustre/element.mjs";
import * as $html from "../lustre/lustre/element/html.mjs";
import * as $keyed from "../lustre/lustre/element/keyed.mjs";
import * as $event from "../lustre/lustre/event.mjs";
import * as $builtins from "./builtins.mjs";
import * as $data from "./data.mjs";
import * as $drawing from "./drawing.mjs";
import * as $editor from "./editor.mjs";
import * as $errors from "./errors.mjs";
import {
  Ok,
  List$Empty$const as $List$Empty$const,
  prepend as listPrepend,
  CustomType as $CustomType,
  makeError,
} from "./gleam.mjs";
import * as $music from "./music.mjs";
import * as $parser from "./parser.mjs";
import * as $render from "./render.mjs";
import * as $shape from "./shape.mjs";

const FILEPATH = "src/app.gleam";

export class Model extends $CustomType {
  constructor(library, menu_key, code_open, output, shape_slider, speed, key, scale, instrument, muted) {
    super();
    this.library = library;
    this.menu_key = menu_key;
    this.code_open = code_open;
    this.output = output;
    this.shape_slider = shape_slider;
    this.speed = speed;
    this.key = key;
    this.scale = scale;
    this.instrument = instrument;
    this.muted = muted;
  }
}
export const Model$Model = (library, menu_key, code_open, output, shape_slider, speed, key, scale, instrument, muted) =>
  new Model(library,
  menu_key,
  code_open,
  output,
  shape_slider,
  speed,
  key,
  scale,
  instrument,
  muted);
export const Model$isModel = (value) => value instanceof Model;
export const Model$Model$library = (value) => value.library;
export const Model$Model$0 = (value) => value.library;
export const Model$Model$menu_key = (value) => value.menu_key;
export const Model$Model$1 = (value) => value.menu_key;
export const Model$Model$code_open = (value) => value.code_open;
export const Model$Model$2 = (value) => value.code_open;
export const Model$Model$output = (value) => value.output;
export const Model$Model$3 = (value) => value.output;
export const Model$Model$shape_slider = (value) => value.shape_slider;
export const Model$Model$4 = (value) => value.shape_slider;
export const Model$Model$speed = (value) => value.speed;
export const Model$Model$5 = (value) => value.speed;
export const Model$Model$key = (value) => value.key;
export const Model$Model$6 = (value) => value.key;
export const Model$Model$scale = (value) => value.scale;
export const Model$Model$7 = (value) => value.scale;
export const Model$Model$instrument = (value) => value.instrument;
export const Model$Model$8 = (value) => value.instrument;
export const Model$Model$muted = (value) => value.muted;
export const Model$Model$9 = (value) => value.muted;

export class SetCode extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$SetCode = ($0) => new SetCode($0);
export const Msg$isSetCode = (value) => value instanceof SetCode;
export const Msg$SetCode$0 = (value) => value[0];

export class SelectDrawing extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$SelectDrawing = ($0) => new SelectDrawing($0);
export const Msg$isSelectDrawing = (value) => value instanceof SelectDrawing;
export const Msg$SelectDrawing$0 = (value) => value[0];

export class NewDrawing extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$NewDrawing = ($0) => new NewDrawing($0);
export const Msg$isNewDrawing = (value) => value instanceof NewDrawing;
export const Msg$NewDrawing$0 = (value) => value[0];

export class SetShapeSlider extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$SetShapeSlider = ($0) => new SetShapeSlider($0);
export const Msg$isSetShapeSlider = (value) => value instanceof SetShapeSlider;
export const Msg$SetShapeSlider$0 = (value) => value[0];

export class SetSpeed extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$SetSpeed = ($0) => new SetSpeed($0);
export const Msg$isSetSpeed = (value) => value instanceof SetSpeed;
export const Msg$SetSpeed$0 = (value) => value[0];

export class SetKey extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$SetKey = ($0) => new SetKey($0);
export const Msg$isSetKey = (value) => value instanceof SetKey;
export const Msg$SetKey$0 = (value) => value[0];

export class SetScale extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$SetScale = ($0) => new SetScale($0);
export const Msg$isSetScale = (value) => value instanceof SetScale;
export const Msg$SetScale$0 = (value) => value[0];

export class SetInstrument extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$SetInstrument = ($0) => new SetInstrument($0);
export const Msg$isSetInstrument = (value) => value instanceof SetInstrument;
export const Msg$SetInstrument$0 = (value) => value[0];

export class ToggleMute extends $CustomType {}
export const Msg$ToggleMute$const = new ToggleMute();
export const Msg$ToggleMute = () => Msg$ToggleMute$const;
export const Msg$isToggleMute = (value) => value instanceof ToggleMute;

export class ToggleCode extends $CustomType {}
export const Msg$ToggleCode$const = new ToggleCode();
export const Msg$ToggleCode = () => Msg$ToggleCode$const;
export const Msg$isToggleCode = (value) => value instanceof ToggleCode;

/**
 * The stroke colour for every path on the canvas.
 * 
 * @ignore
 */
const path_color = "#cfe3ff";

/**
 * Your app's public address, once you've deployed it in Problem 13, such as
 * "https://your-username.github.io/animator/".
 */
export const public_url = "https://abhiashwath.github.io/animator/";

/**
 * Set to True if you would like your app's URL included in the course gallery.
 */
export const include_app_in_gallery = true;

/**
 * A link to your video from Problem 14, which anyone with the link can watch.
 */
export const video_url = "";

/**
 * Set to True if you would like your video included in the course gallery.
 */
export const include_video_in_gallery = false;

function send_music_settings(model) {
  return $effect.from(
    (_) => {
      $music.set_key(model.key);
      $music.set_scale(model.scale);
      $music.set_instrument(model.instrument);
      return $music.set_muted(model.muted);
    },
  );
}

function draw(paths, restart) {
  return $effect.from(
    (_) => {
      let _pipe = paths;
      let _pipe$1 = $list.map(
        _pipe,
        (_capture) => { return $render.render_path(_capture, path_color); },
      );
      $render.set_drawing(_pipe$1);
      if (restart) {
        return $render.reset_clock();
      } else {
        return undefined;
      }
    },
  );
}

function run_source(shape_slider, source) {
  let $ = $parser.parse_program(source, $builtins.global_frame());
  if ($ instanceof Ok) {
    let program = $[0];
    let _pipe = $drawing.try_draw(shape_slider, program);
    return $result.map_error(_pipe, $errors.error_message);
  } else {
    return $;
  }
}

function adopt_music_settings(model, source) {
  let wanted = $music.settings_in(source);
  return new Model(
    model.library,
    model.menu_key,
    model.code_open,
    model.output,
    model.shape_slider,
    model.speed,
    $option.unwrap(wanted.key, model.key),
    $option.unwrap(wanted.scale, model.scale),
    $option.unwrap(wanted.instrument, model.instrument),
    model.muted,
  );
}

function open_current(model) {
  let source = $data.current_source(model.library);
  let model$1 = adopt_music_settings(model, source);
  let _block;
  let $1 = run_source(model$1.shape_slider, source);
  if ($1 instanceof Ok) {
    let paths = $1[0];
    _block = [
      new Model(
        model$1.library,
        model$1.menu_key,
        model$1.code_open,
        "",
        model$1.shape_slider,
        model$1.speed,
        model$1.key,
        model$1.scale,
        model$1.instrument,
        model$1.muted,
      ),
      draw(paths, true),
    ];
  } else {
    let msg = $1[0];
    _block = [
      new Model(
        model$1.library,
        model$1.menu_key,
        model$1.code_open,
        msg,
        model$1.shape_slider,
        model$1.speed,
        model$1.key,
        model$1.scale,
        model$1.instrument,
        model$1.muted,
      ),
      draw($List$Empty$const, true),
    ];
  }
  let $ = _block;
  let model$2 = $[0];
  let draw_effect = $[1];
  return [
    model$2,
    $effect.batch(
      listPrepend(
        send_music_settings(model$2),
        listPrepend(
          $editor.mount(source, (var0) => { return new SetCode(var0); }),
          listPrepend(draw_effect, $List$Empty$const),
        ),
      ),
    ),
  ];
}

export function init(_) {
  let _pipe = new Model(
    $data.load(),
    0,
    true,
    "",
    10,
    1.0,
    0,
    "major",
    "triangle",
    false,
  );
  return open_current(_pipe);
}

function redraw(model, restart) {
  let $ = run_source(model.shape_slider, $data.current_source(model.library));
  if ($ instanceof Ok) {
    let paths = $[0];
    return [
      new Model(
        model.library,
        model.menu_key,
        model.code_open,
        "",
        model.shape_slider,
        model.speed,
        model.key,
        model.scale,
        model.instrument,
        model.muted,
      ),
      draw(paths, restart),
    ];
  } else {
    let msg = $[0];
    return [
      new Model(
        model.library,
        model.menu_key,
        model.code_open,
        msg,
        model.shape_slider,
        model.speed,
        model.key,
        model.scale,
        model.instrument,
        model.muted,
      ),
      $effect.none(),
    ];
  }
}

function switch_to(model, library) {
  $data.save(library);
  let _pipe = new Model(
    library,
    model.menu_key + 1,
    model.code_open,
    model.output,
    model.shape_slider,
    model.speed,
    model.key,
    model.scale,
    model.instrument,
    model.muted,
  );
  return open_current(_pipe);
}

export function update(model, msg) {
  if (msg instanceof SetCode) {
    let text = msg[0];
    let library = $data.set_current_source(model.library, text);
    $data.save(library);
    return redraw(
      new Model(
        library,
        model.menu_key,
        model.code_open,
        model.output,
        model.shape_slider,
        model.speed,
        model.key,
        model.scale,
        model.instrument,
        model.muted,
      ),
      true,
    );
  } else if (msg instanceof SelectDrawing) {
    let $ = msg[0];
    if ($ === "") {
      return [
        model,
        $effect.from(
          (dispatch) => {
            return dispatch(new NewDrawing($data.prompt_drawing_name()));
          },
        ),
      ];
    } else {
      let name = $;
      return switch_to(model, $data.select(model.library, name));
    }
  } else if (msg instanceof NewDrawing) {
    let $ = msg[0];
    if ($ === "") {
      return [
        new Model(
          model.library,
          model.menu_key + 1,
          model.code_open,
          model.output,
          model.shape_slider,
          model.speed,
          model.key,
          model.scale,
          model.instrument,
          model.muted,
        ),
        $effect.none(),
      ];
    } else {
      let name = $;
      return switch_to(model, $data.add(model.library, name));
    }
  } else if (msg instanceof SetShapeSlider) {
    let value = msg[0];
    return redraw(
      new Model(
        model.library,
        model.menu_key,
        model.code_open,
        model.output,
        value,
        model.speed,
        model.key,
        model.scale,
        model.instrument,
        model.muted,
      ),
      false,
    );
  } else if (msg instanceof SetSpeed) {
    let rate = msg[0];
    return [
      new Model(
        model.library,
        model.menu_key,
        model.code_open,
        model.output,
        model.shape_slider,
        rate,
        model.key,
        model.scale,
        model.instrument,
        model.muted,
      ),
      $effect.from((_) => { return $render.set_speed(rate); }),
    ];
  } else if (msg instanceof SetKey) {
    let key = msg[0];
    return [
      new Model(
        model.library,
        model.menu_key,
        model.code_open,
        model.output,
        model.shape_slider,
        model.speed,
        key,
        model.scale,
        model.instrument,
        model.muted,
      ),
      $effect.from((_) => { return $music.set_key(key); }),
    ];
  } else if (msg instanceof SetScale) {
    let name = msg[0];
    return [
      new Model(
        model.library,
        model.menu_key,
        model.code_open,
        model.output,
        model.shape_slider,
        model.speed,
        model.key,
        name,
        model.instrument,
        model.muted,
      ),
      $effect.from((_) => { return $music.set_scale(name); }),
    ];
  } else if (msg instanceof SetInstrument) {
    let name = msg[0];
    return [
      new Model(
        model.library,
        model.menu_key,
        model.code_open,
        model.output,
        model.shape_slider,
        model.speed,
        model.key,
        model.scale,
        name,
        model.muted,
      ),
      $effect.from((_) => { return $music.set_instrument(name); }),
    ];
  } else if (msg instanceof ToggleMute) {
    let muted = !model.muted;
    return [
      new Model(
        model.library,
        model.menu_key,
        model.code_open,
        model.output,
        model.shape_slider,
        model.speed,
        model.key,
        model.scale,
        model.instrument,
        muted,
      ),
      $effect.from((_) => { return $music.set_muted(muted); }),
    ];
  } else {
    return [
      new Model(
        model.library,
        model.menu_key,
        !model.code_open,
        model.output,
        model.shape_slider,
        model.speed,
        model.key,
        model.scale,
        model.instrument,
        model.muted,
      ),
      $effect.none(),
    ];
  }
}

function parse_float(text) {
  let $ = $float.parse(text);
  let $1 = $int.parse(text);
  if ($ instanceof Ok) {
    let x = $[0];
    return x;
  } else if ($1 instanceof Ok) {
    let n = $1[0];
    return $int.to_float(n);
  } else {
    return 0.0;
  }
}

function parse_int(text) {
  let $ = $int.parse(text);
  if ($ instanceof Ok) {
    let n = $[0];
    return n;
  } else {
    let _pipe = parse_float(text);
    return $float.round(_pipe);
  }
}

function view_controls(model) {
  return $html.div(
    listPrepend($attr.class$("controls"), $List$Empty$const),
    listPrepend(
      $html.label(
        listPrepend($attr.class$("control"), $List$Empty$const),
        listPrepend(
          $html.span(
            $List$Empty$const,
            listPrepend($html.text("Shape"), $List$Empty$const),
          ),
          listPrepend(
            $html.input(
              listPrepend(
                $attr.type_("range"),
                listPrepend(
                  $attr.attribute("data-test-id", "shape-slider"),
                  listPrepend(
                    $attr.min("0"),
                    listPrepend(
                      $attr.max("100"),
                      listPrepend(
                        $attr.step("1"),
                        listPrepend(
                          $attr.value($int.to_string(model.shape_slider)),
                          listPrepend(
                            $event.on_input(
                              (text) => {
                                return new SetShapeSlider(parse_int(text));
                              },
                            ),
                            $List$Empty$const,
                          ),
                        ),
                      ),
                    ),
                  ),
                ),
              ),
            ),
            listPrepend(
              $html.span(
                listPrepend($attr.class$("control-value"), $List$Empty$const),
                listPrepend(
                  $html.text($int.to_string(model.shape_slider)),
                  $List$Empty$const,
                ),
              ),
              $List$Empty$const,
            ),
          ),
        ),
      ),
      listPrepend(
        $html.label(
          listPrepend($attr.class$("control"), $List$Empty$const),
          listPrepend(
            $html.span(
              $List$Empty$const,
              listPrepend($html.text("Speed"), $List$Empty$const),
            ),
            listPrepend(
              $html.input(
                listPrepend(
                  $attr.type_("range"),
                  listPrepend(
                    $attr.attribute("data-test-id", "speed-slider"),
                    listPrepend(
                      $attr.min("-2"),
                      listPrepend(
                        $attr.max("2"),
                        listPrepend(
                          $attr.step("0.1"),
                          listPrepend(
                            $attr.value($float.to_string(model.speed)),
                            listPrepend(
                              $event.on_input(
                                (text) => {
                                  return new SetSpeed(parse_float(text));
                                },
                              ),
                              $List$Empty$const,
                            ),
                          ),
                        ),
                      ),
                    ),
                  ),
                ),
              ),
              listPrepend(
                $html.span(
                  listPrepend($attr.class$("control-value"), $List$Empty$const),
                  listPrepend(
                    $html.text($float.to_string(model.speed) + "×"),
                    $List$Empty$const,
                  ),
                ),
                $List$Empty$const,
              ),
            ),
          ),
        ),
        $List$Empty$const,
      ),
    ),
  );
}

function view_error(model) {
  let $ = model.output;
  if ($ === "") {
    return $element.none();
  } else {
    let msg = $;
    return $html.pre(
      listPrepend($attr.class$("output"), $List$Empty$const),
      listPrepend($html.text(msg), $List$Empty$const),
    );
  }
}

function view_music_controls(model) {
  let key_options = $list.index_map(
    $music.keys,
    (name, i) => {
      return $html.option(
        listPrepend(
          $attr.value($int.to_string(i)),
          listPrepend($attr.selected(i === model.key), $List$Empty$const),
        ),
        name,
      );
    },
  );
  let named_options = (names, current) => {
    return $list.map(
      names,
      (name) => {
        return $html.option(
          listPrepend(
            $attr.value(name),
            listPrepend($attr.selected(name === current), $List$Empty$const),
          ),
          name,
        );
      },
    );
  };
  let _block;
  let $1 = model.muted;
  if ($1) {
    _block = ["🔇", "Unmute"];
  } else {
    _block = ["🔊", "Mute"];
  }
  let $ = _block;
  let mute_icon = $[0];
  let mute_title = $[1];
  return $html.div(
    listPrepend($attr.class$("music-controls"), $List$Empty$const),
    listPrepend(
      $html.label(
        listPrepend($attr.class$("music-control"), $List$Empty$const),
        listPrepend(
          $html.span(
            $List$Empty$const,
            listPrepend($html.text("Key"), $List$Empty$const),
          ),
          listPrepend(
            $html.select(
              listPrepend(
                $attr.title("Key"),
                listPrepend(
                  $attr.value($int.to_string(model.key)),
                  listPrepend(
                    $event.on_change(
                      (v) => { return new SetKey(parse_int(v)); },
                    ),
                    $List$Empty$const,
                  ),
                ),
              ),
              key_options,
            ),
            $List$Empty$const,
          ),
        ),
      ),
      listPrepend(
        $html.label(
          listPrepend($attr.class$("music-control"), $List$Empty$const),
          listPrepend(
            $html.span(
              $List$Empty$const,
              listPrepend($html.text("Scale"), $List$Empty$const),
            ),
            listPrepend(
              $html.select(
                listPrepend(
                  $attr.title("Scale"),
                  listPrepend(
                    $attr.value(model.scale),
                    listPrepend(
                      $event.on_change((var0) => { return new SetScale(var0); }),
                      $List$Empty$const,
                    ),
                  ),
                ),
                named_options($music.scales, model.scale),
              ),
              $List$Empty$const,
            ),
          ),
        ),
        listPrepend(
          $html.label(
            listPrepend($attr.class$("music-control"), $List$Empty$const),
            listPrepend(
              $html.span(
                $List$Empty$const,
                listPrepend($html.text("Sound"), $List$Empty$const),
              ),
              listPrepend(
                $html.select(
                  listPrepend(
                    $attr.title("Instrument"),
                    listPrepend(
                      $attr.value(model.instrument),
                      listPrepend(
                        $event.on_change(
                          (var0) => { return new SetInstrument(var0); },
                        ),
                        $List$Empty$const,
                      ),
                    ),
                  ),
                  named_options($music.instruments, model.instrument),
                ),
                $List$Empty$const,
              ),
            ),
          ),
          listPrepend(
            $html.button(
              listPrepend(
                $attr.class$("icon-btn mute-btn"),
                listPrepend(
                  $attr.title(mute_title),
                  listPrepend(
                    $event.on_click(Msg$ToggleMute$const),
                    $List$Empty$const,
                  ),
                ),
              ),
              listPrepend($html.text(mute_icon), $List$Empty$const),
            ),
            listPrepend(
              $html.span(
                listPrepend($attr.class$("strum-hint"), $List$Empty$const),
                listPrepend(
                  $html.text("drag across drawn lines to strum ♪"),
                  $List$Empty$const,
                ),
              ),
              $List$Empty$const,
            ),
          ),
        ),
      ),
    ),
  );
}

function view_drawing_menu(model) {
  let current = model.library.current;
  let drawing_options = $list.map(
    model.library.drawings,
    (d) => {
      return $html.option(
        listPrepend(
          $attr.value(d.name),
          listPrepend($attr.selected(d.name === current), $List$Empty$const),
        ),
        d.name,
      );
    },
  );
  let new_option = $html.option(
    listPrepend($attr.value(""), $List$Empty$const),
    "+ New drawing…",
  );
  return $keyed.div(
    listPrepend($attr.class$("drawing-menu"), $List$Empty$const),
    listPrepend(
      [
        $int.to_string(model.menu_key),
        $html.select(
          listPrepend(
            $attr.attribute("data-test-id", "drawing-select"),
            listPrepend(
              $attr.attribute("title", "Drawing"),
              listPrepend(
                $attr.value(current),
                listPrepend(
                  $event.on_change(
                    (var0) => { return new SelectDrawing(var0); },
                  ),
                  $List$Empty$const,
                ),
              ),
            ),
          ),
          $list.append(
            drawing_options,
            listPrepend(new_option, $List$Empty$const),
          ),
        ),
      ],
      $List$Empty$const,
    ),
  );
}

function view_reveal_code(model) {
  let $ = model.code_open;
  if ($) {
    return $element.none();
  } else {
    return $html.button(
      listPrepend(
        $attr.class$("icon-btn reveal-code"),
        listPrepend(
          $attr.attribute("title", "Show code"),
          listPrepend($event.on_click(Msg$ToggleCode$const), $List$Empty$const),
        ),
      ),
      listPrepend($html.text("⟩"), $List$Empty$const),
    );
  }
}

function view_anim(model) {
  return $html.div(
    listPrepend($attr.class$("canvas-area"), $List$Empty$const),
    listPrepend(
      view_reveal_code(model),
      listPrepend(
        view_drawing_menu(model),
        listPrepend(
          view_music_controls(model),
          listPrepend(
            $html.canvas(
              listPrepend(
                $attr.id("animation-canvas"),
                listPrepend($attr.class$("canvas"), $List$Empty$const),
              ),
            ),
            listPrepend(
              view_error(model),
              listPrepend(view_controls(model), $List$Empty$const),
            ),
          ),
        ),
      ),
    ),
  );
}

export function view(model) {
  let _block;
  let $ = model.code_open;
  if ($) {
    _block = "app";
  } else {
    _block = "app code-hidden";
  }
  let app_class = _block;
  return $html.div(
    listPrepend($attr.class$(app_class), $List$Empty$const),
    listPrepend(
      $html.div(
        listPrepend($attr.class$("code-col"), $List$Empty$const),
        listPrepend($editor.view_panel(Msg$ToggleCode$const), $List$Empty$const),
      ),
      listPrepend(view_anim(model), $List$Empty$const),
    ),
  );
}

export function main() {
  let app = $lustre.application(init, update, view);
  let $ = $lustre.start(app, "#app", undefined);
  if (!($ instanceof Ok)) {
    throw makeError(
      "let_assert",
      FILEPATH,
      "app",
      467,
      "main",
      "Pattern match failed, no pattern matched the value.",
      {
        value: $,
        start: 15232,
        end: 15281,
        pattern_start: 15243,
        pattern_end: 15248
      }
    )
  }
  return undefined;
}
