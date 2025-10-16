$(document).ready(function(){
    $('#fileupload').change(function(){
        let fullPath = $(this).val().split('\\').pop();
        let fileName = fullPath.split('.').slice(0, -1).join('.');
        let extension = fullPath.split('.').pop();
        $('#filename').text('Tên file: ' + fileName + ' | Phần mở rộng: ' + extension);
    });
});
