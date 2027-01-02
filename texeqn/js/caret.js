/* Minimal $.fn.caret("offset") for textarea: document coordinates of the caret.
   The original lib/caret/caret.js shipped empty, which broke autocomplete. */
(function ($) {
  var PROPERTIES = [
    "direction", "boxSizing", "width", "height", "overflowX", "overflowY",
    "borderTopWidth", "borderRightWidth", "borderBottomWidth", "borderLeftWidth",
    "borderStyle", "paddingTop", "paddingRight", "paddingBottom", "paddingLeft",
    "fontStyle", "fontVariant", "fontWeight", "fontStretch", "fontSize",
    "fontSizeAdjust", "lineHeight", "fontFamily", "textAlign", "textTransform",
    "textIndent", "textDecoration", "letterSpacing", "wordSpacing", "tabSize"
  ];
  $.fn.caret = function (method) {
    if (method !== "offset" || !this.length) return undefined;
    var el = this[0];
    var style = window.getComputedStyle(el);
    var mirror = document.createElement("div");
    mirror.style.position = "absolute";
    mirror.style.visibility = "hidden";
    mirror.style.whiteSpace = "pre-wrap";
    mirror.style.wordWrap = "break-word";
    mirror.style.top = "0";
    mirror.style.left = "-9999px";
    PROPERTIES.forEach(function (p) { mirror.style[p] = style[p]; });
    mirror.textContent = el.value.substring(0, el.selectionStart);
    var span = document.createElement("span");
    span.textContent = el.value.substring(el.selectionStart) || ".";
    mirror.appendChild(span);
    document.body.appendChild(mirror);
    var rect = el.getBoundingClientRect();
    var lineHeight = parseFloat(style.lineHeight) || parseFloat(style.fontSize) * 1.2;
    var result = {
      top: rect.top + window.pageYOffset + span.offsetTop -
        parseFloat(style.borderTopWidth) - el.scrollTop,
      left: rect.left + window.pageXOffset + span.offsetLeft -
        parseFloat(style.borderLeftWidth) - el.scrollLeft,
      height: lineHeight
    };
    document.body.removeChild(mirror);
    return result;
  };
})(jQuery);
