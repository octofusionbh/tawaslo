/* Tawaslo marketing pages — template renderer.
 *
 * The marketing pages were authored as HTML templates with {{path}} placeholders
 * plus two custom elements, <sc-for list="{{arr}}" as="item"> and
 * <sc-if value="{{flag}}">. This module renders that exact template language
 * into React elements, so the page markup never has to be rewritten by hand.
 *
 * Placeholders are property paths only - never expressions - so nothing here
 * evaluates code. See resolve() below.
 */
import React from 'react';

/* ---------------------------------------------------------------- values */

// A placeholder is a dotted property path, `true`, `false`, or a number.
// Anything else resolves to undefined rather than being executed.
export function resolve(vals, path) {
  path = String(path).trim();
  if (path === 'true') return true;
  if (path === 'false') return false;
  if (path === 'null') return null;
  if (/^-?\d+(\.\d+)?$/.test(path)) return +path;
  if (!/^[A-Za-z_$][\w$]*(\.[\w$]+)*$/.test(path)) return undefined;
  let v = vals;
  for (const k of path.split('.')) {
    if (v == null) return undefined;
    v = v[k];
  }
  return v;
}

const WHOLE = /^\{\{([^}]+)\}\}$/;
const ANY = /\{\{([^}]+)\}\}/g;

// Returns the raw value when the string is exactly one placeholder, so that
// functions, arrays and booleans survive; otherwise interpolates to a string.
export function interp(str, vals) {
  if (str == null) return str;
  const m = WHOLE.exec(str);
  if (m) return resolve(vals, m[1]);
  if (str.indexOf('{{') === -1) return str;
  return str.replace(ANY, (_, p) => {
    const v = resolve(vals, p);
    return v == null ? '' : String(v);
  });
}

/* ------------------------------------------------------------ attributes */

const PROP_NAME = {
  class: 'className',
  for: 'htmlFor',
  tabindex: 'tabIndex',
  readonly: 'readOnly',
  maxlength: 'maxLength',
  minlength: 'minLength',
  autocomplete: 'autoComplete',
  autocapitalize: 'autoCapitalize',
  autofocus: 'autoFocus',
  spellcheck: 'spellCheck',
  inputmode: 'inputMode',
  colspan: 'colSpan',
  rowspan: 'rowSpan',
  srcset: 'srcSet',
  usemap: 'useMap',
  novalidate: 'noValidate',
  enctype: 'encType',
  crossorigin: 'crossOrigin',
  datetime: 'dateTime',
  formaction: 'formAction',
  contenteditable: 'contentEditable',
  accesskey: 'accessKey',
  // SVG names the HTML parser does not always case-correct for us
  viewbox: 'viewBox',
  pathlength: 'pathLength',
  preserveaspectratio: 'preserveAspectRatio',
  gradientunits: 'gradientUnits',
  gradienttransform: 'gradientTransform',
  patternunits: 'patternUnits',
  clippath: 'clipPath',
  clippathunits: 'clipPathUnits',
  maskunits: 'maskUnits',
  markerwidth: 'markerWidth',
  markerheight: 'markerHeight',
  stopcolor: 'stopColor',
  stopopacity: 'stopOpacity',
  textanchor: 'textAnchor',
  dominantbaseline: 'dominantBaseline',
};

// Booleans React wants as real booleans rather than the string "false".
// In HTML a bare attribute (`checked`) carries an empty value and means true,
// so empty is only falsey for attributes that are not in this set.
const BOOL = new Set([
  'disabled', 'checked', 'readOnly', 'required', 'autoFocus', 'multiple',
  'selected', 'hidden', 'noValidate', 'open', 'loop', 'muted', 'controls',
]);

// Form fields the pages set an initial value on and then leave to the browser.
// Passing `value`/`checked` would make them controlled, which in React means
// read-only unless a change handler is wired up - the visitor could not type
// in the field or move the radio. The pages never had a change handler, so
// these become the uncontrolled equivalents.
const FIELD_TAGS = new Set(['input', 'textarea', 'select']);
const UNCONTROLLED = { value: 'defaultValue', checked: 'defaultChecked' };

const EVENT_NAME = {
  onclick: 'onClick',
  oninput: 'onInput',
  onchange: 'onChange',
  onsubmit: 'onSubmit',
  onkeydown: 'onKeyDown',
  onkeyup: 'onKeyUp',
  onkeypress: 'onKeyPress',
  onfocus: 'onFocus',
  onblur: 'onBlur',
  onmouseenter: 'onMouseEnter',
  onmouseleave: 'onMouseLeave',
  onmouseover: 'onMouseOver',
  onmouseout: 'onMouseOut',
  onmousedown: 'onMouseDown',
  onmouseup: 'onMouseUp',
  onpointerdown: 'onPointerDown',
  onpointerup: 'onPointerUp',
  ontouchstart: 'onTouchStart',
  ontouchend: 'onTouchEnd',
  onscroll: 'onScroll',
  onload: 'onLoad',
  onerror: 'onError',
  ontoggle: 'onToggle',
};

