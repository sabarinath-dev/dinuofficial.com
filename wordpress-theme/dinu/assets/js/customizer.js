/* Customizer > Home sections: drag to reorder, tick to show; saved as "about:1,why:0,..." */
(function ($, api) {
  api.bind("ready", function () {
    $(".dinu-sortable").each(function () {
      var list = $(this), input = list.siblings(".dinu-sections-value");
      var save = function () {
        input.val(list.children("li").map(function () {
          return $(this).data("key") + ":" + ($(this).find("input").prop("checked") ? 1 : 0);
        }).get().join(",")).trigger("change");
      };
      list.sortable({ axis: "y", update: save });
      list.on("change", "input", save);
    });
  });
})(jQuery, wp.customize);
