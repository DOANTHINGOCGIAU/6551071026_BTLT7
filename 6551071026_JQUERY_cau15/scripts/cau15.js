$(document).ready(function() {
    $(".tab a").click(function(e) {
        e.preventDefault();
        $(".tab li").removeClass("active");
        $(this).parent().addClass("active");

        var tabId = $(this).attr("href");
        $(".tab-item").hide();
        $(tabId).show();
    });

    $(".tab li:first").addClass("active");
    $(".tab-item:first").show();
});