// Split on semicolons that are not inside brackets or quotes, so that
// url(data:...;base64,...) and gradients survive intact.
function splitDecls(str) {
  const out = [];
  let depth = 0, quote = '', start = 0;
  for (let i = 0; i < str.length; i++) {
    const c = str[i];
    if (quote) {
      if (c === quote && str[i - 1] !== '\\') quote = '';
      continue;
    }
    if (c === '"' || c === "'") quote = c;
    else if (c === '(' || c === '[') depth++;
    else if (c === ')' || c === ']') depth--;
    else if (c === ';' && depth === 0) {
      out.push(str.slice(start, i));
      start = i + 1;
    }
  }
  out.push(str.slice(start));
  return out;
}

export function styleObject(str) {
  const o = {};
  for (const decl of splitDecls(String(str))) {
    const i = decl.indexOf(':');
    if (i < 0) continue;
    const raw = decl.slice(0, i).trim();
    const val = decl.slice(i + 1).trim();
    if (!raw || !val) continue;
    // Custom properties must keep their exact name.
    if (raw.startsWith('--')) o[raw] = val;
    else o[raw.replace(/-([a-z])/g, (_, c) => c.toUpperCase())] = val;
  }
  return o;
}

/* -------------------------------------------------------------- building */

const VOID = new Set([
  'area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link', 'meta',
  'param', 'source', 'track', 'wbr',
]);

function propsFor(el, vals, key, tag) {
  const props = { key };
  const isField = FIELD_TAGS.has(tag);
  let hasChangeHandler = false;
  if (isField) {
    for (const a of el.attributes) {
      const n = a.name.toLowerCase();
      if (n === 'onchange' || n === 'oninput') hasChangeHandler = true;
    }
  }
  for (const a of el.attributes) {
    const lower = a.name.toLowerCase();

    // event handler written as onclick="{{fn}}"
    if (lower.charCodeAt(0) === 111 /* o */ && /^on[a-z]+$/.test(lower)) {
      const fn = interp(a.value, vals);
      if (typeof fn === 'function') {
        props[EVENT_NAME[lower] || ('on' + lower.slice(2, 3).toUpperCase() + lower.slice(3))] = fn;
      }
      continue;
    }

    let name = PROP_NAME[lower] || a.name;
    const v = interp(a.value, vals);

    if (name === 'style') {
      props.style = typeof v === 'object' && v !== null ? v : styleObject(v == null ? '' : v);
      continue;
    }
    if (BOOL.has(name)) {
      // a bare attribute arrives as '' and means true
      const on = a.value === ''
        ? true
        : !(v === false || v == null || v === '' || v === 'false');
      if (isField && !hasChangeHandler && UNCONTROLLED[name]) {
        props[UNCONTROLLED[name]] = on;
      } else {
        props[name] = on;
      }
      continue;
    }
    if (isField && !hasChangeHandler && UNCONTROLLED[name]) {
      name = UNCONTROLLED[name];
    }
    props[name] = v == null ? '' : (typeof v === 'boolean' ? String(v) : v);
  }
  return props;
}

let autoKey = 0;

function buildChildren(node, vals, out) {
  for (const ch of node.childNodes) {
    // text
    if (ch.nodeType === 3) {
      const text = interp(ch.nodeValue, vals);
      if (text !== '' && text != null) out.push(text);
      continue;
    }
    if (ch.nodeType !== 1) continue;

    const tag = ch.tagName.toLowerCase();

    if (tag === 'sc-for') {
      const list = interp(ch.getAttribute('list'), vals) || [];
      const as = ch.getAttribute('as');
      // Array.prototype.forEach so NodeList-likes and arrays both work.
      Array.prototype.forEach.call(list, (it, i) => {
        const scope = Object.assign({}, vals, { $index: i });
        if (as) scope[as] = it;
        buildChildren(ch, scope, out);
      });
      continue;
    }

    if (tag === 'sc-if') {
      if (interp(ch.getAttribute('value'), vals)) buildChildren(ch, vals, out);
      continue;
    }

    const key = 'k' + (autoKey++);
    const props = propsFor(ch, vals, key, tag);

    if (VOID.has(tag)) {
      out.push(React.createElement(tag, props));
      continue;
    }

    const kids = [];
    buildChildren(ch.content || ch, vals, kids);
    out.push(React.createElement(tag, props, kids.length ? kids : null));
  }
  return out;
}

/* ---------------------------------------------------------------- parsing */

const parsed = new Map();

// Parsing through a <template> keeps table rows, <li> and SVG fragments valid
// and applies the HTML parser's SVG attribute case correction for us.
function parseTemplate(html) {
  let t = parsed.get(html);
  if (!t) {
    const el = document.createElement('template');
    el.innerHTML = html;
    t = el.content;
    parsed.set(html, t);
  }
  return t;
}

/** Render a template string with a values object into React children. */
export function render(html, vals) {
  if (typeof document === 'undefined') return null;
  autoKey = 0;
  return buildChildren(parseTemplate(html), vals, []);
}

export default render;
