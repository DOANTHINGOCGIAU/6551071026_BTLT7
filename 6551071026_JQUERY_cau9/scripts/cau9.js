$(document).ready(function() {
  $("#clear").click(function() {
    $("#registerForm")[0].reset();
  });

  $("#finish").click(function() {
    let name = $("#name").val().trim();
    let sex = $("input[name='sex']:checked").val();
    let email = $("#email").val().trim();
    let birthday = $("#birthday").val().trim();
    let address = $("#address").val().trim();
    let city = $("#city").val().trim();
    let region = $("#region").val();
    let zip = $("#zip").val().trim();

    if (!name || !sex || !email || !birthday || !address || !city || !region || !zip) {
      alert("Vui lòng điền đầy đủ các trường có dấu *");
      return;
    }

    let emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      alert("Email không hợp lệ!");
      return;
    }

    let dateRegex = /^(0[1-9]|1[0-2])[\/\-](0[1-9]|[12]\d|3[01])[\/\-](\d{4})$/;
    if (!dateRegex.test(birthday)) {
      alert("Ngày sinh phải theo dạng MM/DD/YYYY!");
      return;
    }

    let parts = birthday.split(/[\/\-]/);
    let month = parseInt(parts[0]), day = parseInt(parts[1]), year = parseInt(parts[2]);
    let nowYear = new Date().getFullYear();
    if (month < 1 || month > 12 || year > nowYear) {
      alert("Ngày tháng năm sinh không hợp lệ!");
      return;
    }

    let zipRegex = /^\d{5}$/;
    if (!zipRegex.test(zip)) {
      alert("Zip code phải có đúng 5 chữ số!");
      return;
    }

    alert("Đăng ký thành công!");
  });
});
