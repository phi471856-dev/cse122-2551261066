/* Chương 6 — Pseudo-element */
CHAPTERS.push({
  id: 6,
  title: "Pseudo-element",
  tag: "ẢO ẢNH",
  subtitle: "::before · ::after · ::first-letter · ::selection · ::marker",
  accent: "#4de1ff",
  intro: "Triệu hồi những phần tử không tồn tại trong DOM: chèn nội dung trang trí, tạo chữ cái đầu, đổi màu bôi đen và cả dấu đầu dòng. Đây là phép thuật thị giác của CSS.",
  boss: {
    name: "Thủy Quái Ảo Ảnh",
    title: "Kẻ Tạo Hình Vô Hình",
    emoji: "🐙"
  },
  sections: [
    {
      h: "Pseudo-element là gì? Dấu :: khác dấu : thế nào?",
      body: "<ul><li><strong>Pseudo-class</strong> (<code>:hover</code>, <code>:first-child</code>) — chọn phần tử dựa trên trạng thái hoặc vị trí; phần tử vẫn tồn tại trong DOM.</li><li><strong>Pseudo-element</strong> (<code>::before</code>, <code>::first-letter</code>) — style một “phần” của phần tử hoặc chèn nội dung trang trí; phần này <em>không có trong DOM</em>.</li><li>Quy ước hiện đại dùng <strong>hai dấu hai chấm</strong> <code>::</code> cho pseudo-element.</li></ul>",
      codes: [
        { lang: "css", text: "a:hover { color: gold; }        /* pseudo-class */\np::first-letter { font-size: 2em; }  /* pseudo-element */" }
      ],
      tip: "<strong>Ghi nhớ:</strong> một dấu <code>:</code> = trạng thái/vị trí; hai dấu <code>::</code> = phần ảo được tạo thêm."
    },
    {
      h: "Chèn nội dung — ::before và ::after",
      body: "<p><code>::before</code> và <code>::after</code> tạo phần tử ảo <strong>ngay trước / ngay sau</strong> nội dung của phần tử.</p><ul><li>Bắt buộc có thuộc tính <code>content</code> — kể cả rỗng: <code>content: \"\";</code>.</li><li>Thường dùng cho dấu nháy, icon trang trí, đường kẻ, badge.</li><li>Không nên dùng để chèn nội dung quan trọng: trình đọc màn hình có thể bỏ qua.</li></ul>",
      codes: [
        { lang: "css", text: ".quote::before {\n  content: \"“\";\n  font-size: 38px;\n}\n\n.quote::after {\n  content: \" — CSS\";\n}" }
      ],
      demo: {
        hint: "Dấu nháy mở và chữ ký đều do CSS tạo ra",
        html: "<blockquote class=\"quote\">Selector là linh hồn của CSS.</blockquote>",
        css: ".quote {\n  position: relative;\n  margin: 0;\n  padding: 4px 0 4px 26px;\n  font-style: italic;\n  color: #ffd75e;\n}\n\n.quote::before {\n  content: \"“\";\n  position: absolute;\n  left: 0;\n  top: -6px;\n  font-size: 38px;\n  color: #7c5cff;\n  line-height: 1;\n}\n\n.quote::after {\n  content: \" — CSS\";\n  font-size: 12px;\n  color: #98a2ce;\n}",
        height: 165
      }
    },
    {
      h: "Chữ cái đầu & dòng đầu — ::first-letter, ::first-line",
      body: "<p><code>::first-letter</code> style <strong>ký tự đầu tiên</strong> của khối văn bản — thường dùng cho hiệu ứng drop cap.</p><p><code>::first-line</code> style <strong>dòng đầu tiên</strong> đang hiển thị. Lưu ý dòng đầu phụ thuộc kích thước màn hình và có thể thay đổi khi cửa sổ co giãn.</p>",
      codes: [
        { lang: "css", text: ".story::first-letter {\n  font-size: 34px;\n  color: #ffd75e;\n  float: left;\n}\n\n.story::first-line {\n  color: #4de1ff;\n}" }
      ],
      demo: {
        hint: "Chữ C phóng to, dòng đầu đổi màu xanh",
        html: "<p class=\"story\">CSS Selector giúp bạn chọn đúng phần tử để áp dụng phong cách. Hãy luyện tập mỗi ngày để thành thạo mọi loại bộ chọn.</p>",
        css: ".story {\n  line-height: 1.7;\n}\n\n.story::first-letter {\n  font-size: 34px;\n  color: #ffd75e;\n  float: left;\n  line-height: 1;\n  padding-right: 4px;\n}\n\n.story::first-line {\n  color: #4de1ff;\n  font-weight: 600;\n}",
        height: 200
      }
    },
    {
      h: "Màu bôi đen — ::selection",
      body: "<p><code>::selection</code> style phần văn bản <strong>đang được người dùng bôi đen</strong>.</p><p>Chỉ một số thuộc tính được hỗ trợ (màu chữ, màu nền, bóng chữ). Thiết lập màu tương phản đủ tốt để không làm mất chữ.</p>",
      codes: [
        { lang: "css", text: "::selection {\n  background: #7c5cff;\n  color: #ffffff;\n}" }
      ],
      demo: {
        hint: "Hãy bôi đen đoạn văn để xem màu",
        html: "<p>Hãy bôi đen đoạn văn này bằng chuột để thấy màu chọn tùy chỉnh của CSS.</p>",
        css: "p {\n  line-height: 1.7;\n}\n\n::selection {\n  background: #7c5cff;\n  color: #ffffff;\n}",
        height: 150
      }
    },
    {
      h: "Placeholder & dấu đầu dòng — ::placeholder, ::marker",
      body: "<p><code>::placeholder</code> style văn bản gợi ý trong ô nhập khi chưa có dữ liệu.</p><p><code>::marker</code> style dấu đầu dòng của <code>&lt;li&gt;</code> hoặc số thứ tự danh sách. Có thể đổi màu, cỡ chữ và cả nội dung dấu đầu dòng.</p>",
      codes: [
        { lang: "css", text: "input::placeholder {\n  color: #ffd75e;\n}\n\nli::marker {\n  color: #ff4d6d;\n  content: \"➤ \";\n}" }
      ],
      demo: {
        hint: "Placeholder màu vàng, dấu đầu dòng là mũi tên",
        html: "<input type=\"text\" placeholder=\"Gợi ý màu vàng...\">\n<ul>\n  <li>Mục một</li>\n  <li>Mục hai</li>\n</ul>",
        css: "input {\n  width: 100%;\n  padding: 8px 10px;\n  border-radius: 8px;\n  border: 1px solid #34406e;\n  background: #0e1430;\n  color: #e9ecff;\n  margin-bottom: 10px;\n}\n\ninput::placeholder {\n  color: #ffd75e;\n}\n\nli::marker {\n  color: #ff4d6d;\n  content: \"➤ \";\n}",
        height: 195
      }
    }
  ],
  sheet: [
    { sel: "::before / ::after", desc: "Chèn nội dung ảo trước / sau (cần content)" },
    { sel: "::first-letter", desc: "Ký tự đầu tiên của khối văn bản" },
    { sel: "::first-line", desc: "Dòng đầu tiên đang hiển thị" },
    { sel: "::selection", desc: "Phần văn bản người dùng bôi đen" },
    { sel: "::placeholder", desc: "Văn bản gợi ý trong ô nhập" },
    { sel: "::marker", desc: "Dấu đầu dòng của mục danh sách" }
  ],
  questions: [
    {
      prompt: "Muốn <code>p::before</code> hiển thị nội dung, bắt buộc phải khai báo gì?",
      options: [
        "Thuộc tính content (có thể là chuỗi rỗng \"\")",
        "Thuộc tính display: block",
        "Thuộc tính position: absolute",
        "Không cần gì thêm, tự động hiển thị"
      ],
      answer: 0,
      explain: "<code>::before</code> và <code>::after</code> chỉ tồn tại khi có <code>content</code>. Muốn chèn hình khối trang trí vẫn phải khai báo <code>content: \"\";</code>."
    },
    {
      prompt: "Bộ chọn <code>p::first-letter</code> style phần nào?",
      options: [
        "Ký tự đầu tiên của khối văn bản",
        "Mọi ký tự in hoa trong đoạn",
        "Từ đầu tiên của đoạn",
        "Dòng đầu tiên của đoạn"
      ],
      answer: 0,
      explain: "<code>::first-letter</code> là <strong>một ký tự</strong> đầu tiên. Dòng đầu tiên dùng <code>::first-line</code>; từ đầu tiên không có pseudo-element tương ứng."
    },
    {
      prompt: "Cú pháp chuẩn hiện đại cho pseudo-element “sau” của <code>a</code> là?",
      options: ["a::after", "a:after", "a.after", "a#after"],
      answer: 0,
      explain: "Pseudo-element dùng hai dấu hai chấm <code>::</code>. <code>:after</code> là cú pháp cũ, vẫn chạy vì lý do tương thích nhưng không phải chuẩn hiện đại."
    },
    {
      prompt: "Bộ chọn <code>::selection</code> style phần nào?",
      options: [
        "Phần văn bản đang được người dùng bôi đen",
        "Toàn bộ văn bản của trang",
        "Văn bản trong ô input đang focus",
        "Liên kết đã được chọn"
      ],
      answer: 0,
      explain: "<code>::selection</code> tác động lên vùng bôi đen (highlight) của người dùng."
    },
    {
      prompt: "Bộ chọn <code>li::marker</code> style phần nào của mục danh sách?",
      options: [
        "Dấu đầu dòng (bullet hoặc số thứ tự)",
        "Toàn bộ nội dung của mục",
        "Đường viền của mục",
        "Liên kết bên trong mục"
      ],
      answer: 0,
      explain: "<code>::marker</code> nhắm vào dấu đầu dòng hoặc số thứ tự của các mục danh sách."
    },
    {
      prompt: "Bộ chọn <code>input::placeholder</code> style phần nào?",
      options: [
        "Văn bản gợi ý hiển thị khi ô nhập chưa có dữ liệu",
        "Giá trị người dùng đã nhập",
        "Nhãn của ô nhập",
        "Đường viền của ô nhập"
      ],
      answer: 0,
      explain: "<code>::placeholder</code> chỉ tác động lên chuỗi gợi ý trong ô nhập, không ảnh hưởng tới dữ liệu thật."
    }
  ]
});
