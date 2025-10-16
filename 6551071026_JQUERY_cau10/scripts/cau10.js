$(document).ready(function() {
  let display = $("#display");

  $("button").click(function() {
    let val = $(this).text();

    if (val === "C") {
      display.val("");
    } else if (val === "=") {
      try {
        let expr = display.val()
          .replace(/x/g, "*")
          .replace(/÷/g, "/");
        display.val(eval(expr));
      } catch {
        alert("Biểu thức không hợp lệ!");
      }
    } else {
      display.val(display.val() + val);
    }
  });
});
