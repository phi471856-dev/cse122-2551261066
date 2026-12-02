/* Chương 4 — Pseudo-class cấu trúc */
CHAPTERS.push({
  id: 4,
  title: "Pseudo-class cấu trúc",
  tag: "THỨ TỰ",
  subtitle: ":first-child · :nth-child · :not · :empty · :root",
  accent: "#ff8a5c",
  intro: "Bùa chú thứ tự: chọn phần tử dựa trên vị trí của nó trong cây DOM mà không cần thêm class — đầu, cuối, chẵn, lẻ, thứ n...",
  boss: {
    name: "Bọ Cạp Thứ Tự",
    title: "Vệ Thần Vị Trí",
    emoji: "🦂"
  },
  sections: [
    {
      h: "Đầu, cuối, duy nhất — :first-child, :last-child, :only-child",
      body: "<p>Các pseudo-class này xét vị trí của phần tử <strong>trong tập con cùng cha</strong>, không phân biệt đó là thẻ gì.</p><ul><li><code>:first-child</code> — là con đầu tiên của cha.</li><li><code>:last-child</code> — là con cuối cùng của cha.</li><li><code>:only-child</code> — là con duy nhất của cha.</li></ul>",
      codes: [
        { lang: "css", text: ".list li:first-child {\n  color: #ffd75e;\n}\n\n.list li:last-child {\n  color: #4de1ff;\n}" }
      ],
      demo: {
        hint: "Mục đầu tiên vàng, mục cuối màu xanh",
        html: "<ul class=\"list\">\n  <li>Mục đầu tiên</li>\n  <li>Mục thứ hai</li>\n  <li>Mục thứ ba</li>\n  <li>Mục cuối cùng</li>\n</ul>",
        css: ".list li:first-child {\n  color: #ffd75e;\n  font-weight: 700;\n}\n\n.list li:last-child {\n  color: #4de1ff;\n  font-weight: 700;\n}",
        height: 175
      },
      tip: "<strong>Lưu ý:</strong> <code>:first-child</code> không phải “phần tử đầu tiên của loại đó” — nó phải là con đầu tiên trong tất cả các con cùng cha."
    },
    {
      h: "Công thức vị trí — :nth-child(an+b)",
      body: "<p><code>:nth-child(an+b)</code> nhận một <strong>công thức</strong> với n = 0, 1, 2, 3... Kết quả là các vị trí con cần chọn.</p><ul><li><code>odd</code> = 2n+1 → 1, 3, 5...</li><li><code>even</code> = 2n → 2, 4, 6...</li><li><code>3n</code> → 3, 6, 9... · <code>3n+2</code> → 2, 5, 8... · <code>-n+3</code> → 1, 2, 3.</li></ul>",
      codes: [
        { lang: "css", text: "tbody tr:nth-child(even) {\n  background: #121a3e;\n}\n\ntbody tr:nth-child(3n) {\n  color: #ffd75e;\n}" }
      ],
      demo: {
        hint: "Hàng chẵn nền xanh, hàng chia hết cho 3 chữ vàng",
        html: "<table>\n  <tbody>\n    <tr><td>Hàng 1</td><td>Dữ liệu</td></tr>\n    <tr><td>Hàng 2</td><td>Dữ liệu</td></tr>\n    <tr><td>Hàng 3</td><td>Dữ liệu</td></tr>\n    <tr><td>Hàng 4</td><td>Dữ liệu</td></tr>\n    <tr><td>Hàng 5</td><td>Dữ liệu</td></tr>\n    <tr><td>Hàng 6</td><td>Dữ liệu</td></tr>\n  </tbody>\n</table>",
        css: "table {\n  border-collapse: collapse;\n  width: 100%;\n}\ntd {\n  padding: 5px 8px;\n  border-bottom: 1px solid rgba(150, 168, 255, 0.12);\n}\ntbody tr:nth-child(even) {\n  background: #121a3e;\n}\ntbody tr:nth-child(3n) {\n  color: #ffd75e;\n}",
        height: 250
      }
    },
    {
      h: "Theo loại phần tử — first-of-type, nth-of-type, last-of-type",
      body: "<p>Họ <code>*-of-type</code> chỉ đếm các anh em <strong>cùng loại thẻ</strong>.</p><p>Ví dụ trong khối có h4 rồi tới p, <code>p:first-of-type</code> vẫn chọn p đầu tiên — trong khi <code>p:first-child</code> sẽ không khớp vì con đầu tiên là h4.</p><ul><li><code>:first-of-type</code>, <code>:last-of-type</code>, <code>:nth-of-type(an+b)</code></li></ul>",
      codes: [
        { lang: "css", text: "p:first-of-type {\n  color: #ffd75e;\n}" }
      ],
      demo: {
        hint: "h4 đứng đầu nhưng p đầu tiên vẫn được chọn",
        html: "<div class=\"mixed\">\n  <h4>Tiêu đề h4</h4>\n  <p>Đoạn p thứ nhất</p>\n  <p>Đoạn p thứ hai</p>\n  <span>Thẻ span</span>\n</div>",
        css: "p:first-of-type {\n  color: #ffd75e;\n  font-weight: 700;\n}",
        height: 190
      }
    },
    {
      h: "Loại trừ — :not()",
      body: "<p><code>:not(bo-chon)</code> chọn phần tử <strong>không khớp</strong> bộ chọn bên trong. Có thể ghép: <code>li:not(.active)</code>, <code>input:not([type=\"text\"])</code>.</p><p>Pseudo-class bên trong <code>:not()</code> vẫn được tính vào độ ưu tiên.</p>",
      codes: [
        { lang: "css", text: "li:not(.active) {\n  opacity: 0.55;\n}" }
      ],
      demo: {
        hint: "Mục .active giữ nguyên, các mục khác mờ đi",
        html: "<ul class=\"list\">\n  <li class=\"active\">Mục đang chọn</li>\n  <li>Mục thường 1</li>\n  <li>Mục thường 2</li>\n</ul>",
        css: "li:not(.active) {\n  opacity: 0.55;\n}\n\nli.active {\n  color: #3ee08f;\n  font-weight: 700;\n}",
        height: 165
      }
    },
    {
      h: "Rỗng — :empty",
      body: "<p><code>:empty</code> chọn phần tử <strong>không có nội dung con</strong>: không có phần tử, không có văn bản.</p><p>Thường dùng để style khung trống, ô chưa có dữ liệu, hoặc ẩn phần tử rỗng.</p>",
      codes: [
        { lang: "css", text: ".slot:empty {\n  background: #3a2a00;\n  border-color: #ffd75e;\n}" }
      ],
      demo: {
        hint: "Khung không có nội dung được tô vàng",
        html: "<div class=\"slot\"></div>\n<div class=\"slot\">Có nội dung</div>",
        css: ".slot {\n  height: 30px;\n  border: 1px dashed #55608f;\n  border-radius: 6px;\n  margin: 4px 0;\n  padding: 4px 8px;\n}\n\n.slot:empty {\n  background: #3a2a00;\n  border-color: #ffd75e;\n}",
        height: 150
      }
    },
    {
      h: "Gốc tài liệu — :root",
      body: "<p><code>:root</code> chọn <strong>phần tử gốc</strong> của tài liệu — với HTML chính là thẻ <code>&lt;html&gt;</code>.</p><p>Đây là nơi chuẩn để khai báo biến CSS dùng chung: <code>:root { --primary: #ffd75e; }</code>.</p>",
      codes: [
        { lang: "css", text: ":root {\n  --accent: #ffd75e;\n}\n\n.badge {\n  background: var(--accent);\n}" }
      ],
      demo: {
        hint: "Biến khai báo ở :root dùng được ở mọi nơi",
        html: "<span class=\"badge\">Dùng biến từ :root</span>\n<p>Đoạn văn dùng var(--accent) cho màu chữ</p>",
        css: ":root {\n  --accent: #ffd75e;\n}\n\nbody {\n  color: var(--accent);\n}\n\n.badge {\n  background: var(--accent);\n  color: #241703;\n  padding: 4px 12px;\n  border-radius: 999px;\n  font-weight: 700;\n}",
        height: 165
      }
    }
  ],
  sheet: [
    { sel: ":first-child", desc: "Con đầu tiên của cha (bất kể loại)" },
    { sel: ":last-child", desc: "Con cuối cùng của cha" },
    { sel: ":only-child", desc: "Con duy nhất của cha" },
    { sel: ":nth-child(2n)", desc: "Các vị trí chẵn: 2, 4, 6..." },
    { sel: ":nth-of-type(3n)", desc: "Phần tử thứ 3, 6, 9... tính theo cùng loại" },
    { sel: ":not(.active)", desc: "Phần tử không khớp .active" },
    { sel: ":empty", desc: "Phần tử hoàn toàn không có nội dung con" },
    { sel: ":root", desc: "Phần tử gốc, thường là <html>" }
  ],
  questions: [
    {
      prompt: "Bộ chọn <code>li:first-child</code> chọn phần tử nào?",
      options: [
        "Thẻ li là con đầu tiên của phần tử cha",
        "Thẻ li đầu tiên trong toàn trang",
        "Thẻ li nằm ngay sau một thẻ khác",
        "Mọi thẻ li có class first-child"
      ],
      answer: 0,
      explain: "<code>:first-child</code> xét vị trí con đầu tiên <em>trong cha của nó</em> — không phải “đầu trang” và không liên quan tới class tên first-child."
    },
    {
      prompt: "Bộ chọn <code>tr:nth-child(even)</code> chọn những hàng nào?",
      options: [
        "Hàng 2, 4, 6, 8...",
        "Hàng 1, 3, 5, 7...",
        "Chỉ hàng số 2",
        "Mọi hàng trong bảng"
      ],
      answer: 0,
      explain: "<code>even</code> tương đương <code>2n</code> → các vị trí chẵn: 2, 4, 6..."
    },
    {
      prompt: "Bộ chọn <code>:nth-child(3n)</code> chọn các vị trí nào?",
      options: [
        "3, 6, 9, 12...",
        "1, 4, 7, 10...",
        "2, 5, 8, 11...",
        "Chỉ vị trí thứ 3"
      ],
      answer: 0,
      explain: "Thay n = 0, 1, 2, 3... vào 3n ta được 0, 3, 6, 9... (bỏ vị trí 0 vì không tồn tại) → 3, 6, 9..."
    },
    {
      prompt: "Bộ chọn <code>p:not(.note)</code> chọn phần tử nào?",
      options: [
        "Mọi thẻ p không có class note",
        "Mọi thẻ p có class note",
        "Thẻ p duy nhất có class note",
        "Mọi phần tử trừ thẻ p"
      ],
      answer: 0,
      explain: "<code>:not(.note)</code> loại trừ những phần tử khớp <code>.note</code>; ghép với <code>p</code> nên chỉ xét các thẻ p."
    },
    {
      prompt: "Trong khối gồm <code>&lt;h4&gt;</code> rồi các <code>&lt;p&gt;</code>, <code>p:first-of-type</code> khác <code>p:first-child</code> thế nào?",
      options: [
        "first-of-type chọn p đầu tiên trong các p; first-child không khớp vì con đầu tiên là h4",
        "Cả hai đều chọn p thứ hai",
        "first-of-type chỉ chọn h4",
        "Hai bộ chọn chắc chắn cho kết quả giống nhau"
      ],
      answer: 0,
      explain: "<code>*-of-type</code> đếm trong cùng loại thẻ; <code>:first-child</code> đòi phần tử phải là con đầu tiên trong tất cả các con."
    },
    {
      prompt: "Pseudo-class <code>:root</code> trỏ tới phần tử nào trong HTML?",
      options: [
        "Phần tử gốc của tài liệu, thường là thẻ <html>",
        "Thẻ <body>",
        "Phần tử có id root",
        "Phần tử rỗng đầu tiên trong trang"
      ],
      answer: 0,
      explain: "<code>:root</code> chọn phần tử gốc — với HTML là <code>&lt;html&gt;</code>. Đây là nơi lý tưởng để khai báo biến CSS toàn cục."
    }
  ]
});
