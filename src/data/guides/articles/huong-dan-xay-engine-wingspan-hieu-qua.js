const article = {
  slug: 'huong-dan-xay-engine-wingspan-hieu-qua',
  title: 'Hướng Dẫn Xây Động Cơ (Engine) Trong Wingspan Hiệu Quả Qua 4 Vòng',
  excerpt:
    'Phân bổ chính xác 26 lượt hành động trong Wingspan qua 4 vòng, bảng so sánh 3 trục động cơ chủ lực (Thảo nguyên, Đầm lầy, Rừng) và cách tính hiệu suất điểm/lượt để dễ cán mốc 90+ điểm.',
  category: 'nhap-mon',
  categoryLabel: 'Mẹo & Chiến thuật',
  publishedAt: '2026-12-17',
  updatedAt: '2026-12-22',
  readingMinutes: 11,
  keywords: [
    'hướng dẫn chơi wingspan',
    'mẹo chơi wingspan',
    'xây engine wingspan',
    'cách tính điểm wingspan',
    'chiến thuật wingspan 4 vòng',
  ],
  tldr: {
    title: 'Tóm tắt tư duy xây engine trong đúng 26 lượt hành động',
    points: [
      'Cả trận bạn chỉ có 26 lượt (8 → 7 → 6 → 5). Mọi quyết định đều nên quy đổi về hiệu suất điểm/lượt (mục tiêu ≥ 3,5 điểm/lượt).',
      'Vòng 1 ưu tiên đặt 2–3 chim giá rẻ (chỉ tốn 1 thức ăn) có năng lực màu nâu vào Rừng hoặc Thảo nguyên để mở khóa nấc tài nguyên.',
      'Từ vòng 2–3, dồn lực vào 1 trục động cơ rõ ràng (Trứng ở Thảo nguyên, Nhét bài ở Đầm lầy, hoặc Chim lớn + Thẻ Thưởng) thay vì rải đều 3 hàng.',
      'Vòng 4 chỉ còn 5 lượt: ngừng đặt chim mới nếu tốn 2 lượt chuẩn bị mà tổng điểm mang về thấp hơn 1 lượt kích hoạt hàng động cơ sẵn có.',
    ],
  },
  intro: [
    'Wingspan tạo cảm giác thư giãn với hình minh họa loài chim tuyệt đẹp, nhưng bên dưới lớp vỏ nhẹ nhàng ấy là một bài toán tối ưu số lượt cực kỳ chặt chẽ. Mỗi người chơi chỉ được thực hiện đúng 26 lượt hành động trong cả ván đấu: vòng 1 có 8 lượt, vòng 2 có 7 lượt, vòng 3 có 6 lượt và vòng 4 chỉ còn vỏn vẹn 5 lượt.',
    'Vì tổng số lượt là cố định, sự khác biệt giữa một ván 60 điểm và một ván 95+ điểm không nằm ở may mắn bốc được chim 9 điểm, mà nằm ở cách bạn biến 8 lượt đầu thành một "động cơ" (engine) tự sinh tài nguyên và điểm số ở nửa sau trận đấu.',
  ],
  sections: [
    {
      id: 'bang-phan-bo-4-vong-va-3-truc-engine',
      heading: 'Bảng so sánh 3 trục động cơ chủ lực và nhịp 4 vòng',
      paragraphs: [
        'Tùy theo những lá chim mở màn ở tay khởi đầu, bạn nên xác định sớm hướng phát triển chính thay vì cố làm tốt cả 3 môi trường cùng lúc.',
      ],
      table: {
        caption: 'So sánh 3 trục động cơ (engine) phổ biến nhất trong Wingspan bản gốc',
        headers: ['Trục động cơ', 'Hàng ưu tiên', 'Nguồn điểm chính', 'Điểm kỳ vọng / lượt vòng 4', 'Điểm yếu cần lưu ý'],
        rows: [
          ['Egg Engine (Đẻ trứng)', 'Thảo nguyên (hàng giữa)', 'Trứng + Thức ăn phụ + Chim điểm vừa', '4–6 điểm / lượt', 'Trần giới hạn chỗ chứa trứng trên bài'],
          ['Tucking Engine (Nhét bài)', 'Đầm lầy (hàng dưới)', 'Bài Nhét (Tuck) + Rút lọc bài tốt', '4–7 điểm / lượt', 'Phụ thuộc rút đúng cặp chim rút/nhét'],
          ['Big Bird & Bonus', 'Rừng (trên) + Đầm lầy (dưới)', 'Chim 6–9 điểm + Thẻ Thưởng + Mục tiêu vòng', '3,5–5 điểm / lượt', 'Tốn nhiều lượt gom thức ăn nếu thiếu chim Rừng'],
        ],
      },
      callout: {
        type: 'info',
        title: 'Mốc tham chiếu điểm theo trình độ',
        text: 'Trong bàn Wingspan bản gốc 2–4 người, đạt 60–70 điểm là mức làm quen; 75–85 điểm là chơi tốt; và vượt mốc 90–105 điểm thường đồng nghĩa với việc động cơ của bạn tạo ra trung bình gần 4 điểm trên mỗi lượt hành động trong cả trận.',
      },
    },
    {
      id: 'vong-1-dat-nen-mong-thuc-an-va-trung',
      heading: 'Vòng 1 (8 lượt): Ưu tiên chim giá rẻ sinh tài nguyên ở Rừng và Thảo nguyên',
      paragraphs: [
        'Sai lầm kinh điển nhất của người mới ở vòng 1 là cố giữ những lá chim 7–9 điểm đòi hỏi 3 thức ăn khác loại (như vừa chuột, vừa cá, vừa hạt). Hậu quả là bạn mất tới 3–4 lượt đầu chỉ để lục khay chim kiếm thức ăn, trong khi đối thủ đã đặt xong 3 con chim nhỏ và đang chạy nấc hành động gấp đôi.',
        'Trong bước chọn bài khởi đầu (tổng cộng giữ lại 5 đơn vị giữa chim và thức ăn), tỷ lệ an toàn và hiệu quả nhất thường là 2 chim + 3 thức ăn hoặc 3 chim + 2 thức ăn — miễn sao trong đó có ít nhất 1 lá chim đặt được ngay ở lượt 1 chỉ với 1 thức ăn.',
      ],
      bullets: [
        'Ưu tiên số 1 ở Rừng: Chim có năng lực màu nâu (When Activated) cho thêm thức ăn hoặc rút bài khi lấy thức ăn — giúp bạn không bao giờ bị "đói tài nguyên" ở vòng 2.',
        'Ưu tiên số 2 ở Thảo nguyên: Chim đẻ thêm trứng, tích trữ thức ăn (cache) hoặc cho thức ăn từ nguồn chung để sớm mở khóa ô đẻ 2 trứng.',
        'Mục tiêu kết thúc vòng 1: Đặt được tối thiểu 2–3 con chim xuống bảng. Đừng quá ám ảnh việc tranh hạng nhất Mục Tiêu Vòng 1 (tối đa chỉ 4 điểm), nhưng cố gắng có ít nhất 1 đơn vị để không nhận 0 điểm trắng.',
      ],
      callout: {
        type: 'warning',
        title: 'Bẫy phổ biến: Quên chi phí trứng khi đặt chim cột 2 trở đi',
        text: 'Từ cột 2–3 mỗi môi trường, ngoài thức ăn bạn còn phải trả 1 trứng (và cột 4–5 là 2 trứng) để đặt chim mới. Nếu vòng 1 không có chim ở Thảo nguyên hoặc chim có năng lực đẻ trứng phụ, bạn sẽ mất nguyên 1 lượt chỉ để đẻ 1 quả trứng rất lãng phí.',
      },
    },
    {
      id: 'vong-2-va-3-dinh-hinh-huong-an-diem',
      heading: 'Vòng 2 & 3 (13 lượt): Tập trung nâng cấp 1 hàng chủ lực',
      paragraphs: [
        'Đây là giai đoạn dài nhất và quyết định toàn bộ hình dáng bảng điểm cuối trận. Thay vì rải chim lác đác mỗi hàng 2 con (khiến không hàng nào mạnh thực sự), hãy nhìn những lá chim rút được để dồn lực vào 1 trục chính:',
        'Với Động cơ Thảo nguyên (Egg Engine): Lấp đầy 3–4 chim ở hàng giữa, ưu tiên các chim có sức chứa trứng cao (4–6 ổ) và năng lực màu nâu cho thêm trứng hoặc thức ăn (như chim cho hạt/quả mọng). Khi chuỗi này hoàn chỉnh, mỗi lượt kích hoạt ở vòng 3–4 mang lại 4–5 điểm thẳng vào bảng tổng kết mà không cần chuẩn bị thêm gì.',
        'Với Động cơ Đầm lầy (Tucking Engine): Kết hợp 1–2 chim rút bài số lượng lớn với các chim nhét bài (tuck 1–2 lá từ tay hoặc từ chồng bài). Mỗi lá bài nhét xuống dưới đều trị giá 1 điểm chắc chắn. Nếu hoàn thiện combo này từ giữa vòng 2, riêng cột Bài Nhét cuối trận có thể đóng góp 15–25 điểm.',
        'Với Động cơ Chim lớn & Thẻ Thưởng: Nếu bạn không bốc được chim chuỗi đẹp nhưng lại có cặp Thẻ Thưởng (Bonus Cards) tương thích nhau, hãy dùng Rừng và Đầm lầy làm công cụ cung ứng để liên tục đặt các lá chim 6–9 điểm khớp điều kiện Thẻ Thưởng (+6 đến +10 điểm mỗi thẻ).',
      ],
      callout: {
        type: 'tip',
        title: 'Luôn để ý "chim cầu nối" giữa các môi trường',
        text: 'Những lá chim có năng lực lấy thức ăn ở Thảo nguyên, đẻ trứng ở Rừng/Đầm lầy, hoặc rút bài ở Thảo nguyên là "vàng ròng" trong Wingspan. Chúng giúp bạn gom 2–3 loại việc trong cùng 1 lượt kích hoạt thay vì phải nhảy qua nhảy lại giữa 3 hàng.',
      },
    },
    {
      id: 'vong-4-chot-diem-tung-luot',
      heading: 'Vòng 4 (5 lượt cuối): Quy đổi mọi hành động ra điểm/lượt',
      paragraphs: [
        'Khi bước vào vòng 4, bạn chỉ còn đúng 5 khối hành động. Mọi năng lực tích lũy dài hạn (như rút bài để chờ bốc chim đẹp) gần như đã hết giá trị nếu không chuyển hóa ngay thành điểm trực tiếp.',
        'Trước mỗi lượt ở vòng 4, hãy dừng lại 5 giây để làm một phép nhẩm so sánh cực kỳ đơn giản:',
      ],
      bullets: [
        'Trường hợp A — Đặt chim mới: Giả sử bạn muốn đặt 1 lá chim 5 điểm nhưng phải mất 1 lượt lấy thức ăn + 1 lượt đặt chim (chưa kể tốn 1–2 quả trứng có giá trị 1–2 điểm âm). Tổng hiệu suất chỉ là (5 - 2) / 2 = 1,5 điểm/lượt — RẤT THẤP.',
        'Trường hợp B — Kích hoạt hàng động cơ: Bạn bấm hàng Thảo nguyên đẻ 3 trứng + 1 thức ăn cache + 1 bài nhét = 5 điểm chắc chắn chỉ trong ĐÚNG 1 lượt.',
        'Ngoại lệ duy nhất để đặt chim ở vòng 4: Lá chim đó phải vừa cho điểm gốc tốt, vừa giúp bạn nhảy hạng Mục Tiêu Vòng 4 (+3 đến +4 điểm) hoặc hoàn thành nấc Thẻ Thưởng (+4 đến +7 điểm) trong cùng nước đi.',
      ],
      callout: {
        type: 'info',
        title: 'Case study thực tế: Một pha quyết định đúng ở 2 lượt cuối',
        text: 'Vòng 4 còn 2 lượt cuối, Hà có 1 lá chim 6 điểm cần 2 thức ăn (đang thiếu 1 thức ăn) và tốn 2 trứng để đặt ở cột 4. Thay vì mất 2 lượt đi lấy thức ăn rồi đặt chim (chỉ lời ròng 6 - 2 = 4 điểm sau 2 lượt), Hà chọn kích hoạt Thảo nguyên cả 2 lượt liên tiếp để đẻ 3 trứng + kích 1 cache/lượt, thu về đúng 8 điểm ròng — hơn gấp đôi phương án đặt chim mới.',
      },
    },
    {
      id: 'kiem-soat-6-cot-diem-cuoi-van',
      heading: 'Tối ưu cân bằng cả 6 cột điểm và lưu ý tie-breaker',
      paragraphs: [
        'Một ván Wingspan 90+ điểm hiếm khi đến từ một cột duy nhất quá cao mà thường đến từ việc không có cột nào bị bỏ trắng. Hãy nhớ kiểm tra cả 6 cột: Chim, Thẻ Thưởng, Mục Tiêu Vòng, Trứng, Token Trên Bài (cached food) và Bài Nhét (tucked cards).',
        'Đặc biệt đừng quên chi tiết tie-breaker quan trọng ở cuối ván: thức ăn đã đặt trên bài chim (cached food) được tính 1 điểm/token trong cột Token Trên Bài, còn thức ăn dư trong kho cá nhân không cộng điểm nhưng lại dùng để phân xử hòa nếu hai người bằng tổng điểm.',
        'Sau mỗi buổi chơi, hãy nhập đủ 6 cột điểm vào bảng tính điểm Wingspan trên HomeBoard và lưu ảnh lại. Chỉ sau 2–3 ván nhìn lại bảng tổng kết, bạn sẽ thấy ngay mình đang hụt điểm ở khâu nào (thường là Thẻ Thưởng hoặc Mục Tiêu Vòng) để tinh chỉnh ngay ở ván kế tiếp.',
      ],
    },
  ],
  relatedGameSlugs: ['wingspan', 'terraforming-mars', 'lost-ruins-of-arnak'],
  faqs: [
    {
      question: 'Trong Wingspan, có nên hy sinh bài chim để giữ thêm thức ăn lúc đầu trận không?',
      answer:
        'Có. Tổng bài chim và thức ăn giữ lại ở đầu trận là 5. Thông thường giữ 2 lá chim tốt (ít nhất 1 lá giá rẻ đặt được ngay lượt đầu) + 3 thức ăn, hoặc 3 chim + 2 thức ăn là tỷ lệ tối ưu nhất cho vòng 1.',
    },
    {
      question: 'Nên tập trung tranh hạng nhất Mục Tiêu Vòng 1 hay bỏ qua để xây động cơ?',
      answer:
        'Mục Tiêu Vòng 1 chỉ thưởng tối đa 4 điểm cho hạng nhất, vì vậy không nên phá vỡ nhịp xây động cơ chỉ để tranh hạng nhất vòng 1. Tuy nhiên hãy cố đạt tối thiểu 1 đơn vị để vẫn có điểm thay vì nhận 0 điểm trắng.',
    },
    {
      question: 'Tại sao cuối ván Wingspan người chơi hay liên tục chọn hành động đẻ trứng?',
      answer:
        'Vì ở vòng 4 khi hàng Thảo nguyên đã có 3–4 chim, một lượt đẻ trứng có thể tạo ra 3–4 quả trứng (cộng thêm năng lực nâu) tương đương 4–5 điểm trực tiếp mà không tốn tài nguyên hay lượt chuẩn bị.',
    },
    {
      question: 'Bao nhiêu điểm trong một ván Wingspan được xem là chơi giỏi?',
      answer:
        'Với bản gốc (không kèm bản mở rộng), 75–85 điểm là mức chơi tốt và cân bằng; đạt từ 90 điểm trở lên thường đồng nghĩa bạn đã xây dựng thành công một chuỗi động cơ hiệu quả và tối ưu tốt cả 5 lượt cuối.',
    },
    {
      question: 'Thức ăn đặt trên bài chim (cached food) và thức ăn thừa trong kho tính điểm khác nhau thế nào?',
      answer:
        'Mỗi token thức ăn đã tích trữ trên lá bài chim (cached food) mang lại +1 điểm trực tiếp ở cột Token Trên Bài. Trong khi đó, thức ăn dư nằm trong kho cá nhân không cộng điểm nào nhưng là tiêu chí duy nhất để phân xử hòa (tie-breaker) khi hai người bằng tổng điểm.',
    },
  ],
}

export default article
