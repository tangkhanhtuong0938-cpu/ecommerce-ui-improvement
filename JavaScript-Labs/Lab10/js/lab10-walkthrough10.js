$(function () {
   $(".animLoading").hide();

   $("#consume").click(function () {
      $(".animLoading").show();
      $("div#results ul").empty();

      $.get("data/cities.json")
         .done(function (data) {
            $.each(data, function (index, value) {
               $("<li/>").html(value.name).appendTo("div#results ul");
            });
         })
         .fail(function (xhr, status, error) {
            alert("failed loading data - status=" + status + " error=" + error);
         })
         .always(function () {
            $(".animLoading").fadeOut("slow");
         });
   });
});