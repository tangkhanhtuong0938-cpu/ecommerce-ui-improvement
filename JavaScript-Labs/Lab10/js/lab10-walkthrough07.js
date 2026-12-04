$(function () {
   $("figure img").on("mouseover", function (e) {
      var alt = $(this).attr("alt");
      var src = $(this).attr("src");
      var newsrc = src.replace("small", "medium");

      var preview = $('<div id="preview"></div>');
      preview.append($('<img src="' + newsrc + '">'));
      preview.append($("<p>" + alt + "</p>"));
      $("body").append(preview);

      $(this).addClass("gray");
      $("#preview")
         .css("top", (e.pageY - 10) + "px")
         .css("left", (e.pageX + 30) + "px")
         .fadeIn(1000);
   });

   $("figure img").on("mouseleave", function () {
      $(this).removeClass("gray");
      $("#preview").remove();
   });

   $("figure img").on("mousemove", function (e) {
      $("#preview")
         .css("top", (e.pageY - 10) + "px")
         .css("left", (e.pageX + 30) + "px");
   });
});