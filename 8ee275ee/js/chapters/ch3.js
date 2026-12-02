/* Chương 3 — Bộ chọn tổ hợp */
CHAPTERS.push({
  id: 3,
  title: "Bộ chọn tổ hợp",
  tag: "NỐI KẾT",
  subtitle: "hậu duệ · con trực tiếp · anh em kề · anh em chung",
  accent: "#b48cff",
  intro: "Kết hợp nhiều bộ chọn để điều khiển chính xác đường đi của đòn đánh: hậu duệ, con trực tiếp, anh em liền kề và anh em tổng quát.",
  boss: {
    name: "Hắc Long Nối Đuôi",
    title: "Chúa Tể Tổ Hợp",
    emoji: "🐉"
  },
  sections: [
    {
      h: "Hậu duệ — A B (khoảng trắng)",
      body: "<p>Dấu <strong>khoảng trắng</strong> giữa hai bộ chọn nghĩa là “B nằm bên trong A”. B có thể lồng sâu bao nhiêu cấp cũng được.</p><p><code>div p</code> chọn <em>mọi</em> thẻ p nằm trong div, kể cả p của section lồng bên trong div.</p>",
      codes: [
        { lang: "html", text: "<div class=\"outer\">\n  <p>P trực tiếp</p>\n  <section>\n    <p>P lồng sâu</p>\n  </section>\n</div>" },
        { lang: "css", text: ".outer p {\n  color: #ffd75e;\n}" }
      ],
      demo: {
        hint: "Cả p trực tiếp lẫn p lồng sâu đều đổi màu",
        html: "<div class=\"outer\">\n  <p>P trực tiếp</p>\n  <section><p>P lồng sâu</p></section>\n</div>",
        css: ".outer p {\n  color: #ffd75e;\n  font-weight: 600;\n}"
      }
    },
    {
      h: "Con trực tiếp — A &gt; B",
      body: "<p>Dấu <code>&gt;</code> chỉ chọn B là <strong>con trực tiếp</strong> của A — không xuống các cấp cháu chắt.</p><p>Rất hữu ích khi muốn style các mục menu cấp 1 mà không ảnh hưởng menu con lồng bên trong.</p>",
      codes: [
        { lang: "html", text: "<ul class=\"menu\">\n  <li>Mục 1</li>\n  <li>Mục 2\n    <ul><li>Mục con</li></ul>\n  </li>\n</ul>" },
        { lang: "css", text: ".menu > li {\n  background: #241f00;\n  border-left: 3px solid #ffd75e;\n  padding: 4px 8px;\n}" }
      ],
      demo: {
        hint: "Mục con không bị tô nền vì không phải con trực tiếp",
        html: "<ul class=\"menu\">\n  <li>Mục 1</li>\n  <li>Mục 2\n    <ul><li>Mục con</li></ul>\n  </li>\n</ul>",
        css: ".menu > li {\n  background: #241f00;\n  border-left: 3px solid #ffd75e;\n  padding: 4px 8px;\n  margin: 4px 0;\n}",
        height: 180
      }
    },
    {
      h: "Anh em liền kề — A + B",
      body: "<p>Dấu <code>+</code> chọn B <strong>đứng ngay sau</strong> A và <strong>cùng cấp cha</strong>.</p><p>Ví dụ <code>h2 + p</code> chỉ chọn đoạn văn đầu tiên nằm ngay dưới một tiêu đề h2.</p>",
      codes: [
        { lang: "css", text: "h3 + p {\n  color: #ffd75e;\n  font-weight: 600;\n}" }
      ],
      demo: {
        hint: "Chỉ đoạn p đầu tiên ngay sau h3 được chọn",
        html: "<h3>Tiêu đề</h3>\n<p>Đoạn ngay sau — được chọn</p>\n<p>Đoạn phía sau nữa — không</p>",
        css: "h3 + p {\n  color: #ffd75e;\n  font-weight: 600;\n}",
        height: 160
      }
    },
    {
      h: "Anh em tổng quát — A ~ B",
      body: "<p>Dấu <code>~</code> chọn <strong>mọi B cùng cấp đứng sau</strong> A (không chỉ phần tử liền kề).</p><p>Trong ví dụ dưới, cả hai đoạn văn đều đứng sau h3 và cùng cấp cha nên đều được chọn.</p>",
      codes: [
        { lang: "css", text: "h3 ~ p {\n  color: #ffd75e;\n}" }
      ],
      demo: {
        hint: "Cả hai đoạn p phía sau h3 đều được chọn",
        html: "<h3>Tiêu đề</h3>\n<p>Đoạn thứ nhất — được chọn</p>\n<p>Đoạn thứ hai — cũng được chọn</p>",
        css: "h3 ~ p {\n  color: #ffd75e;\n  font-weight: 600;\n}",
        height: 160
      }
    },
    {
      h: "Phân biệt nhóm (,) và hậu duệ (khoảng trắng)",
      body: "<p>Hai ký hiệu trông đơn giản nhưng ý nghĩa hoàn toàn khác nhau:</p><ul><li><code>h1, p</code> — <strong>nhóm</strong>: chọn mọi h1 <em>và</em> mọi p, bất kể vị trí.</li><li><code>h1 p</code> — <strong>hậu duệ</strong>: chỉ chọn p nằm <em>bên trong</em> h1.</li><li><code>h1 &gt; p</code>, <code>h1 + p</code>, <code>h1 ~ p</code> — các kiểu quan hệ con / anh em.</li></ul>",
      codes: [
        { lang: "css", text: "/* Nhóm: tất cả h1 và tất cả p */\nh1, p { color: gold; }\n\n/* Hậu duệ: chỉ p nằm trong h1 */\nh1 p { color: gold; }" }
      ],
      tip: "<strong>Mẹo nhớ:</strong> dấu phẩy = “hoặc/và danh sách”, khoảng trắng = “nằm bên trong”, <code>&gt;</code> = “con ruột”, <code>+</code> = “hàng xóm ngay cạnh”, <code>~</code> = “mọi hàng xóm phía sau”."
    }
  ],
  sheet: [
    { sel: "A B", desc: "B nằm trong A ở bất kỳ cấp (hậu duệ)" },
    { sel: "A > B", desc: "B là con trực tiếp của A" },
    { sel: "A + B", desc: "B đứng ngay sau A, cùng cấp (liền kề)" },
    { sel: "A ~ B", desc: "Mọi B cùng cấp đứng sau A" },
    { sel: "A, B", desc: "Chọn cả A và B (nhóm, không liên quan cấp bậc)" }
  ],
  questions: [
    {
      prompt: "Bộ chọn <code>div p</code> chọn những phần tử nào?",
      options: [
        "Mọi thẻ p nằm trong div ở bất kỳ cấp nào",
        "Chỉ thẻ p là con trực tiếp của div",
        "Chỉ thẻ p đứng ngay sau div",
        "Mọi div và mọi thẻ p trong trang"
      ],
      answer: 0,
      explain: "Khoảng trắng là bộ chọn <strong>hậu duệ</strong> — p lồng bao nhiêu cấp bên trong div cũng khớp."
    },
    {
      prompt: "Với đoạn HTML sau, bộ chọn <code>div &gt; p</code> khớp với thẻ nào?",
      code: { lang: "html", text: "<div class=\"box\">\n  <p>Một</p>\n  <section>\n    <p>Hai</p>\n  </section>\n</div>" },
      options: [
        "Chỉ thẻ <p>Một</p>",
        "Chỉ thẻ <p>Hai</p>",
        "Cả hai thẻ p",
        "Không thẻ nào"
      ],
      answer: 0,
      explain: "Dấu <code>&gt;</code> chỉ nhận <strong>con trực tiếp</strong>. Thẻ p \"Hai\" là con của section (cháu của div) nên không khớp."
    },
    {
      prompt: "Bộ chọn <code>h2 + p</code> chọn phần tử nào?",
      options: [
        "Thẻ p đứng ngay sau h2 và cùng cấp cha",
        "Mọi thẻ p nằm trong h2",
        "Mọi thẻ p đứng sau h2 ở bất kỳ cấp",
        "Cả h2 và p trong trang"
      ],
      answer: 0,
      explain: "<code>+</code> là anh em <strong>liền kề</strong>: chỉ phần tử đầu tiên ngay sau h2, cùng cấp cha."
    },
    {
      prompt: "Bộ chọn <code>h2 ~ p</code> chọn phần tử nào?",
      options: [
        "Mọi thẻ p cùng cấp đứng sau h2",
        "Chỉ thẻ p liền kề ngay sau h2",
        "Mọi thẻ p nằm trong h2",
        "Mọi thẻ p đứng trước h2"
      ],
      answer: 0,
      explain: "<code>~</code> là anh em tổng quát: mọi phần tử cùng cấp phía sau, không chỉ phần tử đầu tiên."
    },
    {
      prompt: "Điểm khác nhau giữa <code>A, B</code> và <code>A B</code> là gì?",
      options: [
        "Dấu phẩy chọn cả A và B; khoảng trắng chỉ chọn B nằm trong A",
        "Dấu phẩy chỉ chọn B nằm trong A; khoảng trắng chọn cả hai",
        "Cả hai hoàn toàn giống nhau",
        "Dấu phẩy chỉ dùng được với thẻ, khoảng trắng chỉ dùng với class"
      ],
      answer: 0,
      explain: "Dấu phẩy là <strong>nhóm</strong> nhiều bộ chọn độc lập; khoảng trắng là quan hệ <strong>hậu duệ</strong>."
    },
    {
      prompt: "Bộ chọn nào chỉ chọn hai mục menu cấp 1 (không chọn “Mục con”)?",
      code: { lang: "html", text: "<ul class=\"menu\">\n  <li>Mục 1</li>\n  <li>Mục 2\n    <ul><li>Mục con</li></ul>\n  </li>\n</ul>" },
      options: [".menu > li", ".menu li", ".menu + li", ".menu ~ li"],
      answer: 0,
      explain: "Mục con nằm trong ul lồng bên trong nên không phải con trực tiếp của .menu — chỉ <code>.menu &gt; li</code> loại được nó. Bộ chọn hậu duệ <code>.menu li</code> sẽ chọn tất cả."
    }
  ]
});
