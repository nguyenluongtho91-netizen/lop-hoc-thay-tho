
/* [CODE129] NGÂN HÀNG ĐỀ: Môn học (có ⬆⬇ trên máy tính) -> Khối lớp -> Danh sách bài học (SGK thống nhất "Kết nối tri thức với cuộc sống", GDPT 2018)
   -> nút "Tạo ngân hàng đề" / "Cập nhật ngân hàng đề". Dữ liệu lưu localStorage (chạy tốt trên GitHub Pages).
   Móc nối nội dung sau: CODE129Bank.onLessonAction = function (info) {...}; CODE129Bank.setCount(info.key, soCau). */
(function () {
    'use strict';
    var LSK0 = 'matrix_bank_v1', LSQ0 = 'matrix_bank_questions_v1', qMem = null, qMemFor = '', applying = false;
    function lsk() { return LSK0 + (isStu() ? '_stu' : ''); }
    function lsq() { return LSQ0 + (isStu() ? '_stu' : ''); }
    var SUBJ = [
        ['Toán', '🧮', [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]], ['Tiếng Việt', '📖', [1, 2, 3, 4, 5]],
        ['Tiếng Anh', '🔤', [3, 4, 5, 6, 7, 8, 9, 10, 11, 12]], ['Đạo đức', '🌱', [1, 2, 3, 4, 5]], ['Giáo dục công dân', '⚖️', [6, 7, 8, 9]],
        ['Tự nhiên và Xã hội', '🌿', [1, 2, 3]], ['Khoa học', '🔬', [4, 5]], ['Khoa học tự nhiên', '🧪', [6, 7, 8, 9]],
        ['Lịch sử và Địa lí', '🗺️', [4, 5, 6, 7, 8, 9]], ['Vật lí', '⚛️', [6, 7, 8, 9, 10, 11, 12]], ['Hóa học', '⚗️', [6, 7, 8, 9, 10, 11, 112, 12]], ['Sinh học', '🧬', [6, 7, 8, 9, 10, 11, 12]],
        ['Lịch sử', '🏛️', [6, 7, 8, 9, 10, 11, 12]], ['Địa lí', '🌏', [6, 7, 8, 9, 10, 11, 12]], ['Giáo dục kinh tế và pháp luật', '⚖️', [10, 11, 12]],
        ['Tin học', '💻', [3, 4, 5, 6, 7, 8, 9, 10, 11, 12]], ['Công nghệ', '🔧', [3, 4, 5, 6, 7, 8, 9, 10, 11, 12]],
        ['Giáo dục quốc phòng và an ninh', '🛡️', [10, 11, 12]],


    ];
    /* Danh sách bài mẫu (# = tên chương). Các môn/lớp chưa có sẵn: giáo viên bấm "Thêm bài". Có thể sửa/xóa từng bài. */
    var CUR = {
        'Toán|0': '#Chặng 1: Số học & Tính toán gốc|Bài 1: Cộng, trừ, nhân, chia số nguyên (quy tắc dấu)|Bài 2: Phân số & số thập phân cơ bản|Bài 3: Lũy thừa, căn bậc hai & thứ tự thực hiện phép tính|Bài 4: Tỉ lệ thức, tỉ số phần trăm & quy tắc nhân chéo|#Chặng 2: Biến đổi đại số & Tìm x|Bài 5: Thu gọn biểu thức & quy tắc chuyển vế|Bài 6: Hằng đẳng thức đáng nhớ & phân tích đa thức|Bài 7: Tìm x cơ bản (phương trình bậc nhất một ẩn)|Bài 8: Giải bất phương trình bậc nhất cơ bản|#Chặng 3: Hàm số, Phương trình & Hệ phương trình|Bài 9: Hệ phương trình bậc nhất hai ẩn|Bài 10: Phương trình bậc hai & công thức nghiệm|Bài 11: Giải bài toán bằng cách lập phương trình|#Chặng 4: Hình học nền tảng|Bài 12: Góc, đường thẳng song song & tam giác cơ bản|Bài 13: Định lí Pythagore & tam giác đồng dạng|Bài 14: Công thức chu vi, diện tích & đường tròn cơ bản',
        'Hóa học|0': (window.CHEM_FOUNDATION_DATA && window.CHEM_FOUNDATION_DATA.curriculum) || '#Chặng 1: Ngôn ngữ Hóa học (Kí hiệu – Hóa trị – Công thức)|Bài 1: Nguyên tố hóa học, Kí hiệu & Nguyên tử khối thường gặp|Bài 2: Hóa trị, Số oxi hóa & Quy tắc lập công thức hóa học|Bài 3: Phân loại & Gọi tên chất vô cơ (Oxide – Acid – Base – Salt)',
        /* ================= TOÁN TIỂU HỌC (KẾT NỐI TRI THỨC VỚI CUỘC SỐNG) ================= */
        'Toán|1': '#Chương 1: Các số từ 0 đến 10|Bài 1: Nhận biết một số hình phẳng|Bài 2: Các số 1, 2, 3|Bài 3: Các số 4, 5, 6|Bài 4: Các số 7, 8, 9, 10|Bài 5: Số 0|Bài 6: Lớn hơn, bé hơn, bằng nhau|#Chương 2: Phép cộng, phép trừ trong phạm vi 10|Bài 7: Phép cộng trong phạm vi 10|Bài 8: Phép trừ trong phạm vi 10|#Chương 3: Các số trong phạm vi 100|Bài 9: Các số đến 20|Bài 10: Các số tròn chục|Bài 11: Các số có hai chữ số|#Chương 4: Độ dài và thời gian|Bài 12: Đo độ dài. Xăng-ti-mét|Bài 13: Tuần lễ. Xem đồng hồ và lịch',

        'Toán|2': '#Chương 1: Ôn tập và bổ sung|Bài 1: Ôn tập các số đến 100|Bài 2: Tia số. Số liền trước, số liền sau|Bài 3: Các thành phần của phép cộng, phép trừ|#Chương 2: Phép cộng, phép trừ có nhớ trong phạm vi 100|Bài 4: Phép cộng có nhớ trong phạm vi 100|Bài 5: Phép trừ có nhớ trong phạm vi 100|#Chương 3: Làm quen với hình phẳng và đo lường|Bài 6: Điểm. Đoạn thẳng. Đường thẳng|Bài 7: Đề-xi-mét. Ki-lô-gam. Lít|#Chương 4: Phép nhân và phép chia|Bài 8: Phép nhân. Bảng nhân 2 và bảng nhân 5|Bài 9: Phép chia. Bảng chia 2 và bảng chia 5',

        'Toán|3': '#Chương 1: Bảng nhân, bảng chia|Bài 1: Bảng nhân 3, bảng nhân 4|Bài 2: Bảng chia 3, bảng chia 4|Bài 3: Bảng nhân 6, 7, 8, 9|Bài 4: Bảng chia 6, 7, 8, 9|#Chương 2: Các số trong phạm vi 1000|Bài 5: Đọc, viết, so sánh các số trong phạm vi 1000|Bài 6: Phép cộng, phép trừ trong phạm vi 1000|#Chương 3: Hình học và đo lường|Bài 7: Góc vuông, góc không vuông|Bài 8: Chu vi tam giác, tứ giác, hình chữ nhật, hình vuông|Bài 9: Gam, mi-li-lít, nhiệt độ|#Chương 4: Các số trong phạm vi 100 000|Bài 10: Các số có bốn chữ số, năm chữ số|Bài 11: Diện tích hình chữ nhật, hình vuông',

        'Toán|4': '#Chương 1: Số tự nhiên|Bài 1: Ôn tập các số đến 100 000|Bài 2: Các số có sáu chữ số. Lớp triệu|Bài 3: Dãy số tự nhiên|Bài 4: Yến, tạ, tấn. Giây, thế kỉ|#Chương 2: Phép cộng và phép trừ|Bài 5: Phép cộng, phép trừ các số có nhiều chữ số|Bài 6: Tính chất giao hoán, kết hợp của phép cộng|#Chương 3: Phép nhân và phép chia|Bài 7: Nhân với số có một chữ số, hai chữ số|Bài 8: Chia cho số có một chữ số, hai chữ số|#Chương 4: Phân số|Bài 9: Khái niệm phân số. Phân số bằng nhau|Bài 10: Rút gọn và quy đồng mẫu số|Bài 11: Các phép tính cộng, trừ, nhân, chia phân số|#Chương 5: Hình học và đo lường|Bài 12: Góc nhọn, góc tù, góc bẹt|Bài 13: Hai đường thẳng vuông góc, song song|Bài 14: Hình bình hành, hình thoi',

        'Toán|5': '#Chương 1: Ôn tập phân số và số thập phân|Bài 1: Khái niệm số thập phân|Bài 2: Hàng của số thập phân. So sánh số thập phân|Bài 3: Viết các số đo đại lượng dưới dạng số thập phân|#Chương 2: Các phép tính với số thập phân|Bài 4: Phép cộng, phép trừ số thập phân|Bài 5: Phép nhân số thập phân|Bài 6: Phép chia số thập phân|#Chương 3: Hình học và đo lường|Bài 7: Hình tam giác. Diện tích hình tam giác|Bài 8: Hình thang. Diện tích hình thang|Bài 9: Hình tròn. Chu vi và diện tích hình tròn|Bài 10: Hình hộp chữ nhật và hình lập phương. Thể tích|#Chương 4: Tỉ số phần trăm và toán chuyển động đều|Bài 11: Khái niệm tỉ số phần trăm. Các bài toán về tỉ số phần trăm|Bài 12: Vận tốc, quãng đường, thời gian',

        /* ================= TOÁN THCS (KẾT NỐI TRI THỨC VỚI CUỘC SỐNG) ================= */
        'Toán|6': '#Chương 1: Tập hợp các số tự nhiên|Bài 1: Tập hợp|Bài 2: Cách ghi số tự nhiên|Bài 3: Thứ tự trong tập hợp các số tự nhiên|Bài 4: Phép cộng và phép trừ số tự nhiên|Bài 5: Phép nhân và phép chia số tự nhiên|Bài 6: Lũy thừa với số mũ tự nhiên|Bài 7: Thứ tự thực hiện các phép tính|#Chương 2: Tính chia hết trong tập hợp các số tự nhiên|Bài 8: Quan hệ chia hết và tính chất|Bài 9: Dấu hiệu chia hết|Bài 10: Số nguyên tố|Bài 11: Ước chung và ước chung lớn nhất|Bài 12: Bội chung và bội chung nhỏ nhất|#Chương 3: Số nguyên|Bài 13: Tập hợp các số nguyên|Bài 14: Phép cộng và phép trừ số nguyên|Bài 15: Quy tắc dấu ngoặc|Bài 16: Phép nhân số nguyên|Bài 17: Phép chia hết. Ước và bội của một số nguyên|#Chương 4: Một số hình phẳng trong thực tiễn|Bài 18: Tam giác đều. Hình vuông. Hình lục giác đều|Bài 19: Hình chữ nhật. Hình thoi. Hình bình hành. Hình thang cân|Bài 20: Chu vi và diện tích một số tứ giác đã học|#Chương 5: Tính đối xứng của hình phẳng trong tự nhiên|Bài 21: Hình có trục đối xứng|Bài 22: Hình có tâm đối xứng|#Chương 6: Phân số|Bài 23: Mở rộng phân số. Phân số bằng nhau|Bài 24: So sánh phân số. Hỗn số dương|Bài 25: Phép cộng và phép trừ phân số|Bài 26: Phép nhân và phép chia phân số|Bài 27: Hai bài toán về phân số|#Chương 7: Số thập phân|Bài 28: Số thập phân|Bài 29: Tính toán với số thập phân|Bài 30: Làm tròn và ước lượng|Bài 31: Một số bài toán về tỉ số và tỉ số phần trăm|#Chương 8: Những hình hình học cơ bản|Bài 32: Điểm và đường thẳng|Bài 33: Điểm nằm giữa hai điểm. Tia|Bài 34: Đoạn thẳng. Độ dài đoạn thẳng|Bài 35: Trung điểm của đoạn thẳng|Bài 36: Góc|Bài 37: Số đo góc|#Chương 9: Dữ liệu và xác suất thực nghiệm|Bài 38: Dữ liệu và thu thập dữ liệu|Bài 39: Bảng thống kê và biểu đồ tranh|Bài 40: Biểu đồ cột|Bài 41: Biểu đồ cột kép|Bài 42: Kết quả có thể và sự kiện trong trò chơi, thí nghiệm|Bài 43: Xác suất thực nghiệm',

        'Toán|7': '#Chương 1: Số hữu tỉ|Bài 1: Tập hợp các số hữu tỉ|Bài 2: Cộng, trừ, nhân, chia số hữu tỉ|Bài 3: Lũy thừa với số mũ tự nhiên của một số hữu tỉ|Bài 4: Thứ tự thực hiện các phép tính. Quy tắc chuyển vế|#Chương 2: Số thực|Bài 5: Làm quen với số thập phân vô hạn tuần hoàn|Bài 6: Số vô tỉ. Căn bậc hai số học|Bài 7: Tập hợp các số thực|#Chương 3: Góc và đường thẳng song song|Bài 8: Góc ở vị trí đặc biệt. Tia phân giác của một góc|Bài 9: Hai đường thẳng song song và dấu hiệu nhận biết|Bài 10: Tiên đề Euclid. Tính chất hai đường thẳng song song|Bài 11: Định lí và chứng minh định lí|#Chương 4: Tam giác bằng nhau|Bài 12: Tổng các góc trong một tam giác|Bài 13: Hai tam giác bằng nhau. Trường hợp bằng nhau thứ nhất của tam giác|Bài 14: Trường hợp bằng nhau thứ hai và thứ ba của tam giác|Bài 15: Các trường hợp bằng nhau của tam giác vuông|Bài 16: Tam giác cân. Đường trung trực của đoạn thẳng|#Chương 5: Thu thập và biểu diễn dữ liệu|Bài 17: Thu thập và phân loại dữ liệu|Bài 18: Biểu đồ hình quạt tròn|Bài 19: Biểu đồ đoạn thẳng|#Chương 6: Tỉ lệ thức và đại lượng tỉ lệ|Bài 20: Tỉ lệ thức|Bài 21: Tính chất của dãy tỉ số bằng nhau|Bài 22: Đại lượng tỉ lệ thuận|Bài 23: Đại lượng tỉ lệ nghịch|#Chương 7: Biểu thức đại số và đa thức một biến|Bài 24: Biểu thức đại số|Bài 25: Đa thức một biến|Bài 26: Phép cộng và phép trừ đa thức một biến|Bài 27: Phép nhân đa thức một biến|Bài 28: Phép chia đa thức một biến|#Chương 8: Làm quen với biến cố và xác suất của biến cố|Bài 29: Làm quen với biến cố|Bài 30: Làm quen với xác suất của biến cố|#Chương 9: Quan hệ giữa các yếu tố trong một tam giác|Bài 31: Quan hệ giữa góc và cạnh đối diện trong một tam giác|Bài 32: Quan hệ giữa đường vuông góc và đường xiên|Bài 33: Quan hệ giữa ba cạnh của một tam giác|Bài 34: Sự đồng quy của ba đường trung tuyến, ba đường phân giác trong một tam giác|Bài 35: Sự đồng quy của ba đường trung trực, ba đường cao trong một tam giác|#Chương 10: Một số hình khối trong thực tiễn|Bài 36: Hình hộp chữ nhật và hình lập phương|Bài 37: Hình lăng trụ đứng tam giác và hình lăng trụ đứng tứ giác',

        'Toán|8': '#Chương 1: Đa thức|Bài 1: Đơn thức|Bài 2: Đa thức|Bài 3: Phép cộng và phép trừ đa thức|Bài 4: Phép nhân đa thức|Bài 5: Phép chia đa thức cho đơn thức|#Chương 2: Hằng đẳng thức đáng nhớ và ứng dụng|Bài 6: Hiệu hai bình phương. Bình phương của một tổng hay một hiệu|Bài 7: Lập phương của một tổng hay một hiệu|Bài 8: Tổng và hiệu hai lập phương|Bài 9: Phân tích đa thức thành nhân tử|#Chương 3: Tứ giác|Bài 10: Tứ giác|Bài 11: Hình thang cân|Bài 12: Hình bình hành|Bài 13: Hình chữ nhật|Bài 14: Hình thoi và hình vuông|#Chương 4: Định lí Thalès|Bài 15: Định lí Thalès trong tam giác|Bài 16: Đường trung bình của tam giác|Bài 17: Tính chất đường phân giác của tam giác|#Chương 5: Dữ liệu và biểu đồ|Bài 18: Thu thập và phân loại dữ liệu|Bài 19: Biểu diễn dữ liệu bằng bảng, biểu đồ|Bài 20: Phân tích số liệu thống kê dựa vào biểu đồ|#Chương 6: Phân thức đại số|Bài 21: Phân thức đại số|Bài 22: Tính chất cơ bản của phân thức đại số|Bài 23: Phép cộng và phép trừ phân thức đại số|Bài 24: Phép nhân và phép chia phân thức đại số|#Chương 7: Phương trình bậc nhất và hàm số bậc nhất|Bài 25: Phương trình bậc nhất một ẩn|Bài 26: Giải bài toán bằng cách lập phương trình|Bài 27: Khái niệm hàm số và đồ thị của hàm số|Bài 28: Hàm số bậc nhất và đồ thị của hàm số bậc nhất|Bài 29: Hệ số góc của đường thẳng|#Chương 8: Mở đầu về tính xác suất của biến cố|Bài 30: Kết quả có thể và kết quả thuận lợi|Bài 31: Cách tính xác suất của biến cố bằng tỉ số|Bài 32: Mối liên hệ giữa xác suất thực nghiệm và xác suất ứng dụng|#Chương 9: Tam giác đồng dạng|Bài 33: Hai tam giác đồng dạng|Bài 34: Ba trường hợp đồng dạng của hai tam giác|Bài 35: Định lí Pythagore và ứng dụng|Bài 36: Các trường hợp đồng dạng của hai tam giác vuông|Bài 37: Hình đồng dạng|#Chương 10: Một số hình khối trong thực tiễn|Bài 38: Hình chóp tam giác đều|Bài 39: Hình chóp tứ giác đều',

        'Toán|9': '#Chương 1: Phương trình và hệ hai phương trình bậc nhất hai ẩn|Bài 1: Khái niệm phương trình và hệ hai phương trình bậc nhất hai ẩn|Bài 2: Giải hệ hai phương trình bậc nhất hai ẩn|Bài 3: Giải bài toán bằng cách lập hệ phương trình|#Chương 2: Phương trình và bất phương trình bậc nhất một ẩn|Bài 4: Phương trình quy về phương trình bậc nhất một ẩn|Bài 5: Bất đẳng thức và tính chất|Bài 6: Bất phương trình bậc nhất một ẩn|#Chương 3: Căn bậc hai và căn bậc ba|Bài 7: Căn bậc hai và căn thức bậc hai|Bài 8: Khai căn bậc hai với phép nhân và phép chia|Bài 9: Biến đổi đơn giản và rút gọn biểu thức chứa căn thức bậc hai|Bài 10: Căn bậc ba và căn thức bậc ba|#Chương 4: Hệ thức lượng trong tam giác vuông|Bài 11: Tỉ số lượng giác của góc nhọn|Bài 12: Một số hệ thức giữa cạnh, góc trong tam giác vuông và ứng dụng|#Chương 5: Đường tròn|Bài 13: Mở đầu về đường tròn|Bài 14: Cung và dây của một đường tròn|Bài 15: Độ dài cung tròn, diện tích hình quạt tròn và hình vành khuyên|Bài 16: Vị trí tương đối của đường thẳng và đường tròn|Bài 17: Vị trí tương đối của hai đường tròn|#Chương 6: Hàm số y = ax^2 (a khác 0). Phương trình bậc hai một ẩn|Bài 18: Hàm số y = ax^2 (a khác 0)|Bài 19: Phương trình bậc hai một ẩn|Bài 20: Định lí Viète và ứng dụng|Bài 21: Giải bài toán bằng cách lập phương trình|#Chương 7: Tần số và tần số tương đối|Bài 22: Bảng tần số và biểu đồ tần số|Bài 23: Bảng tần số tương đối và biểu đồ tần số tương đối|Bài 24: Bảng tần số, tần số tương đối ghép nhóm và biểu đồ|#Chương 8: Xác suất của biến cố trong một số mô hình xác suất đơn giản|Bài 25: Phép thử ngẫu nhiên và không gian mẫu|Bài 26: Xác suất của biến cố liên quan tới phép thử|#Chương 9: Đường tròn ngoại tiếp và đường tròn nội tiếp|Bài 27: Góc nội tiếp|Bài 28: Đường tròn ngoại tiếp và đường tròn nội tiếp của tam giác|Bài 29: Tứ giác nội tiếp|Bài 30: Đa giác đều|#Chương 10: Một số hình khối trong thực tiễn|Bài 31: Hình trụ và hình nón|Bài 32: Hình cầu',

        /* ================= TOÁN THPT (KẾT NỐI TRI THỨC VỚI CUỘC SỐNG) ================= */
        'Toán|10': '#Chương 1: Mệnh đề và tập hợp|Bài 1: Mệnh đề|Bài 2: Tập hợp và các phép toán trên tập hợp|#Chương 2: Bất phương trình và hệ bất phương trình bậc nhất hai ẩn|Bài 3: Bất phương trình bậc nhất hai ẩn|Bài 4: Hệ bất phương trình bậc nhất hai ẩn|#Chương 3: Hệ thức lượng trong tam giác|Bài 5: Giá trị lượng giác của một góc từ 0 độ đến 180 độ|Bài 6: Hệ thức lượng trong tam giác|#Chương 4: Vectơ|Bài 7: Các khái niệm mở đầu|Bài 8: Tổng và hiệu của hai vectơ|Bài 9: Tích của một vectơ với một số|Bài 10: Vectơ trong mặt phẳng tọa độ|Bài 11: Tích vô hướng của hai vectơ|#Chương 5: Các số đặc trưng đo xu thế trung tâm và mức độ phân tán của mẫu số liệu không ghép nhóm|Bài 12: Số gần đúng và sai số|Bài 13: Các số đặc trưng đo xu thế trung tâm|Bài 14: Các số đặc trưng đo mức độ phân tán|#Chương 6: Hàm số, đồ thị và ứng dụng|Bài 15: Hàm số và đồ thị|Bài 16: Hàm số bậc hai|Bài 17: Dấu của tam thức bậc hai|Bài 18: Phương trình quy về phương trình bậc hai|#Chương 7: Phương pháp tọa độ trong mặt phẳng|Bài 19: Phương trình đường thẳng|Bài 20: Vị trí tương đối giữa hai đường thẳng. Góc và khoảng cách|Bài 21: Đường tròn trong mặt phẳng tọa độ|Bài 22: Ba đường conic|#Chương 8: Đại số tổ hợp|Bài 23: Quy tắc đếm|Bài 24: Hoán vị, chỉnh hợp và tổ hợp|Bài 25: Nhị thức Newton|#Chương 9: Tính xác suất theo định nghĩa cổ điển|Bài 26: Biến cố và định nghĩa cổ điển của xác suất|Bài 27: Thực hành tính xác suất theo định nghĩa cổ điển',

        'Toán|11': '#Chương 1: Hàm số lượng giác và phương trình lượng giác|Bài 1: Giá trị lượng giác của góc lượng giác|Bài 2: Công thức lượng giác|Bài 3: Hàm số lượng giác|Bài 4: Phương trình lượng giác cơ bản|#Chương 2: Dãy số. Cấp số cộng và cấp số nhân|Bài 5: Dãy số|Bài 6: Cấp số cộng|Bài 7: Cấp số nhân|#Chương 3: Các số đặc trưng đo xu thế trung tâm của mẫu số liệu ghép nhóm|Bài 8: Mẫu số liệu ghép nhóm|Bài 9: Các số đặc trưng đo xu thế trung tâm|#Chương 4: Quan hệ song song trong không gian|Bài 10: Đường thẳng và mặt phẳng trong không gian|Bài 11: Hai đường thẳng song song|Bài 12: Đường thẳng và mặt phẳng song song|Bài 13: Hai mặt phẳng song song|Bài 14: Phép chiếu song song|#Chương 5: Giới hạn. Hàm số liên tục|Bài 15: Giới hạn của dãy số|Bài 16: Giới hạn của hàm số|Bài 17: Hàm số liên tục|#Chương 6: Hàm số mũ và hàm số lôgarit|Bài 18: Lũy thừa với số mũ thực|Bài 19: Lôgarit|Bài 20: Hàm số mũ và hàm số lôgarit|Bài 21: Phương trình và bất phương trình mũ, lôgarit|#Chương 7: Đạo hàm|Bài 22: Khái niệm đạo hàm. Ý nghĩa hình học của đạo hàm|Bài 23: Các quy tắc tính đạo hàm|Bài 24: Đạo hàm cấp hai|#Chương 8: Quan hệ vuông góc trong không gian|Bài 25: Hai đường thẳng vuông góc|Bài 26: Đường thẳng vuông góc với mặt phẳng|Bài 27: Hai mặt phẳng vuông góc|Bài 28: Khoảng cách trong không gian|Bài 29: Thể tích của một số khối đa diện|#Chương 9: Xác suất|Bài 30: Biến cố giao và quy tắc nhân xác suất|Bài 31: Biến cố hợp và quy tắc cộng xác suất',

        'Toán|12': '#Chương 1: Ứng dụng đạo hàm để khảo sát và vẽ đồ thị của hàm số|Bài 1: Tính đơn điệu và cực trị của hàm số|Bài 2: Giá trị lớn nhất và giá trị nhỏ nhất của hàm số|Bài 3: Đường tiệm cận của đồ thị hàm số|Bài 4: Khảo sát sự biến thiên và vẽ đồ thị của hàm số|Bài 5: Ứng dụng thực tế của đạo hàm|#Chương 2: Vectơ và hệ tọa độ trong không gian|Bài 6: Vectơ trong không gian|Bài 7: Hệ trục tọa độ trong không gian|Bài 8: Biểu thức tọa độ của các phép toán vectơ|#Chương 3: Các số đặc trưng đo mức độ phân tán cho mẫu số liệu ghép nhóm|Bài 9: Khoảng biến thiên và khoảng tứ phân vị|Bài 10: Phương sai và độ lệch chuẩn|#Chương 4: Nguyên hàm và tích phân|Bài 11: Nguyên hàm|Bài 12: Tích phân|Bài 13: Ứng dụng hình học của tích phân trong thực tiễn|#Chương 5: Phương pháp tọa độ trong không gian|Bài 14: Phương trình mặt phẳng|Bài 15: Phương trình đường thẳng trong không gian|Bài 16: Phương trình mặt cầu|#Chương 6: Xác suất có điều kiện|Bài 17: Xác suất có điều kiện|Bài 18: Công thức xác suất toàn phần và công thức Bayes',

        /* ================= HÓA HỌC (KẾT NỐI TRI THỨC VỚI CUỘC SỐNG) ================= */
        'Hóa học|6': '#Chương 1: Mở đầu|Bài 1: Giới thiệu về Khoa học tự nhiên|Bài 2: Các lĩnh vực chủ yếu của Khoa học tự nhiên|Bài 3: Quy định an toàn trong phòng thực hành|#Chương 2: Chất quanh ta|Bài 4: Các thể của chất và sự chuyển thể|Bài 5: Tính chất của chất|#Chương 3: Một số vật liệu, nhiên liệu, nguyên liệu thông dụng|Bài 6: Một số vật liệu thông dụng|Bài 7: Một số nhiên liệu thông dụng|Bài 8: Một số nguyên liệu thông dụng|Bài 9: Một số lương thực - thực phẩm thông dụng|#Chương 4: Hỗn hợp và tách chất|Bài 10: Hỗn hợp, chất tinh khiết - Dung dịch|Bài 11: Tách chất ra khỏi hỗn hợp',

        'Hóa học|7': '#Chương 1: Nguyên tử - Nguyên tố hóa học|Bài 1: Phương pháp và kĩ năng học tập môn KHTN|Bài 2: Nguyên tử|Bài 3: Nguyên tố hóa học|Bài 4: Sơ lược về bảng tuần hoàn các nguyên tố hóa học|#Chương 2: Phân tử - Liên kết hóa học|Bài 5: Phân tử - Đơn chất - Hợp chất|Bài 6: Giới thiệu về liên kết hóa học|Bài 7: Hóa trị và công thức hóa học',

        'Hóa học|8': '#Chương 1: Phản ứng hóa học|Bài 1: Sử dụng hóa chất, thiết bị cơ bản trong phòng thí nghiệm|Bài 2: Phản ứng hóa học|Bài 3: Định luật bảo toàn khối lượng và phương trình hóa học|Bài 4: Mol và tỉ khối của chất khí|Bài 5: Dung dịch và nồng độ dung dịch|Bài 6: Tính theo phương trình hóa học|Bài 7: Tốc độ phản ứng và chất xúc tác|#Chương 2: Một số hợp chất thông dụng|Bài 8: Acid|Bài 9: Base - Thang pH|Bài 10: Oxide|Bài 11: Muối|Bài 12: Phân bón hóa học',

        'Hóa học|9': '#Chương 1: Kim loại|Bài 1: Tính chất của kim loại - Dãy hoạt động hóa học|Bài 2: Tách kim loại và việc sử dụng hợp kim|Bài 3: Sự ăn mòn kim loại và bảo vệ kim loại|#Chương 2: Hợp chất hữu cơ - Hydrocarbon|Bài 4: Giới thiệu về hợp chất hữu cơ|Bài 5: Alkane|Bài 6: Alkene|Bài 7: Nguồn nhiên liệu (Dầu mỏ, khí thiên nhiên)|#Chương 3: Dẫn xuất hydrocarbon - Polymer|Bài 8: Ethylic alcohol|Bài 9: Acetic acid|Bài 10: Lipid - Chất béo|Bài 11: Carbohydrate - Glucose và Saccharose|Bài 12: Tinh bột và Cellulose|Bài 13: Protein|Bài 14: Polymer',

        'Hóa học|10': '#Chương 1: Cấu tạo nguyên tử|Bài 1: Thành phần của nguyên tử|Bài 2: Nguyên tố hóa học|Bài 3: Cấu trúc lớp vỏ electron nguyên tử|#Chương 2: Bảng tuần hoàn các nguyên tố hóa học|Bài 4: Cấu tạo bảng tuần hoàn|Bài 5: Xu hướng biến đổi tính chất|Bài 6: Định luật tuần hoàn và ý nghĩa|#Chương 3: Liên kết hóa học|Bài 7: Liên kết ion|Bài 8: Liên kết cộng hóa trị|Bài 9: Liên kết hydrogen và tương tác van der Waals|#Chương 4: Phản ứng oxi hóa - khử|Bài 10: Phản ứng oxi hóa - khử|#Chương 5: Năng lượng hóa học|Bài 11: Biến thiên enthalpy của phản ứng|#Chương 6: Tốc độ phản ứng hóa học|Bài 12: Tốc độ phản ứng hóa học|#Chương 7: Nguyên tố nhóm Halogen|Bài 13: Nhóm halogen|Bài 14: Hydrogen halide và hydrohalic acid',

        'Hóa học|11': '#Chương 1: Cân bằng hoá học|Bài 1: Khái niệm về cân bằng hoá học|Bài 2: Cân bằng trong dung dịch nước|#Chương 2: Nitrogen - Sulfur|Bài 4: Nitrogen|Bài 5: Ammonia • Muối ammonium|Bài 6: Một số hợp chất của nitrogen với oxygen|Bài 7: Sulfur và sulfur dioxide|Bài 8: Sulfuric acid và muối sulfate|#Chương 3: Đại cương về hoá học hữu cơ|Bài 10: Hợp chất hữu cơ và hoá học hữu cơ|Bài 11: Phương pháp tách biệt và tinh chế hợp chất hữu cơ|Bài 12: Công thức phân tử hợp chất hữu cơ|Bài 13: Cấu tạo hoá học hợp chất hữu cơ|#Chương 4: Hydrocarbon|Bài 15: Alkane|Bài 16: Hydrocarbon không no|Bài 17: Arene (Hydrocarbon thơm)|#Chương 5: Dẫn xuất halogen - Alcohol - Phenol|Bài 19: Dẫn xuất halogen|Bài 20: Alcohol|Bài 21: Phenol|#Chương 6: Hợp chất carbonyl - Carboxylic acid|Bài 22: Hợp chất carbonyl|Bài 23: Carboxylic acid',

        'Hóa học|112': '#Chương 1: Ester - Lipid|Bài 1: Ester - Lipid|Bài 2: Xà phòng và chất giặt rửa|#Chương 2: Carbohydrate|Bài 3: Glucose và Fructose|Bài 4: Saccharose và Maltose|Bài 5: Tinh bột và Cellulose|#Chương 3: Hợp chất chứa nitrogen|Bài 6: Amine|Bài 7: Amino acid và Peptide|Bài 8: Protein và Enzyme|#Chương 4: Polymer|Bài 9: Đại cương về polymer|Bài 10: Vật liệu polymer|#Chương 5: Pin điện và điện phân|Bài 11: Thế điện cực và nguồn điện hóa học|Bài 12: Điện phân|#Chương 6: Đại cương về kim loại|Bài 13: Cấu tạo và tính chất của kim loại|Bài 14: Hợp kim và sự ăn mòn kim loại|Bài 15: Tách kim loại và phương pháp điều chế|#Chương 7: Nguyên tố nhóm IA và IIA|Bài 16: Kim loại nhóm IA|Bài 17: Kim loại nhóm IIA|#Chương 8: Sơ lược về dãy kim loại chuyển tiếp thứ nhất và phức chất|Bài 18: Kim loại chuyển tiếp dãy thứ nhất|Bài 19: Phức chất',

        'Hóa học|12': '#Chương 1: Ester - Lipid|Bài 1: Ester - Lipid|Bài 2: Xà phòng và chất giặt rửa|#Chương 2: Carbohydrate|Bài 3: Glucose và Fructose|Bài 4: Saccharose và Maltose|Bài 5: Tinh bột và Cellulose|#Chương 3: Hợp chất chứa nitrogen|Bài 6: Amine|Bài 7: Amino acid và Peptide|Bài 8: Protein và Enzyme|#Chương 4: Polymer|Bài 9: Đại cương về polymer|Bài 10: Vật liệu polymer|#Chương 5: Pin điện và điện phân|Bài 11: Thế điện cực và nguồn điện hóa học|Bài 12: Điện phân|#Chương 6: Đại cương về kim loại|Bài 13: Cấu tạo và tính chất của kim loại|Bài 14: Hợp kim và sự ăn mòn kim loại|Bài 15: Tách kim loại và phương pháp điều chế|#Chương 7: Nguyên tố nhóm IA và IIA|Bài 16: Kim loại nhóm IA|Bài 17: Kim loại nhóm IIA|#Chương 8: Sơ lược về dãy kim loại chuyển tiếp thứ nhất và phức chất|Bài 18: Kim loại chuyển tiếp dãy thứ nhất|Bài 19: Phức chất|#Chuyên đề Ôn tập Kiến thức nền (Lớp 10 – 11)|Bài 20: Kiến thức nền Hóa học 10 (Liên kết, Nhiệt hóa học, Tốc độ, Halogen)|Bài 21: Kiến thức nền Hóa học 11 (Cân bằng, pH, N–S, Hữu cơ 11 & Phổ IR/MS)'
    };
    var st = { order: [], lessons: {}, q: {}, m: {}, perms: null, noAutoSub: {}, noAutoExam: {} }, path = [], modal, body, keepPath = false;
    function loadSt() {
        st = { order: [], lessons: {}, q: {}, m: {}, perms: null, noAutoSub: {}, noAutoExam: {} };
        try {
            var s = JSON.parse(localStorage.getItem(lsk()) || '{}');
            st.order = s.order || [];
            st.lessons = s.lessons || {};
            st.q = s.q || {};
            st.m = s.m || {};
            st.perms = s.perms || null;
            st.noAutoSub = (s.noAutoSub && typeof s.noAutoSub === 'object') ? s.noAutoSub : {};
            st.noAutoExam = (s.noAutoExam && typeof s.noAutoExam === 'object') ? s.noAutoExam : {};
        } catch (e) { }
    }
    loadSt();

    /* =========================================================================
       HỆ THỐNG PHÂN QUYỀN HỌC SINH ĐA CẤP (MULTI-TIER PERMISSION ENGINE)
       Quy tắc cấp quyền 3 cấp độ:
       1. Cấp Toàn bộ (Global): Áp dụng chung mặc định cho tất cả học sinh
          (Mặc định: chỉ môn Hóa học của Thầy Thọ; khối nào chỉ xem khối đó).
       2. Cấp Cả Lớp (Class): Áp dụng riêng cho từng lớp (Ví dụ: Lớp 10A1, 11A2...).
       3. Cấp Từng Bạn (Student): Áp dụng đặc cách cho Bạn A, Bạn B, Bạn C...
       Thứ tự ưu tiên phân giải quyền:
       Từng Bạn (Học sinh) > Cả Lớp > Toàn bộ học sinh (Global).
       ========================================================================= */
    function normKey(s) {
        return String(s || '').trim().toLowerCase().replace(/\s+/g, ' ');
    }
    function normKeyLoose(s) {
        return normKey(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd');
    }

    function normClassKey(s) {
        var str = normKey(s);
        return str.replace(/^(lớp|lop)\s*/i, '').replace(/\s+/g, '');
    }

    function normPracticeCfg(raw) {
        var r = (raw && typeof raw === 'object') ? raw : {};
        var mode = (r.mode === 'fixed_counts' || r.mode === 'auto_struct' || r.mode === 'all_questions') ? r.mode : 'student_choice';
        var shMode = (r.shuffleMode === 'questions' || r.shuffleMode === 'options' || r.shuffleMode === 'none') ? r.shuffleMode : 'both';
        var c = (r.counts && typeof r.counts === 'object') ? r.counts : {};
        return {
            mode: mode,
            counts: {
                NB: Math.max(0, parseInt(c.NB, 10) || 0),
                TH: Math.max(0, parseInt(c.TH, 10) || 0),
                VD: Math.max(0, parseInt(c.VD, 10) || 0)
            },
            timeMinutes: Math.max(0, parseInt(r.timeMinutes, 10) || 0),
            shuffleMode: shMode
        };
    }

    function defaultPermRule() {
        return {
            allowedSubjects: ['Hóa học'],
            gradeMode: 'my_grade_only', // 'my_grade_only' | 'all_grades' | 'custom_grades'
            customGrades: [10, 11, 12],
            lessonMode: 'all_lessons',  // 'all_lessons' | 'custom_lessons'
            allowedLessons: {},         // { "Hóa học|11": ["l1", "l2", ...] }
            practiceConfig: normPracticeCfg(null)
        };
    }

    function defaultPerms() {
        return {
            global: defaultPermRule(),
            classes: {},   // key: normClassKey -> { allowedSubjects, gradeMode, customGrades, originalName }
            students: {}   // key: normKey -> { allowedSubjects, gradeMode, customGrades, originalName, className }
        };
    }

    function getPerms() {
        var p = st.perms;
        if (!p || typeof p !== 'object') {
            try {
                var raw = localStorage.getItem('matrix_bank_student_perms_v1');
                if (raw) p = JSON.parse(raw);
            } catch (e) { }
        }
        var def = defaultPerms();
        if (!p) return def;
        // Tương thích ngược phiên bản cũ phẳng
        if (!p.global && (p.allowedSubjects || p.gradeMode)) {
            p = {
                global: {
                    allowedSubjects: (Array.isArray(p.allowedSubjects) && p.allowedSubjects.length) ? p.allowedSubjects : def.global.allowedSubjects,
                    gradeMode: p.gradeMode || def.global.gradeMode,
                    customGrades: (Array.isArray(p.customGrades) && p.customGrades.length) ? p.customGrades : def.global.customGrades
                },
                classes: {},
                students: {}
            };
        } else {
            if (!p.global) p.global = def.global;
            if (!p.classes || typeof p.classes !== 'object') p.classes = {};
            if (!p.students || typeof p.students !== 'object') p.students = {};
        }
        return p;
    }

    function syncBankBtnVisibility() {
        var stu = isStu();
        var allowed = !stu || (getEffectivePerms().allowedSubjects || []).length > 0;
        document.body.classList.toggle('bank-locked', !allowed);
        var btn = document.getElementById('btn-bank');
        if (btn) {
            if (stu && !allowed) {
                btn.classList.add('hidden');
                btn.hidden = true;
                btn.style.setProperty('display', 'none', 'important');
            } else {
                btn.classList.remove('hidden');
                btn.hidden = false;
                btn.style.removeProperty('display');
            }
        }
    }

    function pushPermsNow(newPerms) {
        try {
            var a = window.CloudSync && window.CloudSync.api ? window.CloudSync.api : null;
            if (a && a.req) {
                a.req('PUT', 's', 'bank/perms?print=silent', newPerms).catch(function () { });
                return;
            }
            if (window.__CLOUD_CONFIG__ && window.__CLOUD_CONFIG__.u && window.__CLOUD_CONFIG__.p) {
                var url = String(window.__CLOUD_CONFIG__.u).replace(/\/+$/, '') + '/s/' + window.__CLOUD_CONFIG__.p + '/bank/perms.json?print=silent';
                fetch(url, { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(newPerms) }).catch(function () { });
            }
        } catch (e) { }
    }

    function pullPermsFast() {
        var pReq = null;
        try {
            var a = window.CloudSync && window.CloudSync.api ? window.CloudSync.api : null;
            if (a && a.req) pReq = a.req('GET', 's', 'bank/perms');
        } catch (e) { }
        if (!pReq && window.__CLOUD_CONFIG__ && window.__CLOUD_CONFIG__.u && window.__CLOUD_CONFIG__.p) {
            var url = String(window.__CLOUD_CONFIG__.u).replace(/\/+$/, '') + '/s/' + window.__CLOUD_CONFIG__.p + '/bank/perms.json';
            pReq = fetch(url, { cache: 'no-store' }).then(function (r) { return r.ok ? r.json() : null; });
        }
        if (!pReq) { syncBankBtnVisibility(); return Promise.resolve(); }
        return pReq.then(function (p) {
            if (p && typeof p === 'object' && (p.global || p.classes || p.students || p.allowedSubjects)) {
                st.perms = p;
                try { localStorage.setItem('matrix_bank_student_perms_v1', JSON.stringify(p)); } catch (e) { }
            }
            syncBankBtnVisibility();
            try { if (window.CODE83Home && typeof CODE83Home.refresh === 'function') CODE83Home.refresh(); } catch (e) { }
            if (modal && modal.classList.contains('open') && editIdx < 0 && !editDirty) render(true);
        }).catch(function () { syncBankBtnVisibility(); });
    }

    function savePerms(newPerms) {
        st.perms = newPerms;
        try { localStorage.setItem('matrix_bank_student_perms_v1', JSON.stringify(newPerms)); } catch (e) { }
        try {
            applying = true;
            localStorage.setItem(lsk(), JSON.stringify(st));
        } catch (e) { } finally { applying = false; }
        pushPermsNow(newPerms);
        syncBankBtnVisibility();
        try { if (window.CODE83Home && typeof CODE83Home.refresh === 'function') CODE83Home.refresh(); } catch (e) { }
        try { BS.touch(true); } catch (e) { }
    }

    function getStudentName() {
        var name = '';
        try {
            var id = (typeof getStudentIdentity === 'function' ? getStudentIdentity() : null) || {};
            name = id.name || '';
        } catch (e) { }
        if (!name) {
            try {
                var el = document.getElementById('main-fullname-input');
                if (el) name = el.value || '';
            } catch (e) { }
        }
        if (!name) {
            try {
                var raw = localStorage.getItem('user_profiles_v1');
                if (raw) {
                    var p = JSON.parse(raw);
                    if (p && p.HS && p.HS.fullName) name = p.HS.fullName;
                }
            } catch (e) { }
        }
        return (name || '').trim();
    }

    function getStudentClassStr() {
        var cls = '';
        try {
            var id = (typeof getStudentIdentity === 'function' ? getStudentIdentity() : null) || {};
            cls = id.cls || '';
        } catch (e) { }
        if (!cls) {
            try {
                var el = document.getElementById('main-class-input');
                if (el) cls = el.value || '';
            } catch (e) { }
        }
        if (!cls) {
            try {
                var raw = localStorage.getItem('user_profiles_v1');
                if (raw) {
                    var p = JSON.parse(raw);
                    if (p && p.HS && p.HS.className) cls = p.HS.className;
                }
            } catch (e) { }
        }
        return (cls || '').trim();
    }

    function getStudentGradeNum() {
        var cls = getStudentClassStr();
        var m = String(cls).match(/\d+/);
        return m ? parseInt(m[0], 10) : 0;
    }

    function getStudentAllClassRecords() {
        var recs = [];
        var seen = {};
        var addRec = function (name, grade) {
            var n = String(name || '').trim();
            var g = String(grade || '').trim();
            var k = normClassKey(n || g);
            if (!k || seen[k]) return;
            seen[k] = 1;
            var m = String(g || n).match(/\d+/);
            recs.push({ name: n || g, key: k, gradeNum: m ? parseInt(m[0], 10) : 0 });
        };
        var loginCls = getStudentClassStr();
        var loginKey = normClassKey(loginCls);
        var loginGrade = getStudentGradeNum();
        if (loginCls) addRec(loginCls, loginCls);
        var myName = normKeyLoose(getStudentName());
        var myCode = '';
        try {
            var id = (typeof getStudentIdentity === 'function' ? getStudentIdentity() : null) || {};
            myCode = String(id.code || id.studentCode || '').trim().toLowerCase();
        } catch (e) { }
        if (!myCode) {
            try {
                var sess = JSON.parse(localStorage.getItem('hs_active_session_v1') || 'null');
                if (sess && sess.code) myCode = String(sess.code).trim().toLowerCase();
            } catch (e) { }
        }
        if (!myCode) {
            try {
                var rawU = localStorage.getItem('user_profiles_v1');
                if (rawU) {
                    var pu = JSON.parse(rawU);
                    if (pu && pu.HS && pu.HS.code) myCode = String(pu.HS.code).trim().toLowerCase();
                }
            } catch (e) { }
        }
        var isSameStudent = function (sCode, sNameStr, clsName, clsGrade) {
            var sc = String(sCode || '').trim().toLowerCase();
            if (myCode && sc) return sc === myCode;
            if (myName && sNameStr && normKeyLoose(sNameStr) === myName) {
                if (loginKey) {
                    var ck = normClassKey(clsName);
                    if (ck === loginKey) return true;
                    if (loginGrade > 0 && clsGrade > 0 && clsGrade === loginGrade) return true;
                    return false;
                }
                return true;
            }
            return false;
        };
        try {
            var myMap = JSON.parse(localStorage.getItem('matrix_my_classes_v1') || '{}');
            var cacheRaw = JSON.parse(localStorage.getItem('matrix_classnet_mycache_v1') || '[]');
            var cArr = Array.isArray(cacheRaw) ? cacheRaw : (Array.isArray(cacheRaw && cacheRaw.classes) ? cacheRaw.classes : []);
            var liveArr = (window.ClassNet && typeof window.ClassNet._classes === 'function') ? window.ClassNet._classes() : [];
            cArr.concat(liveArr).forEach(function (c) {
                if (!c) return;
                var cm = String(c.grade || c.name || '').match(/\d+/);
                var cGrade = cm ? parseInt(cm[0], 10) : 0;
                var hit = !!(c.id && myMap && myMap[c.id] && (!loginKey || normClassKey(c.name) === loginKey || (loginGrade > 0 && cGrade === loginGrade)));
                if (!hit && Array.isArray(c.sc)) {
                    hit = c.sc.some(function (s) {
                        return s && isSameStudent(s.c, s.n, c.name, cGrade);
                    });
                }
                if (!hit && window.ClassNet && typeof window.ClassNet._rosterHas === 'function' && (!loginKey || normClassKey(c.name) === loginKey || (loginGrade > 0 && cGrade === loginGrade)) && window.ClassNet._rosterHas(c)) {
                    hit = true;
                }
                if (!hit && myName && Array.isArray(c.rk)) {
                    hit = c.rk.some(function (r) { return isSameStudent('', r, c.name, cGrade); });
                }
                if (hit) addRec(c.name, c.grade || c.name);
            });
        } catch (e) { }
        try {
            var localCls = (typeof classesData !== 'undefined' && Array.isArray(classesData)) ? classesData : JSON.parse(localStorage.getItem('matrix_classes_v1') || '[]');
            if (Array.isArray(localCls)) {
                localCls.forEach(function (c) {
                    if (!c || !Array.isArray(c.students)) return;
                    var cm = String(c.grade || c.name || '').match(/\d+/);
                    var cGrade = cm ? parseInt(cm[0], 10) : 0;
                    var hit = c.students.some(function (s) {
                        if (!s) return false;
                        var cr = (typeof cmParseStudentCreds === 'function') ? cmParseStudentCreds(s) : { code: s.code || '' };
                        return isSameStudent(cr.code, s.name, c.name, cGrade);
                    });
                    if (hit) addRec(c.name, c.grade || c.name);
                });
            }
        } catch (e) { }
        return recs;
    }

    function getStudentAllGrades() {
        var grades = [];
        getStudentAllClassRecords().forEach(function (r) {
            if (r.gradeNum > 0 && grades.indexOf(r.gradeNum) < 0) grades.push(r.gradeNum);
        });
        return grades;
    }

    function buildEffectiveRule(scope, targetName, src) {
        var r = src || defaultPermRule();
        return {
            scope: scope,
            targetName: targetName,
            allowedSubjects: Array.isArray(r.allowedSubjects) ? r.allowedSubjects : ['Hóa học'],
            gradeMode: r.gradeMode || 'my_grade_only',
            customGrades: (Array.isArray(r.customGrades) && r.customGrades.length) ? r.customGrades : [10, 11, 12],
            lessonMode: r.lessonMode === 'custom_lessons' ? 'custom_lessons' : 'all_lessons',
            allowedLessons: (r.allowedLessons && typeof r.allowedLessons === 'object') ? r.allowedLessons : {},
            practiceConfig: normPracticeCfg(r.practiceConfig)
        };
    }

    function findClassPerm(pm, clsKey) {
        if (!clsKey || !pm || !pm.classes) return null;
        if (pm.classes[clsKey]) return pm.classes[clsKey];
        var cKeys = Object.keys(pm.classes);
        for (var ci = 0; ci < cKeys.length; ci++) {
            if (normClassKey(cKeys[ci]) === clsKey) return pm.classes[cKeys[ci]];
        }
        return null;
    }

    function getEffectivePerms(customIdent) {
        var pm = getPerms();
        if (!isStu() && !customIdent) return buildEffectiveRule('global', 'Giáo viên', pm.global || defaultPermRule());
        var sName = '';
        var sCls = '';
        if (customIdent) {
            sName = normKey(customIdent.name || '');
            sCls = normClassKey(customIdent.cls || customIdent.className || '');
        } else {
            sName = normKey(getStudentName());
            sCls = normClassKey(getStudentClassStr());
        }

        // 1. Cấp đặc cách riêng cho từng Bạn học sinh (Bạn A, Bạn B, Bạn C) - khớp cả có dấu và không dấu
        var sp = null;
        if (sName && pm.students) {
            if (pm.students[sName]) sp = pm.students[sName];
            else {
                var sLoose = normKeyLoose(sName);
                var sKeys = Object.keys(pm.students);
                for (var si = 0; si < sKeys.length; si++) {
                    var k0 = sKeys[si], v0 = pm.students[k0];
                    if (normKeyLoose(k0) === sLoose || (v0 && normKeyLoose(v0.originalName || '') === sLoose)) { sp = v0; break; }
                }
            }
        }
        if (sp) return buildEffectiveRule('student', sp.originalName || sName, sp);

        // 2. Cấp quyền theo TẤT CẢ các lớp học sinh đang thuộc (có trong lớp nào -> hưởng trọn quyền của lớp đó)
        var clsRecs = customIdent ? (sCls ? [{ name: customIdent.cls || customIdent.className, key: sCls, gradeNum: (String(sCls).match(/\d+/) ? parseInt(String(sCls).match(/\d+/)[0], 10) : 0) }] : []) : getStudentAllClassRecords();
        var matchedClassRules = [];
        var globalRule = buildEffectiveRule('global', 'Toàn bộ học sinh', pm.global || defaultPermRule());
        clsRecs.forEach(function (rec) {
            var cp = findClassPerm(pm, rec.key);
            matchedClassRules.push({ rec: rec, rule: cp ? buildEffectiveRule('class', cp.originalName || rec.name, cp) : globalRule, hasCustom: !!cp });
        });
        var customRules = matchedClassRules.filter(function (x) { return x.hasCustom; });
        var rulesToMerge = customRules.length ? customRules : matchedClassRules;
        if (rulesToMerge.length > 1 || customRules.length >= 1) {
            if (rulesToMerge.length === 1 && customRules.length === 1) return customRules[0].rule;
            var subjSet = [];
            var gradeSet = [];
            var anyAllGrades = false;
            var anyAllLessons = false;
            var mergedLessons = {};
            var names = [];
            var firstCustom = customRules.length ? customRules[0].rule : globalRule;
            var pickedPrac = firstCustom.practiceConfig;
            for (var pi = 0; pi < rulesToMerge.length; pi++) {
                var pr = rulesToMerge[pi].rule && rulesToMerge[pi].rule.practiceConfig;
                if (pr && pr.mode === 'student_choice') { pickedPrac = pr; break; }
            }
            rulesToMerge.forEach(function (item) {
                var r = item.rule;
                if (item.hasCustom) names.push(r.targetName);
                (r.allowedSubjects || []).forEach(function (sj) { if (subjSet.indexOf(sj) < 0) subjSet.push(sj); });
                if (r.gradeMode === 'all_grades') anyAllGrades = true;
                else if (r.gradeMode === 'custom_grades') (r.customGrades || []).forEach(function (g) { if (gradeSet.indexOf(g) < 0) gradeSet.push(g); });
                else if (item.rec.gradeNum > 0 && gradeSet.indexOf(item.rec.gradeNum) < 0) gradeSet.push(item.rec.gradeNum);
                if (r.lessonMode !== 'custom_lessons') anyAllLessons = true;
                else {
                    Object.keys(r.allowedLessons || {}).forEach(function (lk) {
                        var arr = mergedLessons[lk] = mergedLessons[lk] || [];
                        (r.allowedLessons[lk] || []).forEach(function (lid) { if (arr.indexOf(lid) < 0) arr.push(lid); });
                    });
                }
            });
            return {
                scope: customRules.length ? 'class' : 'global',
                targetName: names.length ? names.join(', ') : 'Toàn bộ học sinh',
                allowedSubjects: subjSet.length ? subjSet : globalRule.allowedSubjects,
                gradeMode: anyAllGrades ? 'all_grades' : (gradeSet.length ? 'custom_grades' : globalRule.gradeMode),
                customGrades: gradeSet.length ? gradeSet : globalRule.customGrades,
                lessonMode: anyAllLessons ? 'all_lessons' : 'custom_lessons',
                allowedLessons: anyAllLessons ? {} : mergedLessons,
                practiceConfig: pickedPrac
            };
        }

        // 3. Quy tắc chung cho Toàn bộ học sinh (Global)
        return globalRule;
    }

    var _thDocsMeta = {};
    var _thDocsLoaded = false;
    var LS_TH_META = 'matrix_bank_theory_meta_v1';
    try { var _tm0 = JSON.parse(localStorage.getItem(LS_TH_META) || '{}'); if (_tm0 && typeof _tm0 === 'object') _thDocsMeta = _tm0; } catch (e) { }
    function thApi() { return window.CloudSync && window.CloudSync.api; }
    function thKey(k) { return String(k || '').replace(/[.$#\[\]\/\u0000-\u001f\u007f]/g, '_'); }
    function thLoadMeta(force) {
        var a = thApi();
        if (!a || !a.effStu || !a.effStu()) return;
        if (_thDocsLoaded && !force) return;
        _thDocsLoaded = true;
        a.req('GET', 's', 'bank_theory_meta?cb=' + Date.now()).then(function (d) {
            _thDocsMeta = (d && typeof d === 'object') ? d : {};
            try { localStorage.setItem(LS_TH_META, JSON.stringify(_thDocsMeta)); } catch (e) { }
            if (typeof render === 'function') render(true);
        }).catch(function () { });
    }
    function thFmtSize(b) {
        b = Number(b) || 0;
        if (b < 1024) return b + ' B';
        if (b < 1048576) return (b / 1024).toFixed(1) + ' KB';
        return (b / 1048576).toFixed(2) + ' MB';
    }
    function thUpload(rawKey) {
        var a = thApi();
        if (!a || !a.teacherReady()) { alert('Vui lòng bật Đồng bộ Firebase trước khi tải tài liệu lên.'); return; }
        var inp = document.createElement('input');
        inp.type = 'file';
        inp.accept = '.pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document';
        inp.onchange = function () {
            var file = inp.files && inp.files[0];
            if (!file) return;
            if (file.size > 8 * 1024 * 1024) { alert('Tài liệu quá lớn (> 8 MB). Thầy vui lòng nén nhỏ file lại rồi tải lên nhé.'); return; }
            var reader = new FileReader();
            reader.onload = function () {
                var dataUrl = String(reader.result || '');
                var ek = thKey(rawKey);
                var meta = { name: file.name, type: file.type || 'application/octet-stream', size: file.size, at: Date.now() };
                if (typeof showAppToast === 'function') showAppToast('⏳ Đang tải tài liệu lý thuyết lên...', 'info');
                Promise.all([
                    a.req('PUT', 's', 'bank_theory_data/' + ek, { d: dataUrl, at: meta.at }),
                    a.req('PUT', 's', 'bank_theory_meta/' + ek, meta)
                ]).then(function () {
                    _thDocsMeta[ek] = meta;
                    try { localStorage.setItem(LS_TH_META, JSON.stringify(_thDocsMeta)); } catch (e) { }
                    if (typeof showAppToast === 'function') showAppToast('✅ Đã tải lên: ' + file.name, 'success');
                    if (typeof render === 'function') render(true);
                }).catch(function (err) {
                    alert('Lỗi tải tài liệu: ' + ((err && err.message) || err));
                });
            };
            reader.readAsDataURL(file);
        };
        inp.click();
    }
    function thDownload(rawKey, openPreview) {
        var a = thApi();
        if (!a) { alert('Chưa kết nối máy chủ.'); return; }
        var ek = thKey(rawKey);
        var meta = _thDocsMeta[ek];
        if (!meta) return;
        if (typeof showAppToast === 'function') showAppToast('⏳ Đang mở tài liệu...', 'info');
        a.req('GET', 's', 'bank_theory_data/' + ek).then(function (obj) {
            if (!obj || !obj.d) throw new Error('Không tìm thấy nội dung tài liệu.');
            if (openPreview && /pdf/i.test(meta.type || meta.name)) {
                var w = window.open('', '_blank');
                if (w) {
                    w.document.write('<html><head><title>' + esc(meta.name) + '</title></head><body style="margin:0"><iframe src="' + obj.d + '" style="border:0;width:100vw;height:100vh"></iframe></body></html>');
                    w.document.close();
                    return;
                }
            }
            var link = document.createElement('a');
            link.href = obj.d;
            link.download = meta.name || 'ly-thuyet';
            document.body.appendChild(link);
            link.click();
            link.remove();
        }).catch(function (err) {
            alert('Không mở được tài liệu: ' + ((err && err.message) || err));
        });
    }
    function thDelete(rawKey) {
        var a = thApi();
        if (!a || !a.teacherReady()) return;
        if (!confirm('Xóa tài liệu lý thuyết này?')) return;
        var ek = thKey(rawKey);
        Promise.all([
            a.req('DELETE', 's', 'bank_theory_data/' + ek),
            a.req('DELETE', 's', 'bank_theory_meta/' + ek)
        ]).then(function () {
            delete _thDocsMeta[ek];
            try { localStorage.setItem(LS_TH_META, JSON.stringify(_thDocsMeta)); } catch (e) { }
            if (typeof showAppToast === 'function') showAppToast('🗑️ Đã xóa tài liệu!', 'success');
            if (typeof render === 'function') render(true);
        }).catch(function () { alert('Lỗi xóa tài liệu.'); });
    }
    function bkGradeLabel(g, sj) {
        var n = +g;
        if (n === 0) return '🌱 CỦNG CỐ NỀN TẢNG';
        if (n === 112) return '📘 Lớp 12 – Nền tảng';
        if (n === 12 && String(sj || '').toLowerCase().replace(/hoá/g, 'hóa') === 'hóa học') return '🎯 Lớp 12 – Thi ĐH';
        return 'Lớp ' + g;
    }
    function gradesForSubject(subj) {
        var all = ((info(subj) && info(subj)[2]) || [6, 7, 8, 9, 10, 11, 12]).slice();
        var _slw = String(subj || '').toLowerCase().replace(/hoá/g, 'hóa');
        var _hasZero = (_slw === 'toán' || _slw === 'hóa học');
        if (_hasZero && all.indexOf(0) < 0) all.unshift(0);
        if (!isStu()) return all;
        var pm = getEffectivePerms();
        var has12 = function (list) { return Array.isArray(list) && list.indexOf(12) >= 0; };
        if (pm.gradeMode === 'all_grades') {
            return all;
        } else if (pm.gradeMode === 'custom_grades') {
            return all.filter(function (g) { return g === 0 || (g === 112 && _slw === 'hóa học' && has12(pm.customGrades)) || pm.customGrades.indexOf(g) >= 0; });
        } else {
            // 'my_grade_only' = Mặc định: Học sinh thuộc các lớp nào thì chỉ xem được đúng các khối đó!
            var stuGrades = getStudentAllGrades();
            if (!stuGrades.length) {
                var directG = getStudentGradeNum();
                if (directG > 0) stuGrades = [directG];
            }
            if (stuGrades.length) {
                return all.filter(function (g) { return g === 0 || (g === 112 && _slw === 'hóa học' && has12(stuGrades)) || stuGrades.indexOf(g) >= 0; });
            }
            return all.filter(function (g) { return g === 0 || (g === 112 && _slw === 'hóa học' && has12(pm.customGrades)) || pm.customGrades.indexOf(g) >= 0; });
        }
    }

    function getAvailableClassesAndStudents() {
        var res = { classes: [], students: [] };
        try {
            var raw = localStorage.getItem('matrix_classes_v1');
            var list = [];
            if (raw) {
                list = JSON.parse(raw);
            } else if (typeof classesData !== 'undefined' && Array.isArray(classesData)) {
                list = classesData;
            }
            if (Array.isArray(list)) {
                list.forEach(function (c) {
                    if (c && c.name) {
                        var cName = String(c.name).trim();
                        res.classes.push({
                            id: c.id,
                            name: cName,
                            grade: c.grade || '',
                            count: Array.isArray(c.students) ? c.students.length : 0
                        });
                        if (Array.isArray(c.students)) {
                            c.students.forEach(function (s) {
                                if (s && s.name) {
                                    res.students.push({
                                        id: s.id,
                                        name: String(s.name).trim(),
                                        className: cName
                                    });
                                }
                            });
                        }
                    }
                });
            }
        } catch (e) { }
        return res;
    }
    try { if (!isStu() && !localStorage.getItem(LSK0 + '_c137')) { st.lessons = {}; st.q = st.q || {}; localStorage.setItem(LSK0 + '_c137', '1'); } } catch (e) { }
    function save() { try { localStorage.setItem(lsk(), JSON.stringify(st)); } catch (e) { } if (!applying) BS.touch(false); }
    function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
    function isStu() { return document.body.classList.contains('is-student'); }
    function subjects() {
        var names = SUBJ.map(function (x) { return x[0]; });
        var o = st.order.filter(function (n) { return names.indexOf(n) >= 0; });
        names.forEach(function (n) { if (o.indexOf(n) < 0) o.push(n); });
        if (isStu()) {
            var pm = getEffectivePerms();
            return o.filter(function (n) { return (pm.allowedSubjects || []).indexOf(n) >= 0; });
        }
        return o;
    }
    function info(n) { return SUBJ.filter(function (x) { return x[0] === n; })[0]; }
    function defaultSubtopicsForLesson(sj, g, lessonName) {
        if (sj === 'Toán') {
            return ['Lý thuyết & Nhận biết', 'Bài tập cơ bản', 'Bài tập vận dụng & Nâng cao'];
        }
        if (sj !== 'Hóa học') return [];
        if (+g <= 7) {
            return ['Kiến thức trọng tâm', 'Câu hỏi nhận biết & Thông hiểu', 'Bài tập thực tiễn & Vận dụng'];
        }
        var t = String(lessonName || '').toLowerCase()
            .replace(/hoá/g, 'hóa').replace(/lý/g, 'lí').replace(/thuỷ/g, 'thủy');
        if (/alkane/.test(t)) return ['Đồng phân', 'Danh pháp', 'Tính chất vật lí', 'Tính chất hóa học', 'Điều chế & Ứng dụng', 'Bài tập Alkane'];
        if (/hydrocarbon không no|alkene/.test(t)) return ['Đồng phân', 'Danh pháp', 'Tính chất vật lí', 'Tính chất hóa học', 'Điều chế & Ứng dụng', 'Bài tập Alkene - Alkyne'];
        if (/arene/.test(t)) return ['Đồng phân & Danh pháp', 'Tính chất vật lí', 'Tính chất hóa học', 'Điều chế & Ứng dụng', 'Bài tập Arene'];
        if (/dẫn xuất halogen/.test(t)) return ['Đồng phân & Danh pháp', 'Tính chất vật lí', 'Tính chất hóa học', 'Điều chế & Ứng dụng', 'Bài tập Dẫn xuất halogen'];
        if (/alcohol/.test(t)) return ['Đồng phân', 'Danh pháp', 'Tính chất vật lí', 'Tính chất hóa học', 'Điều chế & Ứng dụng', 'Bài tập Alcohol'];
        if (/phenol/.test(t)) return ['Cấu tạo & Danh pháp', 'Tính chất vật lí', 'Tính chất hóa học', 'Điều chế & Ứng dụng', 'Bài tập Phenol'];
        if (/carbonyl/.test(t)) return ['Đồng phân & Danh pháp', 'Tính chất vật lí', 'Tính chất hóa học', 'Điều chế & Ứng dụng', 'Bài tập Aldehyde - Ketone'];
        if (/carboxylic|acetic/.test(t)) return ['Đồng phân', 'Danh pháp', 'Tính chất vật lí', 'Tính chất hóa học', 'Điều chế & Ứng dụng', 'Bài tập Carboxylic acid'];
        if (/ester/.test(t)) return ['Cấu tạo, Đồng phân & Danh pháp Ester', 'Tính chất vật lí & Tính chất hóa học Ester', 'Điều chế & Ứng dụng Ester', 'Chất béo (Lipid) & Bài tập xà phòng hóa'];
        if (/xà phòng/.test(t)) return ['Cấu tạo & Cơ chế giặt rửa', 'Phương pháp điều chế & Ứng dụng', 'Bài tập xà phòng & Chất giặt rửa'];
        if (/amino acid/.test(t)) return ['Cấu tạo, Đồng phân & Danh pháp', 'Tính chất vật lí', 'Tính chất hóa học', 'Peptide & Phản ứng màu biuret', 'Bài tập Amino acid - Peptide'];
        if (/amine/.test(t)) return ['Cấu tạo & Đồng phân', 'Danh pháp', 'Tính chất vật lí', 'Tính chất hóa học', 'Điều chế & Ứng dụng', 'Bài tập Amine'];
        if (/protein/.test(t)) return ['Cấu tạo & Tính chất vật lí', 'Tính chất hóa học', 'Vai trò sinh học & Ứng dụng'];
        if (/glucose|saccharose|tinh bột|lipid/.test(t)) return ['Cấu tạo phân tử & Trạng thái tự nhiên', 'Tính chất vật lí', 'Tính chất hóa học', 'Điều chế & Ứng dụng', 'Bài tập vận dụng'];
        if (/vật liệu polymer/.test(t)) return ['Chất dẻo & Vật liệu composite', 'Tơ, Cao su & Keo dán tổng hợp', 'Ứng dụng & Bảo vệ môi trường'];
        if (/polymer/.test(t)) return ['Khái niệm, Danh pháp & Cấu tạo', 'Tính chất vật lí & Tính chất hóa học', 'Phương pháp điều chế & Ứng dụng', 'Bài tập Polymer'];
        if (/tách biệt|tinh chế/.test(t)) return ['Phương pháp chưng cất & Chiết', 'Phương pháp kết tinh & Sắc kí cột', 'Bài tập tách biệt & Tinh chế'];
        if (/công thức phân tử/.test(t)) return ['Thành phần nguyên tố & Công thức đơn giản nhất', 'Phổ khối lượng (MS) & Phân tử khối', 'Bài tập lập công thức phân tử'];
        if (/hợp chất hữu cơ/.test(t) && /cấu tạo/.test(t)) return ['Thuyết cấu tạo hóa học', 'Đồng đẳng & Đồng phân', 'Bài tập viết đồng phân cấu tạo'];
        if (/hợp chất hữu cơ/.test(t)) return ['Khái niệm & Đặc điểm hợp chất hữu cơ', 'Phân loại & Nhóm chức – Phổ hồng ngoại (IR)', 'Bài tập nhận biết nhóm chức'];
        if (/nhiên liệu/.test(t)) return ['Dầu mỏ & Khí thiên nhiên', 'Khai thác, chế biến & Ứng dụng', 'Sử dụng nhiên liệu hiệu quả'];
        if (/cân bằng/.test(t) && /dung dịch/.test(t)) return ['Sự điện li & Chất điện li', 'Thuyết Acid – Base (Brønsted–Lowry)', 'pH của dung dịch & Chất chỉ thị', 'Chuẩn độ & Bài tập dung dịch'];
        if (/cân bằng/.test(t)) return ['Phản ứng thuận nghịch & Trạng thái cân bằng', 'Hằng số cân bằng Kc', 'Chuyển dịch cân bằng (Le Chatelier)', 'Bài tập cân bằng hóa học'];
        if (/hợp chất của nitrogen/.test(t)) return ['Oxide của nitrogen & Mưa acid', 'Nitric acid (HNO3): Cấu tạo & Tính chất vật lí', 'Tính chất hóa học & Ứng dụng HNO3', 'Bài tập HNO3'];
        if (/ammonia/.test(t)) return ['Cấu tạo & Tính chất vật lí', 'Tính chất hóa học NH3 & Muối ammonium', 'Điều chế & Ứng dụng', 'Bài tập NH3 & Muối ammonium'];
        if (/nitrogen/.test(t)) return ['Trạng thái tự nhiên & Tính chất vật lí', 'Tính chất hóa học', 'Điều chế & Ứng dụng', 'Bài tập Nitrogen'];
        if (/sulfuric/.test(t)) return ['Tính chất vật lí & Pha loãng H2SO4', 'Tính chất hóa học (H2SO4 loãng & đặc)', 'Muối sulfate & Nhận biết ion SO4²⁻', 'Điều chế & Bài tập H2SO4'];
        if (/sulfur/.test(t)) return ['Trạng thái tự nhiên & Tính chất vật lí', 'Tính chất hóa học Sulfur & SO2', 'Điều chế & Ứng dụng', 'Bài tập Sulfur & SO2'];
        if (/halogen|halide/.test(t)) return ['Cấu tạo & Tính chất vật lí', 'Tính chất hóa học', 'Điều chế, Nhận biết & Ứng dụng', 'Bài tập Halogen - Halide'];
        if (/thế điện cực/.test(t)) return ['Cặp oxi hóa – khử & Thế điện cực chuẩn', 'Pin điện hóa (Pin Galvani)', 'Bài tập suất điện động của pin'];
        if (/điện phân/.test(t)) return ['Nguyên tắc & Thứ tự điện phân', 'Điện phân dung dịch & Nóng chảy', 'Ứng dụng & Bài tập điện phân'];
        if (/tinh thể kim loại/.test(t)) return ['Cấu tạo nguyên tử & Tinh thể kim loại', 'Liên kết kim loại & Tính chất vật lí chung'];
        if (/tính chất.*kim loại/.test(t)) return ['Tính chất vật lí', 'Tính chất hóa học & Dãy hoạt động hóa học', 'Bài tập tính chất kim loại'];
        if (/tách kim loại/.test(t)) return ['Nguyên tắc tách kim loại', 'Phương pháp nhiệt luyện, thủy luyện, điện phân', 'Bài tập tách kim loại'];
        if (/hợp kim/.test(t)) return ['Khái niệm, Tính chất & Ứng dụng hợp kim', 'Một số hợp kim quan trọng'];
        if (/ăn mòn/.test(t)) return ['Ăn mòn hóa học & Ăn mòn điện hóa', 'Điều kiện & Cách bảo vệ kim loại', 'Bài tập ăn mòn kim loại'];
        if (/nhóm ia|nhóm iia/.test(t)) return ['Vị trí, Cấu tạo & Tính chất vật lí', 'Tính chất hóa học', 'Hợp chất quan trọng & Điều chế, Ứng dụng', 'Bài tập kim loại kiềm / kiềm thổ'];
        if (/chuyển tiếp/.test(t)) return ['Cấu hình electron & Số oxi hóa', 'Tính chất vật lí & Hóa học đặc trưng', 'Ứng dụng & Nhận biết ion'];
        if (/phức chất/.test(t)) return ['Khái niệm, Thành phần & Dạng hình học', 'Tính chất & Sự hình thành phức chất', 'Ứng dụng của phức chất'];
        if (/\b(acid|base|oxide|muối)\b/.test(t)) return ['Khái niệm, Phân loại & Danh pháp', 'Tính chất vật lí', 'Tính chất hóa học', 'Điều chế & Ứng dụng', 'Bài tập vận dụng'];
        if (/phân bón/.test(t)) return ['Phân loại & Thành phần dinh dưỡng', 'Điều chế & Sử dụng phân bón', 'Bài tập phân bón hóa học'];
        if (/mol|dung dịch|tính theo|bảo toàn/.test(t)) return ['Kiến thức & Công thức trọng tâm', 'Bài tập tính toán cơ bản', 'Bài tập tính toán nâng cao'];
        return ['Lý thuyết trọng tâm', 'Câu hỏi nhận biết & Thông hiểu', 'Bài tập vận dụng'];
    }
    function isExamEntry(x) {
        if (!x || x.h) return false;
        var id = String(x.id || ''), nm = String(x.n || '');
        return /^kt_/i.test(id) || /^\s*(?:📝|🎓)?\s*(?:kiểm\s*tra\s+(?:chương|giữa\s*k[ìi]|cuối\s*k[ìi])|luyện\s*đề)/i.test(nm);
    }
    function ensureClassExams(sj, g, base) {
        var k = sj + '|' + g;
        var dismissed = (st.noAutoExam && st.noAutoExam[k]) || {};
        if (dismissed === 'all') return base;
        var out = [], curCh = null, chItems = [];
        function hasChapterTest(items, chId) {
            return items.some(function (it) {
                return it.id === ('kt_' + chId) || /kiểm\s*tra\s*chương/i.test(String(it.n || ''));
            });
        }
        function hasChapterTongOn(items, chId) {
            return items.some(function (it) {
                return it.id === ('kt_to_' + chId) || /tổng\s*ôn\s+chương/i.test(String(it.n || ''));
            });
        }
        function flushChapter() {
            if (curCh && chItems.length && !curCh._isPeriodic) {
                var chTitleClean = String(curCh.n || '').replace(/^\s*#\s*/, '');
                if (!dismissed['kt_to_' + curCh.id] && !hasChapterTongOn(chItems, curCh.id)) {
                    out.push({ id: 'kt_to_' + curCh.id, n: '📚 Tổng ôn ' + chTitleClean });
                }
                if (!dismissed['kt_' + curCh.id] && !hasChapterTest(chItems, curCh.id)) {
                    out.push({ id: 'kt_' + curCh.id, n: '📝 Kiểm tra ' + chTitleClean });
                }
            }
            chItems = [];
        }
        (base || []).forEach(function (x) {
            if (x.h) {
                flushChapter();
                var isPer = x.id === 'c_ktdk' || /kiểm\s*tra\s*định\s*k[ìi]/i.test(String(x.n || ''));
                curCh = Object.assign({}, x, { _isPeriodic: isPer });
                out.push(x);
            } else {
                out.push(x);
                chItems.push(x);
            }
        });
        flushChapter();
        var stdExams = [
            { id: 'kt_gki', n: '📝 Kiểm tra Giữa kì I', re: /kiểm\s*tra\s+giữa\s*k[ìi]\s*(?:i|1)\b/i },
            { id: 'kt_cki', n: '📝 Kiểm tra Cuối kì I', re: /kiểm\s*tra\s+cuối\s*k[ìi]\s*(?:i|1)\b/i },
            { id: 'kt_gkii', n: '📝 Kiểm tra Giữa kì II', re: /kiểm\s*tra\s+giữa\s*k[ìi]\s*(?:ii|2)\b/i },
            { id: 'kt_ckii', n: '📝 Kiểm tra Cuối kì II', re: /kiểm\s*tra\s+cuối\s*k[ìi]\s*(?:ii|2)\b/i }
        ];
        if (Number(g) === 9) stdExams.push({ id: 'kt_vao10', n: '🎓 Luyện đề thi vào lớp 10', re: /vào\s*(?:lớp\s*)?10|tuyển\s*sinh\s*10/i });
        if (Number(g) === 12) stdExams.push({ id: 'kt_thpt', n: '🎓 Luyện đề Tốt nghiệp THPT', re: /tốt\s*nghiệp\s*thpt|luyện\s*đề\s*thpt/i });
        if (Number(g) === 9 || Number(g) === 12) stdExams.push({ id: 'kt_thitruong', n: '🏫 Luyện đề thi thử các trường', re: /thi\s*thử\s*các\s*trường/i });
        var need = stdExams.filter(function (ex) {
            if (dismissed[ex.id]) return false;
            return !out.some(function (x) { return !x.h && (x.id === ex.id || ex.re.test(String(x.n || ''))); });
        });
        if (need.length && !dismissed['c_ktdk']) {
            var hasPerHdr = out.some(function (x) { return x.h && (x.id === 'c_ktdk' || /kiểm\s*tra\s*định\s*k[ìi]/i.test(String(x.n || ''))); });
            if (!hasPerHdr) out.push({ id: 'c_ktdk', h: 1, n: '📝 Kiểm tra định kì (Giữa kì & Cuối kì)' });
            need.forEach(function (ex) { out.push({ id: ex.id, n: ex.n }); });
        }
        return out;
    }
    function autoEnrichSubtopics(sj, g, base) {
        if (!base || !base.length) return base;
        if (sj !== 'Hóa học' && sj !== 'Toán') return base;
        if (st.noAutoSub && st.noAutoSub[sj + '|' + g]) return base;
        if (base.some(function (x) { return !x.h && x.p; })) return base;
        var out = [];
        base.forEach(function (x) {
            out.push(x);
            if (!x.h && !x.p && !isExamEntry(x)) {
                if (+g === 0) {
                    out.push({ id: 'as_' + x.id + '_0', p: x.id, n: '📄 Kiến thức trọng tâm (Lý thuyết PDF / Word)', _isTheoryDoc: 1 });
                    out.push({ id: 'as_' + x.id + '_1', p: x.id, n: '📝 Làm bài tập' });
                } else {
                    defaultSubtopicsForLesson(sj, g, x.n).forEach(function (sn, idx) {
                        out.push({ id: 'as_' + x.id + '_' + idx, p: x.id, n: sn });
                    });
                }
            }
        });
        return out;
    }
    function lessons(sj, g) {
        var k = sj + '|' + g, base;
        if (st.lessons[k] && st.lessons[k].length) {
            base = st.lessons[k];
        } else {
            var raw = CUR[k];
            base = raw ? raw.split('|').map(function (t, i) { return t.charAt(0) === '#' ? { id: 'c' + i, h: 1, n: t.slice(1) } : { id: 'l' + i, n: t }; }) : [];
        }
        base = ensureClassExams(sj, g, base);
        return autoEnrichSubtopics(sj, g, base);
    }
    var expandedSub = {};
    var expandedCh = {};
    var bankOtherSubjExpanded = false;
    function visibleLessonsForStudent(sj, g) {
        var arr = lessons(sj, g);
        if (!isStu()) return arr;
        var pm = getEffectivePerms();
        if (pm.lessonMode !== 'custom_lessons') return arr;
        var map = pm.allowedLessons || {};
        var allowed = Array.isArray(map[sj + '|' + g]) ? map[sj + '|' + g] : [];
        if (!allowed.length) return [];
        var allowSet = {};
        allowed.forEach(function (id) { allowSet[String(id)] = 1; });
        var hasAllowedChild = {};
        arr.forEach(function (x) {
            if (!x.h && x.p && allowSet[x.id]) hasAllowedChild[x.p] = 1;
        });
        var out = [], pendingCh = null, chMatched = false;
        arr.forEach(function (x) {
            if (x.h) {
                pendingCh = x;
                chMatched = !!allowSet[x.id];
            } else if (!x.p) {
                var ownOk = chMatched || !!allowSet[x.id];
                var kidOk = !!hasAllowedChild[x.id];
                if (ownOk || kidOk) {
                    if (pendingCh) { out.push(pendingCh); pendingCh = null; }
                    out.push(ownOk ? x : Object.assign({}, x, { _subOnly: true }));
                }
            } else {
                if (chMatched || allowSet[x.id] || allowSet[x.p]) {
                    if (pendingCh) { out.push(pendingCh); pendingCh = null; }
                    out.push(x);
                }
            }
        });
        return out;
    }
    function setL(sj, g, arr) {
        var k = sj + '|' + g;
        st.lessons[k] = arr;
        st.noAutoSub = st.noAutoSub || {};
        if ((sj === 'Hóa học' || sj === 'Toán') && !arr.some(function (x) { return !x.h && x.p; })) {
            st.noAutoSub[k] = 1;
        } else {
            delete st.noAutoSub[k];
        }
        save();
    }
    function moveSubj(n, d) {
        var l = subjects(), i = l.indexOf(n), j = i + d;
        if (i < 0 || j < 0 || j >= l.length) return;
        var t = l[i]; l[i] = l[j]; l[j] = t; st.order = l; save(); render(true);
        /* [CODE158] vị trí mới được CỐ ĐỊNH (lưu máy + đồng bộ Firebase cho học sinh); giữ nguyên chỗ cuộn và nháy khung môn vừa chuyển */
        try {
            var cards = body.querySelectorAll('.bk-card');
            for (var ci = 0; ci < cards.length; ci++) if (cards[ci].getAttribute('data-sj') === n) { cards[ci].classList.add('bk-flash'); if (cards[ci].scrollIntoView) cards[ci].scrollIntoView({ block: 'nearest' }); break; }
        } catch (e) { }
    }
    var ARW = 'bk-mv';
    function crumb() {
        var h = '<div class="bk-crumb"><a data-go="0">📚 Ngân hàng đề</a>';
        if (path[0]) h += ' › <a data-go="1">' + esc(path[0]) + '</a>';
        if (path[1] !== undefined) h += path.length > 2 ? ' › <a data-go="2">' + esc(path[0]) + ' – ' + esc(bkGradeLabel(path[1], path[0])) + '</a>' : ' › <b>' + esc(path[0]) + ' – ' + esc(bkGradeLabel(path[1], path[0])) + '</b>';
        if (path[2]) h += ' › <b>' + esc(lessonName(path)) + '</b>';
        return h + '</div>';
    }
    /* [CODE138] ngân hàng câu hỏi: lưu / đọc câu hỏi từng bài (localStorage) */
    /* [CODE160] Câu hỏi ngân hàng đề lưu trong IndexedDB (hàng trăm MB, mỗi bài 1 bản ghi) thay cho localStorage (~5MB, gây lỗi "Không lưu được").
       Bộ nhớ đệm qMem giữ API đọc/ghi đồng bộ như cũ; dữ liệu cũ trong localStorage tự chuyển sang IndexedDB rồi xóa khỏi localStorage. */
    var QDB = {};
    function qdb() {
        var mk = lsq();
        if (QDB[mk]) return QDB[mk];
        var s = QDB[mk] = { name: mk, saved: {}, rec: null, merged: false, chain: Promise.resolve(), warned: false };
        s.dbP = new Promise(function (res) {
            try {
                var rq = indexedDB.open('mxbank_' + mk, 1);
                rq.onupgradeneeded = function () { rq.result.createObjectStore('q', { keyPath: 'k' }); };
                rq.onsuccess = function () { res(rq.result); };
                rq.onerror = rq.onblocked = function () { res(null); };
            } catch (e) { res(null); }
        });
        s.loadP = s.dbP.then(function (db) {
            if (!db) return null;
            return new Promise(function (res) {
                try {
                    var out = {}, rq = db.transaction('q', 'readonly').objectStore('q').getAll();
                    rq.onsuccess = function () { (rq.result || []).forEach(function (r) { out[r.k] = { q: r.q, t: r.t || 0 }; }); res(out); };
                    rq.onerror = function () { res(null); };
                } catch (e) { res(null); }
            });
        }).then(function (rec) {
            s.rec = rec || {};
            if (qMemFor === s.name) applyRec(s);
        });
        return s;
    }
    function applyRec(s) {
        if (s.merged || !s.rec || !qMem || qMemFor !== s.name) return;
        s.merged = true;
        var changed = false;
        Object.keys(s.rec).forEach(function (k) {
            var r = s.rec[k], c = qMem[k];
            if (!c || (r.t || 0) > (c.t || 0)) { qMem[k] = r; changed = true; }
            s.saved[k] = r.t || 0;
        });
        persist(s);   /* đưa dữ liệu cũ còn trong localStorage (nếu có) sang IndexedDB */
        if (changed) {
            try { if (modal && modal.classList.contains('open') && editIdx < 0 && !editDirty) render(true); } catch (e) { }
            try { window.dispatchEvent(new CustomEvent('code129-bank-ready')); } catch (e) { }
        }
    }
    function persist(s) {
        s.chain = s.chain.then(function () { return s.loadP; }).then(function () { return s.dbP; }).then(function (db) {
            var snap = qMem && qMemFor === s.name ? qMem : null;
            if (!snap) return;
            if (!db) {   /* trình duyệt không có IndexedDB: thử localStorage, nếu đầy thì chỉ giữ tạm trong phiên */
                try { localStorage.setItem(s.name, JSON.stringify(snap)); }
                catch (e) { if (!s.warned) { s.warned = true; try { status('⚠ Trình duyệt không cho lưu lâu dài: ngân hàng đề chỉ giữ tạm đến khi đóng trang. Hãy bấm ĐỒNG BỘ LÊN để lưu lên máy chủ.'); setTimeout(unstatus, 7000); } catch (e2) { } } }
                return;
            }
            return new Promise(function (res) {
                try {
                    var tx = db.transaction('q', 'readwrite'), os = tx.objectStore('q'), kr = os.getAllKeys();
                    kr.onsuccess = function () {
                        (kr.result || []).forEach(function (k) { if (!snap[k]) { os.delete(k); delete s.saved[k]; } });
                        Object.keys(snap).forEach(function (k) {
                            var t = snap[k].t || 0;
                            if (s.saved[k] !== t) { os.put({ k: k, q: snap[k].q || [], t: t }); s.saved[k] = t; }
                        });
                    };
                    tx.oncomplete = function () { try { localStorage.removeItem(s.name); } catch (e) { } res(true); };
                    tx.onabort = tx.onerror = function () {
                        s.saved = {};
                        if (!s.warned) { s.warned = true; try { status('⚠ Không ghi được vào bộ nhớ trình duyệt (có thể ổ đĩa đầy). Hãy bấm ĐỒNG BỘ LÊN để lưu lên máy chủ.'); setTimeout(unstatus, 7000); } catch (e2) { } }
                        res(false);
                    };
                } catch (e) { res(false); }
            });
        });
        return s.chain;
    }
    function readQ() {
        var mk = lsq();
        if (qMem && qMemFor === mk) return qMem;
        var o = {}; try { o = JSON.parse(localStorage.getItem(mk) || '{}') || {}; } catch (e) { }
        qMem = o; qMemFor = mk;
        var s = qdb(); applyRec(s);
        return qMem;
    }
    function writeQ(o) { qMem = o; qMemFor = lsq(); persist(qdb()); return true; }
    try { readQ(); } catch (e) { }   /* mở IndexedDB và nạp dữ liệu ngay khi tải trang */
    function getQuestions(key) { var o = readQ(); return (o[key] && o[key].q) ? o[key].q : []; }
    function lvCount(arr) { var c = { NB: 0, TH: 0, VD: 0, VDC: 0 }; arr.forEach(function (x) { if (c[x.level] != null) c[x.level]++; }); return c; }
    function saveQuestions(key, arr) {
        var o = readQ(); o[key] = { q: arr, t: Date.now() };
        if (!writeQ(o)) { console.error('[CODE138] quota'); return false; }
        st.q[key] = arr.length; st.m[key] = lvCount(arr); save(); return true;
    }
    function removeQuestions(key) {
        var o = readQ(); if (o[key]) { delete o[key]; writeQ(o); }
        delete st.q[key]; delete st.m[key]; save();
    }
    function lvText(key) {
        var m = st.m && st.m[key]; if (!m) return '';
        var t = (m.NB ? ' • NB ' + m.NB : '') + (m.TH ? ' • TH ' + m.TH : '') + (m.VD ? ' • VD ' + m.VD : '') + (m.VDC ? ' • VDC ' + m.VDC : '');
        return t;
    }
    function exportBank() {
        var data = { app: 'matrix-bank', v: 1, state: st, questions: readQ() }, a = document.createElement('a');
        a.href = URL.createObjectURL(new Blob([JSON.stringify(data)], { type: 'application/json' }));
        a.download = 'ngan-hang-de_' + new Date().toISOString().slice(0, 10) + '.json';
        document.body.appendChild(a); a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 500);
    }
    function importBank() {
        var inp = document.createElement('input'); inp.type = 'file'; inp.accept = '.json,application/json';
        inp.onchange = function () {
            var f = inp.files && inp.files[0]; if (!f) return;
            var r = new FileReader();
            r.onload = function () {
                try {
                    var d = JSON.parse(r.result);
                    if (!d || d.app !== 'matrix-bank' || !d.state) throw new Error('Không phải file sao lưu ngân hàng đề.');
                    if (!confirm('Khôi phục sẽ GHI ĐÈ toàn bộ ngân hàng đề hiện có trên trình duyệt này. Tiếp tục?')) return;
                    if (!writeQ(d.questions || {})) throw new Error('Bộ nhớ trình duyệt đầy.');
                    st.order = d.state.order || []; st.lessons = d.state.lessons || {}; st.q = d.state.q || {}; st.m = d.state.m || {};
                    save(); BS.touch(true); render(); status('Đã khôi phục ngân hàng đề.'); setTimeout(unstatus, 2500);
                } catch (e) { alert('Không khôi phục được: ' + (e && e.message ? e.message : e)); }
            };
            r.readAsText(f);
        };
        inp.click();
    }
    /* [CODE139] XEM CÂU HỎI của từng bài trong ngân hàng đề (+ sửa / xóa từng câu) */
    function lessonName(p) {
        var a = lessons(p[0], p[1]);
        for (var i = 0; i < a.length; i++) {
            if (a[i].id === p[2]) {
                if (a[i].p) {
                    for (var j = 0; j < a.length; j++) if (a[j].id === a[i].p) return a[j].n + ' › ' + a[i].n;
                }
                return a[i].n;
            }
        }
        return '';
    }
    function fmtQ(t) {
        t = String(t == null ? '' : t);
        try { if (typeof window.formatMathAndChemHTML === 'function') return window.formatMathAndChemHTML(t); } catch (e) { }
        return esc(t);
    }
    /* [CODE143] Hình vẽ trong câu hỏi / đáp án / lời giải tự động căn giữa. Ảnh công thức nhỏ nằm trong dòng chữ giữ nguyên. */
    function markFig(img) {
        if (!img || img.tagName !== 'IMG' || !img.closest || !img.closest('.bk-view') || img.closest('.katex')) return;
        if (img.hasAttribute('data-al')) { img.classList.remove('bk-fig'); return; }   /* [CODE161] ảnh đã có căn lề theo file nguồn */
        var nw = img.naturalWidth, nh = img.naturalHeight; if (!nw || !nh) return;
        var sw = parseFloat(img.style.width) || 0, dw = sw || nw, dh = nh * dw / nw;
        if (dh >= 60 || dw >= 300) img.classList.add('bk-fig'); else img.classList.remove('bk-fig');
    }
    /* [CODE144] Lời giải mặc định ẨN (nút "💡 XEM HƯỚNG DẪN"); trạng thái mở chỉ giữ trong lúc xem 1 bài, đổi bài/xóa câu thì ẩn lại */
    function resetSol() { var o = window.LVSO; if (!o) return; Object.keys(o).forEach(function (k) { if (k.indexOf('bk_') === 0) delete o[k]; }); }
    var lvFilter = 'all';
    var LVL = [['NB', 'NHẬN BIẾT', 'Nhận biết'], ['TH', 'THÔNG HIỂU', 'Thông hiểu'], ['VD', 'VẬN DỤNG', 'Vận dụng'], ['VDC', 'VẬN DỤNG CAO', 'Vận dụng cao'], ['', 'CHƯA PHÂN MỨC ĐỘ', 'Chưa phân mức']];
    function lvOf(x) { return (x.level === 'NB' || x.level === 'TH' || x.level === 'VD' || x.level === 'VDC') ? x.level : ''; }
    function viewHtml() {
        /* [CODE142] Phân loại theo mức độ: bộ lọc Nhận biết / Thông hiểu / Vận dụng; luôn hiện đủ 3 nhóm chính; đổi mức độ nhanh ngay trên thẻ. Hiển thị câu hỏi dùng thẻ làm bài. */
        var key = path.join('|'), qs = getQuestions(key), stu = isStu(), B = window.BKView;
        var h = '<div class="bk-view"><div class="bk-tools"><b>' + esc(lessonName(path)) + '</b>' + (stu ? '' : '<span>' + (qs.length ? '<button class="bk-b" data-aisolvelesson="1" style="background:linear-gradient(135deg,#7c3aed,#4f46e5);color:#fff;font-weight:800;" title="Soạn lời giải chi tiết cho các câu còn thiếu trong bài này">✨ Giải chi tiết</button>' : '') + '<button class="bk-b bk-up" data-act2="' + esc(path[2]) + '">➕ Cập nhật ngân hàng đề</button>' + (qs.length ? '<button class="bk-b bk-rm" data-qdelall="1" title="Xóa tất cả câu hỏi của bài này">🗑 Xóa toàn bộ câu hỏi</button>' : '') + '</span>') + '</div>';
        if (!qs.length) return h + '<div class="bk-empty"><b>Bài này chưa có câu hỏi</b><span>Bấm "Cập nhật ngân hàng đề" để thêm câu hỏi.</span></div></div>';
        if (!B) return h + '<div class="bk-empty"><b>Chưa tải xong giao diện câu hỏi</b><span>Hãy tải lại trang (Ctrl+F5) rồi mở lại.</span></div></div>';
        var ordered = [], cnt = { NB: 0, TH: 0, VD: 0, VDC: 0, '': 0 };
        LVL.forEach(function (L) {
            ['mc', 'tf', 'sa'].forEach(function (t) {
                qs.forEach(function (x, i) {
                    var tt = (x.type === 'tf' || x.type === 'sa') ? x.type : 'mc';
                    if (lvOf(x) === L[0] && tt === t) { ordered.push(Object.assign({}, x, { id: 'bk_' + i, type: t, _oi: i, _lv: L[0] })); cnt[L[0]]++; }
                });
            });
        });
        if (lvFilter !== 'all' && lvFilter !== 'none' && !cnt.hasOwnProperty(lvFilter)) lvFilter = 'all';
        /* thanh lọc mức độ */
        h += '<div class="bk-flt"><button class="bk-fc' + (lvFilter === 'all' ? ' on' : '') + '" data-lvf="all">Tất cả <span>(' + qs.length + ')</span></button>';
        LVL.forEach(function (L) {
            var code = L[0] || 'none';
            if (cnt[L[0]] || L[0] === 'NB' || L[0] === 'TH' || L[0] === 'VD' || lvFilter === code)
                h += '<button class="bk-fc' + (lvFilter === code ? ' on' : '') + '" data-lvf="' + code + '">' + L[2] + ' <span>(' + cnt[L[0]] + ')</span></button>';
        });
        h += '</div>';
        var nm = B.numMap(ordered), ctx = { nm: nm };
        window.LVSO = window.LVSO || {};
        LVL.forEach(function (L) {
            var code = L[0] || 'none', main = (L[0] === 'NB' || L[0] === 'TH' || L[0] === 'VD');
            if (lvFilter === 'all' ? !(cnt[L[0]] || main) : lvFilter !== code) return;
            h += '<div class="bk-lvh bk-lvh-' + code + '">' + L[1] + ' <span>(' + cnt[L[0]] + ' câu)</span></div>';
            var items = ordered.filter(function (o) { return o._lv === L[0]; });
            if (!items.length) { h += '<div class="bk-lve">Chưa có câu hỏi ở mức độ này.' + (stu ? '' : ' Chọn mức độ ở mục "🎯 Mức độ" của từng câu để phân loại.') + '</div>'; return; }
            var lastT = null;
            h += '<div class="qc-live">';
            items.forEach(function (q) {
                if (window.LVSO[q.id] !== true) window.LVSO[q.id] = false;   /* [CODE145] mặc định ẨN hướng dẫn; chỉ mở khi giáo viên bấm "XEM HƯỚNG DẪN" */
                if (q.type !== lastT) { h += B.partHd(q.type); lastT = q.type; }
                if (!stu && q._oi === editIdx) { h += editFormHtml(qs[q._oi], q._oi, q.type, (nm[q.id] || {}).num || ''); return; }
                var fallbackSol = '';
                if (!q.solution || !String(q.solution).trim()) {
                    if (q.type === 'mc' && q.correct) {
                        var cOpt = Array.isArray(q.options) ? q.options.filter(function (o) { return o && String(o.letter).toUpperCase() === String(q.correct).toUpperCase(); })[0] : null;
                        fallbackSol = 'Đáp án đúng: ' + q.correct + (cOpt && cOpt.text ? ' (' + cOpt.text + ')' : '') + '\n(Bấm "✨ Giải chi tiết" ở thanh trên để tự động bổ sung lời giải chi tiết từng bước).';
                    } else if (q.type === 'sa' && q.shortAnswer != null && q.shortAnswer !== '') {
                        fallbackSol = 'Đáp án đúng: ' + q.shortAnswer + '\n(Bấm "✨ Giải chi tiết" ở thanh trên để tự động bổ sung lời giải chi tiết từng bước).';
                    } else if (q.type === 'tf' && Array.isArray(q.tfAnswers) && q.tfAnswers.length) {
                        fallbackSol = 'Đáp án đúng: ' + q.tfAnswers.map(function (v, idxT) { return 'abcd'[idxT] + ') ' + (v ? 'Đúng' : 'Sai'); }).join(' • ') + '\n(Bấm "✨ Giải chi tiết" ở thanh trên để tự động bổ sung lời giải chi tiết từng bước).';
                    }
                }
                var k = { correct: q.correct, tf: q.tfAnswers, sa: q.shortAnswer, sol: (q.solution && String(q.solution).trim()) ? q.solution : fallbackSol, tfSol: q.tfSol || [] };
                var a = q.type === 'sa' ? { value: String(q.shortAnswer == null ? '' : q.shortAnswer) } : null;
                var c = B.card(q, a, k, null, false, ctx, {});
                if (!stu) c = c.replace(/^<div[^>]*>/, function (m) {
                    var sel = LVL.map(function (V) { return '<option value="' + V[0] + '"' + (V[0] === q._lv ? ' selected' : '') + '>' + (V[0] ? V[2] : 'Chưa chọn') + '</option>'; }).join('');
                    return m + '<div class="bk-ctb"><label class="bk-lsl">🎯 Mức độ <select class="bk-lsel" data-qlv="' + q._oi + '">' + sel + '</select></label><span class="bk-sp"></span><button class="bk-b" data-qedit="' + q._oi + '">✏️ Chỉnh sửa</button><button class="bk-b bk-rm" data-qdel="' + q._oi + '">🗑 Xóa</button></div>';
                });
                h += c;
            });
            h += '</div>';
        });
        return h + '<div class="bk-ver">Phiên bản CODE145 • Hướng dẫn giải mặc định ẩn – bấm "XEM HƯỚNG DẪN" ở từng câu để hiện</div></div>';
    }
    function setLevel(i, v, sel) {
        var key = path.join('|'), qs = getQuestions(key), q = qs[i];
        if (!q) return;
        if (editIdx >= 0 && editDirty) { alert('Hãy lưu hoặc hủy câu đang chỉnh sửa trước khi đổi mức độ câu khác.'); if (sel) sel.value = lvOf(q); return; }
        if (v) q.level = v; else delete q.level;
        if (!saveQuestions(key, qs)) { alert('Không lưu được thay đổi (bộ nhớ trình duyệt đầy).'); return; }
        render(true);
    }
    /* [CODE141] SỬA TRỰC TIẾP: bấm "Chỉnh sửa" => thẻ câu hỏi đó chuyển thành biểu mẫu ngay tại chỗ (ảnh/bảng nhúng được rút gọn thành [[HÌNH n]]) */
    var editIdx = -1, editHolder = [], editDirty = false;
    var MASK_RE = /@@(?:IMG|TBL)_[A-Za-z0-9+\/=_-]+(?:~\d+x\d+)?@@|<img\b[^>]*>/gi;
    function maskT(t) {
        return String(t == null ? '' : t).replace(MASK_RE, function (tk) {
            var i = editHolder.indexOf(tk); if (i < 0) { editHolder.push(tk); i = editHolder.length - 1; }
            return (tk.slice(0, 5) === '@@TBL' ? '[[BẢNG ' : '[[HÌNH ') + (i + 1) + ']]';
        });
    }
    function unmaskT(t) { return String(t == null ? '' : t).replace(/\[\[(?:HÌNH|BẢNG) (\d+)\]\]/g, function (m, n) { return editHolder[n - 1] || m; }); }
    function taField(name, val, rows) {
        return '<textarea class="bk-ta2" data-f="' + name + '" rows="' + (rows || 2) + '" spellcheck="false">' + esc(maskT(val)) + '</textarea><div class="bk-pv math-content"></div>';
    }
    function autosize(ta) { ta.style.height = 'auto'; ta.style.height = (ta.scrollHeight + 2) + 'px'; }
    function preview(ta) {
        var pv = ta.nextElementSibling; if (!pv || !pv.classList.contains('bk-pv')) return;
        var raw = ta.value;
        if (!raw.trim() || !/[$\\@<^_]|\[\[/.test(raw)) { pv.style.display = 'none'; pv.innerHTML = ''; return; }
        pv.innerHTML = fmtQ(unmaskT(raw)); pv.style.display = 'block';
    }
    function editFormHtml(x, i, t, num) {
        var PMT = { mc: 'Phần I – Nhiều lựa chọn', tf: 'Phần II – Đúng/Sai', sa: 'Phần III – Trả lời ngắn' }, lv = x.level || '', opts = x.options || [], j;
        function lo(v, tx) { return '<option value="' + v + '"' + (lv === v ? ' selected' : '') + '>' + tx + '</option>'; }
        var h = '<div class="bk-ef" data-edit-form="' + i + '"><div class="bk-efh"><b>✏️ Đang chỉnh sửa Câu ' + num + '</b><span class="bk-efp">' + PMT[t] + '</span><span class="bk-sp"></span>' +
            '<label>🎯 Mức độ <select data-f="level">' + lo('', 'Chưa chọn') + lo('NB', 'Nhận biết') + lo('TH', 'Thông hiểu') + lo('VD', 'Vận dụng') + lo('VDC', 'Vận dụng cao') + '</select></label></div>';
        if (x.ginfo) h += '<div class="bk-el">🔗 Thông tin chung của nhóm câu</div>' + taField('ginfo', x.ginfo, 3);
        h += '<div class="bk-el">Nội dung câu hỏi</div>' + taField('text', x.text, 3);
        if (t === 'mc') {
            h += '<div class="bk-el">Các phương án (chọn ◉ ở đáp án đúng)</div>';
            for (j = 0; j < opts.length; j++) h += '<div class="bk-eo"><label class="bk-er"><input type="radio" name="bk-correct" value="' + esc(opts[j].letter) + '"' + (opts[j].letter === x.correct ? ' checked' : '') + '><b>' + esc(opts[j].letter) + '.</b></label><div class="bk-ec">' + taField('opt' + j, opts[j].text, 1) + '</div></div>';
        } else if (t === 'tf') {
            h += '<div class="bk-el">Các ý a), b), c), d)</div>';
            for (j = 0; j < 4; j++) {
                var ok = !!(x.tfAnswers && x.tfAnswers[j]);
                h += '<div class="bk-eo"><b class="bk-etl">' + 'abcd'.charAt(j) + ')</b><div class="bk-ec">' + taField('opt' + j, opts[j] ? opts[j].text : '', 1) +
                    '<div class="bk-etr"><label><input type="radio" name="bk-tf' + j + '" value="1"' + (ok ? ' checked' : '') + '> Đúng</label><label><input type="radio" name="bk-tf' + j + '" value="0"' + (ok ? '' : ' checked') + '> Sai</label></div>' +
                    '<div class="bk-es">Giải thích ý ' + 'abcd'.charAt(j) + ') (nếu có)</div>' + taField('tfsol' + j, (x.tfSol && x.tfSol[j]) || '', 1) + '</div></div>';
            }
        } else {
            h += '<div class="bk-el">Đáp án (trả lời ngắn)</div><input class="bk-ei" data-f="sa" value="' + esc(x.shortAnswer == null ? '' : x.shortAnswer) + '">';
        }
        h += '<div class="bk-el">📖 Lời giải / Hướng dẫn giải' + (t === 'tf' ? ' chung' : '') + ' (nếu có)</div>' + taField('sol', x.solution || '', 3);
        return h + '<div class="bk-eb"><button class="bk-b bk-up" data-qsave="1">💾 Lưu thay đổi</button><button class="bk-b" data-qcancel="1">Hủy</button></div></div>';
    }
    function editQ(i) {
        if (editIdx === i) return;
        if (editIdx >= 0 && editDirty && !confirm('Câu đang sửa chưa được lưu. Bỏ thay đổi và sửa câu khác?')) return;
        editIdx = i; editHolder = []; editDirty = false; render(true);
        var f = body.querySelector('[data-edit-form]');
        if (f) { try { f.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); } catch (e) { } var tx = f.querySelector('[data-f="text"]'); if (tx) { try { tx.focus({ preventScroll: true }); } catch (e) { tx.focus(); } } }
    }
    function cancelEdit() {
        if (editDirty && !confirm('Bỏ các thay đổi chưa lưu của câu này?')) return;
        editIdx = -1; editDirty = false; render(true);
    }
    function saveEdit() {
        var key = path.join('|'), qs = getQuestions(key), q = qs[editIdx], f = body.querySelector('[data-edit-form]'), j;
        if (!q || !f) return;
        function g(n) { var e = f.querySelector('[data-f="' + n + '"]'); return e ? unmaskT(e.value) : ''; }
        var t = (q.type === 'tf' || q.type === 'sa') ? q.type : 'mc';
        if (!g('text').trim()) { alert('Nội dung câu hỏi không được để trống.'); return; }
        if (t === 'sa' && !g('sa').trim()) { alert('Hãy nhập đáp án của câu trả lời ngắn.'); return; }
        q.text = g('text').trim();
        var lv = g('level'); if (lv) q.level = lv; else delete q.level;
        if (f.querySelector('[data-f="ginfo"]')) { var gi = g('ginfo').trim(); if (gi) q.ginfo = gi; else delete q.ginfo; }
        if (t === 'mc') {
            (q.options || []).forEach(function (o, k) { o.text = g('opt' + k).trim(); });
            var r = f.querySelector('input[name="bk-correct"]:checked'); if (r) q.correct = r.value;
        } else if (t === 'tf') {
            q.options = q.options || []; q.tfAnswers = q.tfAnswers || [];
            for (j = 0; j < 4; j++) {
                if (!q.options[j]) q.options[j] = { letter: 'abcd'.charAt(j), text: '' };
                q.options[j].text = g('opt' + j).trim();
                var rt = f.querySelector('input[name="bk-tf' + j + '"]:checked'); q.tfAnswers[j] = !!(rt && rt.value === '1');
            }
            var ts = [0, 1, 2, 3].map(function (k) { return g('tfsol' + k).trim(); });
            if (ts.some(Boolean)) q.tfSol = ts; else delete q.tfSol;
        } else { q.shortAnswer = g('sa').trim(); }
        var so = g('sol').trim(); if (so) q.solution = so; else delete q.solution;
        if (!saveQuestions(key, qs)) { alert('Không lưu được thay đổi (bộ nhớ trình duyệt đầy).'); return; }
        editIdx = -1; editDirty = false; render(true);
        status('Đã lưu câu hỏi.'); setTimeout(unstatus, 1800);
    }
    function delAllQ() {
        var key = path.join('|'), qs = getQuestions(key);
        if (!qs.length) return;
        if (!confirm('Xóa TOÀN BỘ ' + qs.length + ' câu hỏi của bài "' + lessonName(path) + '" khỏi ngân hàng đề?\nThao tác này không thể hoàn tác.')) return;
        if (!confirm('Xác nhận lần cuối: xóa toàn bộ câu hỏi của bài này?')) return;
        removeQuestions(key); editIdx = -1;
        path.pop(); render();   /* quay về danh sách bài (bài học vẫn giữ nguyên, chỉ xóa câu hỏi) */
        status('Đã xóa toàn bộ câu hỏi của bài.'); setTimeout(unstatus, 2500);
    }
    function delQ(i) {
        var key = path.join('|'), qs = getQuestions(key), rm = qs[i];
        if (!rm || !confirm('Xóa câu hỏi này khỏi ngân hàng đề?')) return;
        editIdx = -1; resetSol();
        qs.splice(i, 1);
        if (rm.gid && rm.ginfo) { for (var k = 0; k < qs.length; k++) if (qs[k].gid === rm.gid) { if (!qs[k].ginfo) qs[k].ginfo = rm.ginfo; break; } }
        qs.forEach(function (x, k) { x.id = k + 1; });
        if (!qs.length) { removeQuestions(key); path.pop(); render(); return; }
        if (!saveQuestions(key, qs)) { alert('Không lưu được thay đổi (bộ nhớ trình duyệt đầy).'); return; }
        render(true);
    }
    function render(keep) {
        if (!body) return;
        if (path.length < 3) editIdx = -1;
        var top = keep ? body.scrollTop : 0, h = BS.barHtml() + crumb(), stu = isStu();
        if (!path.length) {
            var l = subjects();
            var totalAllQ = 0;
            Object.keys(st.q || {}).forEach(function (k) { totalAllQ += (st.q[k] || 0); });
            var bannerHtml = '<div class="bk-banner">' +
                '<svg class="bk-bn-art" width="170" height="120" viewBox="0 0 170 120" fill="none">' +
                '<polygon points="120,14 146,29 146,59 120,74 94,59 94,29" stroke="#6ee7b7" stroke-width="2.5"/>' +
                '<circle cx="120" cy="44" r="14" stroke="#6ee7b7" stroke-width="2"/>' +
                '<path d="M36 92 Q 62 18 88 92" stroke="#93c5fd" stroke-width="2.5" stroke-linecap="round"/>' +
                '</svg>' +
                '<div class="bk-bn-l">' +
                '<div class="bk-bn-tag">✨ Ngân Hàng Đề Chuẩn GDPT 2018</div>' +
                '<h2 class="bk-bn-h">' + (stu ? 'Chọn Môn Tự Luyện' : 'Kho Ngân Hàng Câu Hỏi &amp; Tự Luyện') + '</h2>' +
                '<p class="bk-bn-p">' + (stu ? 'Luyện tập theo từng Chương, Bài học &amp; Dạng bài với hướng dẫn giải chi tiết.' : 'Tổ chức khoa học theo <b>Chương › Bài học › Dạng bài</b> • Hiện có <b>' + totalAllQ + ' câu hỏi</b> trong kho.') + '</p>' +
                '</div>' +
                (stu ? '' : '<div class="bk-bn-acts">' +
                    '<button class="bk-b bk-perm-btn" data-bkperm="1" title="Thiết lập môn học, khối lớp, chương và dạng bài học sinh được xem">🛡️ CẤP QUYỀN HỌC SINH</button>' +
                    '<button class="bk-b bk-bn-sub" data-bkexp="1" title="Tải file sao lưu toàn bộ ngân hàng đề về máy">💾 Sao lưu</button>' +
                    '<button class="bk-b bk-bn-sub" data-bkimp="1" title="Khôi phục từ file sao lưu">📥 Khôi phục</button>' +
                    '</div>') +
                '</div>';
            if (stu && !l.length) {
                h = '<div class="bk-stage">' + crumb() + BS.barHtml() + bannerHtml + '<div class="bk-empty"><b>🔒 Chưa được cấp quyền Tự luyện</b><span>Thầy chưa mở môn Tự luyện cho lớp hoặc tài khoản của em. Em hãy vào mục <b>LỚP HỌC</b> để làm các bài được giao nhé!</span></div></div>';
            } else {
                function subjStats(sjName) {
                    var prefix = sjName + '|', qTotal = 0, subCount = 0;
                    Object.keys(st.q || {}).forEach(function (k) {
                        if (k.indexOf(prefix) === 0 && (st.q[k] || 0) > 0) {
                            qTotal += st.q[k];
                            subCount++;
                        }
                    });
                    return { qTotal: qTotal, subCount: subCount };
                }
                function quickGradesFor(sjName) {
                    var lw = sjName.toLowerCase().replace(/hoá/g, 'hóa');
                    var base = stu ? gradesForSubject(sjName) : ((info(sjName) && info(sjName)[2]) || []);
                    var out = (!stu && lw === 'toán' && base.length > 6) ? [6, 7, 8, 9, 10, 11, 12] : base.slice();
                    if ((lw === 'toán' || lw === 'hóa học') && out.indexOf(0) < 0) out.unshift(0);
                    return out;
                }
                function renderHeroCard(n, i, totalLen) {
                    var lw = n.toLowerCase().replace(/hoá/g, 'hóa');
                    var isMath = lw === 'toán';
                    var isChem = lw === 'hóa học';
                    var clsTone = isMath ? ' tone-math' : (isChem ? ' tone-chem' : '');
                    var stats = subjStats(n);
                    var grCount = stu ? gradesForSubject(n).length : info(n)[2].length;
                    var qGrades = quickGradesFor(n);
                    var artSvg = isMath
                        ? '<svg class="bk-hc-art" width="130" height="110" viewBox="0 0 130 110" fill="none"><path d="M18 86 Q64 12 110 86" stroke="#2563eb" stroke-width="3.5" stroke-linecap="round"/><line x1="12" y1="86" x2="118" y2="86" stroke="#2563eb" stroke-width="2" stroke-dasharray="5 5"/><text x="82" y="34" fill="#2563eb" font-size="26" font-weight="900">∑</text></svg>'
                        : (isChem ? '<svg class="bk-hc-art" width="130" height="110" viewBox="0 0 130 110" fill="none"><polygon points="92,16 114,29 114,55 92,68 70,55 70,29" stroke="#059669" stroke-width="3"/><circle cx="92" cy="42" r="12" stroke="#059669" stroke-width="2.2"/><path d="M32 32 L32 54 L16 86 Q13 92 20 92 L58 92 Q65 92 62 86 L46 54 L46 32" stroke="#059669" stroke-width="3" stroke-linejoin="round"/></svg>' : '');
                    var icSvg = isMath
                        ? '<svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><path d="M18 4H6l6 8-6 8h12"/></svg>'
                        : (isChem ? '<svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 3h6"/><path d="M10 3v6.5L4.5 18A2 2 0 0 0 6.2 21h11.6a2 2 0 0 0 1.7-3L14 9.5V3"/><path d="M7.5 15h9"/></svg>' : info(n)[1]);
                    var chipsHtml = qGrades.map(function (gr) {
                        var gk = n + '|' + gr + '|', gq = 0;
                        Object.keys(st.q || {}).forEach(function (k) { if (k.indexOf(gk) === 0) gq += (st.q[k] || 0); });
                        var _glbl = bkGradeLabel(gr, n); var _gsty = (+gr === 0) ? ' style="background:#ecfdf5;border-color:#6ee7b7;color:#047857;font-weight:800;"' : (+gr === 112 ? ' style="background:#eff6ff;border-color:#93c5fd;color:#1d4ed8;font-weight:800;"' : (+gr === 12 && isChem ? ' style="background:#eef2ff;border-color:#a5b4fc;color:#3730a3;font-weight:800;"' : '')); return '<button type="button" class="bk-qgr' + (gq ? ' has-q' : '') + '" data-sj-gr="' + esc(n + '|' + gr) + '"' + _gsty + ' title="Mở nhanh ' + esc(n + ' - ' + _glbl) + '">' + _glbl + '</button>';
                    }).join('');
                    return '<div class="bk-card bk-hero-card' + clsTone + '" data-sj="' + esc(n) + '">' + artSvg +
                        '<div class="bk-hc-top">' +
                        '<div class="bk-hc-ic">' + icSvg + '</div>' +
                        '<div class="bk-hc-meta">' +
                        '<div class="bk-nm">' + esc(isMath ? 'Toán học' : n) + '</div>' +
                        '</div>' +
                        '<span class="bk-hc-stat' + (stats.qTotal ? ' has' : '') + '">' + (stats.qTotal ? (stats.qTotal + ' câu hỏi') : (grCount + ' khối lớp')) + '</span>' +
                        '</div>' +
                        (chipsHtml ? '<div class="bk-hc-mid"><div class="bk-hc-mlbl">⚡ Mở nhanh theo khối lớp:</div><div class="bk-hc-grs' + (qGrades.length <= 3 ? ' few' : '') + '">' + chipsHtml + '</div></div>' : '') +
                        '<div class="bk-hc-ft">' +
                        (stu ? '' : '<div class="bk-mvw"><button type="button" class="bk-mv" data-mvs="' + esc(n) + '" data-d="-1" title="Chuyển môn học lên trước"' + (i === 0 ? ' disabled' : '') + '>◀</button><button type="button" class="bk-mv" data-mvs="' + esc(n) + '" data-d="1" title="Chuyển môn học ra sau"' + (i === totalLen - 1 ? ' disabled' : '') + '>▶</button></div>') +
                        '<span class="bk-hc-go">Mở tất cả khối lớp →</span>' +
                        '</div>' +
                        '</div>';
                }
                function renderSmallCard(n, i, totalLen) {
                    return '<div class="bk-card" data-sj="' + esc(n) + '"><div class="bk-ic">' + info(n)[1] + '</div><div class="bk-nm">' + esc(n) + '</div><div class="bk-sub">' + info(n)[2].length + ' khối lớp</div>' +
                        (stu ? '' : '<div class="bk-mvw"><button type="button" class="bk-mv" data-mvs="' + esc(n) + '" data-d="-1" title="Chuyển môn học lên trước"' + (i === 0 ? ' disabled' : '') + '>◀</button><button type="button" class="bk-mv" data-mvs="' + esc(n) + '" data-d="1" title="Chuyển môn học ra sau"' + (i === totalLen - 1 ? ' disabled' : '') + '>▶</button></div>') + '</div>';
                }
                if (stu) {
                    h = '<div class="bk-stage">' + BS.barHtml() + crumb() + bannerHtml + '<div class="bk-hero-grid' + (l.length === 1 ? ' one' : '') + '">' + l.map(function (n, i) { return renderHeroCard(n, i, l.length); }).join('') + '</div></div>';
                } else {
                    var core = [], others = [];
                    l.forEach(function (n) {
                        var lw = n.toLowerCase().replace(/hoá/g, 'hóa');
                        if (lw === 'toán' || lw === 'hóa học' || subjStats(n).qTotal > 0) core.push(n);
                        else others.push(n);
                    });
                    var stageHtml = '<div class="bk-hero-grid' + (core.length === 1 ? ' one' : '') + '">' + core.map(function (n) { return renderHeroCard(n, l.indexOf(n), l.length); }).join('') + '</div>';
                    if (others.length) {
                        stageHtml += '<div class="bk-others-box">' +
                            '<button type="button" data-togothersj="1" class="bk-others-btn">' +
                            '<span>' + (bankOtherSubjExpanded ? '▾' : '▸') + ' Các môn học khác <span class="bk-others-cnt">' + others.length + ' môn</span></span>' +
                            '<span style="color:#4f46e5;font-size:13.5px;">' + (bankOtherSubjExpanded ? 'Thu gọn ▴' : 'Mở rộng ▾') + '</span>' +
                            '</button>' +
                            (bankOtherSubjExpanded ? '<div style="padding:16px;border-top:1px solid #e2e8f0;"><div class="bk-grid">' + others.map(function (n) { return renderSmallCard(n, l.indexOf(n), l.length); }).join('') + '</div></div>' : '') +
                            '</div>';
                    }
                    h = '<div class="bk-stage">' + BS.barHtml() + crumb() + bannerHtml + stageHtml + '</div>';
                }
            }
        } else if (path.length === 1) {
            var grList = gradesForSubject(path[0]);
            var pm1 = stu ? getEffectivePerms() : null;
            if (stu) {
                var sgs = getStudentAllGrades();
                if (pm1.gradeMode === 'my_grade_only' && sgs.length) {
                    h += '<div style="background:#eff6ff;border:1px solid #bfdbfe;border-radius:12px;padding:8px 12px;margin-bottom:12px;color:#1e40af;font-size:13px;font-weight:700;display:flex;align-items:center;gap:6px;">' +
                        '<span>🎯</span> Lớp của em: <b>' + sgs.map(function (g) { return 'Khối ' + g; }).join(', ') + '</b> (Tự động hiển thị theo phân quyền Giáo viên)</div>';
                }
                if (pm1.lessonMode === 'custom_lessons') {
                    grList = grList.filter(function (g) { return visibleLessonsForStudent(path[0], g).some(function (x) { return !x.h; }); });
                }
            }
            if (stu && !grList.length) {
                h = '<div class="bk-stage">' + h + '<div class="bk-empty"><b>🔒 Chưa mở chương / bài nào ở môn ' + esc(path[0]) + '</b><span>Thầy chưa cấp quyền xem bài học nào trong môn này cho em.</span></div></div>';
            } else {
                var sjDisp = (path[0].toLowerCase() === 'toán') ? 'Toán học' : path[0];
                var isM = path[0].toLowerCase() === 'toán';
                var grBanner = '<div class="bk-gr-banner' + (isM ? ' math' : ' chem') + '">' +
                    '<div><div class="bk-bn-tag">' + (isM ? '∑ Môn Toán học' : '⚗ Môn Hóa học') + '</div><h2 class="bk-bn-h" style="margin:4px 0 2px">Chọn Khối Lớp – ' + esc(sjDisp) + '</h2><p class="bk-bn-p" style="margin:0">Chọn khối lớp bên dưới để xem danh sách Chương, Bài học và Dạng bài chi tiết.</p></div>' +
                    '<button type="button" class="bk-b bk-bn-sub" data-go="0">← Về danh sách môn</button></div>';
                h = '<div class="bk-stage">' + h + grBanner + '<div class="bk-gr-grid' + (grList.length === 1 ? ' one' : '') + '">' + grList.map(function (g) {
                    var vis = stu ? visibleLessonsForStudent(path[0], g) : lessons(path[0], g);
                    var c = vis.filter(function (x) { return !x.h && !x.p; }).length;
                    var sc = vis.filter(function (x) { return !x.h && x.p; }).length;
                    var gq = 0, gPrefix = path[0] + '|' + g + '|';
                    Object.keys(st.q || {}).forEach(function (k) { if (k.indexOf(gPrefix) === 0) gq += (st.q[k] || 0); });
                    if (+g === 0) {
                        return '<div class="bk-card bk-gr-card" data-gr="0" style="border:2px solid #6ee7b7;background:linear-gradient(160deg,#ecfdf5 0%,#ffffff 100%);">' +
                            '<div class="bk-gr-ic" style="background:linear-gradient(135deg,#10b981,#059669);color:#fff;font-size:26px;">🌱</div>' +
                            '<div class="bk-nm" style="color:#065f46;font-size:16.5px;">CỦNG CỐ NỀN TẢNG</div>' +
                            '<div class="bk-sub">' + (c ? (c + ' bài học' + (sc ? ' • ' + sc + ' dạng bài' : '')) : 'Ôn lại kiến thức gốc căn bản') + '</div>' +
                            '<div class="bk-gr-q' + (gq ? ' has' : '') + '">' + (gq ? (gq + ' câu hỏi đã lưu') : 'Mở xem & thêm bài →') + '</div>' +
                            '</div>';
                    }
                    if (+g === 112) {
                        return '<div class="bk-card bk-gr-card" data-gr="112" style="border:2px solid #93c5fd;background:linear-gradient(160deg,#eff6ff 0%,#ffffff 100%);">' +
                            '<div class="bk-gr-ic" style="background:linear-gradient(135deg,#2563eb,#1d4ed8);color:#fff;font-size:24px;">📘</div>' +
                            '<div class="bk-nm" style="color:#1e3a8a;font-size:16.5px;">Lớp 12 – Nền tảng</div>' +
                            '<div class="bk-sub">' + (c ? (c + ' bài học' + (sc ? ' • ' + sc + ' dạng bài' : '')) : 'Kiến thức cơ bản theo 8 chương Lớp 12') + '</div>' +
                            '<div class="bk-gr-q' + (gq ? ' has' : '') + '">' + (gq ? (gq + ' câu hỏi đã lưu') : 'Mở xem chương & bài →') + '</div>' +
                            '</div>';
                    }
                    return '<div class="bk-card bk-gr-card' + (isM ? ' tone-math' : ' tone-chem') + '" data-gr="' + g + '">' +
                        '<div class="bk-gr-ic">' + g + '</div>' +
                        '<div class="bk-nm">' + esc((+g === 12 && !isM) ? 'Hóa học 12 – Thi ĐH' : (sjDisp + ' ' + g)) + '</div>' +
                        '<div class="bk-sub">' + (c ? (c + ' bài học' + (sc ? ' • ' + sc + ' dạng bài' : '')) : (sc ? sc + ' dạng bài' : 'Chưa có danh sách bài')) + '</div>' +
                        '<div class="bk-gr-q' + (gq ? ' has' : '') + '">' + (gq ? (gq + ' câu hỏi đã lưu') : 'Mở xem chương & bài →') + '</div>' +
                        '</div>';
                }).join('') + '</div></div>';
            }
        } else if (path.length === 2) {
            thLoadMeta(false);
            var sj = path[0], g = path[1], arr = stu ? visibleLessonsForStudent(sj, g) : lessons(sj, g), n = 0;
            var allQ = 0, kidsByParent = {}, subTotalQ = {}, parentExists = {}, parentSubOnly = {}, subNumByParent = {}, parentIsExam = {};
            arr.forEach(function (x) {
                if (!x.h && !x._subOnly) allQ += st.q[sj + '|' + g + '|' + x.id] || 0;
                if (!x.h && !x.p) { parentExists[x.id] = 1; if (x._subOnly) parentSubOnly[x.id] = 1; if (isExamEntry(x)) parentIsExam[x.id] = 1; }
            });
            arr.forEach(function (x) {
                if (!x.h && x.p) {
                    if (!kidsByParent[x.p]) kidsByParent[x.p] = [];
                    kidsByParent[x.p].push(x);
                    subNumByParent[x.id] = kidsByParent[x.p].length;
                    subTotalQ[x.p] = (subTotalQ[x.p] || 0) + (st.q[sj + '|' + g + '|' + x.id] || 0);
                }
            });
            var hasAnySub = false, anySubExp = false;
            Object.keys(kidsByParent).forEach(function (pid) {
                hasAnySub = true;
                if (expandedSub[pid] || parentSubOnly[pid]) anySubExp = true;
            });
            var togAllBtn = hasAnySub ? '<button class="bk-b" data-togallsub="' + (anySubExp ? '0' : '1') + '" style="background:#f0fdfa;color:#0f766e;border:1.5px solid #99f6e4">' + (anySubExp ? '⊟ Thu gọn dạng bài' : '⊞ Mở hết dạng bài') + '</button>' : '';
            var cfBtns = (sj === 'Hóa học' && +g === 0 && !stu)
                ? '<button class="bk-b" data-cfload="1" style="background:#ecfdf5;color:#047857;border:1.5px solid #6ee7b7;font-weight:800;">⚡ Nạp Chặng 1 (30 câu mẫu)</button><button class="bk-b bk-rm" data-cfwipe="1" title="Xóa sạch toàn bộ câu hỏi, lý thuyết và danh sách bài cũ của Củng cố Hóa">🗑️ Xóa sạch Củng cố Hóa</button>'
                : '';
            h += '<div class="bk-root"><span class="bk-rootn">' + esc(sj) + (+g === 0 ? ' — ' + bkGradeLabel(0, sj) : (+g === 112 || (+g === 12 && String(sj).toLowerCase().replace(/hoá/g, 'hóa') === 'hóa học') ? ' — ' + bkGradeLabel(g, sj) : ' ' + g)) + '</span>' + (stu && allQ ? '<button class="bk-b bk-rootgo" data-allprac="1">ÔN LUYỆN</button>' : '') + (stu ? (togAllBtn ? '<span class="bk-rootb">' + togAllBtn + '</span>' : '') : '<span class="bk-rootb">' + togAllBtn + cfBtns + (allQ ? '<button class="bk-b" data-aisolvegrade="1" style="background:linear-gradient(135deg,#7c3aed,#4f46e5);color:#fff;font-weight:800;" title="Soạn lời giải chi tiết, trình bày đẹp rõ ràng cho các câu còn thiếu lời giải">✨ Giải chi tiết</button><button class="bk-b bk-xw" data-xwr="1" title="Xuất file Word cho cả môn học (chọn chương / bài trong trang xuất)">📄 Xuất file word</button>' : '') + '<button class="bk-b" data-file="1">📎 Thêm danh sách từ file (Word, Excel, PDF, ảnh)</button><button class="bk-b" data-add="1">➕ Thêm / dán danh sách bài</button>' + (st.lessons[sj + '|' + g] && CUR[sj + '|' + g] ? '<button class="bk-b" data-reset="1">↺ Mặc định</button>' : '') + '</span>') + '</div>';
            if (!arr.length) h += '<div class="bk-empty"><b>Chưa có danh sách bài học</b><span>' + (stu ? 'Giáo viên sẽ cập nhật sớm.' : 'Bấm "➕ Thêm / dán danh sách bài" để nhập các bài học của lớp này.') + '</span></div>';
            var curChCollapsed = false;
            h += arr.map(function (x, ai) {
                if (x.h) {
                    var cq = 0, chItemsCnt = 0;
                    for (var z = ai + 1; z < arr.length && !arr[z].h; z++) {
                        if (!arr[z]._subOnly) cq += st.q[sj + '|' + g + '|' + arr[z].id] || 0;
                        if (!arr[z].p) {
                            if (!stu) chItemsCnt++;
                            else {
                                var lidZ = arr[z].id;
                                var lq = arr[z]._subOnly ? 0 : (st.q[sj + '|' + g + '|' + lidZ] || 0);
                                lq += (subTotalQ[lidZ] || 0);
                                var hasThZ = (kidsByParent[lidZ] || []).some(function (k) {
                                    return k._isTheoryDoc && (_thDocsMeta[thKey(sj + '|' + g + '|' + k.id)] || (sj === 'Hóa học' && +g === 0 && window.CHEM_FOUNDATION_DATA && window.CHEM_FOUNDATION_DATA.theory && window.CHEM_FOUNDATION_DATA.theory[k.p]));
                                });
                                if (lq > 0 || hasThZ) chItemsCnt++;
                            }
                        }
                    }
                    var isPerCh = (x.id === 'c_ktdk' || /kiểm\s*tra\s*định\s*k[ìi]/i.test(String(x.n || '')));
                    var chKey = sj + '|' + g + '|' + x.id;
                    var isChOpen = !!expandedCh[chKey];
                    curChCollapsed = !isChOpen;
                    var chBadge = chItemsCnt
                        ? ' <span style="font-size:12px;font-weight:700;opacity:.75">(' + chItemsCnt + (isPerCh ? ' kỳ' : ' bài') + (isChOpen ? '' : ' • bấm để mở') + ')</span>'
                        : (stu ? ' <span style="font-size:12px;font-weight:700;opacity:.6">(Chưa có đề)</span>' : '');
                    var chBtn = (!isPerCh || cq > 0) ? '<button class="bk-b bk-go" data-chap="' + x.id + '">ÔN TẬP CẢ CHƯƠNG</button>' : '';
                    return '<div class="bk-ch" style="cursor:pointer" data-togch="' + esc(chKey) + '" data-chdef="0" title="' + (isChOpen ? 'Bấm để thu gọn' : 'Bấm để mở') + '"><span class="bk-chn">' + (isChOpen ? '▾ ' : '▸ ') + esc(x.n) + chBadge + '</span>' + chBtn + (stu ? '' : ' <button class="bk-i" data-ren="' + x.id + '">✏️</button><button class="bk-i" data-del="' + x.id + '">🗑</button>') + '</div>';
                }
                if (curChCollapsed) return '';
                var key = sj + '|' + g + '|' + x.id;
                if (x.p) {
                    var qS = st.q[key] || 0;
                    if (stu && qS <= 0) return '';
                    if (parentExists[x.p] && !expandedSub[x.p] && !parentSubOnly[x.p]) return '';
                    var sIdx = 0;
                    if (stu) {
                        (kidsByParent[x.p] || []).some(function (k) { if ((st.q[sj + '|' + g + '|' + k.id] || 0) > 0) sIdx++; return k.id === x.id; });
                    } else {
                        sIdx = subNumByParent[x.id] || 1;
                    }
                    if (x._isTheoryDoc) {
                        thLoadMeta(false);
                        var _ek = thKey(key);
                        var _tm = _thDocsMeta[_ek];
                        var _sIdxT = subNumByParent[x.id] || 1;
                        var _cfTh = (sj === 'Hóa học' && +g === 0 && window.CHEM_FOUNDATION_DATA && window.CHEM_FOUNDATION_DATA.theory) ? window.CHEM_FOUNDATION_DATA.theory[x.p] : null;
                        if (stu && !_tm && !_cfTh) return '';
                        var _cfBtn = _cfTh ? '<button type="button" class="bk-b bk-go" data-cfth="' + esc(x.p) + '" style="background:linear-gradient(135deg,#059669,#10b981) !important;">📖 Xem bài giảng tóm tắt</button>' : '';
                        var _tBtns = stu
                            ? (_cfBtn + (_tm ? '<button type="button" class="bk-b bk-vw" data-thview="' + esc(key) + '">📄 Xem PDF</button><button type="button" class="bk-b bk-go" data-thdl="' + esc(key) + '">⬇ Tải về</button>' : ''))
                            : (_cfBtn + (_tm
                                ? '<button type="button" class="bk-b bk-vw" data-thview="' + esc(key) + '">📄 Xem</button><button type="button" class="bk-b bk-up" data-thup="' + esc(key) + '">🔁 Thay</button><button type="button" class="bk-i" data-thdel="' + esc(key) + '" title="Xóa tài liệu">🗑</button>'
                                : '<button type="button" class="bk-b" data-thup="' + esc(key) + '">📤 Tải PDF / Word</button>'));
                        var _tMeta = _tm ? ' <span class="bk-qcnt" style="background:#dcfce7;color:#047857;">✅ ' + esc(_tm.name) + ' · ' + thFmtSize(_tm.size) + '</span>' : (_cfTh ? ' <span class="bk-qcnt" style="background:#dcfce7;color:#047857;">✨ Có sẵn bài giảng tóm tắt</span>' : (stu ? '' : ' <span style="font-size:12px;color:#64748b;font-weight:600;">(Chưa tải file)</span>'));
                        return '<div class="bk-subls" data-parent="' + esc(x.p) + '" style="background:#f0fdf4;border-color:#bbf7d0;"><span class="bk-subno" style="background:#059669;">' + _sIdxT + '</span><span class="bk-subnm">' + esc(x.n) + _tMeta + '</span>' + _tBtns + '</div>';
                    }
                    var childLbl = parentIsExam[x.p] ? 'đề' : 'dạng bài';
                    return '<div class="bk-subls" data-parent="' + esc(x.p) + '"><span class="bk-subno">' + sIdx + '</span><span class="bk-subnm">' + esc(x.n) + (qS ? ' <span class="bk-qcnt">' + qS + ' câu</span>' : '') + '</span>' +
                        (stu ? (qS ? '<button class="bk-b bk-go" data-act2="' + x.id + '">ÔN LUYỆN</button>' : '') :
                            '<button class="bk-i" data-ren="' + x.id + '" title="Đổi tên ' + childLbl + '">✏️</button><button class="bk-i" data-del="' + x.id + '" title="Xóa ' + childLbl + '">🗑</button>' + (qS ? '<button class="bk-b bk-vw" data-view="' + x.id + '">📄 Xem câu hỏi</button>' : '') + '<button class="bk-b ' + (qS ? 'bk-up' : 'bk-go') + '" data-act2="' + x.id + '">' + (qS ? 'Cập nhật ngân hàng đề' : 'Tạo ngân hàng đề') + '</button>') + '</div>';
                }
                var isEx = isExamEntry(x);
                var kids = kidsByParent[x.id] || [];
                var visKids = stu ? kids.filter(function (k) { return (st.q[sj + '|' + g + '|' + k.id] || 0) > 0 || (k._isTheoryDoc && (_thDocsMeta[thKey(sj + '|' + g + '|' + k.id)] || (sj === 'Hóa học' && +g === 0 && window.CHEM_FOUNDATION_DATA && window.CHEM_FOUNDATION_DATA.theory && window.CHEM_FOUNDATION_DATA.theory[k.p]))); }) : kids;
                var ownQ = x._subOnly ? 0 : (st.q[key] || 0);
                var totQ = ownQ + (subTotalQ[x.id] || 0);
                if (stu && totQ <= 0 && !visKids.length) return '';
                n++;
                var isExp = !!(expandedSub[x.id] || x._subOnly);
                var unitWord = isEx ? 'đề' : 'dạng';
                var metaBadges = (visKids.length ? ' <span class="bk-subcnt">' + visKids.length + ' ' + unitWord + '</span>' : '') + (totQ ? ' <span class="bk-qcnt">' + totQ + ' câu</span>' : '');
                var addSubBtn = isEx
                    ? '<button class="bk-b bk-addsub" data-addsub="' + x.id + '" title="Thêm đề vào phần kiểm tra này">+ Thêm đề</button>'
                    : '<button class="bk-b bk-addsub" data-addsub="' + x.id + '" title="Tách bài này thành các dạng bài">+ Dạng bài</button>';
                var togTitle = isEx
                    ? (isExp ? 'Thu gọn danh sách đề' : 'Bấm để mở danh sách đề')
                    : (isExp ? 'Thu gọn các dạng bài' : 'Bấm để mở các dạng bài');
                return '<div class="bk-ls' + (visKids.length ? ' has-sub' + (isExp ? ' is-open' : '') : '') + '"><span class="bk-no">' + n + '</span>' +
                    (visKids.length ? '<button type="button" class="bk-tog" data-togsub="' + esc(x.id) + '" title="' + togTitle + '">' + (isExp ? '▾' : '▸') + '</button>' : '') +
                    '<span class="bk-ln"' + (visKids.length ? ' data-togsub="' + esc(x.id) + '" title="' + togTitle + '"' : '') + '>' + esc(x.n) + metaBadges + '</span>' +
                    (stu ? (visKids.length && totQ ? '<button class="bk-b bk-go" data-lsprac="' + x.id + '">ÔN LUYỆN CẢ BÀI</button>' : (ownQ ? '<button class="bk-b bk-go" data-act2="' + x.id + '">ÔN LUYỆN</button>' : '')) :
                        addSubBtn + '<button class="bk-i" data-ren="' + x.id + '" title="Đổi tên">✏️</button><button class="bk-i" data-del="' + x.id + '" title="Xóa">🗑</button>' + (ownQ ? '<button class="bk-b bk-vw" data-view="' + x.id + '">📄 Xem câu hỏi</button>' : '') + '<button class="bk-b ' + (ownQ ? 'bk-up' : 'bk-go') + '" data-act2="' + x.id + '">' + (ownQ ? 'Cập nhật ngân hàng đề' : 'Tạo ngân hàng đề') + '</button>') + '</div>';
            }).join('');
            if (stu && arr.length && allQ <= 0) {
                h += '<div class="bk-empty"><b>⏳ Chưa có đề ôn tập nào được mở</b><span>Thầy đang cập nhật câu hỏi cho lớp này, em quay lại sau nhé!</span></div>';
            }
        } else { h += viewHtml(); }
        body.innerHTML = h; body.scrollTop = top;
        if (editIdx >= 0) body.querySelectorAll('[data-edit-form] textarea.bk-ta2').forEach(function (ta) { autosize(ta); preview(ta); });
        body.querySelectorAll('.bk-view img').forEach(markFig);
    }
    /* [CODE136] Thêm danh sách bài TỪ FILE: Word (.docx), Excel (.xlsx/.xls/.csv), PDF, ảnh (OCR tiếng Việt). Chạy hoàn toàn trên trình duyệt (GitHub Pages). */
    var URL_PDF = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js', URL_PDFW = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js',
        URL_TESS = 'https://cdn.jsdelivr.net/npm/tesseract.js@5.1.1/dist/tesseract.min.js', URL_ZIP = 'https://cdnjs.cloudflare.com/ajax/libs/jszip/3.10.1/jszip.min.js',
        URL_XLS = 'https://cdnjs.cloudflare.com/ajax/libs/xlsx/0.18.5/xlsx.full.min.js', NSW = 'http://schemas.openxmlformats.org/wordprocessingml/2006/main', stEl = null;
    function lib(url, test) {
        return new Promise(function (res, rej) {
            if (test()) return res();
            var sc = document.createElement('script'); sc.src = url; sc.onload = function () { res(); };
            sc.onerror = function () { rej(new Error('Không tải được thư viện xử lý file (kiểm tra mạng): ' + url)); };
            document.head.appendChild(sc);
        });
    }
    function status(t) {
        if (!stEl) { stEl = document.createElement('div'); stEl.style.cssText = 'position:fixed;left:50%;top:18px;transform:translateX(-50%);z-index:120;background:#9a3412;color:#fff;padding:10px 18px;border-radius:12px;font:700 15px Roboto,Arial,sans-serif;box-shadow:0 6px 18px rgba(0,0,0,.3);max-width:90vw;text-align:center'; document.body.appendChild(stEl); }
        stEl.textContent = t; stEl.style.display = 'block';
    }
    function unstatus() { if (stEl) stEl.style.display = 'none'; }
    function fromDocx(f) {
        return f.arrayBuffer().then(function (b) { return lib(URL_ZIP, function () { return window.JSZip; }).then(function () { return JSZip.loadAsync(b); }); })
            .then(function (z) { var e = z.file('word/document.xml'); if (!e) throw new Error('Không đọc được file Word. Hãy dùng định dạng .docx (không phải .doc cũ).'); return e.async('string'); })
            .then(function (x) {
                var d = new DOMParser().parseFromString(x, 'application/xml'), ps = d.getElementsByTagNameNS(NSW, 'p'), out = [];
                for (var i = 0; i < ps.length; i++) {
                    var ns = ps[i].getElementsByTagNameNS(NSW, '*'), t = '';
                    for (var k = 0; k < ns.length; k++) { var ln = ns[k].localName; if (ln === 't') t += ns[k].textContent; else if (ln === 'tab' || ln === 'br') t += ' '; }
                    out.push(t);
                }
                return out;
            });
    }
    function fromExcel(f) {
        return f.arrayBuffer().then(function (b) { return lib(URL_XLS, function () { return window.XLSX; }).then(function () { return XLSX.read(b, { type: 'array' }); }); })
            .then(function (wb) {
                var out = [];
                wb.SheetNames.forEach(function (n) {
                    XLSX.utils.sheet_to_json(wb.Sheets[n], { header: 1, defval: '' }).forEach(function (r) { r.forEach(function (c) { c = String(c).trim(); if (c) out.push(c); }); });
                });
                return out;
            });
    }
    function ocr(srcs) {
        var idx = 0, total = srcs.length;
        return lib(URL_TESS, function () { return window.Tesseract; }).then(function () {
            status('Đang tải bộ nhận dạng chữ tiếng Việt...');
            return Tesseract.createWorker('vie', 1, { logger: function (m) { if (m.status === 'recognizing text') status('Đang nhận dạng chữ ' + idx + '/' + total + ': ' + Math.round(m.progress * 100) + '%'); } });
        }).then(function (w) {
            var acc = [], p = Promise.resolve();
            srcs.forEach(function (s) {
                p = p.then(function () { idx++; status('Đang xử lý ảnh/trang ' + idx + '/' + total + '...'); return Promise.resolve(typeof s === 'function' ? s() : s); })
                    .then(function (img) { return w.recognize(img); })
                    .then(function (r) { acc = acc.concat(r.data.text.split('\n')); });
            });
            return p.then(function () { return w.terminate(); }).then(function () { return acc; });
        });
    }
    function fromPdf(f) {
        var pdf;
        return f.arrayBuffer().then(function (b) {
            return lib(URL_PDF, function () { return window.pdfjsLib; }).then(function () {
                return fetch(URL_PDFW).then(function (r) { return r.text(); }).then(function (t) { pdfjsLib.GlobalWorkerOptions.workerSrc = URL.createObjectURL(new Blob([t], { type: 'text/javascript' })); })
                    .catch(function () { pdfjsLib.GlobalWorkerOptions.workerSrc = URL_PDFW; });
            }).then(function () { return pdfjsLib.getDocument({ data: b }).promise; });
        }).then(function (d) {
            pdf = d; var n = Math.min(d.numPages, 80), p = Promise.resolve([]);
            for (var i = 1; i <= n; i++) (function (i) {
                p = p.then(function (acc) {
                    status('Đang đọc PDF trang ' + i + '/' + n + '...');
                    return pdf.getPage(i).then(function (pg) { return pg.getTextContent(); }).then(function (c) {
                        var rows = [], y = null, cur = '';
                        c.items.forEach(function (it) { var yy = Math.round(it.transform[5]); if (y !== null && Math.abs(yy - y) > 3) { rows.push(cur); cur = ''; } y = yy; cur += (cur ? ' ' : '') + it.str; });
                        if (cur) rows.push(cur); return acc.concat(rows);
                    });
                });
            })(i);
            return p;
        }).then(function (lines) {
            if (lines.join('').replace(/\s/g, '').length >= 40) return lines;
            var n = Math.min(pdf.numPages, 10), srcs = [];   /* PDF dạng ảnh scan -> OCR */
            for (var i = 1; i <= n; i++) (function (i) {
                srcs.push(function () {
                    status('Đang chuyển trang ' + i + '/' + n + ' sang ảnh...');
                    return pdf.getPage(i).then(function (pg) { var vp = pg.getViewport({ scale: 2 }), cv = document.createElement('canvas'); cv.width = vp.width; cv.height = vp.height; return pg.render({ canvasContext: cv.getContext('2d'), viewport: vp }).promise.then(function () { return cv; }); });
                });
            })(i);
            return ocr(srcs);
        });
    }
    /* Phân tích các dòng chữ -> danh sách chương (#) và bài học */
    function parseLines(lines) {
        var chRe = /^(chương|chủ đề|chuyên đề|phần|chapter|part|module)\s+([ivxlcdm]+|\d+)(?![a-zà-ỹ])/i,
            junk = /^(mục lục|trang|stt|tt|nội dung|tên bài|bài học|chương|chủ đề|page|contents|table of contents|lớp \d+)$/i, out = [];
        lines.forEach(function (l) {
            l = String(l).replace(/[\u00a0\t]+/g, ' ').replace(/\s+/g, ' ').trim()
                .replace(/\s*[\.…·_\-–]{3,}\s*\d*\s*$/, '').replace(/^[•●▪■◦*]\s*/, '').replace(/^[-–]\s+/, '').trim();
            if (l.length < 3 || /^[\d\s\.\-–,;:]+$/.test(l) || junk.test(l) || /^(trang|page)\s*\d+$/i.test(l) || l.length > 160) return;
            var isCh = chRe.test(l), prev = out[out.length - 1];
            if (!isCh && prev && !prev.ch && /^[a-zà-ỹ]/.test(l) && prev.t.length < 140) { prev.t += ' ' + l; return; }   /* dòng bị xuống hàng */
            if (prev && prev.t === l) return;
            out.push({ ch: isCh, t: l });
        });
        return out.map(function (x) { return (x.ch ? '#' : '') + x.t; }).join('\n');
    }
    function fExt(f) { return (f.name.split('.').pop() || '').toLowerCase(); }
    function isImg(f) { return /^(png|jpe?g|webp|bmp|gif)$/.test(fExt(f)) || /^image\//.test(f.type || ''); }
    function readOne(f) {
        var ext = fExt(f);
        if (ext === 'docx') return fromDocx(f);
        if (ext === 'xlsx' || ext === 'xls' || ext === 'csv') return fromExcel(f);
        if (ext === 'pdf') return fromPdf(f);
        return Promise.reject(new Error('Chưa hỗ trợ định dạng "' + f.name + '". Hãy chọn Word (.docx), Excel, PDF hoặc ảnh.'));
    }
    function handleFiles(list, sj, g, arr) {
        var files = Array.prototype.slice.call(list).sort(function (a, b) { return a.name.localeCompare(b.name, 'vi', { numeric: true }); }), groups = [];
        files.forEach(function (f) { var l = groups[groups.length - 1]; if (isImg(f) && l && l.img) l.f.push(f); else groups.push({ img: isImg(f), f: [f] }); });
        var p = Promise.resolve([]);
        groups.forEach(function (gr) {
            p = p.then(function (acc) {
                status('Đang đọc ' + (gr.img ? gr.f.length + ' ảnh' : gr.f[0].name) + '...');
                return (gr.img ? ocr(gr.f) : readOne(gr.f[0])).then(function (l) { return acc.concat(l); });
            });
        });
        p.then(function (lines) {
            unstatus(); var txt = parseLines(lines);
            if (!txt) { alert('Không tìm thấy danh sách bài trong file. Với ảnh/PDF scan, hãy chụp rõ nét hơn hoặc dán danh sách thủ công.'); return; }
            bulk(sj, g, arr, txt);
        }).catch(function (err) { unstatus(); console.error(err); alert('Không đọc được file: ' + (err && err.message ? err.message : err)); });
    }
    function pickFile(sj, g, arr) {
        var inp = document.createElement('input'); inp.type = 'file'; inp.multiple = true;   /* chọn được nhiều ảnh/file cùng lúc */
        inp.accept = '.docx,.xlsx,.xls,.csv,.pdf,image/*';
        inp.onchange = function () { if (inp.files && inp.files.length) handleFiles(inp.files, sj, g, arr); };
        inp.click();
    }
    function bulk(sj, g, arr, init) {
        var o = document.createElement('div');
        o.style.cssText = 'position:fixed;inset:0;z-index:100;background:rgba(15,23,42,.6);display:flex;align-items:center;justify-content:center;padding:12px';
        o.innerHTML = '<div style="background:#fff;border-radius:16px;padding:16px;width:100%;max-width:640px;font-family:Roboto,Arial,sans-serif"><b style="color:#9a3412;font-size:17px">Thêm bài: ' + esc(sj) + ' ' + g + '</b>' +
            '<p style="font-size:13px;color:#64748b;margin:6px 0">Mỗi dòng là một bài học. Dòng bắt đầu bằng # là tên chương. Có thể dán trực tiếp từ mục lục sách.' + (init ? ' <b style="color:#b45309">Danh sách dưới đây do phần mềm tự phân tích từ file - hãy kiểm tra và sửa trước khi thêm.</b>' : '') + '</p>' +
            '<textarea id="bk-ta" style="width:100%;height:260px;border:2px solid #fdba74;border-radius:10px;padding:8px;font-size:15px" placeholder="#Chương 1. ...&#10;Bài 1. ...&#10;Bài 2. ..."></textarea>' +
            '<div style="display:flex;gap:8px;justify-content:flex-end;margin-top:10px;flex-wrap:wrap"><button class="bk-b" id="bk-x">Hủy</button><button class="bk-b" id="bk-r">Thay toàn bộ</button><button class="bk-b bk-go" id="bk-a">Thêm vào cuối</button></div></div>';
        document.body.appendChild(o);
        var ta = o.querySelector('#bk-ta'); if (init) ta.value = init; ta.focus();
        function done(rep) {
            var add = ta.value.split('\n').map(function (x) { return x.trim(); }).filter(Boolean).map(function (t, i) {
                var h = t.charAt(0) === '#'; return { id: 'x' + Date.now() + '_' + i, h: h ? 1 : 0, n: h ? t.slice(1).trim() : t };
            });
            if (add.length) { setL(sj, g, rep ? add : arr.concat(add)); render(true); }
            o.remove();
        }
        o.querySelector('#bk-x').onclick = function () { o.remove(); };
        o.querySelector('#bk-a').onclick = function () { done(false); };
        o.querySelector('#bk-r').onclick = function () { done(true); };
    }
    function addSubtopicsModal(sj, g, arr, parentLesson) {
        var existing = arr.filter(function (x) { return !x.h && x.p === parentLesson.id; });
        var existMap = {};
        existing.forEach(function (x) { existMap[String(x.n || '').trim().toLowerCase()] = 1; });
        var PRESETS = {
            organic: ['Đồng phân', 'Danh pháp', 'Tính chất vật lí', 'Tính chất hóa học', 'Điều chế & Ứng dụng', 'Bài tập tổng hợp'],
            inorganic: ['Cấu tạo & Tính chất vật lí', 'Tính chất hóa học', 'Điều chế & Ứng dụng', 'Bài tập tổng hợp'],
            math: ['Dạng 1. Lý thuyết & Nhận biết', 'Dạng 2. Bài tập cơ bản', 'Dạng 3. Bài tập vận dụng', 'Dạng 4. Bài tập nâng cao'],
            exam: ['Đề số 101', 'Đề số 102', 'Đề số 103']
        };
        var o = document.createElement('div');
        o.id = 'bk-sub-modal';
        o.style.cssText = 'position:fixed;inset:0;z-index:110;background:rgba(15,23,42,.62);display:flex;align-items:center;justify-content:center;padding:12px';
        o.innerHTML = '<div style="background:#fff;border-radius:16px;padding:18px;width:100%;max-width:600px;font-family:Roboto,Arial,sans-serif;box-shadow:0 20px 50px rgba(0,0,0,.3)">' +
            '<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:8px">' +
            '<b style="color:#0f766e;font-size:17px">📂 Tách dạng bài</b>' +
            '<button type="button" id="bk-sub-x2" style="border:none;background:#f1f5f9;color:#475569;border-radius:50%;width:30px;height:30px;font-weight:900;cursor:pointer">✕</button>' +
            '</div>' +
            '<div style="background:#f0fdfa;border:1px solid #99f6e4;border-radius:10px;padding:8px 12px;font-size:13.5px;color:#115e59;margin-bottom:10px">' +
            '<b>Bài học:</b> ' + esc(parentLesson.n) + (existing.length ? ' <span style="color:#0f766e;font-weight:700">(' + existing.length + ' dạng bài hiện có)</span>' : '') +
            '</div>' +
            '<div style="font-size:12.5px;font-weight:800;color:#475569;margin-bottom:6px">⚡ Chọn nhanh mẫu mục chuẩn (có thể sửa thêm/bớt bên dưới):</div>' +
            '<div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:10px">' +
            '<button type="button" class="bk-b" data-preset="organic" style="background:#ecfdf5;color:#065f46;border:1.5px solid #6ee7b7;font-size:12.5px">⚗ Mẫu Hóa hữu cơ</button>' +
            '<button type="button" class="bk-b" data-preset="inorganic" style="background:#eff6ff;color:#1e40af;border:1.5px solid #93c5fd;font-size:12.5px">🧪 Mẫu Hóa vô cơ</button>' +
            '<button type="button" class="bk-b" data-preset="math" style="background:#fff7ed;color:#9a3412;border:1.5px solid #fdba74;font-size:12.5px">∑ Mẫu Toán học</button>' +
            '<button type="button" class="bk-b" data-preset="exam" style="background:#f5f3ff;color:#5b21b6;border:1.5px solid #c4b5fd;font-size:12.5px">📝 Mẫu Bộ đề (101, 102, 103)</button>' +
            '</div>' +
            '<p style="font-size:12.5px;color:#64748b;margin:0 0 6px">Nhập mỗi dòng một dạng bài (tên trùng đã có sẽ tự động bỏ qua):</p>' +
            '<textarea id="bk-sub-ta" style="width:100%;box-sizing:border-box;height:185px;border:2px solid #5eead4;border-radius:10px;padding:10px;font-size:14.5px;line-height:1.5;font-family:inherit" placeholder="Đồng phân&#10;Danh pháp&#10;Tính chất vật lí&#10;Tính chất hóa học&#10;Điều chế &amp; Ứng dụng"></textarea>' +
            '<div style="display:flex;gap:8px;justify-content:flex-end;margin-top:12px;flex-wrap:wrap">' +
            '<button type="button" class="bk-b" id="bk-sub-x">Hủy</button>' +
            '<button type="button" class="bk-b bk-up" id="bk-sub-ok">💾 Thêm dạng bài</button>' +
            '</div></div>';
        document.body.appendChild(o);
        var ta = o.querySelector('#bk-sub-ta');
        o.querySelectorAll('[data-preset]').forEach(function (btn) {
            btn.onclick = function () {
                var list = PRESETS[btn.getAttribute('data-preset')] || [];
                var filtered = list.filter(function (name) { return !existMap[name.toLowerCase()]; });
                ta.value = (filtered.length ? filtered : list).join('\n');
                ta.focus();
            };
        });
        ta.focus();
        o.querySelector('#bk-sub-x').onclick = o.querySelector('#bk-sub-x2').onclick = function () { o.remove(); };
        o.querySelector('#bk-sub-ok').onclick = function () {
            var lines = ta.value.split('\n').map(function (s) { return s.trim(); }).filter(Boolean);
            var seen = Object.assign({}, existMap), toAdd = [], ts = Date.now().toString(36);
            lines.forEach(function (line, i) {
                var k = line.toLowerCase();
                if (seen[k]) return;
                seen[k] = 1;
                toAdd.push({ id: 's' + ts + '_' + i, p: parentLesson.id, n: line });
            });
            if (!toAdd.length) {
                alert(lines.length ? 'Các dạng bài bạn nhập đều đã tồn tại trong bài này.' : 'Hãy nhập ít nhất 1 dạng bài hoặc bấm nút mẫu nhanh ở trên.');
                return;
            }
            var next = arr.slice(), pi = -1;
            for (var i = 0; i < next.length; i++) if (next[i].id === parentLesson.id) { pi = i; break; }
            if (pi < 0) { o.remove(); return; }
            var ins = pi + 1;
            while (ins < next.length && next[ins].p === parentLesson.id) ins++;
            Array.prototype.splice.apply(next, [ins, 0].concat(toAdd));
            expandedSub[parentLesson.id] = true;
            setL(sj, g, next);
            render(true);
            o.remove();
            status('✅ Đã thêm ' + toAdd.length + ' dạng bài vào ' + parentLesson.n);
            setTimeout(unstatus, 2600);
        };
    }
    function up() { if (path.length) { path.pop(); render(); return true; } return false; }
    /* [CODE154] đảm bảo câu hỏi đã có trên máy (học sinh) rồi mới mở ÔN LUYỆN */
    function withQ(keys, fn) {
        var miss = isStu() ? keys.filter(function (k) { return (st.q[k] || 0) > 0 && !getQuestions(k).length; }) : [];
        if (!miss.length) { fn(); return; }
        status('⟳ Đang tải câu hỏi từ giáo viên…');
        BS.fetchLessons(miss).then(function () { unstatus(); fn(); }, function (er) {
            unstatus();
            var m = 'Chưa tải được câu hỏi (' + (er && er.message ? er.message : 'lỗi mạng') + '). Em kiểm tra mạng rồi bấm lại nhé.';
            if (window.prNotice) window.prNotice('Chưa tải được câu hỏi', m); else alert(m);
        });
    }
    /* [CODE155] Gom bài theo chương. upToId = chỉ lấy từ chương đầu đến hết chương upToId (chương đã học + chương đang chọn) */
    function buildChapters(arr, sj, g, upToId) {
        var list = [], cur = null, done = false, pNames = {};
        arr.forEach(function (x) { if (!x.h && !x.p) pNames[x.id] = x.n; });
        for (var i = 0; i < arr.length; i++) {
            var x = arr[i];
            if (x.h) {
                if (done) break;
                cur = { id: x.id, name: x.n, items: [] }; list.push(cur);
                if (upToId && x.id === upToId) done = true;
            } else if (!x._subOnly) {
                if (!cur) { cur = { id: '_0', name: 'Các bài chưa thuộc chương', items: [] }; list.push(cur); }
                var nm = x.p && pNames[x.p] ? (pNames[x.p] + ' › ' + x.n) : x.n;
                cur.items.push({ key: sj + '|' + g + '|' + x.id, name: nm });
            }
        }
        return list;
    }
    function fillChapterPools(chs) {
        chs.forEach(function (c) {
            c.pools = [];
            c.items.forEach(function (it) { var qq = getQuestions(it.key); if (qq.length) c.pools.push({ key: it.key, lesson: it.name, qs: qq }); });
        });
    }
    function onClick(e) {
        try { onClick0(e); } catch (er) { console.error(er); try { if (window.prNotice) window.prNotice('Có lỗi xảy ra', String(er && er.message || er)); } catch (e2) { } }
    }
    function openPermModal() {
        var m = document.getElementById('bk-perm-modal');
        if (!m) {
            m = document.createElement('div');
            m.id = 'bk-perm-modal';
            m.className = 'no-print';
            m.style.cssText = 'position:fixed;inset:0;background:#f1f5f9;z-index:99999;display:flex;align-items:stretch;justify-content:stretch;padding:0;';
            document.body.appendChild(m);
        }

        var avail = getAvailableClassesAndStudents();
        var allSubjs = SUBJ.map(function (x) { return x[0]; });

        // Trạng thái cục bộ trong modal
        var curScope = 'global'; // 'global' | 'class' | 'student'
        var curClass = '';
        var curStudent = '';
        var draftRuleKey = '';
        var draftLessonMode = 'all_lessons';
        var draftAllowedLessons = {};
        var curBrowseSubj = 'Hóa học';
        var curBrowseGrade = 11;
        var draftBrowseSubjs = null;
        var lastSavedNotice = '';

        function cloneLessonMap(obj) {
            var out = {};
            if (obj && typeof obj === 'object') {
                Object.keys(obj).forEach(function (k) {
                    if (Array.isArray(obj[k]) && obj[k].length) out[k] = obj[k].slice();
                });
            }
            return out;
        }

        function renderModalUI() {
            var pm = getPerms();

            // Xác định quy tắc quyền đang xem/sửa
            var activeRule = null;
            var isCustom = false;
            if (curScope === 'global') {
                activeRule = pm.global || defaultPermRule();
            } else if (curScope === 'class') {
                var ck = normClassKey(curClass);
                if (ck && pm.classes && pm.classes[ck]) {
                    activeRule = pm.classes[ck];
                    isCustom = true;
                } else {
                    activeRule = pm.global || defaultPermRule();
                }
            } else if (curScope === 'student') {
                var sk = normKey(curStudent);
                if (sk && pm.students && pm.students[sk]) {
                    activeRule = pm.students[sk];
                    isCustom = true;
                } else {
                    activeRule = pm.global || defaultPermRule();
                }
            }

            var allowedSubjs = Array.isArray(activeRule.allowedSubjects) ? activeRule.allowedSubjects : ['Hóa học'];
            var gradeMode = activeRule.gradeMode || 'my_grade_only';
            var customGrades = activeRule.customGrades || [10, 11, 12];
            var pracCfg = normPracticeCfg(activeRule.practiceConfig);
            var rkNow = curScope + '|' + (curScope === 'class' ? normClassKey(curClass) : (curScope === 'student' ? normKey(curStudent) : ''));
            if (draftRuleKey !== rkNow) {
                draftRuleKey = rkNow;
                draftLessonMode = activeRule.lessonMode === 'custom_lessons' ? 'custom_lessons' : 'all_lessons';
                draftAllowedLessons = cloneLessonMap(activeRule.allowedLessons);
                draftBrowseSubjs = allowedSubjs.slice();
            }
            var browseSubjs = (draftBrowseSubjs && draftBrowseSubjs.length) ? draftBrowseSubjs : (allowedSubjs.length ? allowedSubjs : allSubjs);
            if (browseSubjs.indexOf(curBrowseSubj) < 0) curBrowseSubj = browseSubjs[0] || allSubjs[0];
            var browseGrades = (info(curBrowseSubj) && info(curBrowseSubj)[2]) || [6, 7, 8, 9, 10, 11, 12];
            if (browseGrades.indexOf(curBrowseGrade) < 0) curBrowseGrade = browseGrades[0] || 11;

            function buildLessonTreeHtml() {
                var bkKey = curBrowseSubj + '|' + curBrowseGrade;
                var list = lessons(curBrowseSubj, curBrowseGrade);
                var selArr = Array.isArray(draftAllowedLessons[bkKey]) ? draftAllowedLessons[bkKey] : [];
                var selSet = {}; selArr.forEach(function (id) { selSet[id] = 1; });

                function countSelectedUnits(k) {
                    var arrK = draftAllowedLessons[k] || [];
                    if (!arrK.length) return { n: 0, label: 'bài' };
                    var ps = k.split('|'), lsK = lessons(ps[0], +ps[1]);
                    var sMap = {}; arrK.forEach(function (id) { sMap[id] = 1; });
                    var kidsM = {}; lsK.forEach(function (x) { if (!x.h && x.p) { (kidsM[x.p] = kidsM[x.p] || []).push(x); } });
                    var hasSub = false, cnt = 0;
                    lsK.forEach(function (x) {
                        if (x.h) return;
                        if (!x.p) {
                            var ks = kidsM[x.id];
                            if (ks && ks.length) {
                                hasSub = true;
                                ks.forEach(function (kid) { if (sMap[kid.id] || sMap[x.id]) cnt++; });
                            } else if (sMap[x.id]) {
                                cnt++;
                            }
                        }
                    });
                    return { n: cnt || arrK.length, label: hasSub ? 'mục' : 'bài' };
                }

                // Tóm tắt các khối/môn đã chọn bài
                var sumTags = Object.keys(draftAllowedLessons).filter(function (k) { return (draftAllowedLessons[k] || []).length > 0; }).map(function (k) {
                    var ps = k.split('|'), cu = countSelectedUnits(k);
                    return '<span style="background:#dcfce7;color:#166534;border:1px solid #86efac;padding:2px 8px;border-radius:999px;font-size:11px;font-weight:800;">' + esc(ps[0]) + ' ' + esc(ps[1]) + ': ' + cu.n + ' ' + cu.label + '</span>';
                }).join(' ');

                var sjOpts = browseSubjs.map(function (s) {
                    return '<option value="' + esc(s) + '"' + (s === curBrowseSubj ? ' selected' : '') + '>' + esc(s) + '</option>';
                }).join('');
                var grOpts = browseGrades.map(function (g) {
                    var cuG = countSelectedUnits(curBrowseSubj + '|' + g);
                    return '<option value="' + g + '"' + (g === curBrowseGrade ? ' selected' : '') + '>Khối ' + g + (cuG.n ? ' (' + cuG.n + ' ' + cuG.label + ')' : '') + '</option>';
                }).join('');

                // Gom thành nhóm Chương -> Bài -> Mục con
                var kidsByP = {};
                list.forEach(function (x) {
                    if (!x.h && x.p) {
                        if (!kidsByP[x.p]) kidsByP[x.p] = [];
                        kidsByP[x.p].push(x);
                    }
                });
                var groups = [], curG = null;
                list.forEach(function (x) {
                    if (x.h) { curG = { ch: x, items: [] }; groups.push(curG); }
                    else if (!x.p) { if (!curG) { curG = { ch: null, items: [] }; groups.push(curG); } curG.items.push(x); }
                });
                var tree = '';
                if (!list.length) {
                    tree = '<div style="font-size:12px;color:#64748b;font-style:italic;padding:8px;">Môn ' + esc(curBrowseSubj) + ' Khối ' + curBrowseGrade + ' chưa có danh sách chương/bài.</div>';
                } else {
                    groups.forEach(function (gr, gi) {
                        var allChIds = [], leafTotal = 0, leafChecked = 0, chHasSub = false;
                        gr.items.forEach(function (it) {
                            allChIds.push(it.id);
                            var ks = kidsByP[it.id] || [];
                            if (ks.length) {
                                chHasSub = true;
                                ks.forEach(function (kid) {
                                    allChIds.push(kid.id);
                                    leafTotal++;
                                    if (selSet[kid.id] || selSet[it.id]) leafChecked++;
                                });
                            } else {
                                leafTotal++;
                                if (selSet[it.id]) leafChecked++;
                            }
                        });
                        var allCh = leafTotal > 0 && leafChecked === leafTotal;
                        tree += '<div style="border:1px solid #d1fae5;border-radius:10px;background:#fff;margin-bottom:6px;overflow:hidden;">';
                        if (gr.ch) {
                            tree += '<label style="display:flex;align-items:center;gap:8px;padding:7px 10px;background:#ecfdf5;cursor:pointer;font-size:12.5px;font-weight:800;color:#065f46;border-bottom:1px solid #d1fae5;">' +
                                '<input type="checkbox" class="perm-ch-chk" data-gi="' + gi + '" data-ids="' + esc(allChIds.join(',')) + '"' + (allCh ? ' checked' : '') + ' style="width:16px;height:16px;accent-color:#059669;">' +
                                '<span style="flex:1;">' + esc(gr.ch.n) + '</span>' +
                                '<span style="font-size:11px;color:#047857;">' + leafChecked + '/' + leafTotal + ' ' + (chHasSub ? 'mục' : 'bài') + '</span></label>';
                        }
                        if (gr.items.length) {
                            tree += '<div style="padding:4px 8px 6px 18px;display:flex;flex-direction:column;gap:4px;">';
                            gr.items.forEach(function (it) {
                                var ks = kidsByP[it.id] || [];
                                if (ks.length) {
                                    var subIds = [it.id].concat(ks.map(function (k) { return k.id; }));
                                    var kIds = ks.map(function (k) { return k.id; });
                                    var kChecked = ks.filter(function (k) { return !!selSet[k.id] || !!selSet[it.id]; }).length;
                                    var allKidsOn = kChecked === ks.length;
                                    var anyKidsOn = kChecked > 0;
                                    var totQ = (st.q && st.q[bkKey + '|' + it.id]) || 0;
                                    ks.forEach(function (k) { totQ += (st.q && st.q[bkKey + '|' + k.id]) || 0; });
                                    tree += '<div style="border:1px solid ' + (anyKidsOn ? '#a7f3d0' : '#e2e8f0') + ';border-radius:8px;background:' + (anyKidsOn ? '#f0fdf4' : '#f8fafc') + ';padding:3px 6px 5px;">' +
                                        '<label style="display:flex;align-items:center;gap:7px;padding:3px 4px;cursor:pointer;font-size:12.5px;font-weight:700;color:#0f172a;">' +
                                        '<input type="checkbox" class="perm-ls-chk" value="' + esc(it.id) + '" data-subids="' + esc(subIds.join(',')) + '"' + (allKidsOn ? ' checked' : '') + ' style="width:15px;height:15px;accent-color:#059669;">' +
                                        '<span style="flex:1;">' + esc(it.n) + '</span>' +
                                        '<span style="font-size:10.5px;color:#0f766e;background:#ccfbf1;padding:1px 6px;border-radius:999px;font-weight:800;">' + kChecked + '/' + ks.length + ' mục</span>' +
                                        (totQ ? '<span style="font-size:10.5px;color:#0284c7;background:#e0f2fe;padding:1px 6px;border-radius:999px;font-weight:700;">' + totQ + ' câu</span>' : '') +
                                        '</label>' +
                                        '<div style="margin:3px 0 1px 18px;padding-left:8px;border-left:2px solid #5eead4;display:flex;flex-direction:column;gap:2px;">';
                                    ks.forEach(function (kid, ki) {
                                        var kOn = !!selSet[kid.id] || !!selSet[it.id];
                                        var kq = (st.q && st.q[bkKey + '|' + kid.id]) || 0;
                                        tree += '<label style="display:flex;align-items:center;gap:6px;padding:3px 6px;border-radius:6px;cursor:pointer;font-size:12px;font-weight:' + (kOn ? '700' : '500') + ';color:#334155;background:' + (kOn ? '#dcfce7' : '#fff') + ';">' +
                                            '<input type="checkbox" class="perm-sub-chk" value="' + esc(kid.id) + '" data-parent="' + esc(it.id) + '" data-siblings="' + esc(kIds.join(',')) + '"' + (kOn ? ' checked' : '') + ' style="width:14px;height:14px;accent-color:#0d9488;">' +
                                            '<span style="display:inline-flex;align-items:center;justify-content:center;width:18px;height:18px;border-radius:50%;background:#ccfbf1;color:#0f766e;font-size:11px;font-weight:900;flex:none;">' + (ki + 1) + '</span>' +
                                            '<span style="flex:1;">' + esc(kid.n) + '</span>' +
                                            (kq ? '<span style="font-size:10.5px;color:#0284c7;background:#e0f2fe;padding:1px 6px;border-radius:999px;font-weight:700;">' + kq + ' câu</span>' : '') +
                                            '</label>';
                                    });
                                    tree += '</div></div>';
                                } else {
                                    var on = !!selSet[it.id];
                                    var qCnt = (st.q && st.q[bkKey + '|' + it.id]) || 0;
                                    tree += '<label style="display:flex;align-items:center;gap:7px;padding:4px 6px;border-radius:7px;cursor:pointer;font-size:12px;font-weight:' + (on ? '700' : '500') + ';color:#1e293b;background:' + (on ? '#f0fdf4' : 'transparent') + ';">' +
                                        '<input type="checkbox" class="perm-ls-chk" value="' + esc(it.id) + '"' + (on ? ' checked' : '') + ' style="width:15px;height:15px;accent-color:#10b981;">' +
                                        '<span style="flex:1;">' + esc(it.n) + '</span>' +
                                        (qCnt ? '<span style="font-size:10.5px;color:#0284c7;background:#e0f2fe;padding:1px 6px;border-radius:999px;font-weight:700;">' + qCnt + ' câu</span>' : '') +
                                        '</label>';
                                }
                            });
                            tree += '</div>';
                        }
                        tree += '</div>';
                    });
                }

                return '<div id="perm-lesson-picker-box" style="display:' + (draftLessonMode === 'custom_lessons' ? 'block' : 'none') + ';margin-top:8px;padding-top:8px;border-top:1px dashed #6ee7b7;">' +
                    (sumTags ? '<div style="display:flex;flex-wrap:wrap;gap:5px;margin-bottom:8px;">' + sumTags + '</div>' : '<div style="font-size:11.5px;color:#b45309;margin-bottom:8px;font-weight:700;">⚠️ Chưa tích chọn chương/bài nào. Hãy chọn Môn &amp; Khối rồi tích các chương/bài muốn mở.</div>') +
                    '<div style="display:flex;flex-wrap:wrap;gap:6px;align-items:center;margin-bottom:8px;">' +
                    '<select id="perm-browse-subj" style="padding:6px 8px;border-radius:8px;border:1.5px solid #10b981;font-size:12.5px;font-weight:700;background:#fff;color:#064e3b;">' + sjOpts + '</select>' +
                    '<select id="perm-browse-grade" style="padding:6px 8px;border-radius:8px;border:1.5px solid #10b981;font-size:12.5px;font-weight:700;background:#fff;color:#064e3b;">' + grOpts + '</select>' +
                    '<button type="button" id="btn-perm-ls-all" style="background:#d1fae5;color:#065f46;border:none;padding:5px 9px;border-radius:7px;font-size:11px;font-weight:800;cursor:pointer;">✓ Chọn cả khối này</button>' +
                    '<button type="button" id="btn-perm-ls-none" style="background:#fee2e2;color:#b91c1c;border:none;padding:5px 9px;border-radius:7px;font-size:11px;font-weight:800;cursor:pointer;">✕ Bỏ chọn khối này</button>' +
                    '</div>' +
                    '<div style="max-height:calc(100vh - 300px);min-height:260px;overflow-y:auto;padding-right:4px;">' + tree + '</div>' +
                    '</div>';
            }

            // Render danh sách checkbox Môn học
            var subjCheckboxes = allSubjs.map(function (s) {
                var checked = allowedSubjs.indexOf(s) >= 0;
                var ic = info(s) ? info(s)[1] : '📚';
                return '<label class="perm-sj-lbl" style="display:flex;align-items:center;gap:8px;padding:8px 12px;border:1.5px solid ' + (checked ? '#6366f1' : '#cbd5e1') + ';background:' + (checked ? '#eef2ff' : '#fff') + ';border-radius:12px;cursor:pointer;font-size:13px;font-weight:700;color:#1e293b;user-select:none;transition:all .15s;">' +
                    '<input type="checkbox" class="perm-sj-chk" value="' + esc(s) + '"' + (checked ? ' checked' : '') + ' style="width:17px;height:17px;accent-color:#4f46e5;">' +
                    '<span>' + ic + ' ' + esc(s) + '</span>' +
                    '</label>';
            }).join('');

            // Render danh sách checkbox Khối
            var gradesList = [6, 7, 8, 9, 10, 11, 12].map(function (g) {
                var checked = customGrades.indexOf(g) >= 0;
                return '<label style="display:inline-flex;align-items:center;gap:6px;padding:6px 11px;border:1px solid #cbd5e1;background:#fff;border-radius:8px;cursor:pointer;font-size:12.5px;font-weight:700;color:#334155;">' +
                    '<input type="checkbox" class="perm-gr-chk" value="' + g + '"' + (checked ? ' checked' : '') + ' style="width:15px;height:15px;accent-color:#ea580c;">' +
                    '<span>Khối ' + g + '</span>' +
                    '</label>';
            }).join('');

            // Tabs HTML
            var tabBtn = function (scope, icon, title, desc) {
                var active = curScope === scope;
                return '<button type="button" class="perm-tab-btn" data-scope="' + scope + '" style="flex:1;min-width:120px;padding:10px 8px;border-radius:12px;border:1.5px solid ' + (active ? '#4f46e5' : '#e2e8f0') + ';background:' + (active ? 'linear-gradient(135deg,#4f46e5,#6366f1)' : '#fff') + ';color:' + (active ? '#fff' : '#475569') + ';cursor:pointer;font-weight:800;font-size:13px;display:flex;flex-direction:column;align-items:center;gap:2px;box-shadow:' + (active ? '0 4px 12px rgba(79,70,229,0.3)' : 'none') + ';transition:all .15s;">' +
                    '<div style="font-size:15px;">' + icon + ' ' + title + '</div>' +
                    '<div style="font-size:11px;opacity:0.85;font-weight:500;">' + desc + '</div>' +
                    '</button>';
            };

            // Scope Sub-panel HTML
            var scopeSubPanel = '';
            if (curScope === 'global') {
                scopeSubPanel = '<div style="background:#e0f2fe;border:1.5px solid #7dd3fc;border-radius:12px;padding:10px 14px;color:#0369a1;font-size:13px;display:flex;align-items:center;gap:10px;">' +
                    '<span style="font-size:22px;">🌐</span>' +
                    '<div><b>Quy tắc chung toàn bộ:</b> Áp dụng cho tất cả học sinh (khi chưa có cấu hình riêng theo Lớp hoặc từng Bạn).</div>' +
                    '</div>';
            } else if (curScope === 'class') {
                var classOptions = '<option value="">-- Chọn một lớp có sẵn trong danh sách --</option>';
                avail.classes.forEach(function (c) {
                    var sel = (normClassKey(c.name) === normClassKey(curClass)) ? ' selected' : '';
                    classOptions += '<option value="' + esc(c.name) + '"' + sel + '>' + esc(cmFormatClassName(c.name)) + ' (' + c.count + ' học sinh)</option>';
                });

                var classBadge = '';
                if (curClass) {
                    if (isCustom) {
                        classBadge = '<div style="margin-top:6px;display:flex;align-items:center;justify-content:space-between;background:#dcfce7;border:1px solid #86efac;padding:6px 12px;border-radius:8px;font-size:12.5px;color:#166534;">' +
                            '<span>🟢 <b>Lớp ' + esc(curClass) + '</b> đang có quyền riêng biệt!</span>' +
                            '<button type="button" id="btn-del-class-rule" style="background:#fee2e2;color:#b91c1c;border:none;padding:3px 8px;border-radius:6px;font-weight:800;font-size:11.5px;cursor:pointer;">🗑️ Xóa quyền riêng lớp này</button>' +
                            '</div>';
                    } else {
                        classBadge = '<div style="margin-top:6px;background:#f1f5f9;border:1px solid #cbd5e1;padding:6px 12px;border-radius:8px;font-size:12px;color:#475569;">' +
                            '⚪ <b>Lớp ' + esc(curClass) + '</b> chưa có quyền riêng (đang dùng quy tắc chung). Tích chọn môn & khối rồi bấm LƯU để cấp quyền riêng!' +
                            '</div>';
                    }
                }

                scopeSubPanel = '<div style="background:#f5f3ff;border:1.5px solid #c4b5fd;border-radius:12px;padding:12px;color:#4c1d95;">' +
                    '<div style="font-weight:800;font-size:13.5px;margin-bottom:8px;display:flex;align-items:center;gap:6px;">🏫 CHỌN HOẶC NHẬP LỚP HỌC ÁP DỤNG QUYỀN RIÊNG:</div>' +
                    '<div style="display:flex;flex-wrap:wrap;gap:8px;">' +
                    '<select id="perm-class-select" style="flex:1;min-width:200px;padding:8px 10px;border-radius:8px;border:1.5px solid #a78bfa;font-size:13px;font-weight:700;color:#1e1b4b;background:#fff;">' +
                    classOptions +
                    '</select>' +
                    '<input type="text" id="perm-class-input" value="' + esc(curClass) + '" placeholder="Hoặc gõ tên Lớp (VD: 10A1, 12A2)..." style="flex:1;min-width:180px;padding:8px 10px;border-radius:8px;border:1.5px solid #a78bfa;font-size:13px;font-weight:700;color:#1e1b4b;background:#fff;">' +
                    '</div>' +
                    classBadge +
                    '</div>';
            } else if (curScope === 'student') {
                var stuOptions = '<option value="">-- Chọn một bạn học sinh có sẵn trong danh sách --</option>';
                avail.students.forEach(function (s) {
                    var sel = (normKey(s.name) === normKey(curStudent)) ? ' selected' : '';
                    stuOptions += '<option value="' + esc(s.name) + '"' + sel + '>' + esc(s.name) + ' (Lớp ' + esc(s.className) + ')</option>';
                });

                var stuBadge = '';
                if (curStudent) {
                    if (isCustom) {
                        stuBadge = '<div style="margin-top:6px;display:flex;align-items:center;justify-content:space-between;background:#fef3c7;border:1px solid #fde047;padding:6px 12px;border-radius:8px;font-size:12.5px;color:#854d0e;">' +
                            '<span>⭐ <b>Bạn ' + esc(curStudent) + '</b> đang có đặc cách riêng!</span>' +
                            '<button type="button" id="btn-del-stu-rule" style="background:#fee2e2;color:#b91c1c;border:none;padding:3px 8px;border-radius:6px;font-weight:800;font-size:11.5px;cursor:pointer;">🗑️ Xóa đặc cách bạn này</button>' +
                            '</div>';
                    } else {
                        stuBadge = '<div style="margin-top:6px;background:#f1f5f9;border:1px solid #cbd5e1;padding:6px 12px;border-radius:8px;font-size:12px;color:#475569;">' +
                            '⚪ <b>Bạn ' + esc(curStudent) + '</b> chưa có đặc cách riêng (đang dùng quy tắc chung). Tích chọn môn & khối rồi bấm LƯU để cấp đặc cách riêng!' +
                            '</div>';
                    }
                }

                scopeSubPanel = '<div style="background:#fffbeb;border:1.5px solid #fcd34d;border-radius:12px;padding:12px;color:#78350f;">' +
                    '<div style="font-weight:800;font-size:13.5px;margin-bottom:8px;display:flex;align-items:center;gap:6px;">👤 CHỌN HOẶC NHẬP BẠN HỌC SINH CẦN ĐẶC CÁCH (BẠN A, B, C):</div>' +
                    '<div style="display:flex;flex-wrap:wrap;gap:8px;">' +
                    '<select id="perm-stu-select" style="flex:1;min-width:200px;padding:8px 10px;border-radius:8px;border:1.5px solid #f59e0b;font-size:13px;font-weight:700;color:#451a03;background:#fff;">' +
                    stuOptions +
                    '</select>' +
                    '<input type="text" id="perm-stu-input" value="' + esc(curStudent) + '" placeholder="Hoặc gõ tên Bạn (VD: Bạn A, Nguyễn Văn A)..." style="flex:1;min-width:180px;padding:8px 10px;border-radius:8px;border:1.5px solid #f59e0b;font-size:13px;font-weight:700;color:#451a03;background:#fff;">' +
                    '</div>' +
                    stuBadge +
                    '</div>';
            }

            // Danh sách các quyền riêng đang có
            var classRulesList = Object.keys(pm.classes || {});
            var stuRulesList = Object.keys(pm.students || {});
            var activeRulesHtml = '';

            if (!classRulesList.length && !stuRulesList.length) {
                activeRulesHtml = '<div style="padding:10px;font-size:12.5px;color:#64748b;text-align:center;font-style:italic;">Chưa có Lớp hoặc Bạn nào có quyền riêng biệt (Tất cả đang theo quy tắc chung toàn bộ).</div>';
            } else {
                activeRulesHtml = '<div style="display:flex;flex-direction:column;gap:6px;max-height:160px;overflow-y:auto;padding-right:2px;">';
                classRulesList.forEach(function (ck) {
                    var r = pm.classes[ck];
                    var nm = r.originalName || ('Lớp ' + ck);
                    var subjsCount = (r.allowedSubjects || []).length;
                    var subjSummary = subjsCount ? r.allowedSubjects.join(', ') : 'Hóa học';
                    if (subjSummary.length > 25) subjSummary = subjSummary.slice(0, 25) + '...';
                    var grText = r.gradeMode === 'all_grades' ? 'Tất cả khối' : (r.gradeMode === 'custom_grades' ? 'Khối ' + (r.customGrades || []).join(',') : 'Khối của lớp');
                    var pCfg = normPracticeCfg(r.practiceConfig);
                    var pTxt = pCfg.mode === 'fixed_counts' ? (' • 🔒 ' + (pCfg.counts.NB + pCfg.counts.TH + pCfg.counts.VD) + ' câu') : (pCfg.mode === 'auto_struct' ? ' • 🎯 Đề chuẩn' : (pCfg.mode === 'all_questions' ? ' • 📋 Làm hết câu' : ''));
                    activeRulesHtml += '<div style="display:flex;align-items:center;justify-content:space-between;background:#fff;border:1px solid #cbd5e1;padding:6px 10px;border-radius:8px;font-size:12px;">' +
                        '<div><b>🏫 Lớp ' + esc(nm) + ':</b> <span style="color:#4f46e5;font-weight:600;">' + esc(subjSummary) + '</span> • <span style="color:#d97706;">' + esc(grText) + '</span><span style="color:#0369a1;font-weight:700;">' + esc(pTxt) + '</span></div>' +
                        '<div style="display:flex;gap:4px;">' +
                        '<button type="button" class="btn-edit-c-rule" data-ck="' + esc(ck) + '" data-name="' + esc(nm) + '" style="background:#e0e7ff;color:#4338ca;border:none;padding:2px 7px;border-radius:5px;font-size:11px;font-weight:800;cursor:pointer;">✏️ Sửa</button>' +
                        '<button type="button" class="btn-del-c-rule" data-ck="' + esc(ck) + '" style="background:#fee2e2;color:#b91c1c;border:none;padding:2px 7px;border-radius:5px;font-size:11px;font-weight:800;cursor:pointer;">🗑️</button>' +
                        '</div></div>';
                });
                stuRulesList.forEach(function (sk) {
                    var r = pm.students[sk];
                    var nm = r.originalName || sk;
                    var subjsCount = (r.allowedSubjects || []).length;
                    var subjSummary = subjsCount ? r.allowedSubjects.join(', ') : 'Hóa học';
                    if (subjSummary.length > 25) subjSummary = subjSummary.slice(0, 25) + '...';
                    var grText = r.gradeMode === 'all_grades' ? 'Tất cả khối' : (r.gradeMode === 'custom_grades' ? 'Khối ' + (r.customGrades || []).join(',') : 'Khối đang học');
                    var pCfgS = normPracticeCfg(r.practiceConfig);
                    var pTxtS = pCfgS.mode === 'fixed_counts' ? (' • 🔒 ' + (pCfgS.counts.NB + pCfgS.counts.TH + pCfgS.counts.VD) + ' câu') : (pCfgS.mode === 'auto_struct' ? ' • 🎯 Đề chuẩn' : (pCfgS.mode === 'all_questions' ? ' • 📋 Làm hết câu' : ''));
                    activeRulesHtml += '<div style="display:flex;align-items:center;justify-content:space-between;background:#fff;border:1px solid #cbd5e1;padding:6px 10px;border-radius:8px;font-size:12px;">' +
                        '<div><b>👤 Bạn ' + esc(nm) + ':</b> <span style="color:#4f46e5;font-weight:600;">' + esc(subjSummary) + '</span> • <span style="color:#d97706;">' + esc(grText) + '</span><span style="color:#0369a1;font-weight:700;">' + esc(pTxtS) + '</span></div>' +
                        '<div style="display:flex;gap:4px;">' +
                        '<button type="button" class="btn-edit-s-rule" data-sk="' + esc(sk) + '" data-name="' + esc(nm) + '" style="background:#fef3c7;color:#92400e;border:none;padding:2px 7px;border-radius:5px;font-size:11px;font-weight:800;cursor:pointer;">✏️ Sửa</button>' +
                        '<button type="button" class="btn-del-s-rule" data-sk="' + esc(sk) + '" style="background:#fee2e2;color:#b91c1c;border:none;padding:2px 7px;border-radius:5px;font-size:11px;font-weight:800;cursor:pointer;">🗑️</button>' +
                        '</div></div>';
                });
                activeRulesHtml += '</div>';
            }

            m.innerHTML = '<div style="background:#f8fafc;border-radius:0;width:100%;height:100%;max-width:none;max-height:none;display:flex;flex-direction:column;overflow:hidden;">' +
                // Modal Header
                '<div style="background:linear-gradient(135deg,#4f46e5,#7c3aed);color:#fff;padding:calc(12px + env(safe-area-inset-top, 0px)) 16px 12px;border-radius:0;display:flex;justify-content:space-between;align-items:center;gap:10px;flex:0 0 auto;box-shadow:0 2px 10px rgba(79,70,229,0.25);">' +
                '<div style="font-weight:900;font-size:15.5px;line-height:1.25;display:flex;align-items:center;gap:8px;min-width:0;"><span>🛡️</span><span>CẤP QUYỀN HỌC SINH (MÔN, KHỐI LỚP, CHƯƠNG &amp; BÀI HỌC)</span></div>' +
                '<button type="button" id="btn-close-perm-modal" style="background:rgba(255,255,255,0.2);border:none;color:#fff;border-radius:50%;width:34px;height:34px;flex-shrink:0;font-size:20px;font-weight:bold;cursor:pointer;display:flex;align-items:center;justify-content:center;">✕</button>' +
                '</div>' +
                // Modal Body (Full-screen 2-column responsive layout)
                '<div style="flex:1 1 auto;min-height:0;overflow-y:auto;-webkit-overflow-scrolling:touch;overscroll-behavior:contain;padding:14px 16px;display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,460px),1fr));gap:16px;align-items:start;">' +
                // CỘT TRÁI: 1. Đối tượng + 2. Môn + 3. Khối + Danh sách quyền riêng
                '<div style="display:flex;flex-direction:column;gap:14px;min-width:0;">' +
                // Scope Selector Tabs
                '<div style="background:#fff;border:1px solid #e2e8f0;border-radius:14px;padding:14px;">' +
                '<div style="font-size:12.5px;font-weight:800;color:#64748b;text-transform:uppercase;margin-bottom:8px;letter-spacing:0.5px;">1. Chọn đối tượng áp dụng quyền:</div>' +
                '<div style="display:flex;gap:8px;flex-wrap:wrap;">' +
                tabBtn('global', '🌐', 'Toàn bộ', 'Quy tắc chung') +
                tabBtn('class', '🏫', 'Cả Lớp', 'Áp dụng cho 1 lớp') +
                tabBtn('student', '👤', 'Từng Bạn', 'Bạn A, Bạn B, C...') +
                '</div>' +
                '</div>' +
                // Scope Sub-panel
                scopeSubPanel +
                // Section: Môn học
                '<div style="background:#fff;border:1px solid #e2e8f0;border-radius:14px;padding:14px;">' +
                '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;gap:8px;flex-wrap:wrap;">' +
                '<b style="color:#1e1b4b;font-size:14px;">2. 📚 Môn học cho phép xem:</b>' +
                '<div style="display:flex;gap:6px;flex-wrap:wrap;">' +
                '<button type="button" id="btn-perm-none-subj" style="background:#fee2e2;color:#b91c1c;border:none;padding:4px 10px;border-radius:7px;font-size:11.5px;font-weight:800;cursor:pointer;">🔒 Khóa hết</button>' +
                '<button type="button" id="btn-perm-hoa-only" style="background:#e0e7ff;color:#4338ca;border:none;padding:4px 10px;border-radius:7px;font-size:11.5px;font-weight:800;cursor:pointer;">Chỉ môn Hóa</button>' +
                '<button type="button" id="btn-perm-all-subj" style="background:#f1f5f9;color:#475569;border:none;padding:4px 10px;border-radius:7px;font-size:11.5px;font-weight:800;cursor:pointer;">Tất cả môn</button>' +
                '</div>' +
                '</div>' +
                '<div style="font-size:12px;color:#64748b;margin-bottom:10px;">Chỉ các môn được tích chọn dưới đây mới hiển thị cho học sinh.</div>' +
                '<div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(145px,1fr));gap:8px;max-height:210px;overflow-y:auto;padding:2px;">' +
                subjCheckboxes +
                '</div>' +
                '</div>' +
                // Section: Khối lớp
                '<div style="background:#fff7ed;border:1px solid #fed7aa;border-radius:14px;padding:14px;">' +
                '<b style="color:#9a3412;font-size:14px;display:block;margin-bottom:8px;">3. 🏫 Phân quyền Khối lớp:</b>' +
                '<div style="display:flex;flex-direction:column;gap:8px;">' +
                '<label style="display:flex;align-items:flex-start;gap:8px;cursor:pointer;font-size:13px;font-weight:700;color:#0f172a;">' +
                '<input type="radio" name="perm-grade-mode" value="my_grade_only"' + (gradeMode === 'my_grade_only' ? ' checked' : '') + ' style="margin-top:3px;accent-color:#ea580c;">' +
                '<div><div>🎯 Học sinh khối nào CHỈ XEM khối đó <span style="background:#ffedd5;color:#c2410c;font-size:10.5px;padding:2px 6px;border-radius:6px;font-weight:800;">Khuyên dùng</span></div>' +
                '<div style="font-size:11.5px;color:#64748b;font-weight:normal;">HS lớp 10 chỉ thấy khối 10, lớp 12 chỉ thấy khối 12, không nhầm lẫn.</div></div>' +
                '</label>' +
                '<label style="display:flex;align-items:flex-start;gap:8px;cursor:pointer;font-size:13px;font-weight:700;color:#0f172a;">' +
                '<input type="radio" name="perm-grade-mode" value="all_grades"' + (gradeMode === 'all_grades' ? ' checked' : '') + ' style="margin-top:3px;accent-color:#ea580c;">' +
                '<div><div>🌐 Cho phép xem TẤT CẢ các khối lớp</div>' +
                '<div style="font-size:11.5px;color:#64748b;font-weight:normal;">Để học sinh ôn thi tốt nghiệp THPT, thi ĐGNL hoặc HSG ôn vượt cấp.</div></div>' +
                '</label>' +
                '<label style="display:flex;align-items:flex-start;gap:8px;cursor:pointer;font-size:13px;font-weight:700;color:#0f172a;">' +
                '<input type="radio" name="perm-grade-mode" value="custom_grades"' + (gradeMode === 'custom_grades' ? ' checked' : '') + ' style="margin-top:3px;accent-color:#ea580c;">' +
                '<div><div>⚙️ Tùy chọn mở các khối lớp chỉ định:</div></div>' +
                '</label>' +
                '<div id="perm-custom-grades-box" style="display:' + (gradeMode === 'custom_grades' ? 'flex' : 'none') + ';flex-wrap:wrap;gap:6px;padding-left:24px;margin-top:4px;">' +
                gradesList +
                '</div>' +
                '</div>' +
                '</div>' +
                // Section: Điều chỉnh cấu hình Ôn luyện cho HS (số câu & thời gian)
                '<div style="background:#eff6ff;border:1px solid #bfdbfe;border-radius:14px;padding:14px;">' +
                '<b style="color:#1e3a8a;font-size:14px;display:block;margin-bottom:8px;">🎛️ Điều chỉnh cấu hình Ôn luyện (bên Tự luyện):</b>' +
                '<div style="display:flex;flex-direction:column;gap:7px;">' +
                '<label style="display:flex;align-items:flex-start;gap:8px;cursor:pointer;font-size:13px;font-weight:700;color:#0f172a;">' +
                '<input type="radio" name="perm-prac-mode" value="student_choice"' + (pracCfg.mode === 'student_choice' ? ' checked' : '') + ' style="margin-top:3px;accent-color:#2563eb;">' +
                '<div><div>🎓 Học sinh tự điều chỉnh số câu &amp; mức độ</div>' +
                '<div style="font-size:11.5px;color:#64748b;font-weight:normal;">HS được tự tick mức độ và tự tăng/giảm số câu mỗi lần vào Tự luyện.</div></div>' +
                '</label>' +
                '<label style="display:flex;align-items:flex-start;gap:8px;cursor:pointer;font-size:13px;font-weight:700;color:#0f172a;">' +
                '<input type="radio" name="perm-prac-mode" value="fixed_counts"' + (pracCfg.mode === 'fixed_counts' ? ' checked' : '') + ' style="margin-top:3px;accent-color:#2563eb;">' +
                '<div><div>🔒 Thầy cố định số câu theo từng mức (NB / TH / VD)</div></div>' +
                '</label>' +
                '<div id="perm-pc-counts-box" style="display:' + (pracCfg.mode === 'fixed_counts' ? 'flex' : 'none') + ';flex-wrap:wrap;gap:8px;padding-left:24px;align-items:center;">' +
                '<label style="font-size:12px;font-weight:700;color:#059669;">Nhận biết: <input type="number" id="perm-pc-nb" min="0" max="100" value="' + pracCfg.counts.NB + '" style="width:58px;padding:4px 6px;border:1.5px solid #86efac;border-radius:7px;font-weight:800;text-align:center;color:#0f172a;background:#fff;"></label>' +
                '<label style="font-size:12px;font-weight:700;color:#0284c7;">Thông hiểu: <input type="number" id="perm-pc-th" min="0" max="100" value="' + pracCfg.counts.TH + '" style="width:58px;padding:4px 6px;border:1.5px solid #7dd3fc;border-radius:7px;font-weight:800;text-align:center;color:#0f172a;background:#fff;"></label>' +
                '<label style="font-size:12px;font-weight:700;color:#ea580c;">Vận dụng: <input type="number" id="perm-pc-vd" min="0" max="100" value="' + pracCfg.counts.VD + '" style="width:58px;padding:4px 6px;border:1.5px solid #fdba74;border-radius:7px;font-weight:800;text-align:center;color:#0f172a;background:#fff;"></label>' +
                '</div>' +
                '<label style="display:flex;align-items:flex-start;gap:8px;cursor:pointer;font-size:13px;font-weight:700;color:#0f172a;">' +
                '<input type="radio" name="perm-prac-mode" value="auto_struct"' + (pracCfg.mode === 'auto_struct' ? ' checked' : '') + ' style="margin-top:3px;accent-color:#2563eb;">' +
                '<div><div>🎯 Khóa theo Cấu trúc chuẩn Bộ GD-ĐT (40% NB – 30% TH – 30% VD)</div></div>' +
                '</label>' +
                '<label style="display:flex;align-items:flex-start;gap:8px;cursor:pointer;font-size:13px;font-weight:700;color:#0f172a;">' +
                '<input type="radio" name="perm-prac-mode" value="all_questions"' + (pracCfg.mode === 'all_questions' ? ' checked' : '') + ' style="margin-top:3px;accent-color:#2563eb;">' +
                '<div><div>📋 Làm TẤT CẢ câu hỏi hiện có trong bài / mục kiểm tra</div>' +
                '<div style="font-size:11.5px;color:#64748b;font-weight:normal;">Khuyên dùng nếu đưa nguyên bộ đề vào mục Kiểm tra Chương / Giữa kì / Cuối kì.</div></div>' +
                '</label>' +
                '<div id="perm-pc-time-box" style="display:' + (pracCfg.mode !== 'student_choice' ? 'flex' : 'none') + ';padding-left:24px;align-items:center;gap:8px;margin-top:2px;">' +
                '<label style="font-size:12px;font-weight:700;color:#1e3a8a;">⏱ Thời gian làm bài (phút, để 0 = tự động): ' +
                '<input type="number" id="perm-pc-time" min="0" max="240" value="' + pracCfg.timeMinutes + '" style="width:64px;padding:4px 6px;border:1.5px solid #93c5fd;border-radius:7px;font-weight:800;text-align:center;color:#0f172a;background:#fff;"></label>' +
                '</div>' +
                '<div style="margin-top:6px;padding-top:8px;border-top:1px dashed #bfdbfe;display:flex;flex-wrap:wrap;align-items:center;gap:8px;">' +
                '<label for="perm-pc-shuffle" style="font-size:12.5px;font-weight:800;color:#1e3a8a;">🔀 Chế độ đảo đề / đáp án:</label>' +
                '<select id="perm-pc-shuffle" style="padding:5px 10px;border:1.5px solid #93c5fd;border-radius:8px;font-size:12.5px;font-weight:800;color:#0f172a;background:#fff;cursor:pointer;">' +
                '<option value="both"' + (pracCfg.shuffleMode === 'both' ? ' selected' : '') + '>🔀 Đảo cả đề và đáp án</option>' +
                '<option value="questions"' + (pracCfg.shuffleMode === 'questions' ? ' selected' : '') + '>📄 Chỉ đảo đề (giữ nguyên đáp án)</option>' +
                '<option value="options"' + (pracCfg.shuffleMode === 'options' ? ' selected' : '') + '>🔤 Chỉ đảo đáp án (giữ nguyên đề)</option>' +
                '<option value="none"' + (pracCfg.shuffleMode === 'none' ? ' selected' : '') + '>📌 Không đảo (giữ nguyên đề &amp; đáp án)</option>' +
                '</select>' +
                '</div>' +
                '</div>' +
                '</div>' +
                // Section: Quyền riêng đang áp dụng
                '<div style="background:#fff;border:1px solid #cbd5e1;border-radius:14px;padding:14px;">' +
                '<div style="font-size:13px;font-weight:800;color:#334155;margin-bottom:8px;display:flex;align-items:center;gap:6px;">📋 DANH SÁCH QUYỀN RIÊNG ĐANG ÁP DỤNG:</div>' +
                (stuRulesList.length ? '<div style="font-size:11.5px;color:#b45309;background:#fffbeb;border:1px solid #fde68a;border-radius:8px;padding:5px 9px;margin-bottom:8px;font-weight:700;">💡 Thứ tự ưu tiên: <b>Từng Bạn &gt; Cả Lớp &gt; Toàn bộ</b>. Nếu tài khoản học sinh có tên ở mục <b>Bạn ...</b> thì quyền riêng đó sẽ ghi đè quyền của Lớp.</div>' : '') +
                activeRulesHtml +
                '</div>' +
                '</div>' +
                // CỘT PHẢI: 4. Phân quyền chi tiết theo CHƯƠNG & BÀI HỌC
                '<div id="bk-perm-right-col" style="background:#ecfdf5;border:1.5px solid #a7f3d0;border-radius:14px;padding:16px;min-width:0;align-self:start;">' +
                '<b style="color:#065f46;font-size:14.5px;display:block;margin-bottom:10px;">4. 📖 Phân quyền chi tiết theo CHƯƠNG, BÀI &amp; DẠNG BÀI:</b>' +
                '<div style="display:flex;flex-direction:column;gap:8px;">' +
                '<label style="display:flex;align-items:flex-start;gap:8px;cursor:pointer;font-size:13.5px;font-weight:700;color:#0f172a;">' +
                '<input type="radio" name="perm-lesson-mode" value="all_lessons"' + (draftLessonMode !== 'custom_lessons' ? ' checked' : '') + ' style="margin-top:3px;accent-color:#059669;">' +
                '<div><div>✅ Mở TẤT CẢ các chương, bài &amp; dạng bài</div><div style="font-size:12px;color:#64748b;font-weight:normal;">Học sinh xem được toàn bộ chương, bài và dạng bài thuộc môn &amp; khối đã chọn.</div></div>' +
                '</label>' +
                '<label style="display:flex;align-items:flex-start;gap:8px;cursor:pointer;font-size:13.5px;font-weight:700;color:#0f172a;">' +
                '<input type="radio" name="perm-lesson-mode" value="custom_lessons"' + (draftLessonMode === 'custom_lessons' ? ' checked' : '') + ' style="margin-top:3px;accent-color:#059669;">' +
                '<div><div>🎯 Chỉ mở các CHƯƠNG / BÀI / DẠNG BÀI được tích chọn dưới đây</div><div style="font-size:12px;color:#64748b;font-weight:normal;">Tick vào Chương để mở cả chương, tick Bài để mở cả bài, hoặc tick từng Dạng bài (Đồng phân, Danh pháp...).</div></div>' +
                '</label>' +
                '</div>' +
                '<div id="perm-sec4-host">' + buildLessonTreeHtml() + '</div>' +
                '</div>' +
                '</div>' +
                // Modal Footer
                '<div style="padding:10px 16px calc(10px + env(safe-area-inset-bottom, 0px));background:#fff;border-top:1px solid #e2e8f0;border-radius:0;display:flex;justify-content:space-between;align-items:center;gap:10px;flex:0 0 auto;flex-wrap:wrap;">' +
                '<button type="button" id="btn-footer-close" style="padding:10px 22px;border-radius:10px;border:1px solid #cbd5e1;background:#fff;color:#475569;font-weight:800;font-size:14px;cursor:pointer;">Đóng</button>' +
                '<div id="perm-save-status" style="flex:1;text-align:right;font-size:13px;font-weight:800;color:#059669;">' + esc(lastSavedNotice) + '</div>' +
                '<button type="button" id="btn-save-perm" style="padding:10px 28px;border-radius:10px;border:none;background:linear-gradient(135deg,#4f46e5,#7c3aed);color:#fff;font-weight:900;font-size:14.5px;cursor:pointer;box-shadow:0 4px 14px rgba(79,70,229,0.35);">💾 LƯU CẤP QUYỀN</button>' +
                '</div>' +
                '</div>';

            m.style.display = 'flex';

            // Gán sự kiện
            // 1. Đóng modal
            var closeFn = function () { m.style.display = 'none'; };
            var btnClose = m.querySelector('#btn-close-perm-modal');
            if (btnClose) btnClose.onclick = closeFn;
            var btnFootClose = m.querySelector('#btn-footer-close');
            if (btnFootClose) btnFootClose.onclick = closeFn;

            // 2. Chuyển Tab Scope
            m.querySelectorAll('.perm-tab-btn').forEach(function (b) {
                b.onclick = function () {
                    curScope = b.getAttribute('data-scope');
                    renderModalUI();
                };
            });

            // 3. Class selector & input
            var selClass = m.querySelector('#perm-class-select');
            var inpClass = m.querySelector('#perm-class-input');
            if (selClass) {
                selClass.onchange = function () {
                    curClass = selClass.value;
                    renderModalUI();
                };
            }
            if (inpClass) {
                inpClass.onchange = function () {
                    curClass = inpClass.value.trim();
                    renderModalUI();
                };
                inpClass.onkeydown = function (e) {
                    if (e.key === 'Enter') {
                        curClass = inpClass.value.trim();
                        renderModalUI();
                    }
                };
            }

            // 4. Student selector & input
            var selStu = m.querySelector('#perm-stu-select');
            var inpStu = m.querySelector('#perm-stu-input');
            if (selStu) {
                selStu.onchange = function () {
                    curStudent = selStu.value;
                    renderModalUI();
                };
            }
            if (inpStu) {
                inpStu.onchange = function () {
                    curStudent = inpStu.value.trim();
                    renderModalUI();
                };
                inpStu.onkeydown = function (e) {
                    if (e.key === 'Enter') {
                        curStudent = inpStu.value.trim();
                        renderModalUI();
                    }
                };
            }

            // 5. Nút xóa nhanh quyền riêng hiện tại
            var btnDelClassRule = m.querySelector('#btn-del-class-rule');
            if (btnDelClassRule) {
                btnDelClassRule.onclick = function () {
                    var ck = normClassKey(curClass);
                    var p = getPerms();
                    if (p.classes && p.classes[ck]) {
                        delete p.classes[ck];
                        savePerms(p);
                        if (typeof showAppToast === 'function') showAppToast('🗑️ Đã xóa quyền riêng của Lớp ' + curClass, 'info');
                        renderModalUI();
                        render();
                    }
                };
            }
            var btnDelStuRule = m.querySelector('#btn-del-stu-rule');
            if (btnDelStuRule) {
                btnDelStuRule.onclick = function () {
                    var sk = normKey(curStudent);
                    var p = getPerms();
                    if (p.students && p.students[sk]) {
                        delete p.students[sk];
                        savePerms(p);
                        if (typeof showAppToast === 'function') showAppToast('🗑️ Đã xóa đặc cách của Bạn ' + curStudent, 'info');
                        renderModalUI();
                        render();
                    }
                };
            }

            // 6. Nút sửa / xóa trong danh sách
            m.querySelectorAll('.btn-edit-c-rule').forEach(function (b) {
                b.onclick = function () {
                    curScope = 'class';
                    curClass = b.getAttribute('data-name') || b.getAttribute('data-ck');
                    renderModalUI();
                };
            });
            m.querySelectorAll('.btn-del-c-rule').forEach(function (b) {
                b.onclick = function () {
                    var ck = b.getAttribute('data-ck');
                    var p = getPerms();
                    if (p.classes && p.classes[ck]) {
                        delete p.classes[ck];
                        savePerms(p);
                        if (typeof showAppToast === 'function') showAppToast('🗑️ Đã xóa quyền riêng của Lớp!', 'info');
                        renderModalUI();
                        render();
                    }
                };
            });
            m.querySelectorAll('.btn-edit-s-rule').forEach(function (b) {
                b.onclick = function () {
                    curScope = 'student';
                    curStudent = b.getAttribute('data-name') || b.getAttribute('data-sk');
                    renderModalUI();
                };
            });
            m.querySelectorAll('.btn-del-s-rule').forEach(function (b) {
                b.onclick = function () {
                    var sk = b.getAttribute('data-sk');
                    var p = getPerms();
                    if (p.students && p.students[sk]) {
                        delete p.students[sk];
                        savePerms(p);
                        if (typeof showAppToast === 'function') showAppToast('🗑️ Đã xóa đặc cách của học sinh!', 'info');
                        renderModalUI();
                        render();
                    }
                };
            });

            // 7. Chọn môn nhanh & đồng bộ sang Mục 4
            function syncSubjUIAndSec4() {
                var picked = [];
                m.querySelectorAll('.perm-sj-chk').forEach(function (c) {
                    if (c.checked) picked.push(c.value);
                    var lbl = c.closest('label');
                    if (lbl) { lbl.style.borderColor = c.checked ? '#6366f1' : '#cbd5e1'; lbl.style.background = c.checked ? '#eef2ff' : '#fff'; }
                });
                draftBrowseSubjs = picked.slice();
                browseSubjs = picked.length ? picked : allSubjs;
                if (browseSubjs.indexOf(curBrowseSubj) < 0) curBrowseSubj = browseSubjs[0] || allSubjs[0];
                var gs = (info(curBrowseSubj) && info(curBrowseSubj)[2]) || [6, 7, 8, 9, 10, 11, 12];
                if (gs.indexOf(curBrowseGrade) < 0) curBrowseGrade = gs[0] || 6;
                var host = m.querySelector('#perm-sec4-host');
                if (host) { host.innerHTML = buildLessonTreeHtml(); bindLessonPickerEvents(); }
            }
            var btnNoneSubj = m.querySelector('#btn-perm-none-subj');
            if (btnNoneSubj) {
                btnNoneSubj.onclick = function () {
                    m.querySelectorAll('.perm-sj-chk').forEach(function (c) { c.checked = false; });
                    syncSubjUIAndSec4();
                };
            }
            var btnHoaOnly = m.querySelector('#btn-perm-hoa-only');
            if (btnHoaOnly) {
                btnHoaOnly.onclick = function () {
                    m.querySelectorAll('.perm-sj-chk').forEach(function (c) { c.checked = (c.value === 'Hóa học'); });
                    syncSubjUIAndSec4();
                };
            }
            var btnAllSubj = m.querySelector('#btn-perm-all-subj');
            if (btnAllSubj) {
                btnAllSubj.onclick = function () {
                    m.querySelectorAll('.perm-sj-chk').forEach(function (c) { c.checked = true; });
                    syncSubjUIAndSec4();
                };
            }
            m.querySelectorAll('.perm-sj-chk').forEach(function (c) {
                c.onchange = syncSubjUIAndSec4;
            });

            // 8. Chế độ khối & cấu hình ôn luyện
            m.querySelectorAll('input[name="perm-grade-mode"]').forEach(function (r) {
                r.onchange = function () {
                    var cg = m.querySelector('#perm-custom-grades-box');
                    if (cg) cg.style.display = (r.value === 'custom_grades') ? 'flex' : 'none';
                };
            });
            m.querySelectorAll('input[name="perm-prac-mode"]').forEach(function (r) {
                r.onchange = function () {
                    var cb = m.querySelector('#perm-pc-counts-box');
                    var tb = m.querySelector('#perm-pc-time-box');
                    if (cb) cb.style.display = (r.value === 'fixed_counts') ? 'flex' : 'none';
                    if (tb) tb.style.display = (r.value !== 'student_choice') ? 'flex' : 'none';
                };
            });

            // 8b. Chế độ phân quyền Chương / Bài (cập nhật tại chỗ, không mất các tick ở mục 2 & 3)
            function bindLessonPickerEvents() {
                var host = m.querySelector('#perm-sec4-host');
                if (!host) return;
                var selBrSubj = host.querySelector('#perm-browse-subj');
                if (selBrSubj) {
                    selBrSubj.onchange = function () {
                        curBrowseSubj = selBrSubj.value;
                        var gs = (info(curBrowseSubj) && info(curBrowseSubj)[2]) || [6, 7, 8, 9, 10, 11, 12];
                        if (gs.indexOf(curBrowseGrade) < 0) curBrowseGrade = gs[0];
                        host.innerHTML = buildLessonTreeHtml();
                        bindLessonPickerEvents();
                    };
                }
                var selBrGrade = host.querySelector('#perm-browse-grade');
                if (selBrGrade) {
                    selBrGrade.onchange = function () {
                        curBrowseGrade = +selBrGrade.value;
                        host.innerHTML = buildLessonTreeHtml();
                        bindLessonPickerEvents();
                    };
                }
                var curBkKey = curBrowseSubj + '|' + curBrowseGrade;
                var btnLsAll = host.querySelector('#btn-perm-ls-all');
                if (btnLsAll) {
                    btnLsAll.onclick = function () {
                        draftAllowedLessons[curBkKey] = lessons(curBrowseSubj, curBrowseGrade).filter(function (x) { return !x.h; }).map(function (x) { return x.id; });
                        host.innerHTML = buildLessonTreeHtml();
                        bindLessonPickerEvents();
                    };
                }
                var btnLsNone = host.querySelector('#btn-perm-ls-none');
                if (btnLsNone) {
                    btnLsNone.onclick = function () {
                        delete draftAllowedLessons[curBkKey];
                        host.innerHTML = buildLessonTreeHtml();
                        bindLessonPickerEvents();
                    };
                }
                host.querySelectorAll('.perm-ch-chk').forEach(function (chk) {
                    chk.onchange = function () {
                        var ids = (chk.getAttribute('data-ids') || '').split(',').filter(Boolean);
                        var cur = Array.isArray(draftAllowedLessons[curBkKey]) ? draftAllowedLessons[curBkKey].slice() : [];
                        if (chk.checked) {
                            ids.forEach(function (id) { if (cur.indexOf(id) < 0) cur.push(id); });
                        } else {
                            cur = cur.filter(function (id) { return ids.indexOf(id) < 0; });
                        }
                        if (cur.length) draftAllowedLessons[curBkKey] = cur; else delete draftAllowedLessons[curBkKey];
                        host.innerHTML = buildLessonTreeHtml();
                        bindLessonPickerEvents();
                    };
                });
                host.querySelectorAll('.perm-ls-chk').forEach(function (chk) {
                    chk.onchange = function () {
                        var subIdsAttr = chk.getAttribute('data-subids') || '';
                        var ids = subIdsAttr ? subIdsAttr.split(',').filter(Boolean) : [chk.value];
                        var cur = Array.isArray(draftAllowedLessons[curBkKey]) ? draftAllowedLessons[curBkKey].slice() : [];
                        if (chk.checked) {
                            ids.forEach(function (id) { if (cur.indexOf(id) < 0) cur.push(id); });
                        } else {
                            cur = cur.filter(function (x) { return ids.indexOf(x) < 0; });
                        }
                        if (cur.length) draftAllowedLessons[curBkKey] = cur; else delete draftAllowedLessons[curBkKey];
                        host.innerHTML = buildLessonTreeHtml();
                        bindLessonPickerEvents();
                    };
                });
                host.querySelectorAll('.perm-sub-chk').forEach(function (chk) {
                    chk.onchange = function () {
                        var sid = chk.value;
                        var pid = chk.getAttribute('data-parent') || '';
                        var sibs = (chk.getAttribute('data-siblings') || '').split(',').filter(Boolean);
                        var cur = Array.isArray(draftAllowedLessons[curBkKey]) ? draftAllowedLessons[curBkKey].slice() : [];
                        if (pid && cur.indexOf(pid) >= 0) {
                            sibs.forEach(function (s) { if (cur.indexOf(s) < 0) cur.push(s); });
                        }
                        if (chk.checked) {
                            if (cur.indexOf(sid) < 0) cur.push(sid);
                            if (pid && sibs.length && sibs.every(function (s) { return cur.indexOf(s) >= 0; })) {
                                if (cur.indexOf(pid) < 0) cur.push(pid);
                            }
                        } else {
                            cur = cur.filter(function (x) { return x !== sid && x !== pid; });
                        }
                        if (cur.length) draftAllowedLessons[curBkKey] = cur; else delete draftAllowedLessons[curBkKey];
                        host.innerHTML = buildLessonTreeHtml();
                        bindLessonPickerEvents();
                    };
                });
            }
            m.querySelectorAll('input[name="perm-lesson-mode"]').forEach(function (r) {
                r.onchange = function () {
                    draftLessonMode = r.value;
                    var box = m.querySelector('#perm-lesson-picker-box');
                    if (box) box.style.display = (draftLessonMode === 'custom_lessons') ? 'block' : 'none';
                };
            });
            bindLessonPickerEvents();

            // 9. Lưu cấp quyền
            var btnSave = m.querySelector('#btn-save-perm');
            if (btnSave) {
                btnSave.onclick = function () {
                    var selSubjs = [];
                    m.querySelectorAll('.perm-sj-chk:checked').forEach(function (c) { selSubjs.push(c.value); });

                    var gmRadio = m.querySelector('input[name="perm-grade-mode"]:checked');
                    var gm = gmRadio ? gmRadio.value : 'my_grade_only';

                    var selGrades = [];
                    m.querySelectorAll('.perm-gr-chk:checked').forEach(function (c) { selGrades.push(+c.value); });
                    if (!selGrades.length) selGrades = [10, 11, 12];

                    var lmRadio = m.querySelector('input[name="perm-lesson-mode"]:checked');
                    var lm = lmRadio ? lmRadio.value : draftLessonMode;

                    var pmRadio = m.querySelector('input[name="perm-prac-mode"]:checked');
                    var pcCfg = normPracticeCfg({
                        mode: pmRadio ? pmRadio.value : 'student_choice',
                        counts: {
                            NB: (m.querySelector('#perm-pc-nb') || {}).value,
                            TH: (m.querySelector('#perm-pc-th') || {}).value,
                            VD: (m.querySelector('#perm-pc-vd') || {}).value
                        },
                        timeMinutes: (m.querySelector('#perm-pc-time') || {}).value,
                        shuffleMode: (m.querySelector('#perm-pc-shuffle') || {}).value
                    });

                    var newRule = {
                        allowedSubjects: selSubjs,
                        gradeMode: gm,
                        customGrades: selGrades,
                        lessonMode: lm === 'custom_lessons' ? 'custom_lessons' : 'all_lessons',
                        allowedLessons: lm === 'custom_lessons' ? cloneLessonMap(draftAllowedLessons) : {},
                        practiceConfig: pcCfg
                    };
                    var curP = getPerms();

                    if (curScope === 'global') {
                        curP.global = newRule;
                        savePerms(curP);
                        lastSavedNotice = '✅ Đã lưu & đồng bộ quyền Toàn bộ học sinh!';
                        if (typeof showAppToast === 'function') showAppToast('🎉 Đã lưu cấp quyền cho Toàn bộ học sinh!', 'success');
                        else alert('Đã lưu cấp quyền cho Toàn bộ học sinh thành công!');
                    } else if (curScope === 'class') {
                        var cInp = m.querySelector('#perm-class-input');
                        var cVal = (cInp ? cInp.value : curClass).trim();
                        if (!cVal) {
                            alert('Vui lòng chọn hoặc gõ tên Lớp học cần cấp quyền riêng!');
                            if (cInp) cInp.focus();
                            return;
                        }
                        curClass = cVal;
                        var ck = normClassKey(curClass);
                        newRule.originalName = curClass;
                        curP.classes = curP.classes || {};
                        curP.classes[ck] = newRule;
                        savePerms(curP);
                        lastSavedNotice = '✅ Đã lưu & đồng bộ quyền riêng Cả Lớp ' + curClass + '!';
                        if (typeof showAppToast === 'function') showAppToast('🎉 Đã lưu cấp quyền riêng cho Cả Lớp ' + curClass + '!', 'success');
                        else alert('Đã lưu cấp quyền riêng cho Cả Lớp ' + curClass + ' thành công!');
                    } else if (curScope === 'student') {
                        var sInp = m.querySelector('#perm-stu-input');
                        var sVal = (sInp ? sInp.value : curStudent).trim();
                        if (!sVal) {
                            alert('Vui lòng chọn hoặc gõ tên Bạn học sinh cần đặc cách!');
                            if (sInp) sInp.focus();
                            return;
                        }
                        curStudent = sVal;
                        var sk = normKey(curStudent);
                        newRule.originalName = curStudent;
                        curP.students = curP.students || {};
                        curP.students[sk] = newRule;
                        savePerms(curP);
                        lastSavedNotice = '✅ Đã lưu & đồng bộ đặc cách Bạn ' + curStudent + '!';
                        if (typeof showAppToast === 'function') showAppToast('🎉 Đã lưu đặc cách riêng cho Bạn ' + curStudent + '!', 'success');
                        else alert('Đã lưu đặc cách riêng cho Bạn ' + curStudent + ' thành công!');
                    }

                    draftBrowseSubjs = selSubjs.slice();
                    renderModalUI();
                    render();
                };
            }
        }

        renderModalUI();
    }

    function onClick0(e) {
        var t = e.target, q = function (s) { return t.closest ? t.closest(s) : null; }, b;
        if ((b = q('[data-bksync]'))) { BS.manual(b.getAttribute('data-bksync')); return; }
        if ((b = q('[data-go]'))) { path = path.slice(0, +b.getAttribute('data-go')); render(); return; }
        if ((b = q('[data-mvs]'))) { if (!b.disabled && !isStu()) moveSubj(b.getAttribute('data-mvs'), +b.getAttribute('data-d')); return; }   /* [CODE158] */
        if (q('[data-bkperm]')) { openPermModal(); return; }
        if ((b = q('[data-thup]'))) { thUpload(b.getAttribute('data-thup')); return; }
        if ((b = q('[data-thview]'))) { thDownload(b.getAttribute('data-thview'), true); return; }
        if ((b = q('[data-thdl]'))) { thDownload(b.getAttribute('data-thdl'), false); return; }
        if ((b = q('[data-thdel]'))) { thDelete(b.getAttribute('data-thdel')); return; }
        if ((b = q('[data-sj-gr]'))) {
            var sgParts = b.getAttribute('data-sj-gr').split('|');
            if (sgParts.length >= 2) { path = [sgParts[0], +sgParts[1]]; render(); return; }
        }
        if ((b = q('[data-sj]'))) { path = [b.getAttribute('data-sj')]; render(); return; }
        if ((b = q('[data-gr]'))) { path = [path[0], +b.getAttribute('data-gr')]; render(); return; }
        if (q('[data-bkexp]')) { exportBank(); return; }
        if (q('[data-bkimp]')) { importBank(); return; }
        if (q('[data-togothersj]')) { bankOtherSubjExpanded = !bankOtherSubjExpanded; render(true); return; }
        if (path.length < 2) return;
        var sj = path[0], g = path[1], arr = (isStu() ? visibleLessonsForStudent(sj, g) : lessons(sj, g)).slice(), id;
        if ((b = q('[data-allprac]'))) {   /* [CODE155] ÔN LUYỆN toàn bộ: học sinh tick chọn chương + mức độ */
            var chsA = buildChapters(arr, sj, g, null), keysA = [];
            chsA.forEach(function (c) { c.items.forEach(function (it) { keysA.push(it.key); }); });
            withQ(keysA, function () {
                fillChapterPools(chsA);
                if (window.openPracticeSetup) window.openPracticeSetup({ subject: sj, grade: g, scope: 'toàn bộ', title: sj + ' ' + g, chapters: chsA, defaultChapters: [] });
            });
            return;
        }
        if ((b = q('[data-aisolvegrade]')) || (b = q('[data-aisolvelesson]'))) {
            var isLessonOnly = !!q('[data-aisolvelesson]');
            var keysS = isLessonOnly ? [path.join('|')] : [];
            if (!isLessonOnly) {
                arr.forEach(function (x) {
                    if (!x.h && !x._subOnly) {
                        var k0 = sj + '|' + g + '|' + x.id;
                        if ((st.q[k0] || 0) > 0) keysS.push(k0);
                    }
                });
            }
            var todo = [];
            keysS.forEach(function (k0) {
                var qs0 = getQuestions(k0);
                qs0.forEach(function (q0, qi) {
                    var sol = String(q0.solution || '').trim();
                    if (!sol || sol.length < 25) todo.push({ key: k0, idx: qi, q: q0 });
                });
            });
            if (!todo.length) { alert('Tất cả câu hỏi trong mục này đều đã có lời giải chi tiết!'); return; }
            var keysAI = (typeof getAIApiKeys === 'function') ? getAIApiKeys() : [];
            if (!keysAI.length && typeof getAIApiKey === 'function' && getAIApiKey()) keysAI = [getAIApiKey()];
            if (!keysAI.length) {
                if (typeof openAISettingsModal === 'function') openAISettingsModal();
                else alert('Vui lòng cài Gemini API Key trước khi chạy Giải chi tiết.');
                return;
            }
            if (!confirm('Tìm thấy ' + todo.length + ' câu chưa có lời giải chi tiết.\nBắt đầu soạn lời giải chi tiết, trình bày rõ ràng theo từng bước và đồng bộ lên máy chủ?')) return;
            (async function () {
                var done = 0, failed = 0, batchSz = 6;
                var strip = function (s) { return String(s || '').replace(/@@IMG_[^@]*@@/g, '[hình]').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim(); };
                var model = (typeof getAIModel === 'function') ? getAIModel() : 'gemini-2.5-flash';
                var cands = [model, 'gemini-2.5-flash', 'gemini-3.5-flash-lite', 'gemini-2.0-flash'].filter(function (m, i, a) { return m && a.indexOf(m) === i; });
                for (var bi = 0; bi < todo.length; bi += batchSz) {
                    var chunk = todo.slice(bi, bi + batchSz);
                    status('✨ Đang soạn giải chi tiết: ' + done + '/' + todo.length + ' câu...');
                    var prompt = 'Hãy viết LỜI GIẢI NGẮN GỌN, ĐÚNG, SÚC TÍCH, DỄ HIỂU, đi thẳng vào trọng tâm từng bước (không dài dòng cầu kì, công thức toán/hóa đặt trong $...$). Trả về JSON array [{"i":0,"solution":"..."}]. TUYỆT ĐỐI giữ đúng đáp án đã cho. TUYỆT ĐỐI KHÔNG dùng dấu ** hoặc * (Markdown), KHÔNG viết lời chào hỏi, KHÔNG xưng "Chào các em", KHÔNG ghi "Thầy Thọ" hay "Câu 0".\n\n' +
                        chunk.map(function (it, ci) {
                            var qq = it.q;
                            var ans = qq.type === 'mc' ? ('Đáp án: ' + (qq.correct || '')) : (qq.type === 'sa' ? ('Đáp án: ' + (qq.shortAnswer || '')) : ('Đáp án: ' + JSON.stringify(qq.tfAnswers || [])));
                            var opts = Array.isArray(qq.options) ? qq.options.map(function (o) { return o.letter + '. ' + strip(o.text); }).join(' | ') : '';
                            return 'Câu ' + ci + ': ' + strip(qq.text) + (opts ? '\n' + opts : '') + '\n' + ans;
                        }).join('\n---\n');
                    var okBatch = false;
                    for (var mi = 0; mi < cands.length && !okBatch; mi++) {
                        for (var ki = 0; ki < keysAI.length && !okBatch; ki++) {
                            try {
                                var resp = await fetch('https://generativelanguage.googleapis.com/v1beta/models/' + cands[mi] + ':generateContent?key=' + keysAI[ki], {
                                    method: 'POST', headers: { 'Content-Type': 'application/json' },
                                    body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }], generationConfig: { temperature: 0.2, responseMimeType: 'application/json' } })
                                });
                                if (!resp.ok) continue;
                                var data = await resp.json();
                                var rawT = data && data.candidates && data.candidates[0] && data.candidates[0].content && data.candidates[0].content.parts && data.candidates[0].content.parts[0] && data.candidates[0].content.parts[0].text;
                                if (!rawT) continue;
                                var parsed = JSON.parse(rawT.replace(/^```json\s*|\s*```$/g, '').trim());
                                if (Array.isArray(parsed)) {
                                    var touchedKeys = {};
                                    parsed.forEach(function (item) {
                                        var target = chunk[item && item.i];
                                        if (target && item.solution && String(item.solution).trim()) {
                                            var qs1 = getQuestions(target.key);
                                            if (qs1[target.idx]) {
                                                qs1[target.idx].solution = String(item.solution)
                                                    .replace(/^(?:\s*(?:Chào các em[^\n]*|Hôm nay[^\n]*|Thầy Thọ[^\n]*|Hướng dẫn giải chi tiết[^\n]*)\n*)+/gi, '')
                                                    .replace(/\*\*([^*]+)\*\*/g, '$1')
                                                    .trim();
                                                touchedKeys[target.key] = qs1;
                                                done++;
                                            }
                                        }
                                    });
                                    Object.keys(touchedKeys).forEach(function (tk) { saveQuestions(tk, touchedKeys[tk]); });
                                    okBatch = true;
                                }
                            } catch (e) {}
                        }
                    }
                    if (!okBatch) failed += chunk.length;
                }
                unstatus();
                BS.touch(true);
                render(true);
                alert('✅ Hoàn tất soạn lời giải chi tiết: ' + done + ' câu thành công' + (failed ? (', ' + failed + ' câu lỗi mạng/quota.') : '!'));
            })();
            return;
        }
        if ((b = q('[data-view]'))) { path = [sj, g, b.getAttribute('data-view')]; lvFilter = 'all'; resetSol(); render(); return; }
        if ((b = q('[data-lvf]'))) { lvFilter = b.getAttribute('data-lvf'); render(true); return; }
        if (q('[data-qdelall]')) { delAllQ(); return; }
        if ((b = q('[data-qedit]'))) { editQ(+b.getAttribute('data-qedit')); return; }
        if (q('[data-qsave]')) { saveEdit(); return; }
        if (q('[data-qcancel]')) { cancelEdit(); return; }
        if ((b = q('[data-qdel]'))) { delQ(+b.getAttribute('data-qdel')); return; }
        if (q('[data-file]')) { pickFile(sj, g, arr); } else if (q('[data-add]')) {
            bulk(sj, g, arr);
        } else if ((b = q('[data-togallsub]'))) { var expVal = b.getAttribute('data-togallsub') === '1'; arr.forEach(function (x) { if (!x.h && x.p) expandedSub[x.p] = expVal; }); render(true); }
        else if ((b = q('[data-togsub]'))) { id = b.getAttribute('data-togsub'); expandedSub[id] = !expandedSub[id]; render(true); }
        else if (!q('[data-chap]') && !q('[data-ren]') && !q('[data-del]') && (b = q('[data-togch]'))) { var ck = b.getAttribute('data-togch'), defOpen = b.getAttribute('data-chdef') === '1'; expandedCh[ck] = (ck in expandedCh) ? !expandedCh[ck] : !defOpen; render(true); }
        else if ((b = q('[data-addsub]'))) { id = b.getAttribute('data-addsub'); var pIt = arr.filter(function (x) { return x.id === id; })[0]; if (pIt) addSubtopicsModal(sj, g, arr, pIt); }
        else if ((b = q('[data-lsprac]'))) {
            id = b.getAttribute('data-lsprac');
            var pLs = arr.filter(function (x) { return x.id === id; })[0];
            if (!pLs) return;
            var targets = [];
            if (!pLs._subOnly) targets.push({ key: sj + '|' + g + '|' + pLs.id, name: pLs.n });
            arr.forEach(function (x) { if (!x.h && x.p === id) targets.push({ key: sj + '|' + g + '|' + x.id, name: pLs.n + ' › ' + x.n }); });
            var keysL = targets.map(function (t) { return t.key; });
            withQ(keysL, function () {
                var poolsL = [];
                targets.forEach(function (t) { var qq = getQuestions(t.key); if (qq.length) poolsL.push({ key: t.key, lesson: t.name, qs: qq }); });
                if (!poolsL.length) { alert('Bài này chưa có câu hỏi ôn luyện.'); return; }
                if (window.openPracticeSetup) window.openPracticeSetup({ subject: sj, grade: g, scope: 'bài', title: pLs.n, pools: poolsL });
                else if (window.startBankPractice) window.startBankPractice({ key: poolsL[0].key, subject: sj, grade: g, lessonId: id, lesson: pLs.n }, poolsL[0].qs);
            });
        }
        else if ((b = q('[data-cfth]'))) {
            var lid = b.getAttribute('data-cfth');
            var thObj = window.CHEM_FOUNDATION_DATA && window.CHEM_FOUNDATION_DATA.theory && window.CHEM_FOUNDATION_DATA.theory[lid];
            if (!thObj) return;
            var ov = document.createElement('div');
            ov.style.cssText = 'position:fixed;inset:0;background:rgba(15,23,42,.55);z-index:9999;display:flex;align-items:stretch;justify-content:stretch;padding:0;';
            ov.innerHTML =
                '<div style="background:#fff;border-radius:0;width:100%;height:100%;display:flex;flex-direction:column;overflow:hidden;">' +
                '<div style="padding:14px 24px;background:linear-gradient(135deg,#059669,#10b981);color:#fff;display:flex;align-items:center;justify-content:space-between;gap:12px;flex:none;">' +
                '<div style="font-weight:800;font-size:17px;">📖 ' + esc(thObj.title) + '</div>' +
                '<button type="button" data-cfclose="1" style="background:rgba(255,255,255,.22);border:0;color:#fff;border-radius:8px;padding:6px 14px;font-weight:800;font-size:14px;cursor:pointer;">✕ Đóng</button>' +
                '</div>' +
                '<div style="padding:24px 32px;overflow-y:auto;color:#1e293b;flex:1;font-size:15.5px;line-height:1.65;">' + thObj.html + '</div>' +
                '<div style="padding:12px 24px;border-top:1px solid #e2e8f0;background:#f8fafc;display:flex;justify-content:flex-end;gap:10px;flex:none;">' +
                '<button type="button" data-cfclose="1" class="bk-b">Đóng</button>' +
                '</div>' +
                '</div>';
            ov.addEventListener('click', function (ev) { if (ev.target === ov || (ev.target.closest && ev.target.closest('[data-cfclose]'))) ov.remove(); });
            document.body.appendChild(ov);
            return;
        }
        else if (q('[data-cfwipe]')) {
            if (!confirm('Xóa SẠCH toàn bộ câu hỏi (400 câu cũ), tài liệu lý thuyết và danh sách bài cũ trong Củng cố Hóa để làm lại từ đầu?\n(Thao tác này sẽ đồng bộ lên Firebase)')) return;
            var qObj = readQ(), prefixW = 'Hóa học|0|';
            Object.keys(qObj).forEach(function (k) { if (k.indexOf(prefixW) === 0) delete qObj[k]; });
            writeQ(qObj);
            Object.keys(st.q || {}).forEach(function (k) { if (k.indexOf(prefixW) === 0) delete st.q[k]; });
            Object.keys(st.m || {}).forEach(function (k) { if (k.indexOf(prefixW) === 0) delete st.m[k]; });
            delete st.lessons['Hóa học|0'];
            if (st.noAutoSub) delete st.noAutoSub['Hóa học|0'];
            if (st.noAutoExam) delete st.noAutoExam['Hóa học|0'];
            var ta = thApi();
            Object.keys(_thDocsMeta || {}).forEach(function (ek) {
                if (_thDocsMeta[ek] && String(_thDocsMeta[ek].key || '').indexOf(prefixW) === 0) {
                    delete _thDocsMeta[ek];
                    if (ta && ta.teacherReady()) {
                        ta.req('DELETE', 's', 'bank_theory_data/' + ek).catch(function () { });
                        ta.req('DELETE', 's', 'bank_theory_meta/' + ek).catch(function () { });
                    }
                }
            });
            try { localStorage.setItem(LS_TH_META, JSON.stringify(_thDocsMeta)); } catch (e) { }
            save(); BS.touch(true); render();
            if (typeof showAppToast === 'function') showAppToast('🗑️ Đã xóa sạch dữ liệu cũ của Củng cố Hóa!', 'success');
            return;
        }
        else if (q('[data-cfload]')) {
            var cfQ = window.CHEM_FOUNDATION_DATA && window.CHEM_FOUNDATION_DATA.questions;
            if (!cfQ) { alert('Chưa tải được dữ liệu Chặng 1.'); return; }
            if (!confirm('Nạp 30 câu hỏi mẫu Chặng 1 (Bài 1, 2, 3 — mỗi bài 10 câu có lời giải chi tiết) vào Củng cố Hóa?')) return;
            delete st.lessons['Hóa học|0'];
            if (st.noAutoSub) delete st.noAutoSub['Hóa học|0'];
            Object.keys(cfQ).forEach(function (subId) {
                saveQuestions('Hóa học|0|' + subId, JSON.parse(JSON.stringify(cfQ[subId])));
            });
            expandedSub['l1'] = true; expandedSub['l2'] = true; expandedSub['l3'] = true;
            BS.touch(true); render();
            if (typeof showAppToast === 'function') showAppToast('⚡ Đã nạp xong 30 câu mẫu Chặng 1!', 'success');
            return;
        }
        else if (q('[data-reset]')) { if (confirm('Khôi phục danh sách bài, mục kiểm tra & dạng bài mặc định?')) { delete st.lessons[sj + '|' + g]; if (st.noAutoSub) delete st.noAutoSub[sj + '|' + g]; if (st.noAutoExam) delete st.noAutoExam[sj + '|' + g]; save(); render(); } }
        else if ((b = q('[data-ren]'))) { id = b.getAttribute('data-ren'); var it = arr.filter(function (x) { return x.id === id; })[0]; var v = prompt('Đổi tên:', it.n); if (v && v.trim()) { it.n = v.trim(); setL(sj, g, arr); render(true); } }
        else if ((b = q('[data-del]'))) {
            id = b.getAttribute('data-del');
            var subKids = arr.filter(function (x) { return x.p === id; });
            var msg = subKids.length
                ? ('Xóa bài này cùng ' + subKids.length + ' dạng bài bên trong? (Toàn bộ câu hỏi đã lưu của bài và các dạng bài cũng sẽ bị xóa)')
                : 'Xóa mục này khỏi danh sách? (Câu hỏi đã lưu trong ngân hàng của mục này cũng sẽ bị xóa)';
            if (confirm(msg)) {
                removeQuestions(sj + '|' + g + '|' + id);
                subKids.forEach(function (k) { removeQuestions(sj + '|' + g + '|' + k.id); });
                if (id === 'c_ktdk' || /^kt_/i.test(id)) {
                    st.noAutoExam = st.noAutoExam || {};
                    st.noAutoExam[sj + '|' + g] = st.noAutoExam[sj + '|' + g] || {};
                    st.noAutoExam[sj + '|' + g][id] = 1;
                }
                setL(sj, g, arr.filter(function (x) { return x.id !== id && x.p !== id; }));
                render(true);
            }
        }
        else if ((b = q('[data-chap]'))) {   /* [CODE155] ÔN LUYỆN chương: hiện các chương đã học (1..n) + chương đang chọn */
            id = b.getAttribute('data-chap');
            var chsC = buildChapters(arr, sj, g, id), keysC = [], ctitle = '';
            chsC.forEach(function (c) { if (c.id === id) ctitle = c.name; c.items.forEach(function (it) { keysC.push(it.key); }); });
            withQ(keysC, function () {
                fillChapterPools(chsC);
                var targetCh = chsC.filter(function (c) { return c.id === id; })[0];
                if (!targetCh || !targetCh.pools || !targetCh.pools.length) {
                    alert('Chương này hiện chưa có câu hỏi ôn tập.');
                    return;
                }
                if (window.openPracticeSetup) { window.openPracticeSetup({ subject: sj, grade: g, scope: 'chương', title: ctitle, chapters: chsC, defaultChapters: [id] }); }
            });
        }
        else if ((b = q('[data-act2]'))) {
            id = b.getAttribute('data-act2'); var ls = arr.filter(function (x) { return x.id === id; })[0], key = sj + '|' + g + '|' + id;
            var pObj = ls && ls.p ? arr.filter(function (x) { return x.id === ls.p; })[0] : null;
            var dispName = pObj ? (pObj.n + ' — ' + ls.n) : ls.n;
            var inf = { key: key, subject: sj, grade: g, lessonId: id, lesson: dispName, count: st.q[key] || 0, mode: st.q[key] ? 'update' : 'create' };
            if (typeof API.onLessonAction === 'function') API.onLessonAction(inf);
            else if (isStu()) { withQ([key], function () { if (window.startBankPractice) window.startBankPractice(inf, getQuestions(key)); }); }
            else if (window.openBankEditor) window.openBankEditor(inf);   /* [CODE138] mở khung soạn đề (ẩn Bài học/Lớp/Môn) */
            else alert('Chưa tải xong trình soạn đề, vui lòng thử lại.');
        }
    }
    function init(bodyEl) {
        if (!document.getElementById('code129-css')) {
            var c = document.createElement('style'); c.id = 'code129-css';
            c.textContent = '.bk-crumb{font-size:14px;margin-bottom:12px;color:#64748b;font-weight:700}.bk-crumb a{color:#c2410c;cursor:pointer;text-decoration:underline}.bk-crumb b{color:#0f172a}' +
                '.bk-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(210px,1fr));gap:12px}.bk-card{position:relative;background:#fff7ed;border:2px solid #fdba74;border-radius:16px;padding:14px;cursor:pointer;text-align:center;transition:.15s}.bk-card:hover{background:#ffedd5;transform:translateY(-2px);box-shadow:0 6px 14px rgba(234,88,12,.2)}' +
                '.bk-ic{font-size:34px}.bk-nm{font-weight:900;font-size:16px;color:#9a3412;margin-top:4px}.bk-sub{font-size:13px;color:#64748b;margin-top:2px}.bk-mvw{display:flex;gap:6px;justify-content:center;margin-top:8px}' +
                '.bk-mv{width:36px;height:30px;border-radius:10px;border:1px solid #cbd5e1;background:#fff;font-weight:900;cursor:pointer}.bk-mv:disabled{opacity:.3;cursor:not-allowed}' +
                '.bk-tools{display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:10px;font-size:18px;color:#9a3412}.bk-tools span{display:flex;gap:6px}' +
                '.bk-b{border:0;border-radius:10px;padding:7px 12px;font-weight:900;font-size:14px;cursor:pointer;background:#e2e8f0;color:#334155}.bk-go{background:linear-gradient(90deg,#f59e0b,#ea580c);color:#fff}.bk-up{background:linear-gradient(90deg,#16a34a,#15803d);color:#fff}' +
                '.bk-ch{margin:14px 0 6px;padding:8px 12px;border-radius:10px;background:#fed7aa;color:#7c2d12;font-weight:900}.bk-ls{display:flex;align-items:center;gap:8px;padding:9px 10px;border-bottom:1px solid #e2e8f0;flex-wrap:wrap}' +
                '.bk-no{flex:0 0 28px;height:28px;border-radius:50%;background:#ea580c;color:#fff;font-weight:900;display:flex;align-items:center;justify-content:center;font-size:13px}.bk-ln{flex:1 1 200px;min-width:0;font-weight:700;color:#0f172a}.bk-ln em{color:#15803d;font-style:normal;font-size:13px}' +
                '.bk-i{border:0;background:transparent;cursor:pointer;font-size:16px;padding:2px 4px}body.layout-portrait .bk-ls .bk-go,body.layout-portrait .bk-ls .bk-up,body.layout-portrait .bk-ls .bk-vw{flex:1 0 100%}' +
                '#bank-modal .bk-view .qc-live,#bank-modal .bk-view .qc-live *:not(.katex):not(.katex *),#bank-modal .bk-view .bk-ta2,#bank-modal .bk-view .bk-ei,#bank-modal .bk-view .bk-pv,#bank-modal .bk-view .bk-pv *:not(.katex):not(.katex *){font-family:Roboto,Arial,"Helvetica Neue",sans-serif !important}' +
                '#bank-modal#bank-modal .bk-view .bk-tools,#bank-modal#bank-modal .bk-view .bk-tools *,#bank-modal#bank-modal .bk-view .bk-b,#bank-modal#bank-modal .bk-view .bk-lvh,#bank-modal#bank-modal .bk-view .bk-lvh *,#bank-modal#bank-modal .bk-view .bk-lve,#bank-modal#bank-modal .bk-view .bk-flt,#bank-modal#bank-modal .bk-view .bk-flt *,#bank-modal#bank-modal .bk-view .bk-ctb,#bank-modal#bank-modal .bk-view .bk-ctb *,#bank-modal#bank-modal .bk-view .bk-efh,#bank-modal#bank-modal .bk-view .bk-efh *,#bank-modal#bank-modal .bk-view .bk-el,#bank-modal#bank-modal .bk-view .bk-es,#bank-modal#bank-modal .bk-view .bk-eb,#bank-modal#bank-modal .bk-view .bk-eb *,#bank-modal#bank-modal .bk-view .bk-er,#bank-modal#bank-modal .bk-view .bk-er *,#bank-modal#bank-modal .bk-view .bk-etl,#bank-modal#bank-modal .bk-view .bk-etr,#bank-modal#bank-modal .bk-view .bk-etr *,#bank-modal#bank-modal .bk-view .bk-empty,#bank-modal#bank-modal .bk-view .bk-empty *{font-family:"Roboto",Arial,sans-serif !important}' +
                '#bank-modal#bank-modal .bk-view .bk-ctb .bk-b,#bank-modal#bank-modal .bk-view .bk-ctb .bk-lsl,#bank-modal#bank-modal .bk-view .bk-ctb .bk-lsel{font-family:"Roboto",Arial,sans-serif !important}' +
                '.bk-lvh{margin:18px 0 4px;padding:9px 14px;border-radius:12px;font-weight:900;font-size:17px;letter-spacing:.3px;color:#fff;background:#64748b}.bk-lvh span{font-weight:500;font-size:14px;opacity:.9}.bk-lvh-NB{background:linear-gradient(90deg,#0ea5e9,#0369a1)}.bk-lvh-TH{background:linear-gradient(90deg,#22c55e,#15803d)}.bk-lvh-VD{background:linear-gradient(90deg,#f59e0b,#c2410c)}.bk-lvh-VDC{background:linear-gradient(90deg,#ef4444,#991b1b)}' +
                '.bk-vw{background:#e0f2fe;color:#075985}.bk-rm{background:#fee2e2;color:#b91c1c}.bk-q{border:1px solid #e2e8f0;border-radius:12px;padding:10px 12px;margin:8px 0;background:#fff}.bk-qh{display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:6px;color:#334155}.bk-sp{flex:1}' +
                '.bk-lv{background:#dbeafe;color:#1d4ed8;font-weight:900;font-size:12px;padding:2px 8px;border-radius:999px}.bk-lv.sol{background:#fef3c7;color:#92400e}.bk-qt{white-space:pre-line;font-weight:700;color:#0f172a;margin-bottom:6px;overflow-wrap:anywhere}.bk-gi{background:#fff1f2;border:1px solid #fecdd3;border-radius:8px;padding:6px 8px;margin-bottom:6px;font-size:13px;white-space:pre-line}' +
                '.bk-op{display:grid;grid-template-columns:1fr 1fr;gap:6px}.bk-op.one{grid-template-columns:1fr}.bk-op>div{border:1px solid #e2e8f0;border-radius:8px;padding:5px 8px;font-size:14px;overflow-wrap:anywhere}.bk-op>div.ok{background:#dcfce7;border-color:#86efac}.bk-op em{font-style:normal;font-weight:900;color:#475569}body.layout-portrait .bk-op{grid-template-columns:1fr}' + 'body.layout-portrait .bk-grid{grid-template-columns:1fr 1fr}';
            document.head.appendChild(c);
        }
        body = bodyEl; modal = document.getElementById('bank-modal');
        if (!modal.__c129) {
            modal.__c129 = 1;
            body.addEventListener('click', onClick);
            body.addEventListener('load', function (e) { markFig(e.target); }, true);
            body.addEventListener('input', function (e) {
                var ta = e.target; if (!ta.closest || !ta.closest('[data-edit-form]')) return;
                editDirty = true; if (ta.classList && ta.classList.contains('bk-ta2')) { autosize(ta); preview(ta); }
            });
            body.addEventListener('change', function (e) {
                var t = e.target;
                if (t.hasAttribute && t.hasAttribute('data-qlv')) { setLevel(+t.getAttribute('data-qlv'), t.value, t); return; }
                if (t.closest && t.closest('[data-edit-form]')) editDirty = true;
            });
            /* Nút X lùi từng cấp rồi mới đóng */
            modal.addEventListener('click', function (e) {
                var b = e.target.closest && e.target.closest('[data-act="close"]');
                if (b && path.length) { e.stopPropagation(); up(); }
            }, true);
            modal.addEventListener('wheel', function (e) {
                if (!e.deltaY || !body || body.scrollHeight <= body.clientHeight) return;
                var el = e.target;
                while (el && el !== body && el !== modal) {
                    var cs = window.getComputedStyle ? window.getComputedStyle(el) : null;
                    if (cs && (cs.overflowY === 'auto' || cs.overflowY === 'scroll') && el.scrollHeight > el.clientHeight) return;
                    el = el.parentElement;
                }
                if (el !== body) {
                    body.scrollTop += e.deltaY;
                    e.preventDefault();
                }
            }, { passive: false });
        }
        editIdx = -1; editDirty = false; lvFilter = 'all'; resetSol();
        if (!document.getElementById('code141-css')) {
            var c2 = document.createElement('style'); c2.id = 'code141-css';
            c2.textContent = '#bank-modal{position:fixed !important;inset:0 !important;width:100% !important;height:100% !important;max-height:100% !important;overflow:hidden !important;margin:0 !important;padding:0 !important}' +
                '#bank-modal .bk-panel{width:100% !important;height:100% !important;max-height:100% !important;overflow:hidden !important;display:flex !important;flex-direction:column !important}' +
                '#bank-modal .bk-body{flex:1 1 0% !important;min-height:0 !important;height:auto !important;max-height:none !important;overflow-y:scroll !important;overflow-x:hidden !important;padding-bottom:72px !important;box-sizing:border-box !important;overscroll-behavior:auto !important;-webkit-overflow-scrolling:touch;touch-action:pan-y;scrollbar-gutter:stable;scrollbar-width:thin;scrollbar-color:#94a3b8 #f1f5f9}' +
                '#bank-modal .bk-body::-webkit-scrollbar{width:10px}#bank-modal .bk-body::-webkit-scrollbar-track{background:#f1f5f9}#bank-modal .bk-body::-webkit-scrollbar-thumb{background:#94a3b8;border-radius:999px;border:2px solid #f1f5f9}#bank-modal .bk-body::-webkit-scrollbar-thumb:hover{background:#64748b}' +
                '#bank-modal .bk-view{touch-action:pan-y}' +
                '#bank-modal .bk-view .qc-live .q-title-text,#bank-modal .bk-view .qc-live .q-stem-normal,#bank-modal .bk-view .qc-live .q-option-btn,#bank-modal .bk-view .qc-live .q-option-text,#bank-modal .bk-view .qc-live .q-tf-text,#bank-modal .bk-view .qc-live .q-tf-label,#bank-modal .bk-view .qc-live .q-sa-label,#bank-modal .bk-view .qc-live .sol-panel{font-size:var(--bk-qfs,17px) !important;line-height:1.5 !important;font-family:Roboto,Arial,"Helvetica Neue",sans-serif !important}' +
                '#bank-modal .bk-view .qc-live sub,#bank-modal .bk-view .qc-live sup{font-size:.75em !important;line-height:0 !important}' +
                '#bank-modal .bk-view .qc-live{display:flex !important;flex-direction:column !important;justify-content:flex-start !important;align-items:stretch !important;gap:14px;flex:none !important;height:auto !important;min-height:0 !important;max-height:none !important;margin:0 0 8px !important;padding:0 !important;overflow:visible !important;overflow-x:visible !important;overflow-y:visible !important;overscroll-behavior:auto !important}' +
                '.bk-ctb{display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin-bottom:6px}.bk-lsl{font-size:14px;font-weight:700;color:#075985}.bk-lsel{border:1px solid #7dd3fc;border-radius:8px;padding:3px 6px;background:#f0f9ff;font-weight:700;font-size:14px;color:#0c4a6e;cursor:pointer}' +
                '.bk-flt{display:flex;gap:6px;flex-wrap:wrap;margin:4px 0 10px}.bk-fc{border:2px solid #cbd5e1;background:#fff;color:#334155;border-radius:999px;padding:5px 12px;font-weight:700;font-size:14px;cursor:pointer}.bk-fc span{opacity:.75;font-weight:400}.bk-fc.on{color:#fff;border-color:transparent;background:linear-gradient(90deg,#f59e0b,#ea580c)}' +
                '.bk-ver{margin:10px 0 2px;text-align:center;font-size:12px;color:#94a3b8}.bk-lve{padding:12px;color:#64748b;font-style:italic;border:1px dashed #cbd5e1;border-radius:10px;margin:6px 0 10px}' +
                '#bank-modal .bk-view img.bk-fig{display:block !important;margin:10px auto !important;max-width:100% !important;height:auto !important}' +
                '.bk-ef{border:2px solid #fb923c;background:#fffbeb;border-radius:14px;padding:12px;box-shadow:0 4px 14px rgba(234,88,12,.18)}.bk-efh{display:flex;align-items:center;gap:10px;flex-wrap:wrap;color:#9a3412;font-size:17px;margin-bottom:6px}.bk-efp{background:#ffedd5;border-radius:999px;padding:2px 10px;font-size:13px;font-weight:700}.bk-efh label{font-size:14px;font-weight:700;color:#075985}.bk-efh select{border:1px solid #7dd3fc;border-radius:8px;padding:3px 6px;background:#f0f9ff;font-weight:700}' +
                '.bk-el{margin:10px 0 4px;font-weight:900;font-size:14px;color:#7c2d12}.bk-es{margin:6px 0 3px;font-weight:700;font-size:13px;color:#64748b}' +
                '.bk-ta2,.bk-ei{width:100%;box-sizing:border-box;border:2px solid #fdba74;border-radius:10px;padding:8px 10px;font-size:18px;line-height:1.4;background:#fff;color:#0f172a;resize:vertical;overflow:hidden}.bk-ta2:focus,.bk-ei:focus{outline:none;border-color:#ea580c;box-shadow:0 0 0 3px rgba(234,88,12,.2)}' +
                '.bk-pv{display:none;margin-top:4px;padding:6px 10px;border-radius:8px;background:#f0fdf4;border:1px dashed #86efac;font-size:17px;overflow-wrap:anywhere}.bk-pv:before{content:"Xem trước: ";font-weight:900;color:#15803d;font-size:12px}' +
                '.bk-eo{display:flex;gap:8px;align-items:flex-start;margin:6px 0}.bk-er{display:flex;align-items:center;gap:4px;padding-top:10px;font-size:17px;cursor:pointer;color:#0f172a}.bk-etl{padding-top:10px;font-size:17px;color:#0f172a;width:22px}.bk-ec{flex:1;min-width:0}.bk-etr{display:flex;gap:16px;margin:6px 0 0;font-weight:700;font-size:15px}.bk-etr label{display:flex;align-items:center;gap:4px;cursor:pointer}' +
                '.bk-eb{display:flex;gap:8px;justify-content:flex-end;margin-top:12px;position:sticky;bottom:0;background:linear-gradient(180deg,rgba(255,251,235,0),#fffbeb 40%);padding-top:8px}';
            document.head.appendChild(c2);
        }
        if (!document.getElementById('code147-css')) {
            var c3 = document.createElement('style'); c3.id = 'code147-css';
            c3.textContent = '.bk-ch{display:flex;align-items:center;gap:8px;flex-wrap:wrap}.bk-ch .bk-chn{flex:1 1 200px;min-width:0}.bk-ch .bk-go{margin-left:auto;white-space:nowrap}' +
                '.bk-tog{width:26px;height:26px;border-radius:7px;border:1.5px solid #cbd5e1;background:#fff;color:#475569;font-size:14px;font-weight:900;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;padding:0;flex:0 0 26px;transition:.12s}.bk-tog:hover{background:#f1f5f9;border-color:#94a3b8;color:#0f172a}' +
                '.bk-ls.has-sub .bk-ln{cursor:pointer}.bk-ls.has-sub .bk-ln:hover{color:#0f766e}.bk-ls.has-sub.is-open{background:#f0fdfa;border-bottom-color:#99f6e4}' +
                '.bk-addsub{background:#f0fdfa;color:#0f766e;border:1.5px solid #5eead4 !important;padding:5px 10px !important;font-size:12.5px !important;border-radius:9px !important;transition:.12s}.bk-addsub:hover{background:#ccfbf1}' +
                '.bk-subcnt{display:inline-block;margin-left:6px;padding:1px 7px;border-radius:999px;background:#ccfbf1;color:#0f766e;font-size:11.5px;font-weight:800;vertical-align:middle}' +
                '.bk-qcnt{display:inline-block;margin-left:5px;padding:1px 7px;border-radius:999px;background:#e0f2fe;color:#0369a1;font-size:11.5px;font-weight:800;vertical-align:middle}' +
                '.bk-subls{display:flex;align-items:center;gap:8px;padding:7px 10px 7px 14px;margin:0 0 0 28px;border-left:3px solid #14b8a6;border-bottom:1px dashed #e2e8f0;background:#f8fafc;flex-wrap:wrap;transition:.12s}.bk-subls:hover{background:#f0fdfa}' +
                '.bk-subno{flex:0 0 22px;height:22px;border-radius:50%;background:#ccfbf1;color:#0f766e;font-weight:900;font-size:12px;display:inline-flex;align-items:center;justify-content:center;border:1px solid #5eead4}.bk-subnm{flex:1 1 180px;min-width:0;font-weight:600;font-size:14.5px;color:#1e293b}' +
                '.bk-stage{max-width:1540px;width:100%;margin:0 auto;padding:4px 12px 24px;display:flex;flex-direction:column;gap:18px}' +
                '.bk-banner{position:relative;overflow:hidden;border-radius:22px;padding:24px 30px;color:#fff;display:flex;align-items:center;justify-content:space-between;gap:20px;flex-wrap:wrap;background:radial-gradient(circle at 12% 20%,rgba(99,102,241,.35) 0%,transparent 50%),radial-gradient(circle at 88% 20%,rgba(20,184,166,.3) 0%,transparent 50%),linear-gradient(135deg,#1e1b4b 0%,#312e81 48%,#0f766e 100%);box-shadow:0 12px 28px rgba(30,27,75,.2);border:1px solid rgba(165,180,252,.25)}' +
                '.bk-bn-art{position:absolute;right:340px;top:6px;opacity:.16;pointer-events:none}' +
                '.bk-bn-l{position:relative;z-index:2;flex:1 1 360px;min-width:0}' +
                '.bk-bn-tag{display:inline-flex;align-items:center;gap:6px;padding:4px 12px;border-radius:999px;background:rgba(15,23,42,.38);border:1px solid rgba(165,180,252,.4);color:#e0e7ff;font-size:12px;font-weight:800;letter-spacing:.04em;text-transform:uppercase}' +
                '.bk-bn-h{margin:8px 0 4px;font-size:26px;font-weight:900;color:#fff;letter-spacing:-.01em;line-height:1.2}' +
                '.bk-bn-p{margin:0;font-size:14.5px;color:#dbeafe;font-weight:500;line-height:1.45}' +
                '.bk-bn-acts{position:relative;z-index:2;display:flex;flex-wrap:wrap;gap:10px;align-items:center}' +
                '.bk-perm-btn{background:linear-gradient(135deg,#f59e0b,#ea580c) !important;color:#fff !important;font-weight:900 !important;padding:11px 18px !important;font-size:14.5px !important;border-radius:12px !important;border:1.5px solid #fde68a !important;box-shadow:0 6px 16px rgba(234,88,12,.38) !important;transition:.15s}' +
                '.bk-perm-btn:hover{transform:translateY(-1px);filter:brightness(1.06)}' +
                '.bk-bn-sub{background:rgba(255,255,255,.16) !important;color:#fff !important;border:1px solid rgba(255,255,255,.28) !important;padding:10px 15px !important;font-size:13.5px !important;border-radius:12px !important;backdrop-filter:blur(4px)}' +
                '.bk-bn-sub:hover{background:rgba(255,255,255,.26) !important}' +
                '.bk-hero-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,460px),1fr));gap:22px}' +
                '.bk-hero-grid.one{max-width:680px;width:100%;margin:6px auto 0}' +
                '.bk-hero-card{position:relative;overflow:hidden;min-height:295px;display:flex;flex-direction:column;justify-content:space-between;gap:18px;text-align:left;padding:28px 30px;border-radius:24px;border:2px solid #fed7aa;background:linear-gradient(145deg,#ffffff 0%,#fffaf5 100%);box-shadow:0 8px 26px rgba(15,23,42,.07)}' +
                '.bk-hero-card:hover{transform:translateY(-3px);box-shadow:0 16px 34px rgba(15,23,42,.13)}' +
                '.bk-hc-art{position:absolute;right:18px;bottom:48px;opacity:.08;pointer-events:none}' +
                '.bk-hero-card.tone-math{border-color:#93c5fd;background:linear-gradient(150deg,#ffffff 0%,#eff6ff 100%);box-shadow:0 10px 28px rgba(37,99,235,.09)}' +
                '.bk-hero-card.tone-math .bk-hc-ic{background:linear-gradient(135deg,#3b82f6,#1d4ed8);box-shadow:0 8px 18px rgba(37,99,235,.32)}' +
                '.bk-hero-card.tone-math .bk-nm{color:#1e3a8a}.bk-hero-card.tone-math .bk-hc-go{background:linear-gradient(90deg,#2563eb,#1d4ed8);color:#fff}' +
                '.bk-hero-card.tone-chem{border-color:#6ee7b7;background:linear-gradient(150deg,#ffffff 0%,#ecfdf5 100%);box-shadow:0 10px 28px rgba(5,150,105,.09)}' +
                '.bk-hero-card.tone-chem .bk-hc-ic{background:linear-gradient(135deg,#10b981,#047857);box-shadow:0 8px 18px rgba(5,150,105,.32)}' +
                '.bk-hero-card.tone-chem .bk-nm{color:#065f46}.bk-hero-card.tone-chem .bk-hc-go{background:linear-gradient(90deg,#10b981,#059669);color:#fff}' +
                '.bk-hc-top{position:relative;z-index:2;display:flex;align-items:center;gap:16px}' +
                '.bk-hc-ic{width:68px;height:68px;border-radius:18px;display:flex;align-items:center;justify-content:center;font-size:34px;background:linear-gradient(135deg,#f59e0b,#ea580c);color:#fff;flex:none}' +
                '.bk-hc-meta{flex:1;min-width:0}.bk-hc-meta .bk-nm{margin:0;font-size:25px;font-weight:900;line-height:1.15}.bk-hc-meta .bk-sub{margin-top:5px;font-size:14.5px;color:#475569;line-height:1.4;font-weight:500}' +
                '.bk-hc-stat{flex:none;padding:7px 14px;border-radius:999px;background:#f1f5f9;color:#475569;font-size:13.5px;font-weight:900;white-space:nowrap}.bk-hc-stat.has{background:#dbeafe;color:#1d4ed8;box-shadow:0 2px 8px rgba(37,99,235,.15)}' +
                '.bk-hc-mid{position:relative;z-index:2;background:rgba(255,255,255,.72);border:1px solid rgba(148,163,184,.25);border-radius:16px;padding:14px 16px}' +
                '.bk-hc-mlbl{font-size:12.5px;font-weight:800;color:#64748b;text-transform:uppercase;letter-spacing:.03em;margin-bottom:10px}' +
                '.bk-hc-grs{display:flex;flex-wrap:wrap;gap:8px}' +
                '.bk-hc-grs.few{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,165px),1fr));gap:8px}' +
                '.bk-qgr{display:inline-flex;align-items:center;justify-content:center;gap:4px;white-space:nowrap;border:1.5px solid #cbd5e1;background:#fff;color:#1e293b;border-radius:11px;padding:8px 12px;font-size:13px;font-weight:800;cursor:pointer;transition:.13s;box-shadow:0 2px 5px rgba(15,23,42,.04)}.bk-qgr:hover{border-color:#4f46e5;background:#eef2ff;color:#312e81;transform:translateY(-1px)}.bk-qgr.has-q{border-color:#6ee7b7;background:#ecfdf5;color:#065f46}.bk-qgr b{color:inherit;opacity:.9;margin-left:2px}' +
                '.bk-hc-ft{position:relative;z-index:2;display:flex;align-items:center;justify-content:space-between;gap:12px;padding-top:14px;border-top:1px solid rgba(148,163,184,.25)}' +
                '.bk-hc-ft .bk-mvw{margin-top:0}.bk-hc-go{margin-left:auto;padding:9px 18px;border-radius:12px;font-size:14px;font-weight:900;background:#fff7ed;color:#c2410c;box-shadow:0 4px 12px rgba(15,23,42,.12);transition:.15s}' +
                '.bk-others-box{border:1.5px solid #cbd5e1;border-radius:18px;background:#f8fafc;overflow:hidden;box-shadow:0 3px 12px rgba(15,23,42,.04)}' +
                '.bk-others-btn{width:100%;display:flex;align-items:center;justify-content:space-between;gap:10px;padding:15px 22px;border:0;background:#fff;cursor:pointer;font-weight:800;font-size:15px;color:#334155;text-align:left;transition:.12s}.bk-others-btn:hover{background:#f1f5f9}' +
                '.bk-others-cnt{background:#f1f5f9;color:#475569;padding:3px 10px;border-radius:999px;font-size:12.5px;margin-left:6px}' +
                '.bk-gr-banner{display:flex;align-items:center;justify-content:space-between;gap:16px;flex-wrap:wrap;padding:20px 26px;border-radius:20px;color:#fff;background:linear-gradient(135deg,#0f2e59,#0f766e);box-shadow:0 10px 24px rgba(15,46,89,.18)}' +
                '.bk-gr-banner.math{background:linear-gradient(135deg,#1e3a8a,#2563eb)}' +
                '.bk-gr-banner.chem{background:linear-gradient(135deg,#064e3b,#059669)}' +
                '.bk-gr-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(270px,1fr));gap:18px}' +
                '.bk-gr-grid.one{max-width:480px;width:100%;margin:12px auto 0}' +
                '.bk-gr-card{padding:26px 20px;border-radius:22px;background:#fff;border:2px solid #fed7aa;box-shadow:0 6px 18px rgba(15,23,42,.06);display:flex;flex-direction:column;align-items:center;gap:6px}' +
                '.bk-gr-card.tone-math{border-color:#bfdbfe;background:linear-gradient(165deg,#ffffff,#eff6ff)}.bk-gr-card.tone-math .bk-gr-ic{background:linear-gradient(135deg,#3b82f6,#1d4ed8)}.bk-gr-card.tone-math .bk-nm{color:#1e3a8a}' +
                '.bk-gr-card.tone-chem{border-color:#a7f3d0;background:linear-gradient(165deg,#ffffff,#ecfdf5)}.bk-gr-card.tone-chem .bk-gr-ic{background:linear-gradient(135deg,#10b981,#047857)}.bk-gr-card.tone-chem .bk-nm{color:#065f46}' +
                '.bk-gr-ic{width:62px;height:62px;border-radius:18px;display:flex;align-items:center;justify-content:center;font-size:26px;font-weight:900;color:#fff;background:linear-gradient(135deg,#f59e0b,#ea580c);box-shadow:0 6px 14px rgba(15,23,42,.15);margin-bottom:4px}' +
                '.bk-gr-card .bk-nm{font-size:20px}.bk-gr-card .bk-sub{font-size:14px}' +
                '.bk-gr-q{display:inline-block;margin-top:8px;padding:5px 13px;border-radius:999px;background:#f1f5f9;color:#475569;font-size:13px;font-weight:800}.bk-gr-q.has{background:#dbeafe;color:#1d4ed8}' +
                'body.layout-portrait .bk-banner{padding:16px}body.layout-portrait .bk-bn-h{font-size:20px}body.layout-portrait .bk-hero-grid{grid-template-columns:1fr}body.layout-portrait .bk-hero-card{padding:18px;min-height:0}body.layout-portrait .bk-gr-grid{grid-template-columns:1fr 1fr}' +
                'body.layout-portrait .bk-subls{margin-left:14px;padding-left:10px}body.layout-portrait .bk-subls .bk-go,body.layout-portrait .bk-subls .bk-up,body.layout-portrait .bk-subls .bk-vw{flex:1 0 100%}';
            document.head.appendChild(c3);
        }
        var kp = keepPath; keepPath = false; if (!kp) path = [];
        loadSt(); BS.onOpen(); render(kp); BS.pull(false);
    }
    /* [CODE149] ĐỒNG BỘ qua máy chủ (Firebase, nhánh s/<mã>/bank): giáo viên đẩy lên, học sinh tải về */
    var BS = (function () {
        var SY = { busy: false, pbusy: false, timer: 0, force: false, again: 0, msg: '', ok: true, poll: 0, fullOnce: false };
        var SAME = {};   /* [CODE157] dấu hiệu "bản trên máy chủ không đổi" */
        /* [CODE157] tải song song tối đa n yêu cầu (nhanh hơn trên điện thoại, không tăng dung lượng) */
        function runPool(items, fn, n) {
            var i = 0;
            function w() { if (i >= items.length) return Promise.resolve(); var it = items[i++]; return fn(it).then(w); }
            var ws = []; for (var j = 0; j < Math.min(n, items.length); j++) ws.push(w());
            return Promise.all(ws);
        }
        /* [CODE160] Nén gzip nội dung từng bài trước khi đẩy lên Firebase (giảm 30-80% dung lượng lưu trữ + băng thông tải về của học sinh).
           Bản ghi cũ (không nén) vẫn đọc được; máy quá cũ không có DecompressionStream tự nạp thư viện pako. */
        function u8b64(u) { var s = '', i = 0; for (; i < u.length; i += 0x8000) s += String.fromCharCode.apply(null, u.subarray(i, i + 0x8000)); return btoa(s); }
        function b64u8(b) { var bin = atob(b), u = new Uint8Array(bin.length), i = 0; for (; i < bin.length; i++) u[i] = bin.charCodeAt(i); return u; }
        function pack(str) {
            if (str.length < 3000 || typeof CompressionStream === 'undefined') return Promise.resolve({ d: str });
            try {
                var cs = new CompressionStream('gzip'), w = cs.writable.getWriter();
                w.write(new TextEncoder().encode(str)); w.close();
                return new Response(cs.readable).arrayBuffer().then(function (buf) {
                    var b = u8b64(new Uint8Array(buf));
                    return b.length < str.length ? { d: b, z: 'gz' } : { d: str };
                }, function () { return { d: str }; });
            } catch (e) { return Promise.resolve({ d: str }); }
        }
        function loadPako() {
            if (window.pako) return Promise.resolve(window.pako);
            return new Promise(function (res, rej) {
                var sc = document.createElement('script'); sc.src = 'https://cdnjs.cloudflare.com/ajax/libs/pako/2.1.0/pako.min.js';
                sc.onload = function () { window.pako ? res(window.pako) : rej(new Error('pako')); }; sc.onerror = function () { rej(new Error('Trình duyệt quá cũ, hãy cập nhật trình duyệt')); };
                document.head.appendChild(sc);
            });
        }
        function unpack(o) {
            if (!o || typeof o.d !== 'string') return Promise.resolve(null);
            if (o.z !== 'gz') { try { return Promise.resolve(JSON.parse(o.d)); } catch (e) { return Promise.reject(e); } }
            var u = b64u8(o.d);
            if (typeof DecompressionStream !== 'undefined') {
                var ds = new DecompressionStream('gzip'), w = ds.writable.getWriter();
                w.write(u); w.close();
                return new Response(ds.readable).text().then(function (t) { return JSON.parse(t); });
            }
            return loadPako().then(function (p) { return JSON.parse(p.ungzip(u, { to: 'string' })); });
        }
        function api() { return window.CloudSync && window.CloudSync.api ? window.CloudSync.api : null; }
        function connected() { try { var a = api(); return !!(a && a.effStu()); } catch (e) { return false; } }
        function mk() { return 'matrix_bank_sync' + (isStu() ? '_stu' : ''); }
        function metaGet() { try { var m = JSON.parse(localStorage.getItem(mk()) || 'null'); if (m && m.k) return m; } catch (e) { } return { rev: '', k: {} }; }
        function metaSet(m) { try { localStorage.setItem(mk(), JSON.stringify(m)); } catch (e) { } }
        function hhmm() { var d = new Date(), p = function (n) { return (n < 10 ? '0' : '') + n; }; return p(d.getHours()) + ':' + p(d.getMinutes()); }
        function setMsg(t, ok) { SY.msg = t; SY.ok = ok !== false; var e = document.getElementById('bk-synctxt'); if (e) e.textContent = t; var b = document.getElementById('bk-syncbar'); if (b) { b.className = 'bk-sync ' + (SY.ok ? 'ok' : 'bad'); b.style.display = SY.ok ? 'none' : 'flex'; } }
        function barHtml() {
            var b = isStu() ? '<button class="bk-b" data-bksync="pull">⟳ Cập nhật</button>' : '<button class="bk-b" data-bksync="push">☁ Đồng bộ lên</button><button class="bk-b" data-bksync="pull">⬇ Tải về</button>';
            return '<div id="bk-syncbar" class="bk-sync ' + (SY.ok ? 'ok' : 'bad') + '" style="display:' + (SY.ok ? 'none' : 'flex') + '"><span id="bk-synctxt">' + esc(SY.msg) + '</span>' + b + '</div>';
        }
        function hasLocal() { return Object.keys(readQ()).length > 0 || Object.keys(st.lessons || {}).length > 0; }
        function noConn() {
            setMsg(isStu() ? '⚠ Chưa kết nối với giáo viên nên chưa tải được ngân hàng đề. Em hãy mở bằng liên kết / mã QR do giáo viên gửi.' : '⚠ Chưa kết nối máy chủ: ngân hàng đề mới chỉ lưu trên máy này, học sinh chưa thấy. Hãy bấm ĐỒNG BỘ và dán Mã kết nối.', false);
        }
        /* ---- giáo viên: đẩy lên ---- */
        function push(force) {
            if (isStu()) return Promise.resolve();
            if (!connected()) { noConn(); return Promise.resolve(); }
            if (!force && !Object.keys(readQ()).length) return Promise.resolve();
            if (SY.busy) { SY.again = force ? 2 : (SY.again || 1); return Promise.resolve(); }
            SY.busy = true; setMsg('☁ Đang đồng bộ lên máy chủ…', true);
            var a = api(), Q = readQ(), M = metaGet(), keys = Object.keys(Q), newK = {}, del = {}, chain = Promise.resolve();
            var rev = Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
            /* [CODE157] chỉ lấy DANH SÁCH KHÓA (shallow) để dọn bài đã xóa, không tải cả bản mục lục nặng */
            if (force) chain = chain.then(function () { return a.req('GET', 's', 'bank/lq?shallow=true'); }).then(function (r) {
                if (r) { var have = {}; keys.forEach(function (k) { have[a.enc(k)] = 1; }); Object.keys(r).forEach(function (ek) { if (!have[ek]) del[ek] = null; }); }
            });
            keys.forEach(function (k) {
                var t = Q[k].t || 0; newK[k] = t;
                if (!force && M.k[k] === t) return;
                chain = chain.then(function () { return pack(JSON.stringify(Q[k].q || [])).then(function (pk) { var body = { k: k, t: t, d: pk.d }; if (pk.z) body.z = pk.z; return a.req('PUT', 's', 'bank/lq/' + a.enc(k) + '?print=silent', body); }); });   /* [CODE160] nén gzip */
            });
            chain = chain.then(function () {
                Object.keys(M.k).forEach(function (k) { if (!(k in Q)) del[a.enc(k)] = null; });
                if (Object.keys(del).length) return a.req('PATCH', 's', 'bank/lq?print=silent', del);
            }).then(function () {
                var ik = {}; keys.forEach(function (k) { ik[a.enc(k)] = { k: k, t: newK[k] }; });
                return a.req('PUT', 's', 'bank/idx?print=silent', { rev: rev, ts: Date.now(), state: JSON.stringify(st), keys: ik })
                    .then(function () { return a.req('PUT', 's', 'bank/rev?print=silent', rev).catch(function () { }); });   /* [CODE157] nút "rev" nhỏ xíu để máy học sinh kiểm tra có bản mới không */
            });
            return chain.then(function () {
                metaSet({ rev: rev, k: newK }); SY.busy = false;
                setMsg('☁ Đã đồng bộ lên máy chủ lúc ' + hhmm() + ' • học sinh sẽ thấy ngay', true);
                if (SY.again) { var f = SY.again === 2; SY.again = 0; return push(f); }
            }, function (e) {
                SY.busy = false; setMsg('⚠ Chưa đồng bộ được (' + (e && e.message ? e.message : 'lỗi mạng') + ') • sẽ tự thử lại', false);
                clearTimeout(SY.timer); SY.timer = setTimeout(function () { SY.timer = 0; push(false); }, 20000);
            });
        }
        function touch(force) {
            if (applying || isStu()) return;
            if (force) SY.force = true;
            clearTimeout(SY.timer);
            SY.timer = setTimeout(function () { SY.timer = 0; var f = SY.force; SY.force = false; push(f); }, force ? 1500 : 4000);   /* [CODE158] gom nhiều thao tác thành 1 lần ghi */
        }
        /* ---- tải về (học sinh; giáo viên máy mới) ---- */
        function pull(force, silent) {
            if (SY.pbusy) return Promise.resolve();
            if (!connected()) { noConn(); return Promise.resolve(); }
            if (!isStu() && (SY.timer || SY.busy)) return Promise.resolve();
            var a = api(), M = metaGet(); SY.pbusy = true;
            /* [CODE157] kiểm tra nhanh "bank/rev" (vài byte) trước; chỉ tải mục lục đầy đủ khi có bản mới */
            var pre = (!force && SY.fullOnce && M.rev) ? a.req('GET', 's', 'bank/rev').then(function (rv) { return rv; }, function () { return null; }) : Promise.resolve(null);
            return pre.then(function (rv) { return (typeof rv === 'string' && rv === M.rev) ? SAME : a.req('GET', 's', 'bank/idx?cb=' + Date.now()); }).then(function (idx) {
                if (idx === SAME) { SY.pbusy = false; setMsg('☁ Đã cập nhật • ' + hhmm(), true); return; }
                SY.fullOnce = true;
                if (!idx || typeof idx.state !== 'string') {
                    SY.pbusy = false;
                    if (!isStu()) { if (hasLocal()) return push(true); setMsg('☁ Đã kết nối • máy chủ chưa có ngân hàng đề.', true); }
                    else setMsg('Giáo viên chưa đưa ngân hàng đề lên máy chủ.', false);
                    return;
                }
                var lackLocal = false; try { var Q0 = readQ(), rk0 = idx.keys || {}; lackLocal = Object.keys(rk0).some(function (ek) { var r0 = rk0[ek]; return r0 && r0.k && !Q0[r0.k]; }); } catch (e) { }   /* [CODE154] */
                if (!force && idx.rev === M.rev && !lackLocal) { SY.pbusy = false; setMsg('☁ Đã cập nhật • ' + hhmm(), true); return; }
                if (!isStu() && !force && !M.rev && hasLocal()) {
                    if (silent) { SY.pbusy = false; return; }
                    if (!confirm('Máy chủ đã có ngân hàng đề.\nOK = TẢI từ máy chủ về máy này (ghi đè dữ liệu trên máy này).\nHủy = GIỮ dữ liệu máy này và đẩy lên máy chủ.')) { SY.pbusy = false; return push(true); }
                }
                setMsg('⬇ Đang cập nhật mục lục ngân hàng đề…', true);
                var rk = idx.keys || {}, Q = readQ(), newQ = {}, newM = {}, need = [];
                if (!isStu() && !force && Object.keys(Q).length > 0 && Object.keys(rk).length === 0) {
                    SY.pbusy = false;
                    setMsg('⚠ Máy chủ đang trống (0 bài), giữ nguyên dữ liệu trên máy này. Bấm "☁ Đồng bộ lên" để khôi phục lên máy chủ.', false);
                    return;
                }
                // Áp dụng ngay mục lục & số câu (st.q, st.m, st.lessons) để học sinh thấy bài tập ngay lập tức, không phải chờ tải hàng MB câu hỏi
                var rs0 = JSON.parse(idx.state) || {};
                applying = true;
                try {
                    st.order = rs0.order || []; st.lessons = rs0.lessons || {}; st.q = rs0.q || {}; st.m = rs0.m || {};
                    st.noAutoSub = (rs0.noAutoSub && typeof rs0.noAutoSub === 'object') ? rs0.noAutoSub : {};
                    st.noAutoExam = (rs0.noAutoExam && typeof rs0.noAutoExam === 'object') ? rs0.noAutoExam : {};
                    if (rs0.perms && typeof rs0.perms === 'object' && !st.perms) {
                        st.perms = rs0.perms;
                        try { localStorage.setItem('matrix_bank_student_perms_v1', JSON.stringify(rs0.perms)); } catch (e) { }
                    }
                    save();
                } finally { applying = false; }
                pullPermsFast();
                if (modal && modal.classList.contains('open') && editIdx < 0 && !editDirty) render(true);

                Object.keys(rk).forEach(function (ek) {
                    var r = rk[ek]; if (!r || !r.k) return;
                    if (!force && Q[r.k] && Q[r.k].t === r.t) { newQ[r.k] = Q[r.k]; newM[r.k] = r.t; } else need.push(r);
                });
                // Phía học sinh: nếu cần tải quá nhiều bài (> 12 bài), chỉ giữ mục lục và tải theo bài/chương khi học sinh bấm "ÔN LUYỆN" (withQ)
                if (isStu() && !force && need.length > 12) {
                    metaSet({ rev: idx.rev, k: newM });
                    setMsg('☁ Đã sẵn sàng (' + Object.keys(st.q || {}).length + ' mục) • ' + hhmm(), true);
                    return;
                }
                var chain = runPool(need, function (r) {   /* [CODE157] chỉ tải các bài mới/đổi, song song 3 luồng */
                    return a.req('GET', 's', 'bank/lq/' + a.enc(r.k) + '?cb=' + Date.now()).then(function (o) {
                        return unpack(o).then(function (arr) {   /* [CODE160] giải nén nếu cần */
                            if (!arr) return;
                            newQ[r.k] = { q: arr, t: o.t || r.t }; newM[r.k] = o.t || r.t;
                        });
                    }).catch(function () { return null; });
                }, 3);
                return chain.then(function () {
                    var rs = rs0;
                    applying = true;
                    try {
                        writeQ(newQ);
                        st.order = rs.order || []; st.lessons = rs.lessons || {}; st.q = rs.q || {}; st.m = rs.m || {};
                        st.noAutoSub = (rs.noAutoSub && typeof rs.noAutoSub === 'object') ? rs.noAutoSub : {};
                        st.noAutoExam = (rs.noAutoExam && typeof rs.noAutoExam === 'object') ? rs.noAutoExam : {};
                        Object.keys(newQ).forEach(function (k) { st.q[k] = (newQ[k].q || []).length; st.m[k] = lvCount(newQ[k].q || []); });
                        save();
                    } finally { applying = false; }
                    pullPermsFast();
                    metaSet({ rev: idx.rev, k: newM });
                    setMsg('☁ Đã cập nhật ' + Object.keys(newQ).length + ' bài • ' + hhmm(), true);
                    if (modal && modal.classList.contains('open') && editIdx < 0 && !editDirty) render(true);
                });
            }).then(function () { SY.pbusy = false; }, function (e) {
                SY.pbusy = false; setMsg('⚠ Không tải được (' + (e && e.message ? e.message : 'lỗi mạng') + ') • đang dùng bản đã lưu trên máy.', false);
            });
        }
        /* [CODE154] học sinh: tải trực tiếp câu hỏi các bài còn thiếu trên máy (điện thoại không đủ bộ nhớ lưu / chưa tải xong) */
        function fetchLessons(keys) {
            if (!connected()) return Promise.reject(new Error('chưa kết nối với giáo viên'));
            var a = api(), got = {};
            var chain = runPool(keys, function (k) {   /* [CODE157] tải song song 3 luồng */
                return a.req('GET', 's', 'bank/lq/' + a.enc(k) + '?cb=' + Date.now()).then(function (o) {
                    return unpack(o).then(function (arr) { if (arr) got[k] = { q: arr, t: (o && o.t) || 0 }; });   /* [CODE160] */
                });
            }, 3);
            return chain.then(function () {
                var Q = readQ(); Object.keys(got).forEach(function (k) { Q[k] = got[k]; });
                applying = true; try { writeQ(Q); } finally { applying = false; }
                return got;
            });
        }
        function manual(kind) {
            if (kind === 'push') { clearTimeout(SY.timer); SY.timer = 0; push(true); }
            else if (isStu()) pull(true);
            else if (confirm('Tải ngân hàng đề từ máy chủ về máy này?\nDữ liệu hiện có trên máy này sẽ được thay bằng bản trên máy chủ.')) pull(true);
        }
        function onOpen() {
            if (!connected()) noConn(); else setMsg(isStu() ? '⟳ Đang kiểm tra ngân hàng đề mới…' : '☁ Đang kiểm tra máy chủ…', true);
            if (!SY.poll) {
                SY.poll = setInterval(function () { if (modal && modal.classList.contains('open') && !document.hidden) pull(false); }, 60000);   /* [CODE159] */
                document.addEventListener('visibilitychange', function () { if (!document.hidden && modal && modal.classList.contains('open')) pull(false); });
                window.addEventListener('online', function () { pull(false); });
            }
        }
        /* giáo viên đã có sẵn ngân hàng trên máy: tự đưa lên máy chủ 1 lần nếu máy chủ còn trống */
        setInterval(function () {
            try {
                if (isStu() || SY.auto || SY.busy || SY.pbusy || SY.timer || !connected() || metaGet().rev || !hasLocal()) return;
                SY.auto = true; pull(false, true);
            } catch (e) { }
        }, 60000);
        return { touch: touch, push: push, pull: pull, manual: manual, onOpen: onOpen, barHtml: barHtml, fetchLessons: fetchLessons };
    })();

    var API = {
        sync: BS, path: function () { return path.slice(); },
        getPerms: getPerms, savePerms: savePerms, getStudentGrade: getStudentGradeNum, getStudentAllGrades: getStudentAllGrades, openPermModal: openPermModal,
        /* [CODE153] đọc danh sách môn / khối / bài + câu hỏi cho trình soạn đề */
        subjectNames: function () { return subjects(); },
        gradesOf: function (sj) { var i = info(sj); return i ? i[2].slice() : []; },
        lessonsOf: function (sj, g) {
            var cnt = {};
            return lessons(sj, g).map(function (x) {
                var n = x.n;
                if (x.p) { cnt[x.p] = (cnt[x.p] || 0) + 1; n = cnt[x.p] + '. ' + x.n; }
                return { id: x.id, n: n, h: !!x.h, p: x.p || '' };
            });
        },
        meta: function (key) { return { n: (st.q && st.q[key]) || 0, m: (st.m && st.m[key]) || {} }; },
        whenReady: function () { return qdb().loadP; },
        ensureLessons: function (keys) {
            return qdb().loadP.then(function () {
                var o = readQ();
                var missing = (keys || []).filter(function (k) { return (st.q && st.q[k] > 0) && !(o[k] && o[k].q && o[k].q.length); });
                if (!missing.length || !BS || !BS.fetchLessons) return false;
                return BS.fetchLessons(missing).then(function () { return true; }, function () { return false; });
            });
        },
        getMany: function (keys) { var o = readQ(); return keys.map(function (k) { return (o[k] && o[k].q) ? o[k].q : []; }); },
        LEVELS: ['NB', 'TH', 'VD', 'VDC'], getByLevel: function (key, lv) { return getQuestions(key).filter(function (x) { return lvOf(x) === (lv || ''); }); },
        levelCounts: function (key) { return lvCount(getQuestions(key)); }, onLessonAction: null, setCount: function (key, n) { st.q[key] = n; save(); render(true); }, open: function () { window.CODE126Bank.open(); },
        getQuestions: getQuestions, saveQuestions: saveQuestions, removeQuestions: removeQuestions,
        getEffectivePerms: getEffectivePerms, getPerms: getPerms, savePerms: savePerms, openPermModal: openPermModal,
        syncBankBtnVisibility: syncBankBtnVisibility, pullPermsFast: pullPermsFast,
        restore: function () { keepPath = true; window.CODE126Bank.open(); },
        toast: function (t) { status(t); setTimeout(unstatus, 4000); }
    };
    window.CODE129Bank = API;
    function hook() { if (window.CODE126Bank) window.CODE126Bank.onOpen = init; }
    hook();
    syncBankBtnVisibility();
    try { if (window.CODE83Home && typeof CODE83Home.refresh === 'function') CODE83Home.refresh(); } catch (e) { }
    window.addEventListener('load', function () {
        syncBankBtnVisibility();
        setTimeout(pullPermsFast, 300);
        setInterval(function () { if (!document.hidden && isStu()) pullPermsFast(); }, 30000);
    });
})();
