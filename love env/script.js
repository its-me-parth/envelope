$(document).ready(function () {
  const envelope = $("#envelope");

  $("#open").on("click", function () {
    envelope.removeClass("close").addClass("open");
  });

  $("#reset").on("click", function () {
    envelope.removeClass("open").addClass("close");
  });

  envelope.on("click", function () {
    if (envelope.hasClass("open")) {
      envelope.removeClass("open").addClass("close");
    } else {
      envelope.removeClass("close").addClass("open");
    }
  });
});
