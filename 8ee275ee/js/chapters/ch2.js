/* Chương 2 — Bộ chọn thuộc tính */
CHAPTERS.push({
  id: 2,
  title: "Bộ chọn thuộc tính",
  tag: "PHÙ VĂN",
  subtitle: "attr · giá trị · ~= |= ^= $= *= · cờ i",
  accent: "#ffb347",
  intro: "Trang bị kính phù văn: chọn phần tử dựa trên thuộc tính HTML — href, lang, type, data-*... Cực kỳ hữu ích khi bạn không thể thêm class vào phần tử.",
  boss: {
    name: "Sư Tử Phù Văn",
    title: "Chúa Tể Thuộc Tính",
    emoji: "🦁"
  },
  sections: [
    {
      h: "Có thuộc tính — [attr]",
      body: "<p>Chọn mọi phần tử <strong>có chứa thuộc tính</strong>, bất kể giá trị là gì.</p><p>Cú pháp: <code>[ten-thuoc-tinh]</code>, thường ghép với tên thẻ: <code>a[target]</code>, <code>input[disabled]</code>.</p>",
      codes: [
        { lang: "css", text: "a[target] {\n  color: #ffd75e;\n  font-weight: 700;\n}" }
      ],
      demo: {
        hint: "Chỉ liên kết có thuộc tính target được đổi màu",
        html: "<a href=\"#\" target=\"_blank\">Mở tab mới</a>\n<a href=\"#\">Liên kết thường</a>",
        css: "a[target] {\n  color: #ffd75e;\n  font-weight: 700;\n}",
        height: 130
      }
    },
    {
      h: "Khớp chính xác — [attr=\"gia-tri\"]",
      body: "<p>Chọn phần tử có giá trị thuộc tính <strong>khớp hoàn toàn</strong> với chuỗi trong ngoặc kép.</p><p>Ví dụ <code>input[type=\"checkbox\"]</code> chỉ chọn ô checkbox, không chọn ô text hay radio.</p>",
      codes: [
        { lang: "css", text: "input[type=\"checkbox\"] {\n  accent-color: #7c5cff;\n}" }
      ],
      demo: {
        hint: "Chỉ ô checkbox được nhuộm tím",
        html: "<label><input type=\"checkbox\" checked> Checkbox</label>\n<label><input type=\"text\" value=\"Ô nhập\"></label>",
        css: "input[type=\"checkbox\"] {\n  accent-color: #7c5cff;\n  width: 18px;\n  height: 18px;\n}",
        height: 140
      }
    },
    {
      h: "Khớp theo từ — [attr~=\"\"] và [attr|=\"\"]",
      body: "<p><code>[attr~=\"gia-tri\"]</code> khớp khi giá trị chứa <strong>nguyên một từ</strong> (các từ cách nhau bởi khoảng trắng). Vì vậy <code>[class~=\"btn\"]</code> khớp <code>class=\"btn primary\"</code> nhưng <em>không</em> khớp <code>class=\"btn-secondary\"</code>.</p><p><code>[attr|=\"gia-tri\"]</code> khớp khi giá trị <strong>bằng đúng</strong> hoặc <strong>bắt đầu bằng gia-tri-</strong>. Rất hợp với thuộc tính ngôn ngữ: <code>[lang|=\"vi\"]</code> khớp <code>vi</code> và <code>vi-VN</code>, không khớp <code>viVN</code>.</p>",
      codes: [
        { lang: "css", text: "a[class~=\"btn\"] {\n  background: #2a2350;\n  padding: 2px 8px;\n}\n\n[lang|=\"vi\"] {\n  color: #ffd75e;\n}" }
      ],
      demo: {
        hint: "btn-secondary không khớp ~=\"btn\"; lang=\"viVN\" không khớp |=\"vi\"",
        html: "<a class=\"btn primary\" href=\"#\">Nút khớp</a>\n<a class=\"btn-secondary\" href=\"#\">Không khớp</a>\n<p lang=\"vi\">lang=\"vi\" — khớp</p>\n<p lang=\"vi-VN\">lang=\"vi-VN\" — khớp</p>\n<p lang=\"viVN\">lang=\"viVN\" — không khớp</p>",
        css: "a[class~=\"btn\"] {\n  background: #2a2350;\n  color: #ffd75e;\n  padding: 2px 8px;\n  border-radius: 6px;\n}\n\n[lang|=\"vi\"] {\n  color: #ffd75e;\n}",
        height: 235
      }
    },
    {
      h: "Khớp một phần giá trị — ^=, $=, *=",
      body: "<ul><li><code>[attr^=\"gia-tri\"]</code> — giá trị <strong>bắt đầu bằng</strong> chuỗi. Ví dụ <code>a[href^=\"https\"]</code> chọn liên kết bảo mật.</li><li><code>[attr$=\"gia-tri\"]</code> — giá trị <strong>kết thúc bằng</strong> chuỗi. Ví dụ <code>a[href$=\".pdf\"]</code> đánh dấu file PDF.</li><li><code>[attr*=\"gia-tri\"]</code> — giá trị <strong>chứa</strong> chuỗi ở bất kỳ vị trí nào. Ví dụ <code>a[href*=\"shop\"]</code>.</li></ul>",
      codes: [
        { lang: "css", text: "a[href^=\"https\"] { color: #3ee08f; }\na[href$=\".pdf\"]  { color: #ffd75e; font-weight: 700; }\na[href*=\"shop\"]   { text-decoration: underline wavy #b48cff; }" }
      ],
      demo: {
        hint: "Xanh = https, vàng = .pdf, gạch chân = chứa shop",
        html: "<a href=\"https://cssquest.dev\">https://cssquest.dev</a>\n<a href=\"http://cssquest.dev\">http://cssquest.dev</a>\n<a href=\"/tai-lieu/huong-dan.pdf\">huong-dan.pdf</a>\n<a href=\"/shop/ao-thun\">/shop/ao-thun</a>",
        css: "a[href^=\"https\"] { color: #3ee08f; }\na[href$=\".pdf\"]  { color: #ffd75e; font-weight: 700; }\na[href*=\"shop\"]   { text-decoration: underline wavy #b48cff; }",
        height: 200
      },
      tip: "<strong>Phân biệt:</strong> <code>~=</code> khớp <em>nguyên từ</em> trong danh sách; <code>*=</code> khớp <em>chuỗi con</em> ở bất kỳ đâu. <code>[class*=\"btn\"]</code> sẽ khớp cả <code>btn-secondary</code>."
    },
    {
      h: "Cờ không phân biệt hoa thường — [attr=\"\" i]",
      body: "<p>Thêm cờ <code>i</code> sau giá trị để so khớp <strong>không phân biệt chữ hoa / thường</strong>.</p><p><code>a[href$=\".PDF\" i]</code> sẽ khớp <code>.pdf</code>, <code>.Pdf</code> lẫn <code>.PDF</code>. Cờ <code>s</code> thì ngược lại — buộc phân biệt hoa thường.</p>",
      codes: [
        { lang: "css", text: "a[href$=\".PDF\" i] {\n  color: #ff9e64;\n  font-weight: 700;\n}" }
      ],
      demo: {
        hint: "Cả .PDF lẫn .pdf đều được chọn",
        html: "<a href=\"/bao-cao.PDF\">bao-cao.PDF</a>\n<a href=\"/anh.png\">anh.png</a>",
        css: "a[href$=\".PDF\" i] {\n  color: #ff9e64;\n  font-weight: 700;\n}",
        height: 130
      }
    }
  ],
  sheet: [
    { sel: "[disabled]", desc: "Phần tử có thuộc tính disabled" },
    { sel: "[type=\"text\"]", desc: "Giá trị thuộc tính khớp chính xác" },
    { sel: "[class~=\"btn\"]", desc: "Có chứa nguyên từ \"btn\" trong danh sách" },
    { sel: "[lang|=\"vi\"]", desc: "Bằng \"vi\" hoặc bắt đầu bằng \"vi-\"" },
    { sel: "[href^=\"https\"]", desc: "Giá trị bắt đầu bằng \"https\"" },
    { sel: "[href$=\".pdf\"]", desc: "Giá trị kết thúc bằng \".pdf\"" },
    { sel: "[href*=\"shop\"]", desc: "Giá trị chứa chuỗi \"shop\"" },
    { sel: "[href$=\".PDF\" i]", desc: "Như trên nhưng không phân biệt hoa thường" }
  ],
  questions: [
    {
      prompt: "Bộ chọn <code>a[href^=\"https\"]</code> chọn những liên kết nào?",
      options: [
        "Liên kết có href bắt đầu bằng \"https\"",
        "Liên kết có href kết thúc bằng \"https\"",
        "Liên kết có href chứa \"https\" ở bất kỳ vị trí",
        "Liên kết có thuộc tính href bất kỳ"
      ],
      answer: 0,
      explain: "Toán tử <code>^=</code> so khớp phần <strong>bắt đầu</strong> của giá trị. Muốn khớp kết thúc dùng <code>$=</code>, chứa dùng <code>*=</code>."
    },
    {
      prompt: "Bộ chọn <code>[download]</code> chọn phần tử nào?",
      options: [
        "Phần tử có thuộc tính download",
        "Phần tử có download=\"true\"",
        "Mọi thẻ <download>",
        "Phần tử có class download"
      ],
      answer: 0,
      explain: "Chỉ cần tên thuộc tính trong ngoặc vuông là đủ — giá trị là gì không quan trọng. Đây là dạng <code>[attr]</code>."
    },
    {
      prompt: "Bộ chọn <code>img[src$=\".png\"]</code> chọn ảnh như thế nào?",
      options: [
        "Ảnh có src kết thúc bằng \".png\"",
        "Ảnh có src bắt đầu bằng \".png\"",
        "Ảnh có src chứa \".png\" ở bất kỳ đâu",
        "Mọi ảnh có thuộc tính src"
      ],
      answer: 0,
      explain: "<code>$=</code> so khớp phần <strong>kết thúc</strong> của giá trị thuộc tính."
    },
    {
      prompt: "Phần tử nào khớp với <code>[class~=\"btn\"]</code>?",
      options: [
        "Phần tử có class chứa nguyên từ \"btn\", ví dụ class=\"btn primary\"",
        "Phần tử có class bắt đầu bằng \"btn\"",
        "Phần tử có class bằng chính xác \"btn\" mà thôi",
        "Phần tử có class chứa chuỗi \"btn\" ở bất kỳ vị trí"
      ],
      answer: 0,
      explain: "<code>~=</code> khớp theo <strong>từ nguyên vẹn</strong> trong danh sách cách nhau bởi khoảng trắng. class=\"btn-secondary\" không khớp; muốn khớp chuỗi con phải dùng <code>*=</code>."
    },
    {
      prompt: "Bộ chọn <code>[lang|=\"vi\"]</code> khớp với những giá trị lang nào?",
      options: [
        "lang=\"vi\" và lang=\"vi-VN\"",
        "Chỉ lang=\"vi\" mà thôi",
        "Mọi giá trị có chứa \"vi\"",
        "Mọi giá trị kết thúc bằng \"vi\""
      ],
      answer: 0,
      explain: "<code>|=</code> khớp khi giá trị bằng đúng chuỗi hoặc bắt đầu bằng chuỗi theo sau là dấu gạch ngang. Chuỗi \"viVN\" không có dấu gạch nên không khớp."
    },
    {
      prompt: "Bộ chọn <code>a[href*=\"shop\"]</code> chọn liên kết nào?",
      options: [
        "Liên kết có href chứa chuỗi \"shop\" ở bất kỳ vị trí",
        "Liên kết có href bắt đầu bằng \"shop\"",
        "Liên kết có href kết thúc bằng \"shop\"",
        "Liên kết có href bằng đúng \"shop\""
      ],
      answer: 0,
      explain: "<code>*=</code> so khớp <strong>chuỗi con</strong> — chuỗi cần tìm nằm ở đâu trong giá trị cũng được."
    }
  ]
});
