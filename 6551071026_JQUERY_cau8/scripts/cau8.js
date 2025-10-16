$(document).ready(function() {
  $(".op").click(function() {
    let num1 = parseFloat($("#num1").val());
    let num2 = parseFloat($("#num2").val());
    let op = $(this).text();
    let result;

    if (isNaN(num1) || isNaN(num2)) {
      alert("Vui lòng nhập đủ hai số!");
      return;
    }

    switch (op) {
      case '+': result = num1 + num2; break;
      case '-': result = num1 - num2; break;
      case '*': result = num1 * num2; break;
      case '/': 
        if (num2 === 0) { alert("Không thể chia cho 0!"); return; }
        result = num1 / num2;
        break;
      case '^': result = Math.pow(num1, num2); break;
      default: result = "Lỗi";
    }

    $("#result").val(result);
  });
});
