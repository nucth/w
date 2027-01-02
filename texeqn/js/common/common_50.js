document.writeln("<script src='./js/jquery.min.js'></script>");
document.writeln("<script src='./js/bootstrap.bundle.min.js'></script>");

var scriptLoader = {
  script_list: {
    latex: ["<script src='./lib/tippy/popper.min.js'></script>",
      "<script src='./js/tippy-bundle.umd.min.js'></script>",
      "<script src='./js/caret.js'></script>",
      "<script src='./js/local-data.js'></script>",
      "<script src='./lib/latex.bundle.min.js'></script>"],
  },
  init: function () {
    scriptLoader.loadOuterScript();
    document.body.removeChild(document.getElementById("common_50"));
  },
  loadOuterScript: function () {
    let array = scriptLoader.script_list[page_type];
    array.forEach((script) => {
      document.writeln(script);
    });
  },
};

scriptLoader.init();
