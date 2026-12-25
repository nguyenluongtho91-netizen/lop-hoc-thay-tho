/* [CHEM-FOUNDATION] Nội dung chuẩn GDPT 2018 cho mục "🌱 CỦNG CỐ NỀN TẢNG — Hóa học"
   Cấu trúc: 5 Chặng – 16 Bài cốt lõi. Hiện tại: hoàn chỉnh Chặng 1 (Bài 1, 2, 3: Lý thuyết tóm tắt + 30 câu hỏi có lời giải chi tiết). */
(function (w) {
    'use strict';

    var CURRICULUM =
        '#Chặng 1: Ngôn ngữ Hóa học (Kí hiệu – Hóa trị – Công thức)' +
        '|Bài 1: Nguyên tố hóa học, Kí hiệu & Nguyên tử khối thường gặp' +
        '|Bài 2: Hóa trị, Số oxi hóa & Quy tắc lập công thức hóa học' +
        '|Bài 3: Phân loại & Gọi tên chất vô cơ (Oxide – Acid – Base – Salt)' +
        '|#Chặng 2: Phương trình hóa học & Bảo toàn khối lượng' +
        '|Bài 4: Phản ứng hóa học & Định luật bảo toàn khối lượng' +
        '|Bài 5: Cân bằng phương trình hóa học từng bước (từ dễ đến khó)' +
        '|Bài 6: Các loại phản ứng cơ bản (hóa hợp, phân hủy, thế, trao đổi)' +
        '|#Chặng 3: Mol & Công thức tính toán cốt lõi' +
        '|Bài 7: Mol, Khối lượng mol (M) & Thể tích khí ở đkc (24,79 L/mol)' +
        '|Bài 8: Tỉ khối chất khí & Tính toán theo phương trình hóa học' +
        '|Bài 9: Nồng độ phần trăm (C%) & Nồng độ mol (CM)' +
        '|Bài 10: Bài toán lượng dư – thiếu & Hiệu suất phản ứng cơ bản' +
        '|#Chặng 4: Tính chất cốt lõi Hóa Vô cơ' +
        '|Bài 11: Tính chất hóa học của Oxide – Acid – Base – Salt' +
        '|Bài 12: Dãy hoạt động hóa học của kim loại & Phản ứng oxi hóa – khử cơ bản' +
        '|Bài 13: Nhận biết chất vô cơ & Viết chuỗi phản ứng' +
        '|#Chặng 5: Nền tảng Hóa Hữu cơ' +
        '|Bài 14: Đặc điểm hợp chất hữu cơ, CTPT & CTCT' +
        '|Bài 15: Hydrocarbon nền tảng (Alkane – Alkene – Alkyne – Arene)' +
        '|Bài 16: Dẫn xuất chứa Oxygen (Alcohol – Aldehyde – Carboxylic acid – Ester)';

    var THEORY = {
        'l1': {
            title: 'Bài 1: Nguyên tố hóa học, Kí hiệu & Nguyên tử khối thường gặp',
            html:
                '<div style="background:#ecfdf5;border:1.5px solid #6ee7b7;border-radius:12px;padding:12px 14px;margin-bottom:14px;">' +
                '<div style="font-weight:800;color:#065f46;margin-bottom:4px;">🎯 Mục tiêu bài học</div>' +
                '<div style="color:#064e3b;font-size:14px;">Nhớ chính xác kí hiệu hóa học (KHHH), tên tiếng Anh theo GDPT 2018 và nguyên tử khối (NTK) của 20 nguyên tố hay gặp nhất; phân biệt được đơn chất và hợp chất.</div>' +
                '</div>' +
                '<h4 style="margin:12px 0 6px;color:#0f172a;">1. Quy tắc viết Kí hiệu hóa học (KHHH)</h4>' +
                '<ul style="margin:0 0 12px 18px;font-size:14px;line-height:1.6;">' +
                '<li>Mỗi nguyên tố được biểu diễn bằng <b>1 hoặc 2 chữ cái</b> theo tên Latin/IUPAC.</li>' +
                '<li><b>Chữ cái đầu VIẾT HOA</b>, chữ cái thứ hai (nếu có) <b>viết thường</b>. Ví dụ: <code>H</code> (Hydrogen), <code>Na</code> (Sodium), <code>Cl</code> (Chlorine).</li>' +
                '<li><i>Lưu ý hay sai:</i> Không viết <code>NA</code> hay <code>CL</code>; dễ nhầm <code>C</code> (Carbon) với <code>Ca</code> (Calcium), <code>Cu</code> (Copper), <code>Cl</code> (Chlorine).</li>' +
                '</ul>' +
                '<h4 style="margin:12px 0 6px;color:#0f172a;">2. Bảng 18 nguyên tố "sống còn" cần thuộc</h4>' +
                '<div style="overflow-x:auto;margin-bottom:14px;">' +
                '<table style="width:100%;border-collapse:collapse;font-size:13.5px;">' +
                '<thead><tr style="background:#f1f5f9;color:#0f172a;">' +
                '<th style="border:1px solid #cbd5e1;padding:6px 8px;">Tên (GDPT 2018)</th><th style="border:1px solid #cbd5e1;padding:6px 8px;">KHHH</th><th style="border:1px solid #cbd5e1;padding:6px 8px;">NTK (amu)</th>' +
                '<th style="border:1px solid #cbd5e1;padding:6px 8px;">Tên (GDPT 2018)</th><th style="border:1px solid #cbd5e1;padding:6px 8px;">KHHH</th><th style="border:1px solid #cbd5e1;padding:6px 8px;">NTK (amu)</th>' +
                '</tr></thead><tbody>' +
                '<tr><td style="border:1px solid #cbd5e1;padding:5px 8px;">Hydrogen</td><td style="border:1px solid #cbd5e1;padding:5px 8px;text-align:center;"><b>H</b></td><td style="border:1px solid #cbd5e1;padding:5px 8px;text-align:center;">1</td><td style="border:1px solid #cbd5e1;padding:5px 8px;">Sodium (Natri)</td><td style="border:1px solid #cbd5e1;padding:5px 8px;text-align:center;"><b>Na</b></td><td style="border:1px solid #cbd5e1;padding:5px 8px;text-align:center;">23</td></tr>' +
                '<tr><td style="border:1px solid #cbd5e1;padding:5px 8px;">Carbon</td><td style="border:1px solid #cbd5e1;padding:5px 8px;text-align:center;"><b>C</b></td><td style="border:1px solid #cbd5e1;padding:5px 8px;text-align:center;">12</td><td style="border:1px solid #cbd5e1;padding:5px 8px;">Magnesium</td><td style="border:1px solid #cbd5e1;padding:5px 8px;text-align:center;"><b>Mg</b></td><td style="border:1px solid #cbd5e1;padding:5px 8px;text-align:center;">24</td></tr>' +
                '<tr><td style="border:1px solid #cbd5e1;padding:5px 8px;">Nitrogen</td><td style="border:1px solid #cbd5e1;padding:5px 8px;text-align:center;"><b>N</b></td><td style="border:1px solid #cbd5e1;padding:5px 8px;text-align:center;">14</td><td style="border:1px solid #cbd5e1;padding:5px 8px;">Aluminium (Nhôm)</td><td style="border:1px solid #cbd5e1;padding:5px 8px;text-align:center;"><b>Al</b></td><td style="border:1px solid #cbd5e1;padding:5px 8px;text-align:center;">27</td></tr>' +
                '<tr><td style="border:1px solid #cbd5e1;padding:5px 8px;">Oxygen</td><td style="border:1px solid #cbd5e1;padding:5px 8px;text-align:center;"><b>O</b></td><td style="border:1px solid #cbd5e1;padding:5px 8px;text-align:center;">16</td><td style="border:1px solid #cbd5e1;padding:5px 8px;">Sulfur (Lưu huỳnh)</td><td style="border:1px solid #cbd5e1;padding:5px 8px;text-align:center;"><b>S</b></td><td style="border:1px solid #cbd5e1;padding:5px 8px;text-align:center;">32</td></tr>' +
                '<tr><td style="border:1px solid #cbd5e1;padding:5px 8px;">Chlorine</td><td style="border:1px solid #cbd5e1;padding:5px 8px;text-align:center;"><b>Cl</b></td><td style="border:1px solid #cbd5e1;padding:5px 8px;text-align:center;">35,5</td><td style="border:1px solid #cbd5e1;padding:5px 8px;">Potassium (Kali)</td><td style="border:1px solid #cbd5e1;padding:5px 8px;text-align:center;"><b>K</b></td><td style="border:1px solid #cbd5e1;padding:5px 8px;text-align:center;">39</td></tr>' +
                '<tr><td style="border:1px solid #cbd5e1;padding:5px 8px;">Calcium</td><td style="border:1px solid #cbd5e1;padding:5px 8px;text-align:center;"><b>Ca</b></td><td style="border:1px solid #cbd5e1;padding:5px 8px;text-align:center;">40</td><td style="border:1px solid #cbd5e1;padding:5px 8px;">Iron (Sắt)</td><td style="border:1px solid #cbd5e1;padding:5px 8px;text-align:center;"><b>Fe</b></td><td style="border:1px solid #cbd5e1;padding:5px 8px;text-align:center;">56</td></tr>' +
                '<tr><td style="border:1px solid #cbd5e1;padding:5px 8px;">Copper (Đồng)</td><td style="border:1px solid #cbd5e1;padding:5px 8px;text-align:center;"><b>Cu</b></td><td style="border:1px solid #cbd5e1;padding:5px 8px;text-align:center;">64</td><td style="border:1px solid #cbd5e1;padding:5px 8px;">Zinc (Kẽm)</td><td style="border:1px solid #cbd5e1;padding:5px 8px;text-align:center;"><b>Zn</b></td><td style="border:1px solid #cbd5e1;padding:5px 8px;text-align:center;">65</td></tr>' +
                '<tr><td style="border:1px solid #cbd5e1;padding:5px 8px;">Silver (Bạc)</td><td style="border:1px solid #cbd5e1;padding:5px 8px;text-align:center;"><b>Ag</b></td><td style="border:1px solid #cbd5e1;padding:5px 8px;text-align:center;">108</td><td style="border:1px solid #cbd5e1;padding:5px 8px;">Barium</td><td style="border:1px solid #cbd5e1;padding:5px 8px;text-align:center;"><b>Ba</b></td><td style="border:1px solid #cbd5e1;padding:5px 8px;text-align:center;">137</td></tr>' +
                '</tbody>' +
                '</table>' +
                '</div>' +
                '<h4 style="margin:12px 0 6px;color:#0f172a;">3. Đơn chất vs Hợp chất & Phân tử khối (PTK)</h4>' +
                '<ul style="margin:0 0 12px 18px;font-size:14px;line-height:1.6;">' +
                '<li><b>Đơn chất:</b> Tạo nên từ <b>1 nguyên tố</b>. Ví dụ: <code>Fe</code>, <code>Cu</code>, <code>O₂</code>, <code>H₂</code>, <code>N₂</code>, <code>Cl₂</code>.</li>' +
                '<li><b>Hợp chất:</b> Tạo nên từ <b>2 nguyên tố trở lên</b>. Ví dụ: <code>H₂O</code>, <code>NaCl</code>, <code>H₂SO₄</code>.</li>' +
                '<li><b>Phân tử khối (PTK):</b> Bằng tổng nguyên tử khối của tất cả các nguyên tử trong phân tử.</li>' +
                '</ul>' +
                '<div style="background:#eff6ff;border:1.5px solid #93c5fd;border-radius:10px;padding:10px 12px;font-size:13.5px;">' +
                '<b>💡 Ví dụ mẫu:</b> Tính phân tử khối của <code>H₂SO₄</code>:<br>' +
                '<code>PTK(H₂SO₄) = 2 . 1 + 1 . 32 + 4 . 16 = 2 + 32 + 64 = 98 (amu)</code>.' +
                '</div>'
        },
        'l2': {
            title: 'Bài 2: Hóa trị, Số oxi hóa & Quy tắc lập công thức hóa học',
            html:
                '<div style="background:#ecfdf5;border:1.5px solid #6ee7b7;border-radius:12px;padding:12px 14px;margin-bottom:14px;">' +
                '<div style="font-weight:800;color:#065f46;margin-bottom:4px;">🎯 Mục tiêu bài học</div>' +
                '<div style="color:#064e3b;font-size:14px;">Thuộc hóa trị của các nguyên tố & nhóm nguyên tử; dùng quy tắc hóa trị lập CTHH nhanh; và xác định thành thạo <b>số oxi hóa</b> của nguyên tố trong đơn chất, hợp chất và ion.</div>' +
                '</div>' +
                '<h4 style="margin:12px 0 6px;color:#0f172a;">1. Bảng hóa trị cần thuộc lòng</h4>' +
                '<ul style="margin:0 0 12px 18px;font-size:14px;line-height:1.7;">' +
                '<li><b>Hóa trị I:</b> <code>H, Na, K, Ag, Cl</code> (trong muối chloride) và các nhóm <code>-OH</code>, <code>-NO₃</code>.</li>' +
                '<li><b>Hóa trị II:</b> <code>O, Mg, Ca, Ba, Zn, Cu</code> (thường gặp), <code>Fe</code> (II) và các nhóm <code>=SO₄</code>, <code>=CO₃</code>, <code>=SO₃</code>.</li>' +
                '<li><b>Hóa trị III:</b> <code>Al</code>, <code>Fe</code> (III) và nhóm <code>≡PO₄</code>.</li>' +
                '</ul>' +
                '<h4 style="margin:12px 0 6px;color:#0f172a;">2. Quy tắc hóa trị (Bắt chéo thần tốc)</h4>' +
                '<div style="background:#fffbeb;border:1.5px solid #fcd34d;border-radius:10px;padding:10px 12px;font-size:14px;margin-bottom:12px;">' +
                'Với hợp chất <code>AₓBᵧ</code> (A có hóa trị <b>a</b>, B có hóa trị <b>b</b>):<br>' +
                '<b>Công thức gốc:</b> <code>x . a = y . b</code> &nbsp;⇒&nbsp; Tỉ lệ <span style="display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;line-height:1.15;margin:0 3px;font-family:monospace;font-weight:700;"><span style="border-bottom:1.5px solid #0f172a;padding:0 5px;">x</span><span style="padding:0 5px;">y</span></span> = <span style="display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;line-height:1.15;margin:0 3px;font-family:monospace;font-weight:700;"><span style="border-bottom:1.5px solid #0f172a;padding:0 5px;">b</span><span style="padding:0 5px;">a</span></span> (rút gọn tối giản).' +
                '</div>' +
                '<div style="background:#eff6ff;border:1.5px solid #93c5fd;border-radius:10px;padding:10px 12px;font-size:13.5px;line-height:1.6;margin-bottom:14px;">' +
                '<b>💡 Ví dụ mẫu 1 (Lập CTHH):</b> Lập CTHH tạo bởi <code>Al</code> (hóa trị III) và nhóm <code>SO₄</code> (hóa trị II):<br>' +
                'Bắt chéo hóa trị: chỉ số của <code>Al</code> là <b>2</b>, chỉ số của <code>SO₄</code> là <b>3</b> ⇒ <b><code>Al₂(SO₄)₃</code></b> (nhớ đóng ngoặc nhóm nguyên tử khi chỉ số ≥ 2).<br><br>' +
                '<b>💡 Ví dụ mẫu 2 (Tìm hóa trị):</b> Tìm hóa trị của <code>Fe</code> trong <code>Fe₂O₃</code>:<br>' +
                'Gọi hóa trị của Fe là <code>a</code>. Ta có <code>2 . a = 3 . II</code> ⇒ <code>a = III</code>.' +
                '</div>' +
                '<h4 style="margin:14px 0 6px;color:#0f172a;">3. Quy tắc xác định Số oxi hóa (4 quy tắc vàng)</h4>' +
                '<div style="background:#f5f3ff;border:1.5px solid #c4b5fd;border-radius:10px;padding:10px 12px;font-size:14px;margin-bottom:12px;line-height:1.65;">' +
                '<i>Cách viết:</i> Ghi <b>dấu trước, số sau</b> (ví dụ: <code>+1</code>, <code>-2</code>, <code>+6</code>, <code>0</code>).<br>' +
                '1️⃣ <b>Đơn chất:</b> Số oxi hóa luôn bằng <b><code>0</code></b> (ví dụ: <code>Fe⁰, O₂⁰, Cl₂⁰</code>).<br>' +
                '2️⃣ <b>Trong hầu hết hợp chất:</b> <code>H = +1</code>; <code>O = -2</code>; kim loại nhóm IA (<code>Na, K</code>) = <code>+1</code>; nhóm IIA (<code>Mg, Ca, Ba</code>) = <code>+2</code>; <code>Al = +3</code>.<br>' +
                '3️⃣ <b>Tổng số oxi hóa trong phân tử = <code>0</code></b>.<br>' +
                '4️⃣ <b>Trong ion:</b> Số oxi hóa của ion đơn nguyên tử bằng điện tích ion (ví dụ: <code>Fe³⁺</code> có số oxi hóa <code>+3</code>); <b>tổng số oxi hóa trong ion đa nguyên tử bằng điện tích ion</b>.' +
                '</div>' +
                '<div style="background:#eff6ff;border:1.5px solid #93c5fd;border-radius:10px;padding:10px 12px;font-size:13.5px;line-height:1.65;">' +
                '<b>💡 Ví dụ mẫu 3 (Tìm số oxi hóa):</b><br>' +
                '• Tìm số oxi hóa của <code>S</code> trong <code>H₂SO₄</code>: Gọi là <code>x</code>. Ta có: <code>2 . (+1) + x + 4 . (-2) = 0</code> ⇒ <code>x = +6</code>.<br>' +
                '• Tìm số oxi hóa của <code>Mn</code> trong <code>KMnO₄</code>: <code>(+1) + x + 4 . (-2) = 0</code> ⇒ <code>x = +7</code>.<br>' +
                '• Tìm số oxi hóa của <code>N</code> trong ion <code>NO₃⁻</code>: <code>x + 3 . (-2) = -1</code> ⇒ <code>x = +5</code>.' +
                '</div>'
        },
        'l3': {
            title: 'Bài 3: Phân loại & Gọi tên chất vô cơ (Oxide – Acid – Base – Salt)',
            html:
                '<div style="background:#ecfdf5;border:1.5px solid #6ee7b7;border-radius:12px;padding:12px 14px;margin-bottom:14px;">' +
                '<div style="font-weight:800;color:#065f46;margin-bottom:4px;">🎯 Mục tiêu bài học</div>' +
                '<div style="color:#064e3b;font-size:14px;">Nhìn công thức hóa học biết ngay chất thuộc loại nào (Oxide, Acid, Base hay Salt) và gọi đúng tên theo chương trình GDPT 2018.</div>' +
                '</div>' +
                '<div style="overflow-x:auto;margin-bottom:14px;">' +
                '<table style="width:100%;border-collapse:collapse;font-size:13.5px;">' +
                '<thead><tr style="background:#f1f5f9;color:#0f172a;">' +
                '<th style="border:1px solid #cbd5e1;padding:6px 8px;">Loại hợp chất</th>' +
                '<th style="border:1px solid #cbd5e1;padding:6px 8px;">Dấu hiệu nhận biết</th>' +
                '<th style="border:1px solid #cbd5e1;padding:6px 8px;">Cách gọi tên (GDPT 2018) & Ví dụ</th>' +
                '</tr></thead><tbody>' +
                '<tr><td style="border:1px solid #cbd5e1;padding:6px 8px;"><b>Oxide</b></td><td style="border:1px solid #cbd5e1;padding:6px 8px;">2 nguyên tố, có <b>O</b> đứng cuối (<code>MₓOᵧ</code>)</td><td style="border:1px solid #cbd5e1;padding:6px 8px;"><code>CuO</code>: Copper(II) oxide<br><code>Fe₂O₃</code>: Iron(III) oxide<br><code>CO₂</code>: Carbon dioxide; <code>SO₃</code>: Sulfur trioxide</td></tr>' +
                '<tr><td style="border:1px solid #cbd5e1;padding:6px 8px;"><b>Acid</b></td><td style="border:1px solid #cbd5e1;padding:6px 8px;">Có <b>H</b> đứng đầu + gốc acid (<code>HₙA</code>)</td><td style="border:1px solid #cbd5e1;padding:6px 8px;"><code>HCl</code>: Hydrochloric acid<br><code>H₂SO₄</code>: Sulfuric acid<br><code>HNO₃</code>: Nitric acid; <code>H₂CO₃</code>: Carbonic acid</td></tr>' +
                '<tr><td style="border:1px solid #cbd5e1;padding:6px 8px;"><b>Base</b></td><td style="border:1px solid #cbd5e1;padding:6px 8px;">Kim loại + nhóm <b>OH</b> (<code>M(OH)ₙ</code>)</td><td style="border:1px solid #cbd5e1;padding:6px 8px;"><code>NaOH</code>: Sodium hydroxide<br><code>Ca(OH)₂</code>: Calcium hydroxide<br><code>Fe(OH)₃</code>: Iron(III) hydroxide</td></tr>' +
                '<tr><td style="border:1px solid #cbd5e1;padding:6px 8px;"><b>Salt (Muối)</b></td><td style="border:1px solid #cbd5e1;padding:6px 8px;">Kim loại (hoặc NH₄) + gốc acid</td><td style="border:1px solid #cbd5e1;padding:6px 8px;"><code>NaCl</code>: Sodium chloride<br><code>CaCO₃</code>: Calcium carbonate<br><code>CuSO₄</code>: Copper(II) sulfate; <code>AgNO₃</code>: Silver nitrate</td></tr>' +
                '</tbody>' +
                '</table>' +
                '</div>' +
                '<div style="background:#fff1f2;border:1.5px solid #fda4af;border-radius:10px;padding:10px 12px;font-size:13.5px;">' +
                '<b>⚠️ Mẹo tránh bẫy:</b><br>' +
                '• <code>H₂O</code> (nước) không xếp vào acid dù có H đứng đầu.<br>' +
                '• Kim loại nhiều hóa trị (<code>Fe</code>: II, III; <code>Cu</code>: I, II) <b>bắt buộc ghi kèm hóa trị</b> bằng số La Mã trong ngoặc: <code>Iron(III) chloride</code> (<code>FeCl₃</code>).' +
                '</div>'
        }
    };

    var QUESTIONS = {
        'as_l1_1': [
            {
                id: 'cf_b1_01', type: 'mc', level: 'NB',
                text: 'Kí hiệu hóa học của nguyên tố Sodium (Natri) là',
                options: [
                    { letter: 'A', text: 'S' },
                    { letter: 'B', text: 'Na' },
                    { letter: 'C', text: 'NA' },
                    { letter: 'D', text: 'N' }
                ],
                correct: 'B',
                solution: 'Sodium có kí hiệu hóa học là Na (chữ cái đầu viết hoa, chữ thứ hai viết thường). S là Sulfur, N là Nitrogen.'
            },
            {
                id: 'cf_b1_02', type: 'mc', level: 'NB',
                text: 'Nguyên tử khối của nguyên tố Oxygen (O) và Calcium (Ca) lần lượt là',
                options: [
                    { letter: 'A', text: '16 và 40' },
                    { letter: 'B', text: '14 và 39' },
                    { letter: 'C', text: '16 và 64' },
                    { letter: 'D', text: '12 và 40' }
                ],
                correct: 'A',
                solution: 'Oxygen (O) có nguyên tử khối bằng 16 amu; Calcium (Ca) có nguyên tử khối bằng 40 amu.'
            },
            {
                id: 'cf_b1_03', type: 'mc', level: 'NB',
                text: 'Dãy nào sau đây chỉ gồm các đơn chất?',
                options: [
                    { letter: 'A', text: 'Fe, O₂, H₂O' },
                    { letter: 'B', text: 'Cu, Cl₂, N₂' },
                    { letter: 'C', text: 'NaCl, Al, H₂' },
                    { letter: 'D', text: 'CO₂, Mg, S' }
                ],
                correct: 'B',
                solution: 'Đơn chất được tạo nên từ 1 nguyên tố hóa học: Cu (Copper), Cl₂ (Chlorine), N₂ (Nitrogen). Các đáp án khác có chứa hợp chất (H₂O, NaCl, CO₂).'
            },
            {
                id: 'cf_b1_04', type: 'mc', level: 'NB',
                text: 'Kí hiệu hóa học nào sau đây viết ĐÚNG quy tắc?',
                options: [
                    { letter: 'A', text: 'cU' },
                    { letter: 'B', text: 'MG' },
                    { letter: 'C', text: 'Al' },
                    { letter: 'D', text: 'cl' }
                ],
                correct: 'C',
                solution: 'Quy tắc viết KHHH: chữ cái đầu viết hoa, chữ cái thứ hai (nếu có) viết thường. Chỉ có Al (Aluminium) viết đúng.'
            },
            {
                id: 'cf_b1_05', type: 'mc', level: 'TH',
                text: 'Phân tử khối của sulfuric acid (H₂SO₄) là (cho H = 1, S = 32, O = 16)',
                options: [
                    { letter: 'A', text: '82 amu' },
                    { letter: 'B', text: '96 amu' },
                    { letter: 'C', text: '98 amu' },
                    { letter: 'D', text: '100 amu' }
                ],
                correct: 'C',
                solution: 'PTK(H₂SO₄) = 2 . 1 + 1 . 32 + 4 . 16 = 2 + 32 + 64 = 98 amu.'
            },
            {
                id: 'cf_b1_06', type: 'mc', level: 'TH',
                text: 'Phân tử khối của calcium carbonate (CaCO₃) là (cho Ca = 40, C = 12, O = 16)',
                options: [
                    { letter: 'A', text: '84 amu' },
                    { letter: 'B', text: '100 amu' },
                    { letter: 'C', text: '112 amu' },
                    { letter: 'D', text: '68 amu' }
                ],
                correct: 'B',
                solution: 'PTK(CaCO₃) = 40 + 12 + 3 . 16 = 40 + 12 + 48 = 100 amu.'
            },
            {
                id: 'cf_b1_07', type: 'mc', level: 'TH',
                text: 'Cho các chất: O₃, NaOH, P, CH₄, Cu, HCl. Số đơn chất và số hợp chất lần lượt là',
                options: [
                    { letter: 'A', text: '2 đơn chất và 4 hợp chất' },
                    { letter: 'B', text: '3 đơn chất và 3 hợp chất' },
                    { letter: 'C', text: '4 đơn chất và 2 hợp chất' },
                    { letter: 'D', text: '1 đơn chất và 5 hợp chất' }
                ],
                correct: 'B',
                solution: 'Đơn chất (tạo từ 1 nguyên tố): O₃, P, Cu (3 chất). Hợp chất (tạo từ ≥ 2 nguyên tố): NaOH, CH₄, HCl (3 chất).'
            },
            {
                id: 'cf_b1_08', type: 'tf', level: 'TH',
                text: 'Xét các phát biểu về nguyên tố hóa học và phân tử khối (cho H = 1, C = 12, N = 14, O = 16, Fe = 56):',
                options: [
                    { letter: 'a', text: 'Kí hiệu hóa học của Iron (Sắt) là Fe và có nguyên tử khối bằng 56 amu.' },
                    { letter: 'b', text: 'Khí ozone (O₃) là hợp chất vì phân tử gồm 3 nguyên tử.' },
                    { letter: 'c', text: 'Phân tử khối của khí ammonia (NH₃) bằng 17 amu.' },
                    { letter: 'd', text: 'Phân tử khí carbon dioxide (CO₂) nặng hơn phân tử khí oxygen (O₂).' }
                ],
                tfAnswers: [true, false, true, true],
                tfSol: [
                    'Đúng. Iron kí hiệu là Fe, NTK = 56 amu.',
                    'Sai. O₃ chỉ tạo nên từ 1 nguyên tố là Oxygen nên là đơn chất.',
                    'Đúng. PTK(NH₃) = 14 + 3 . 1 = 17 amu.',
                    'Đúng. PTK(CO₂) = 12 + 2 . 16 = 44 > PTK(O₂) = 32.'
                ],
                solution: 'Lưu ý phân biệt: số nguyên tử trong phân tử không quyết định đơn chất hay hợp chất, mà do số nguyên tố tạo nên chất quyết định.'
            },
            {
                id: 'cf_b1_09', type: 'mc', level: 'VD',
                text: 'Hợp chất X có công thức M₂O₃ có phân tử khối bằng 102 amu (cho O = 16). Nguyên tố M là',
                options: [
                    { letter: 'A', text: 'Fe (NTK = 56)' },
                    { letter: 'B', text: 'Al (NTK = 27)' },
                    { letter: 'C', text: 'Cr (NTK = 52)' },
                    { letter: 'D', text: 'Mg (NTK = 24)' }
                ],
                correct: 'B',
                solution: 'Ta có: 2 . M + 3 . 16 = 102 ⇒ 2 . M + 48 = 102 ⇒ 2 . M = 54 ⇒ M = 27 (Aluminium, Al).'
            },
            {
                id: 'cf_b1_10', type: 'sa', level: 'VD',
                text: 'Tính phân tử khối (theo amu) của hợp chất Al₂(SO₄)₃ (cho Al = 27, S = 32, O = 16).',
                shortAnswer: '342',
                solution: 'PTK(Al₂(SO₄)₃) = 2 . 27 + 3 . (32 + 4 . 16) = 54 + 3 . 96 = 54 + 288 = 342.'
            }
        ],
        'as_l2_1': [
            {
                id: 'cf_b2_01', type: 'mc', level: 'NB',
                text: 'Trong các hợp chất, nguyên tố Oxygen (O) và Hydrogen (H) thường có hóa trị lần lượt là',
                options: [
                    { letter: 'A', text: 'I và II' },
                    { letter: 'B', text: 'II và I' },
                    { letter: 'C', text: 'II và II' },
                    { letter: 'D', text: 'III và I' }
                ],
                correct: 'B',
                solution: 'Oxygen (O) luôn có hóa trị II trong hầu hết hợp chất; Hydrogen (H) có hóa trị I.'
            },
            {
                id: 'cf_b2_02', type: 'mc', level: 'NB',
                text: 'Nhóm nguyên tử nào sau đây có hóa trị II?',
                options: [
                    { letter: 'A', text: '–OH' },
                    { letter: 'B', text: '–NO₃' },
                    { letter: 'C', text: '=SO₄' },
                    { letter: 'D', text: '≡PO₄' }
                ],
                correct: 'C',
                solution: 'Nhóm SO₄ và CO₃ có hóa trị II; OH và NO₃ có hóa trị I; PO₄ có hóa trị III.'
            },
            {
                id: 'cf_b2_03', type: 'mc', level: 'NB',
                text: 'Công thức hóa học của hợp chất tạo bởi Magnesium (hóa trị II) và Chlorine (hóa trị I) là',
                options: [
                    { letter: 'A', text: 'MgCl' },
                    { letter: 'B', text: 'Mg₂Cl' },
                    { letter: 'C', text: 'MgCl₂' },
                    { letter: 'D', text: 'Mg₂Cl₃' }
                ],
                correct: 'C',
                solution: 'Áp dụng quy tắc bắt chéo: Mg (II) và Cl (I) ⇒ chỉ số Mg là 1, chỉ số Cl là 2 ⇒ MgCl₂.'
            },
            {
                id: 'cf_b2_04', type: 'mc', level: 'NB',
                text: 'Hóa trị của nguyên tố Iron (Fe) trong hợp chất Fe₂O₃ là',
                options: [
                    { letter: 'A', text: 'I' },
                    { letter: 'B', text: 'II' },
                    { letter: 'C', text: 'III' },
                    { letter: 'D', text: 'IV' }
                ],
                correct: 'C',
                solution: 'Gọi hóa trị Fe là a. Theo quy tắc hóa trị: 2 . a = 3 . II ⇒ a = III.'
            },
            {
                id: 'cf_b2_05', type: 'mc', level: 'TH',
                text: 'Công thức hóa học đúng của hợp chất tạo bởi Iron(III) và nhóm sulfate (SO₄, hóa trị II) là',
                options: [
                    { letter: 'A', text: 'FeSO₄' },
                    { letter: 'B', text: 'Fe₂SO₄' },
                    { letter: 'C', text: 'Fe₂(SO₄)₃' },
                    { letter: 'D', text: 'Fe₃(SO₄)₂' }
                ],
                correct: 'C',
                solution: 'Fe hóa trị III, nhóm SO₄ hóa trị II. Bắt chéo: Fe₂(SO₄)₃.'
            },
            {
                id: 'cf_b2_06', type: 'mc', level: 'TH',
                text: 'Hóa trị của nguyên tố Sulfur (S) trong hợp chất SO₃ là',
                options: [
                    { letter: 'A', text: 'II' },
                    { letter: 'B', text: 'III' },
                    { letter: 'C', text: 'IV' },
                    { letter: 'D', text: 'VI' }
                ],
                correct: 'D',
                solution: 'Gọi hóa trị của S là a, O có hóa trị II. Ta có: 1 . a = 3 . II ⇒ a = VI.'
            },
            {
                id: 'cf_b2_07', type: 'mc', level: 'TH',
                text: 'Cho các công thức hóa học: CaO, AlCl₂, Na₂SO₄, Ba(OH)₂. Công thức viết SAI là',
                options: [
                    { letter: 'A', text: 'CaO' },
                    { letter: 'B', text: 'AlCl₂' },
                    { letter: 'C', text: 'Na₂SO₄' },
                    { letter: 'D', text: 'Ba(OH)₂' }
                ],
                correct: 'B',
                solution: 'Al có hóa trị III, Cl có hóa trị I ⇒ công thức đúng phải là AlCl₃ (không phải AlCl₂).'
            },
            {
                id: 'cf_b2_08', type: 'tf', level: 'TH',
                text: 'Xét tính đúng/sai của các công thức hóa học và hóa trị sau:',
                options: [
                    { letter: 'a', text: 'Hợp chất tạo bởi Ca (hóa trị II) và nhóm PO₄ (hóa trị III) có công thức là Ca₃(PO₄)₂.' },
                    { letter: 'b', text: 'Trong phân tử Cu(OH)₂, nguyên tố Cu có hóa trị II.' },
                    { letter: 'c', text: 'Hợp chất tạo bởi K (hóa trị I) và nhóm CO₃ (hóa trị II) có công thức là KCO₃.' },
                    { letter: 'd', text: 'Trong phân tử NH₃, nguyên tố N có hóa trị III.' }
                ],
                tfAnswers: [true, true, false, true],
                tfSol: [
                    'Đúng. Bắt chéo hóa trị II và III ta được Ca₃(PO₄)₂.',
                    'Đúng. Nhóm OH hóa trị I ⇒ 1 . a = 2 . I ⇒ a = II.',
                    'Sai. K (I) và CO₃ (II) ⇒ công thức đúng là K₂CO₃.',
                    'Đúng. H hóa trị I ⇒ 1 . a = 3 . I ⇒ a = III.'
                ],
                solution: 'Luôn kiểm tra lại tích (chỉ số . hóa trị) của hai phần có bằng nhau không.'
            },
            {
                id: 'cf_b2_09', type: 'mc', level: 'VD',
                text: 'Biết hợp chất của nguyên tố X với O có công thức là X₂O₅ và hợp chất của Y với H có công thức là YH₂. Công thức hóa học đúng giữa X và Y là',
                options: [
                    { letter: 'A', text: 'X₂Y₅' },
                    { letter: 'B', text: 'X₅Y₂' },
                    { letter: 'C', text: 'XY₂' },
                    { letter: 'D', text: 'X₂Y' }
                ],
                correct: 'A',
                solution: 'Từ X₂O₅ ⇒ X có hóa trị V. Từ YH₂ ⇒ Y có hóa trị II. Hợp chất giữa X (V) và Y (II) có công thức là X₂Y₅.'
            },
            {
                id: 'cf_b2_10', type: 'sa', level: 'VD',
                text: 'Tổng số nguyên tử trong 1 phân tử hợp chất tạo bởi Aluminium (hóa trị III) và nhóm Carbonate (CO₃, hóa trị II) là bao nhiêu?',
                shortAnswer: '14',
                solution: 'CTHH là Al₂(CO₃)₃. Số nguyên tử = 2 (Al) + 3 . (1 C + 3 O) = 2 + 12 = 14 nguyên tử.'
            },
            {
                id: 'cf_b2_11', type: 'mc', level: 'NB',
                text: 'Số oxi hóa của nguyên tố Nitrogen (N) trong phân tử N₂ và trong hợp chất NH₃ lần lượt là',
                options: [
                    { letter: 'A', text: '0 và +3' },
                    { letter: 'B', text: '0 và -3' },
                    { letter: 'C', text: '+1 và -3' },
                    { letter: 'D', text: '0 và +5' }
                ],
                correct: 'B',
                solution: 'N₂ là đơn chất nên số oxi hóa bằng 0. Trong NH₃: x + 3 . (+1) = 0 ⇒ x = -3.'
            },
            {
                id: 'cf_b2_12', type: 'mc', level: 'TH',
                text: 'Số oxi hóa của nguyên tố Chromium (Cr) trong hợp chất K₂Cr₂O₇ là',
                options: [
                    { letter: 'A', text: '+3' },
                    { letter: 'B', text: '+4' },
                    { letter: 'C', text: '+6' },
                    { letter: 'D', text: '+7' }
                ],
                correct: 'C',
                solution: 'Gọi số oxi hóa của Cr là x. Ta có: 2 . (+1) + 2x + 7 . (-2) = 0 ⇒ 2x - 12 = 0 ⇒ x = +6.'
            },
            {
                id: 'cf_b2_13', type: 'sa', level: 'VD',
                text: 'Xác định số oxi hóa của nguyên tố Manganese (Mn) trong ion MnO₄⁻ (chỉ nhập giá trị số, ví dụ 7 hoặc +7).',
                shortAnswer: '+7',
                solution: 'Trong ion MnO₄⁻: x + 4 . (-2) = -1 ⇒ x - 8 = -1 ⇒ x = +7.'
            }
        ],
        'as_l3_1': [
            {
                id: 'cf_b3_01', type: 'mc', level: 'NB',
                text: 'Chất nào sau đây thuộc loại Oxide?',
                options: [
                    { letter: 'A', text: 'NaOH' },
                    { letter: 'B', text: 'H₂SO₄' },
                    { letter: 'C', text: 'Fe₂O₃' },
                    { letter: 'D', text: 'CaCO₃' }
                ],
                correct: 'C',
                solution: 'Oxide là hợp chất gồm 2 nguyên tố, trong đó có 1 nguyên tố là Oxygen. Fe₂O₃ là Iron(III) oxide.'
            },
            {
                id: 'cf_b3_02', type: 'mc', level: 'NB',
                text: 'Theo chương trình GDPT 2018, chất NaOH có tên gọi là',
                options: [
                    { letter: 'A', text: 'Sodium oxide' },
                    { letter: 'B', text: 'Sodium hydroxide' },
                    { letter: 'C', text: 'Sodium chloride' },
                    { letter: 'D', text: 'Sodium sulfate' }
                ],
                correct: 'B',
                solution: 'NaOH là một base, đọc tên theo công thức: Tên kim loại + hydroxide ⇒ Sodium hydroxide.'
            },
            {
                id: 'cf_b3_03', type: 'mc', level: 'NB',
                text: 'Dãy chất nào sau đây đều là Acid?',
                options: [
                    { letter: 'A', text: 'HCl, H₂SO₄, HNO₃' },
                    { letter: 'B', text: 'NaCl, HCl, KOH' },
                    { letter: 'C', text: 'H₂O, H₂CO₃, CaO' },
                    { letter: 'D', text: 'Mg(OH)₂, H₃PO₄, K₂SO₄' }
                ],
                correct: 'A',
                solution: 'HCl (Hydrochloric acid), H₂SO₄ (Sulfuric acid), HNO₃ (Nitric acid) đều là acid (gồm H liên kết với gốc acid).'
            },
            {
                id: 'cf_b3_04', type: 'mc', level: 'NB',
                text: 'Công thức hóa học của Copper(II) sulfate là',
                options: [
                    { letter: 'A', text: 'CuS' },
                    { letter: 'B', text: 'CuSO₃' },
                    { letter: 'C', text: 'CuSO₄' },
                    { letter: 'D', text: 'Cu₂SO₄' }
                ],
                correct: 'C',
                solution: 'Copper(II) là Cu hóa trị II; sulfate là nhóm SO₄ hóa trị II ⇒ công thức là CuSO₄.'
            },
            {
                id: 'cf_b3_05', type: 'mc', level: 'TH',
                text: 'Tên gọi đúng của FeCl₃ theo GDPT 2018 là',
                options: [
                    { letter: 'A', text: 'Iron chloride' },
                    { letter: 'B', text: 'Iron(II) chloride' },
                    { letter: 'C', text: 'Iron(III) chloride' },
                    { letter: 'D', text: 'Iron trichloride' }
                ],
                correct: 'C',
                solution: 'Trong FeCl₃, Iron có hóa trị III. Vì Fe là kim loại có nhiều hóa trị nên phải kèm (III): Iron(III) chloride.'
            },
            {
                id: 'cf_b3_06', type: 'mc', level: 'TH',
                text: 'Cho các chất: CaO, HNO₃, Ba(OH)₂, K₂CO₃. Thứ tự phân loại lần lượt là',
                options: [
                    { letter: 'A', text: 'Oxide – Acid – Base – Salt' },
                    { letter: 'B', text: 'Base – Acid – Salt – Oxide' },
                    { letter: 'C', text: 'Oxide – Base – Acid – Salt' },
                    { letter: 'D', text: 'Salt – Acid – Base – Oxide' }
                ],
                correct: 'A',
                solution: 'CaO (Oxide) – HNO₃ (Acid) – Ba(OH)₂ (Base) – K₂CO₃ (Salt).'
            },
            {
                id: 'cf_b3_07', type: 'mc', level: 'TH',
                text: 'Công thức hóa học nào sau đây ứng với tên gọi Sulfur trioxide?',
                options: [
                    { letter: 'A', text: 'SO₂' },
                    { letter: 'B', text: 'SO₃' },
                    { letter: 'C', text: 'H₂SO₃' },
                    { letter: 'D', text: 'Na₂SO₃' }
                ],
                correct: 'B',
                solution: 'Tiền tố "tri-" nghĩa là 3 nguyên tử oxygen ⇒ Sulfur trioxide là SO₃ (SO₂ là Sulfur dioxide).'
            },
            {
                id: 'cf_b3_08', type: 'tf', level: 'TH',
                text: 'Xét phân loại và tên gọi các chất vô cơ sau theo GDPT 2018:',
                options: [
                    { letter: 'a', text: 'H₂O là một acid vì có nguyên tử H đứng đầu công thức.' },
                    { letter: 'b', text: 'Al(OH)₃ có tên gọi là Aluminium hydroxide và thuộc loại base.' },
                    { letter: 'c', text: 'AgNO₃ thuộc loại muối (salt) và có tên là Silver nitrate.' },
                    { letter: 'd', text: 'CuO có tên gọi là Copper oxide (không cần ghi hóa trị).' }
                ],
                tfAnswers: [false, true, true, false],
                tfSol: [
                    'Sai. H₂O là oxide (hoặc chất trung tính), không phải acid.',
                    'Đúng. Al chỉ có một hóa trị III nên đọc là Aluminium hydroxide.',
                    'Đúng. AgNO₃ gồm kim loại Ag và gốc acid NO₃.',
                    'Sai. Cu có nhiều hóa trị (I, II) nên bắt buộc ghi Copper(II) oxide.'
                ],
                solution: 'Ghi nhớ: Kim loại nhiều hóa trị (Fe, Cu...) luôn phải ghi hóa trị bằng số La Mã trong ngoặc.'
            },
            {
                id: 'cf_b3_09', type: 'mc', level: 'VD',
                text: 'Cho các chất: CO₂, NaHCO₃, Fe(OH)₂, H₃PO₄, MgCl₂, SO₂, KOH. Số chất thuộc loại Muối (Salt) là',
                options: [
                    { letter: 'A', text: '1' },
                    { letter: 'B', text: '2' },
                    { letter: 'C', text: '3' },
                    { letter: 'D', text: '4' }
                ],
                correct: 'B',
                solution: 'Các muối trong dãy là: NaHCO₃ (muối acid: Sodium hydrogencarbonate) và MgCl₂ (Magnesium chloride). Có 2 muối.'
            },
            {
                id: 'cf_b3_10', type: 'sa', level: 'VD',
                text: 'Cho dãy chất: K₂O, HCl, Ca(OH)₂, Na₂SO₄, Fe₂O₃, NH₄Cl, HNO₃, Cu(OH)₂. Có bao nhiêu chất thuộc loại Base?',
                shortAnswer: '2',
                solution: 'Các base gồm kim loại liên kết với nhóm OH: Ca(OH)₂ và Cu(OH)₂ ⇒ có 2 chất.'
            }
        ]
    };

    w.CHEM_FOUNDATION_DATA = {
        curriculum: CURRICULUM,
        theory: THEORY,
        questions: QUESTIONS
    };
})(window);
