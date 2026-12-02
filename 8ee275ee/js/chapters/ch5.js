/* Chương 5 — Pseudo-class trạng thái & tương tác */
CHAPTERS.push({
  id: 5,
  title: "Trạng thái & tương tác",
  tag: "GIAO CHIẾN",
  subtitle: ":hover · :active · :focus · :checked · :visited",
  accent: "#ff5c8a",
  intro: "Trạng thái là lúc giao chiến thật sự: rê chuột, nhấn giữ, đang gõ phím, ô đã tick, liên kết đã ghé thăm. Nắm vững chúng để giao diện phản hồi sống động và dễ tiếp cận.",
  boss: {
    name: "Ma Nữ Trạng Thái",
    title: "Nữ Hoàng Giao Chiến",
    emoji: "🧛"
  },
  sections: [
    {
      h: "Rê chuột & nhấn giữ — :hover, :active",
      body: "<p><code>:hover</code> kích hoạt khi con trỏ <strong>rê lên</strong> phần tử. <code>:active</code> kích hoạt trong lúc phần tử <strong>đang được nhấn giữ</strong>.</p><p>Thứ tự khai báo nên là <code>:hover</code> trước <code>:active</code> để trạng thái nhấn đè lên trạng thái hover.</p>",
      codes: [
        { lang: "css", text: ".btn:hover {\n  background: #2a2350;\n}\n\n.btn:active {\n  transform: translateY(2px);\n}" }
      ],
      demo: {
        hint: "Rê chuột rồi nhấn giữ nút để thấy hiệu ứng",
        html: "<button class=\"btn\">Rê và nhấn vào tôi</button>",
        css: ".btn {\n  padding: 10px 18px;\n  border-radius: 10px;\n  border: 1px solid #6c5ce7;\n  background: #1a2148;\n  color: #e9ecff;\n  font-size: 14px;\n  cursor: pointer;\n  transition: 0.15s;\n}\n\n.btn:hover {\n  background: #2a2350;\n  transform: translateY(-2px);\n}\n\n.btn:active {\n  transform: translateY(2px);\n}",
        height: 150
      },
      tip: "<strong>Thiết bị cảm ứng:</strong> không có trạng thái hover thật sự — đừng đặt chức năng quan trọng chỉ hiện khi hover."
    },
    {
      h: "Tiêu điểm — :focus, :focus-visible, :focus-within",
      body: "<p><code>:focus</code> kích hoạt khi phần tử <strong>đang được chọn</strong> (ví dụ đang gõ trong ô nhập).</p><ul><li><code>:focus-visible</code> — chỉ khi trình duyệt thấy cần hiển thị (thường là điều hướng bằng bàn phím).</li><li><code>:focus-within</code> — cha kích hoạt khi <em>bất kỳ</em> phần tử con được focus.</li><li>Luôn giữ viền focus rõ ràng — đừng xóa <code>outline</code> mà không thay thế.</li></ul>",
      codes: [
        { lang: "css", text: "input:focus {\n  border-color: #ffd75e;\n  box-shadow: 0 0 0 3px rgba(255, 215, 94, 0.2);\n}\n\n.field:focus-within {\n  border-color: #ffd75e;\n}" }
      ],
      demo: {
        hint: "Bấm vào ô nhập để thấy hiệu ứng focus",
        html: "<div class=\"field\">\n  <input type=\"text\" placeholder=\"Gõ vào đây...\">\n</div>",
        css: ".field {\n  padding: 8px;\n  border: 1px solid #34406e;\n  border-radius: 10px;\n  transition: 0.15s;\n}\n\n.field input {\n  width: 100%;\n  padding: 8px 10px;\n  border-radius: 7px;\n  border: 1px solid #34406e;\n  background: #0e1430;\n  color: #e9ecff;\n  outline: none;\n}\n\ninput:focus {\n  border-color: #ffd75e;\n  box-shadow: 0 0 0 3px rgba(255, 215, 94, 0.2);\n}\n\n.field:focus-within {\n  border-color: #ffd75e;\n}",
        height: 175
      }
    },
    {
      h: "Liên kết — :link, :visited và thứ tự LVHA",
      body: "<p><code>:link</code> chọn liên kết <strong>chưa truy cập</strong>, <code>:visited</code> chọn liên kết <strong>đã từng mở</strong>.</p><p>Khi kết hợp đủ bốn trạng thái, hãy khai báo theo thứ tự <strong>LVHA</strong>: <code>:link</code> → <code>:visited</code> → <code>:hover</code> → <code>:active</code>. Sai thứ tự có thể khiến trạng thái sau đè mất trạng thái trước.</p>",
      codes: [
        { lang: "css", text: "a:link    { color: #4de1ff; }\na:visited { color: #b48cff; }\na:hover   { color: #ffd75e; }\na:active  { color: #ff4d6d; }" }
      ],
      demo: {
        hint: "Liên kết đã mở sẽ đổi sang màu tím (thử bấm rồi quay lại)",
        html: "<a href=\"#muc-1\">Liên kết mẫu</a>\n<p id=\"muc-1\">Vùng đích của liên kết</p>",
        css: "a:link    { color: #4de1ff; }\na:visited { color: #b48cff; }\na:hover   { color: #ffd75e; }\na:active  { color: #ff4d6d; }",
        height: 160
      }
    },
    {
      h: "Trạng thái biểu mẫu — :checked, :disabled, :required...",
      body: "<p>Form có nhiều pseudo-class trạng thái rất hữu ích:</p><ul><li><code>:checked</code> — checkbox/radio đang được chọn.</li><li><code>:disabled</code> / <code>:enabled</code> — bị vô hiệu hóa / đang dùng được.</li><li><code>:required</code> / <code>:optional</code> — bắt buộc / không bắt buộc.</li><li><code>:valid</code> / <code>:invalid</code> — dữ liệu hợp lệ / không hợp lệ.</li><li><code>:placeholder-shown</code> — đang hiển thị placeholder (chưa nhập gì).</li></ul>",
      codes: [
        { lang: "css", text: "input:required  { border-color: #ffd75e; }\ninput:invalid   { border-color: #ff4d6d; }\ninput:disabled  { opacity: 0.4; }\ninput:checked   { accent-color: #3ee08f; }" }
      ],
      demo: {
        hint: "Ô bắt buộc viền vàng; đang trống nên viền đỏ",
        html: "<input type=\"text\" placeholder=\"Bắt buộc\" required>\n<input type=\"text\" value=\"Bị khóa\" disabled>\n<label><input type=\"checkbox\" checked> Đã chọn</label>",
        css: "input[type=\"text\"] {\n  display: block;\n  width: 100%;\n  margin-bottom: 8px;\n  padding: 7px 10px;\n  border-radius: 8px;\n  border: 1px solid #34406e;\n  background: #0e1430;\n  color: #e9ecff;\n}\n\ninput:required { border-color: #ffd75e; }\ninput:invalid  { border-color: #ff4d6d; }\ninput:disabled { opacity: 0.4; }\ninput:checked  { accent-color: #3ee08f; }",
        height: 205
      }
    },
    {
      h: "Theo URL — :target",
      body: "<p><code>:target</code> chọn phần tử có <code>id</code> trùng với <strong>phần hash trên URL</strong> (phần sau dấu #).</p><p>Thường dùng cho tab, accordion, hoặc tô sáng mục được điều hướng tới.</p>",
      codes: [
        { lang: "css", text: "div:target {\n  border-color: #ffd75e;\n  background: #3a2a00;\n}" }
      ],
      demo: {
        hint: "Bấm “Tới khối A” hoặc “Tới khối B” để thấy khối được chọn",
        html: "<a href=\"#khoi-a\">Tới khối A</a>\n<a href=\"#khoi-b\">Tới khối B</a>\n<div id=\"khoi-a\">KHỐI A</div>\n<div id=\"khoi-b\">KHỐI B</div>",
        css: "a {\n  color: #4de1ff;\n  margin-right: 10px;\n}\n\ndiv {\n  margin-top: 8px;\n  padding: 6px 10px;\n  border: 1px dashed #55608f;\n  border-radius: 6px;\n}\n\ndiv:target {\n  border-color: #ffd75e;\n  background: #3a2a00;\n  color: #ffd75e;\n  font-weight: 700;\n}",
        height: 220
      }
    }
  ],
  sheet: [
    { sel: ":hover", desc: "Khi con trỏ rê lên phần tử" },
    { sel: ":active", desc: "Trong lúc đang nhấn giữ" },
    { sel: ":focus", desc: "Khi phần tử đang được chọn (đang gõ)" },
    { sel: ":focus-within", desc: "Cha có phần tử con đang focus" },
    { sel: ":link / :visited", desc: "Liên kết chưa / đã truy cập" },
    { sel: ":checked", desc: "Checkbox hoặc radio đang được chọn" },
    { sel: ":disabled", desc: "Phần tử bị vô hiệu hóa" },
    { sel: ":valid / :invalid", desc: "Dữ liệu hợp lệ / không hợp lệ" },
    { sel: ":target", desc: "Phần tử có id trùng hash trên URL" }
  ],
  questions: [
    {
      prompt: "Bộ chọn <code>button:hover</code> áp dụng khi nào?",
      options: [
        "Khi con trỏ chuột rê lên nút",
        "Khi nút được bấm và giữ",
        "Khi nút được focus bằng Tab",
        "Khi nút bị vô hiệu hóa"
      ],
      answer: 0,
      explain: "<code>:hover</code> là trạng thái rê chuột. Nhấn giữ là <code>:active</code>, focus bàn phím là <code>:focus</code>."
    },
    {
      prompt: "Thứ tự khai báo đúng cho bốn trạng thái liên kết (LVHA) là?",
      options: [
        ":link, :visited, :hover, :active",
        ":hover, :link, :visited, :active",
        ":active, :hover, :visited, :link",
        ":visited, :link, :active, :hover"
      ],
      answer: 0,
      explain: "LVHA: Link → Visited → Hover → Active. Khai báo sai thứ tự có thể làm trạng thái sau ghi đè trạng thái trước."
    },
    {
      prompt: "Bộ chọn <code>input:focus</code> áp dụng khi nào?",
      options: [
        "Khi ô nhập đang được chọn để gõ",
        "Khi ô nhập chứa dữ liệu hợp lệ",
        "Khi ô nhập bị vô hiệu hóa",
        "Khi rê chuột lên ô nhập"
      ],
      answer: 0,
      explain: "<code>:focus</code> là trạng thái phần tử đang nhận tiêu điểm — đang gõ hoặc vừa được chọn."
    },
    {
      prompt: "Bộ chọn <code>input:checked</code> áp dụng cho phần tử nào?",
      options: [
        "Checkbox hoặc radio đang được chọn",
        "Mọi checkbox đã bị vô hiệu hóa",
        "Ô văn bản đang được focus",
        "Phần tử đã được chỉnh sửa nội dung"
      ],
      answer: 0,
      explain: "<code>:checked</code> đúng với checkbox/radio/option đang ở trạng thái được chọn."
    },
    {
      prompt: "Bộ chọn <code>input:disabled</code> áp dụng cho phần tử nào?",
      options: [
        "Ô nhập đã bị vô hiệu hóa, không nhận tương tác",
        "Ô nhập đang được focus",
        "Ô nhập có placeholder",
        "Ô nhập đã nhập đúng dữ liệu"
      ],
      answer: 0,
      explain: "<code>:disabled</code> khớp các phần tử mang thuộc tính disabled — người dùng không thể nhập hay tương tác."
    },
    {
      prompt: "Bộ chọn <code>a:visited</code> áp dụng cho liên kết nào?",
      options: [
        "Liên kết người dùng đã từng truy cập",
        "Liên kết chưa từng được mở",
        "Liên kết đang được rê chuột",
        "Liên kết đang được nhấn giữ"
      ],
      answer: 0,
      explain: "<code>:visited</code> đúng với liên kết đã có trong lịch sử duyệt web; chưa truy cập là <code>:link</code>."
    }
  ]
});
