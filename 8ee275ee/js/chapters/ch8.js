/* Chương 8 — Bộ chọn hiện đại */
CHAPTERS.push({
  id: 8,
  title: "Bộ chọn hiện đại",
  tag: "TỐI THƯỢNG",
  subtitle: ":is() · :where() · :has() · :not(danh sách)",
  accent: "#ff4d6d",
  intro: "Ải cuối cùng mở khóa những bộ chọn quyền năng nhất của CSS hiện đại: gộp danh sách thông minh, kiểm soát độ ưu tiên và cả khả năng chọn phần tử cha dựa trên con của nó.",
  boss: {
    name: "Rồng Tối Thượng",
    title: "Bậc Thầy Bộ Chọn",
    emoji: "🐲"
  },
  sections: [
    {
      h: "Gộp danh sách — :is()",
      body: "<p><code>:is(danh sách)</code> nhận nhiều bộ chọn và khớp nếu phần tử thỏa <strong>bất kỳ</strong> bộ chọn nào trong danh sách.</p><p><code>article :is(h1, h2, h3)</code> tương đương viết <code>article h1, article h2, article h3</code> — gọn hơn nhiều.</p><ul><li>Độ ưu tiên của <code>:is()</code> = độ ưu tiên <strong>cao nhất</strong> trong danh sách.</li><li>Danh sách có tính “tha thứ”: một bộ chọn sai không làm hỏng cả rule.</li></ul>",
      codes: [
        { lang: "css", text: ".card :is(h2, h3) {\n  color: #ffd75e;\n}" }
      ],
      demo: {
        hint: "Cả h2 và h3 trong card đều đổi màu",
        html: "<div class=\"card\">\n  <h2>Tiêu đề h2</h2>\n  <h3>Tiêu đề h3</h3>\n  <p>Đoạn p không đổi màu</p>\n</div>",
        css: ".card :is(h2, h3) {\n  color: #ffd75e;\n  margin: 2px 0;\n}",
        height: 170
      }
    },
    {
      h: "Độ ưu tiên bằng 0 — :where()",
      body: "<p><code>:where(danh sách)</code> hoạt động như <code>:is()</code> nhưng <strong>độ ưu tiên luôn là (0,0,0)</strong>.</p><p>Nhờ vậy nó cực hợp cho CSS nền tảng, reset hoặc style mặc định: mọi rule cụ thể hơn đều dễ dàng ghi đè mà không cần <code>!important</code>.</p>",
      codes: [
        { lang: "css", text: ":where(ul, ol) {\n  padding-left: 1.2em;\n}\n\n.tag {\n  color: #ffd75e;\n}\n\n:where(.tag) {\n  color: #4de1ff;  /* (0,0,0) — không ghi đè được .tag */\n}" }
      ],
      demo: {
        hint: "Tag vẫn màu vàng: :where() đứng sau nhưng độ ưu tiên bằng 0",
        html: "<span class=\"tag\">THẺ TAG</span>",
        css: ".tag {\n  color: #ffd75e;\n  font-weight: 700;\n}\n\n:where(.tag) {\n  color: #4de1ff;\n}",
        height: 130
      },
      tip: "<strong>Chọn cái nào?</strong> Cần độ ưu tiên theo danh sách → <code>:is()</code>. Cần style nền dễ bị ghi đè → <code>:where()</code>."
    },
    {
      h: "Chọn cha theo con — :has()",
      body: "<p><code>:has(bo-chon)</code> chọn phần tử <strong>có chứa</strong> con khớp điều kiện — thường được gọi là “parent selector”.</p><ul><li><code>article:has(img)</code> — article có chứa ảnh.</li><li><code>.card:has(.badge)</code> — card có badge bên trong.</li><li><code>label:has(+ input:checked)</code> — nhãn đứng ngay trước checkbox đang chọn.</li></ul><p>Được hỗ trợ trên các trình duyệt hiện đại; với trình duyệt cũ nên chuẩn bị fallback bằng class.</p>",
      codes: [
        { lang: "css", text: ".card:has(.hot) {\n  border-color: #ff4d6d;\n  background: #2a0d18;\n}" }
      ],
      demo: {
        hint: "Chỉ card chứa badge .hot có viền đỏ",
        html: "<div class=\"card\"><span class=\"badge hot\">HOT</span> Ưu đãi nóng</div>\n<div class=\"card\"><span class=\"badge\">THƯỜNG</span> Ưu đãi thường</div>",
        css: ".card {\n  border: 1px solid #34406e;\n  border-radius: 8px;\n  padding: 8px 10px;\n  margin: 6px 0;\n}\n\n.badge {\n  font-size: 10px;\n  padding: 2px 6px;\n  border-radius: 4px;\n  background: #223059;\n  margin-right: 6px;\n}\n\n.hot { background: #ff4d6d; color: #2a0410; }\n\n.card:has(.hot) {\n  border-color: #ff4d6d;\n  background: #2a0d18;\n}",
        height: 180
      }
    },
    {
      h: "Loại trừ nhiều bộ chọn — :not(danh sách)",
      body: "<p>Từ Selectors Level 4, <code>:not()</code> nhận <strong>danh sách nhiều bộ chọn</strong>: <code>:not(.a, .b)</code> loại trừ phần tử khớp bất kỳ bộ chọn nào bên trong.</p><p><code>li:not(.done, .disabled)</code> chọn các mục chưa xong và không bị khóa. Độ ưu tiên của <code>:not()</code> lấy theo bộ chọn cao nhất trong danh sách.</p>",
      codes: [
        { lang: "css", text: "li:not(.done, .disabled) {\n  color: #ffd75e;\n}" }
      ],
      demo: {
        hint: "Chỉ mục thường đổi màu; done và disabled được bỏ qua",
        html: "<ul>\n  <li class=\"done\">Mục đã xong</li>\n  <li>Mục đang làm</li>\n  <li class=\"disabled\">Mục bị khóa</li>\n  <li>Mục tiếp theo</li>\n</ul>",
        css: "li:not(.done, .disabled) {\n  color: #ffd75e;\n  font-weight: 700;\n}",
        height: 185
      }
    }
  ],
  sheet: [
    { sel: ":is(h1, h2)", desc: "Khớp h1 hoặc h2; độ ưu tiên lấy cao nhất" },
    { sel: ":where(h1, h2)", desc: "Như :is nhưng độ ưu tiên luôn (0,0,0)" },
    { sel: ":has(img)", desc: "Phần tử có chứa img bên trong" },
    { sel: ":not(.a, .b)", desc: "Không khớp cả .a lẫn .b" },
    { sel: "article:has(> img)", desc: "Article có con trực tiếp là img" },
    { sel: "label:has(+ input:checked)", desc: "Label đứng ngay trước input đang chọn" }
  ],
  questions: [
    {
      prompt: "Bộ chọn <code>:where(h1, h2)</code> có độ ưu tiên bằng bao nhiêu?",
      options: ["(0, 0, 0)", "(0, 0, 2)", "(0, 2, 0)", "(2, 0, 0)"],
      answer: 0,
      explain: "<code>:where()</code> luôn có độ ưu tiên bằng 0, bất kể bên trong là gì — nhờ đó rất dễ bị ghi đè."
    },
    {
      prompt: "Bộ chọn <code>:is(.a, #b)</code> có độ ưu tiên bằng bao nhiêu?",
      options: [
        "(1, 0, 0) — lấy theo đối số cao nhất là #b",
        "(0, 1, 0) — lấy theo .a",
        "(0, 0, 0) — như :where()",
        "(1, 1, 0) — cộng dồn cả hai"
      ],
      answer: 0,
      explain: "Độ ưu tiên của <code>:is()</code> bằng bộ chọn có độ ưu tiên cao nhất trong danh sách — ở đây là ID <code>#b</code>."
    },
    {
      prompt: "Bộ chọn <code>article:has(img)</code> chọn phần tử nào?",
      options: [
        "Article có chứa ít nhất một thẻ img bên trong",
        "Thẻ img nằm trong article",
        "Article đứng ngay sau một thẻ img",
        "Article có class img"
      ],
      answer: 0,
      explain: "<code>:has()</code> đứng sau article nên nó chọn <strong>article</strong>, với điều kiện bên trong có img."
    },
    {
      prompt: "<code>:has()</code> thường được gọi là gì?",
      options: [
        "Parent selector — chọn phần tử cha dựa trên con",
        "Universal selector — chọn mọi phần tử",
        "Sibling selector — chọn anh em",
        "Attribute selector — chọn theo thuộc tính"
      ],
      answer: 0,
      explain: "Trước <code>:has()</code>, CSS không thể chọn cha dựa trên con. Vì vậy nó được mệnh danh là parent selector."
    },
    {
      prompt: "<code>:is(h1, h2, h3)</code> tương đương với nhóm bộ chọn nào?",
      options: ["h1, h2, h3", "h1 h2 h3", "h1 > h2 > h3", "h1 + h2 + h3"],
      answer: 0,
      explain: "<code>:is()</code> gộp danh sách theo kiểu “hoặc”, tương đương viết <code>h1, h2, h3</code>."
    },
    {
      prompt: "Bộ chọn <code>li:not(.done, .disabled)</code> chọn phần tử nào?",
      options: [
        "Thẻ li không có class done và cũng không có class disabled",
        "Thẻ li có class done hoặc disabled",
        "Chỉ thẻ li có class disabled",
        "Mọi thẻ li trừ thẻ đầu tiên"
      ],
      answer: 0,
      explain: "<code>:not(.done, .disabled)</code> loại trừ cả hai class. Phần tử phải không khớp <em>mọi</em> bộ chọn trong danh sách mới được chọn."
    }
  ]
});
