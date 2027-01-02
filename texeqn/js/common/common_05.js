let page_type = document.getElementById("common_config").dataset.pagetype;
let boot_body = Config[Environment].Boot_OSS;

document.writeln("<link href='"  + "./css/bootstrap.min.css' rel='stylesheet' />");

document.writeln("<link href='"  + "./css/font-awesome.min.css' rel='stylesheet' />");

document.writeln("  <div id='loading'>");
document.writeln("    <div id='loading-center'>");
document.writeln("      <div id='loading-center-absolute'>");
document.writeln("        <div id='loading-object'></div>");
document.writeln("      </div>");
document.writeln("    </div>");
document.writeln("  </div>");

document.head.removeChild(document.getElementById("common_05"));
