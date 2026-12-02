/* Chương 7 — Độ ưu tiên (Specificity) */
CHAPTERS.push({
  id: 7,
  title: "Độ ưu tiên",
  tag: "SỨC MẠNH",
  subtitle: "specificity · cascade · !important",
  accent: "#ffd75e",
  intro: "Khi nhiều bộ chọn cùng nhắm vào một phần tử, ai thắng? Chương này giải mã cuộc đấu ngầm của CSS: độ ưu tiên (specificity), thứ tự khai báo và quyền lực đặc biệt của !important.",
  boss: {
    name: "Khổng Lồ Ưu Tiên",
    title: "Chúa Tể Độ Ưu Tiên",
    emoji: "👹"
  },
  sections: [
    {
      h: "Cách tính độ ưu tiên (a, b, c)",
      body: "<p>Khi nhiều rule cùng trỏ vào một phần tử, trình duyệt chọn rule <strong>cụ thể hơn</strong>. Độ ưu tiên tính theo bộ ba:</p><ul><li><strong>a — ID</strong>: mỗi <code>#id</code> cộng 1.</li><li><strong>b — Class, attribute, pseudo-class</strong>: mỗi <code>.class</code>, <code>[attr]</code>, <code>:hover</code> cộng 1.</li><li><strong>c — Element, pseudo-element</strong>: mỗi tên thẻ, <code>::before</code> cộng 1.</li><li><code>*</code> không được tính — bằng (0,0,0).</li></ul><p>So sánh lần lượt a → b → c (giống so sánh số có 3 chữ số), <em>không cộng gộp thành một số duy nhất</em>.</p>",
      codes: [
        { lang: "css", text: "p              /* (0, 0, 1) */\n.note          /* (0, 1, 0) */\na:hover        /* (0, 1, 1) */\n#main p        /* (1, 0, 1) */\n#main .item a  /* (1, 1, 1) */" }
      ]
    },
    {
      h: "Ví dụ so sánh thực chiến",
      body: "<p>Ba rule cùng trỏ tới một thẻ p. Rule có độ ưu tiên cao nhất sẽ thắng:</p><ul><li><code>p</code> → (0,0,1)</li><li><code>p.note</code> → (0,1,1)</li><li><code>#main p</code> → (1,0,1) — thắng vì có ID.</li></ul>",
      codes: [
        { lang: "css", text: "p { color: #98a2ce; }\np.note { color: #4de1ff; }\n#main p { color: #ffd75e; }" }
      ],
      demo: {
        hint: "Chữ hiển thị màu vàng — rule #main p thắng",
        html: "<div id=\"main\">\n  <p class=\"note\">Đoạn văn chịu 3 rule cùng lúc</p>\n</div>",
        css: "p { color: #98a2ce; }\np.note { color: #4de1ff; }\n#main p { color: #ffd75e; font-weight: 700; }",
        height: 140
      }
    },
    {
      h: "Bằng điểm — khai báo sau thắng",
      body: "<p>Nếu hai rule có <strong>cùng độ ưu tiên</strong> và cùng nguồn, rule được khai báo <strong>sau</strong> sẽ thắng (cascade order).</p><p>Đây là lý do thứ tự import CSS quan trọng: file nạp sau có thể ghi đè file nạp trước khi độ ưu tiên ngang nhau.</p>",
      codes: [
        { lang: "css", text: ".one { color: #4de1ff; }\n.two { color: #ffd75e; }   /* cùng (0,1,0), khai báo sau → thắng */" }
      ],
      demo: {
        hint: "Cả hai class cùng cấp — class khai báo sau (two) thắng",
        html: "<p class=\"one two\">Cùng lúc mang class one và two</p>",
        css: ".one { color: #4de1ff; }\n.two { color: #ffd75e; font-weight: 700; }",
        height: 130
      }
    },
    {
      h: "Inline style và !important",
      body: "<p><strong>Inline style</strong> (thuộc tính <code>style=\"...\"</code> trên thẻ) có độ ưu tiên cao hơn mọi bộ chọn thông thường.</p><p><code>!important</code> đặt sau một khai báo sẽ <strong>ép nó thắng</strong> các khai báo thường, bất kể độ ưu tiên. Vì phá vỡ tính dự đoán, chỉ nên dùng khi bất khả kháng (ghi đè thư viện bên thứ ba, tiện ích đặc biệt).</p>",
      codes: [
        { lang: "css", text: "p.note {\n  color: #4de1ff !important;  /* thắng dù #main p cụ thể hơn */\n}\n\n#main p {\n  color: #ffd75e;\n}" }
      ],
      demo: {
        hint: "Rule có !important thắng rule ID",
        html: "<div id=\"main\">\n  <p class=\"note\">!important đang nắm quyền</p>\n</div>",
        css: "p.note {\n  color: #4de1ff !important;\n  font-weight: 700;\n}\n\n#main p {\n  color: #ffd75e;\n}",
        height: 140
      },
      tip: "<strong>Thứ tự tổng quát:</strong> !important → inline style → ID → class/attribute/pseudo-class → thẻ/pseudo-element. Khi bằng mọi thứ còn lại, khai báo sau thắng."
    }
  ],
  sheet: [
    { sel: "Inline style", desc: "Cao hơn mọi bộ chọn thông thường" },
    { sel: "#id", desc: "Cộng vào cột a" },
    { sel: ".class, [attr], :pseudo-class", desc: "Cộng vào cột b" },
    { sel: "thẻ, ::pseudo-element", desc: "Cộng vào cột c" },
    { sel: "*", desc: "Không cộng gì — (0,0,0)" },
    { sel: "!important", desc: "Ép thắng khai báo thường — nên hạn chế" }
  ],
  questions: [
    {
      prompt: "Hai rule cùng trỏ vào một phần tử: <code>.card</code> và <code>#card</code>. Rule nào thắng?",
      options: [
        "#card, vì ID có độ ưu tiên cao hơn class",
        ".card, vì class cụ thể hơn ID",
        "Rule khai báo sau luôn thắng",
        "Cả hai hòa và trình duyệt chọn ngẫu nhiên"
      ],
      answer: 0,
      explain: "ID nằm ở cột a, class ở cột b. So sánh a trước nên <code>#card</code> (1,0,0) thắng <code>.card</code> (0,1,0)."
    },
    {
      prompt: "Độ ưu tiên của bộ chọn <code>ul li</code> là?",
      options: ["(0, 0, 2)", "(0, 2, 0)", "(2, 0, 0)", "(0, 0, 1)"],
      answer: 0,
      explain: "Hai bộ chọn thẻ = hai đơn vị ở cột c → (0,0,2). Không có ID hay class nào."
    },
    {
      prompt: "Độ ưu tiên của <code>a:hover</code> là?",
      options: ["(0, 1, 1)", "(0, 0, 1)", "(1, 0, 0)", "(0, 2, 0)"],
      answer: 0,
      explain: "<code>a</code> là element (cột c = 1), <code>:hover</code> là pseudo-class (cột b = 1) → (0,1,1). Pseudo-class được tính ngang class."
    },
    {
      prompt: "Hai rule có cùng độ ưu tiên, cùng nguồn CSS. Rule nào thắng?",
      options: [
        "Rule được khai báo sau (theo thứ tự cascade)",
        "Rule được khai báo trước",
        "Rule có nhiều thuộc tính hơn",
        "Trình duyệt sẽ báo lỗi"
      ],
      answer: 0,
      explain: "Khi mọi yếu tố khác bằng nhau, khai báo xuất hiện sau trong thứ tự cascade sẽ thắng."
    },
    {
      prompt: "<code>!important</code> có tác dụng gì?",
      options: [
        "Ép khai báo thắng các khai báo thường bất kể độ ưu tiên",
        "Nhân đôi độ ưu tiên của bộ chọn",
        "Chỉ dùng được với bộ chọn ID",
        "Tự động xóa các rule xung đột khác"
      ],
      answer: 0,
      explain: "<code>!important</code> đảo ngược thứ tự ưu tiên cho khai báo đó. Vì dễ gây khó bảo trì, chỉ nên dùng khi thật cần thiết."
    },
    {
      prompt: "Với thẻ p, rule nào thắng: <code>* { color: red; }</code> hay <code>p { color: blue; }</code>?",
      options: [
        "p { color: blue; } vì (0,0,1) > (0,0,0)",
        "* { color: red; } vì chọn nhiều phần tử hơn",
        "Cả hai hòa nhau",
        "Phụ thuộc vào vị trí thẻ trong trang"
      ],
      answer: 0,
      explain: "<code>*</code> có độ ưu tiên (0,0,0), thấp hơn bộ chọn thẻ (0,0,1). Số lượng phần tử được chọn không ảnh hưởng độ ưu tiên."
    }
  ]
});
