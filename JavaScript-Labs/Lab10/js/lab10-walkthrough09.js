$(function () {
   $("#consume").click(function () {
      var url = "data/cities.json";
      $("#results").html("<ul></ul>");

      $.get(url, function (data, status) {
         if (status == "success") {
            $.each(data, function (index, value) {
               $("<li/>").html(value.name).appendTo("div#results ul");
            });
         }
      });
   });
});