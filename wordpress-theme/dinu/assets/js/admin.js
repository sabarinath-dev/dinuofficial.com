/* image fields: pick from the media library (stores the attachment ID), or clear */
jQuery(function ($) {
  $(document).on("click", ".dinu-image-pick", function (e) {
    e.preventDefault();
    var box = $(this).closest(".dinu-image");
    var frame = wp.media({ title: "Choose image", library: { type: "image" }, multiple: false });
    frame.on("select", function () {
      var a = frame.state().get("selection").first().toJSON();
      box.find(".dinu-image-value").val(a.id);
      box.find(".dinu-image-preview").attr("src", (a.sizes && a.sizes.medium ? a.sizes.medium.url : a.url)).prop("hidden", false);
    });
    frame.open();
  });
  $(document).on("click", ".dinu-image-clear", function (e) {
    e.preventDefault();
    var box = $(this).closest(".dinu-image");
    box.find(".dinu-image-value").val("");
    box.find(".dinu-image-preview").prop("hidden", true);
  });
});
