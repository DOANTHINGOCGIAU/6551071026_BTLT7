$(document).ready(function () {
    $('#myTable').DataTable({
        "paging": true,      // Phân trang
        "searching": true,   // Tìm kiếm
        "ordering": true,    // Sắp xếp
        "language": {
            "search": "Tìm kiếm:",
            "lengthMenu": "Hiển thị _MENU_ dòng",
            "info": "Hiển thị _START_ đến _END_ của _TOTAL_ dòng"
        }
    });
});
