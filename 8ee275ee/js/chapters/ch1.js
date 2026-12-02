/* Chương 1 — Bộ chọn cơ bản */
CHAPTERS.push({
  id: 1,
  title: "Bộ chọn cơ bản",
  tag: "KHỞI ĐẦU",
  subtitle: "phần tử · class · id · * · nhóm",
  accent: "#8bd3ff",
  intro: "Mọi trận chiến đều bắt đầu từ thanh kiếm cơ bản nhất: chọn đúng phần tử để niệm chú. Chương này trang bị 6 bộ chọn nền tảng mà mọi CSS warrior đều phải thuộc lòng.",
  boss: {
    name: "Thạch Cổ Ngữ",
    title: "Kẻ Gác Cổng Đá",
    emoji: "🗿"
  },
  sections: [
    {
      h: "Bộ chọn phần tử (Type selector)",
      body: "<p>Chọn <strong>mọi phần tử cùng loại thẻ</strong> HTML — không cần class hay id. Đây là bộ chọn đơn giản nhất và có độ ưu tiên thấp nhất.</p><p>Cú pháp: <code>tên-thẻ { ... }</code>. Ví dụ <code>p</code> sẽ chọn tất cả thẻ <code>&lt;p&gt;</code> trong trang.</p>",
      codes: [
        { lang: "css", text: "p {\n  color: #4de1ff;\n  line-height: 1.6;\n}" }
      ],
      demo: {
        hint: "Cả 3 đoạn văn đều đổi màu",
        html: "<p>Đoạn văn thứ nhất</p>\n<p>Đoạn văn thứ hai</p>\n<p>Đoạn văn thứ ba</p>",
        css: "p {\n  color: #4de1ff;\n  font-weight: 600;\n}"
      },
      tip: "<strong>Ghi nhớ:</strong> bộ chọn theo thẻ yếu hơn class và id — rất dễ bị ghi đè khi có bộ chọn cụ thể hơn."
    },
    {
      h: "Bộ chọn class (.ten-class)",
      body: "<p>Class gắn <strong>nhãn dùng lại</strong> cho nhiều phần tử. Cú pháp là dấu chấm theo sau tên class: <code>.highlight</code>.</p><ul><li>Một class dùng được cho nhiều thẻ.</li><li>Một thẻ có thể mang nhiều class: <code>class=\"card featured\"</code>.</li><li>Tên class phân biệt hoa thường: <code>.Card</code> khác <code>.card</code>.</li></ul>",
      codes: [
        { lang: "html", text: "<p class=\"highlight\">Đoạn được tô sáng</p>\n<p>Đoạn bình thường</p>\n<span class=\"highlight\">Span cũng được tô sáng</span>" },
        { lang: "css", text: ".highlight {\n  background: #3a2a00;\n  color: #ffd75e;\n  padding: 2px 8px;\n  border-radius: 6px;\n}" }
      ],
      demo: {
        hint: "Chỉ phần tử có class highlight được tô sáng",
        html: "<p class=\"highlight\">Đoạn được tô sáng</p>\n<p>Đoạn bình thường</p>\n<span class=\"highlight\">Span cũng được tô sáng</span>",
        css: ".highlight {\n  background: #3a2a00;\n  color: #ffd75e;\n  padding: 2px 8px;\n  border-radius: 6px;\n}"
      },
      tip: "<strong>Ghi nhớ:</strong> tên class đứng sau dấu chấm, <em>không</em> bao gồm dấu chấm trong thuộc tính HTML — viết <code>class=\"card\"</code> chứ không phải <code>class=\".card\"</code>."
    },
    {
      h: "Bộ chọn ID (#ten-id)",
      body: "<p>ID định danh <strong>một phần tử duy nhất</strong> trong trang. Cú pháp: <code>#ten-id</code>.</p><ul><li>Mỗi id chỉ nên xuất hiện một lần trong tài liệu.</li><li>ID có độ ưu tiên cao hơn class — nên dùng tiết chế để tránh khó ghi đè về sau.</li><li>Phù hợp để trỏ tới đúng một khối như header, footer, modal...</li></ul>",
      codes: [
        { lang: "html", text: "<header id=\"site-header\">Thanh điều hướng</header>" },
        { lang: "css", text: "#site-header {\n  border-bottom: 2px solid #7c5cff;\n  padding: 10px;\n}" }
      ],
      demo: {
        hint: "Chỉ khối có id site-header có viền tím",
        html: "<header id=\"site-header\">Thanh điều hướng</header>\n<main>Nội dung trang</main>",
        css: "#site-header {\n  border-bottom: 2px solid #7c5cff;\n  padding: 10px;\n  color: #c7b3ff;\n}"
      }
    },
    {
      h: "Bộ chọn toàn bộ (*)",
      body: "<p>Dấu hoa thị <code>*</code> chọn <strong>mọi phần tử</strong> trong phạm vi nó đứng.</p><ul><li>Dùng phổ biến để reset: <code>* { box-sizing: border-box; }</code></li><li>Kết hợp để giới hạn phạm vi: <code>.card * { ... }</code> chọn mọi phần tử nằm bên trong <code>.card</code>.</li><li>Độ ưu tiên của <code>*</code> là 0 — cực thấp.</li></ul>",
      codes: [
        { lang: "css", text: "* {\n  color: #ffd75e;\n  font-family: inherit;\n}" }
      ],
      demo: {
        hint: "Mọi phần tử trong khung đều đổi màu",
        html: "<div>Khối div</div>\n<p>Đoạn văn p</p>\n<span>Thẻ span</span>",
        css: "* {\n  color: #ffd75e;\n  font-family: inherit;\n}"
      },
      tip: "<strong>Lưu ý:</strong> tránh dùng <code>*</code> cho nội dung cụ thể vì nó quét toàn bộ phần tử và có thể ảnh hưởng hiệu năng trên trang lớn."
    },
    {
      h: "Nhóm bộ chọn (A, B, C)",
      body: "<p>Dùng dấu phẩy để áp <strong>cùng một khối khai báo</strong> cho nhiều bộ chọn khác nhau.</p><p><code>h1, h2, h3</code> tương đương viết 3 rule riêng — gọn và dễ bảo trì hơn.</p>",
      codes: [
        { lang: "css", text: "h1, h2, h3 {\n  color: #ffd75e;\n  margin: 0 0 6px;\n}" }
      ],
      demo: {
        hint: "Cả 3 tiêu đề cùng một kiểu",
        html: "<h1>Tiêu đề 1</h1>\n<h2>Tiêu đề 2</h2>\n<h3>Tiêu đề 3</h3>",
        css: "h1, h2, h3 {\n  color: #ffd75e;\n  margin: 0 0 6px;\n}"
      }
    },
    {
      h: "Ghép bộ chọn (p.note, div#app)",
      body: "<p>Ghép thẳng <strong>không có khoảng trắng</strong> để yêu cầu phần tử thỏa <em>đồng thời</em> nhiều điều kiện: <code>p.note</code> = “thẻ p có class note”.</p><ul><li><code>button.primary</code> — chỉ button mang class primary.</li><li><code>div#app</code> — div có id app.</li><li>Khác với <code>.card .title</code> (có khoảng trắng) — đó là bộ chọn hậu duệ ở Chương 3.</li></ul>",
      codes: [
        { lang: "css", text: "p.note {\n  color: #ffd75e;\n  background: #3a2a00;\n  padding: 4px 10px;\n}" }
      ],
      demo: {
        hint: "Chỉ thẻ p có class note được chọn",
        html: "<p class=\"note\">P có class note — được chọn</p>\n<p>P không có class</p>\n<div class=\"note\">Div có class note — không bị ảnh hưởng</div>",
        css: "p.note {\n  color: #ffd75e;\n  background: #3a2a00;\n  padding: 4px 10px;\n  border-radius: 6px;\n}",
        height: 170
      }
    }
  ],
  sheet: [
    { sel: "p", desc: "Mọi thẻ <p> trong trang" },
    { sel: ".highlight", desc: "Mọi phần tử có class=\"highlight\"" },
    { sel: "#site-header", desc: "Phần tử duy nhất có id=\"site-header\"" },
    { sel: "*", desc: "Mọi phần tử trong phạm vi" },
    { sel: "h1, h2, h3", desc: "Cả ba loại tiêu đề (nhóm bộ chọn)" },
    { sel: "p.note", desc: "Thẻ p có class note (ghép, không khoảng trắng)" }
  ],
  questions: [
    {
      prompt: "Đoạn HTML dưới đây có hai đoạn văn. Bộ chọn nào <strong>chỉ</strong> chọn đoạn văn đầu tiên?",
      code: { lang: "html", text: "<p class=\"lead\">Xin chào</p>\n<p>Thế giới</p>" },
      options: [".lead", "p", "#lead", ".p"],
      answer: 0,
      explain: "class \"lead\" chỉ gắn cho đoạn đầu nên <code>.lead</code> chọn đúng nó. <code>p</code> chọn cả hai đoạn; <code>#lead</code> tìm id (không có); <code>.p</code> tìm class tên p (không có)."
    },
    {
      prompt: "Bộ chọn <code>#menu</code> áp dụng cho phần tử nào?",
      options: [
        "Phần tử có thuộc tính id=\"menu\"",
        "Phần tử có class=\"menu\"",
        "Mọi thẻ <menu>",
        "Phần tử đầu tiên của trang"
      ],
      answer: 0,
      explain: "Dấu <code>#</code> là bộ chọn id: nó khớp với phần tử có <code>id=\"menu\"</code>. Class dùng dấu chấm, thẻ dùng tên thẻ."
    },
    {
      prompt: "Đoạn CSS <code>h1, h2, h3 { color: gold; }</code> tác động lên những phần tử nào?",
      options: [
        "Cả h1, h2 và h3 ở mọi cấp",
        "Chỉ h1 nằm trong h2, h3",
        "Chỉ h3 lồng bên trong h2 nằm trong h1",
        "Mỗi loại chỉ phần tử đầu tiên"
      ],
      answer: 0,
      explain: "Dấu phẩy là nhóm bộ chọn — mỗi bộ chọn trong danh sách đều nhận cùng khai báo, không phụ thuộc thứ tự lồng nhau."
    },
    {
      prompt: "Bộ chọn nào chọn <strong>tất cả</strong> phần tử trong trang?",
      options: ["*", ".all", "all", "#all"],
      answer: 0,
      explain: "<code>*</code> là bộ chọn toàn bộ (universal selector), khớp mọi phần tử. Ba lựa chọn còn lại chỉ khớp class, thẻ hoặc id tên tương ứng."
    },
    {
      prompt: "Bộ chọn nào chọn đúng phần tử trong đoạn HTML sau?",
      code: { lang: "html", text: "<div class=\"card featured\">Ưu đãi đặc biệt</div>" },
      options: [".card.featured", ".card .featured", "card.featured", ".card, .featured"],
      answer: 0,
      explain: "<code>.card.featured</code> (không khoảng trắng) = phần tử có đồng thời cả hai class. <code>.card .featured</code> là hậu duệ; dấu phẩy là nhóm hai bộ chọn; <code>card.featured</code> tìm thẻ tên card (không tồn tại)."
    },
    {
      prompt: "Đâu là khác biệt cốt lõi giữa class và id?",
      options: [
        "Class dùng được cho nhiều phần tử; id chỉ nên dùng cho một phần tử duy nhất",
        "Id dùng được cho nhiều phần tử; class chỉ một",
        "Class viết bằng dấu #, id viết bằng dấu chấm",
        "Không có khác biệt, cả hai đều chọn theo tên"
      ],
      answer: 0,
      explain: "Class là nhãn tái sử dụng cho nhiều phần tử. Id định danh duy nhất trong trang — mỗi id chỉ nên xuất hiện một lần."
    }
  ]
});
