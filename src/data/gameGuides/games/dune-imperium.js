const duneImperiumGuide = {
  slug: 'dune-imperium',
  updatedAt: '2026-12-22',
  difficulty: 'Trung bình khá (3.0 / 5) — kết hợp Deck-building & Worker Placement căng thẳng',
  overview: [
    'Dune: Imperium là cuộc đua giành điểm Chiến thắng (Victory Points — VP) kéo dài tối đa 10 vòng, hoặc kết thúc sớm ngay cuối vòng mà có ít nhất một người chơi chạm mốc 10 VP (sau khi giải quyết xong Chiến trận và toàn bộ lá bài Mưu đồ cuối trận).',
    'Khác với dòng Euro "salad điểm", mỗi 1 VP trong Dune: Imperium đều cực kỳ quý giá và cạnh tranh gay gắt đến tận vòng cuối. Trên HomeBoard, tựa game dùng cách tính điểm tổng (cột VP) kèm lựa chọn 8 lãnh chúa (Paul Atreides, Earl Memnon Thorvald, Duke Leto Atreides, Helena Richese, Countess Ariana Thorvald, Count Ilban Richese, Baron Vladimir Harkonnen, Glossu “The Beast” Rabban) để bạn lưu lịch sử đối đầu theo từng nhân vật.',
  ],
  scoringGuide: [
    {
      title: '1. Điểm từ Chiến trận (Conflict Rewards)',
      detail:
        'Mỗi vòng có 1 lá bài Chiến trận (Conflict) với phần thưởng 1–2 VP cho người thắng (đặc biệt dày ở giai đoạn Conflict II và Conflict III). Giành chiến thắng đúng các vòng Conflict lớn thường chiếm tới 35–50% tổng VP của người vô địch.',
    },
    {
      title: '2. Ảnh hưởng phe phái (Faction Influence & Alliances)',
      detail:
        'Đạt mốc bậc 2 ảnh hưởng ở mỗi trong 4 phe (Emperor, Spacing Guild, Bene Gesserit, Fremen) cho ngay +1 VP cố định (tối đa 4 VP). Người đầu tiên đạt bậc 4 của một phe sẽ giữ token Liên minh (+1 VP), nhưng token này có thể bị đối thủ cướp mất ngay lập tức nếu họ vượt lên bậc ảnh hưởng cao hơn bạn.',
    },
    {
      title: '3. Lá bài Mưu đồ (Endgame & Combat Intrigue Cards)',
      detail:
        'Các lá Intrigue màu cam/vàng có nhãn Endgame mang lại 1–2 VP ẩn vào cuối ván khi thỏa điều kiện (ví dụ: giữ nhiều Hương dược, có nhiều lá bài Fremen, hoặc kiểm soát nhiều liên minh). Toàn bộ lá Endgame Intrigue phải được giữ úp cho đến khi vòng cuối kết thúc hẳn mới lật ra cộng điểm.',
    },
    {
      title: '4. Thẻ The Spice Must Flow & mua VP trực tiếp',
      detail:
        'Mỗi lá bài The Spice Must Flow mua với giá 9 Persuasion mang về ngay +1 VP. Tuy nhiên, lá bài này không tạo thêm tài nguyên hay sức mạnh gì khi rút lên tay (trừ một số tương tác hẹp), nên mua quá sớm từ vòng 4–5 dễ làm bộ bài bị loãng và hụt nhịp ở nửa sau trận.',
    },
  ],
  scoringExample: {
    title: 'Ví dụ cấu trúc 11 VP của người thắng ván Dune: Imperium (kết thúc vòng 8)',
    breakdown: [
      'Điểm ảnh hưởng bậc 2 ở 3 phe (Fremen, Bene Gesserit, Spacing Guild): +3 VP',
      'Token Liên minh (Alliance) phe Fremen (giữ chắc đến cuối ván): +1 VP',
      'Thắng 2 vòng Conflict II (+1 và +1) và 1 vòng Conflict III (+2): +4 VP',
      'Mua 2 lá The Spice Must Flow ở vòng 7 và vòng 8: +2 VP',
      'Lật 1 lá Endgame Intrigue cuối trận (thỏa điều kiện giữ 2+ lá Fremen): +1 VP',
    ],
    totalNote:
      'Tổng điểm cuối ván = 3 + 1 + 4 + 2 + 1 = 11 VP (vượt mốc 10 VP ngay cuối vòng 8, đồng thời bỏ xa đối thủ đang giữ 9–10 VP trên bảng).',
  },
  scoringTable: {
    title: 'Bảng so sánh 4 nguồn VP chính trong Dune: Imperium',
    caption: 'Đánh giá nhanh tốc độ kiếm điểm, độ an toàn và thời điểm nên tập trung',
    headers: ['Nguồn VP', 'Mức VP thực tế/ván', 'Có bị mất không?', 'Giai đoạn tối ưu'],
    rows: [
      ['Ảnh hưởng bậc 2 (4 phe)', '2–4 VP', 'Không (cố định khi chạm mốc)', 'Vòng 1–6 (nền điểm an toàn)'],
      ['Token Liên minh (bậc 4)', '0–2 VP', 'Có (bị cướp nếu đối thủ vượt bậc)', 'Vòng 5–8 (chốt khi đối thủ hết đường đuổi)'],
      ['Chiến trận (Conflict II & III)', '2–5 VP', 'Không (nhận trực tiếp khi thắng)', 'Vòng 4–9 (tích quân đánh úp vòng 2 VP)'],
      ['The Spice Must Flow', '1–3 VP', 'Không (nhận ngay khi mua)', 'Vòng 6–9 (khi bộ bài đã gọn và đủ Persuasion)'],
      ['Endgame Intrigue', '0–3 VP', 'Không (nhưng phải giữ kín tới cuối)', 'Tích lũy sớm, chốt điều kiện ở vòng cuối'],
    ],
  },
  tieBreaker:
    'Nếu nhiều người bằng tổng VP cuối ván, xét phân xử hòa lần lượt theo thứ tự: (1) Nhiều Hương dược (Spice) nhất → (2) Nhiều Solari nhất → (3) Nhiều Nước (Water) nhất → (4) Nhiều lính đóng trong Garrison nhất. Nếu vẫn bằng nhau cả 4 tiêu chí, các người chơi đồng chiến thắng.',
  callout: {
    type: 'warning',
    title: 'Quy tắc vàng vòng 10 VP: Chạm mốc trước chưa chắc thắng',
    text: 'Ván đấu KHÔNG dừng lại ngay khi có người vừa đẩy token lên ô 10 VP giữa vòng. Cả bàn vẫn phải hoàn thành trọn vẹn lượt đi Đặc vụ, pha Reveal, giải quyết lá Conflict hiện tại và lật toàn bộ thẻ Endgame Intrigue. Nếu hai người cùng vượt 10 VP trong vòng đó, người có tổng VP cao hơn mới là nhà vô địch.',
  },
  caseStudies: [
    {
      title: 'Tình huống 1: Cướp token Liên minh (Alliance) ngay lượt cuối',
      scenario:
        'Người chơi A đang giữ token Liên minh Fremen ở bậc 4 (được +1 VP). Vòng 8, người chơi B đẩy ảnh hưởng Fremen lên bậc 5 vượt qua A.',
      ruling:
        'B lấy ngay token Liên minh Fremen từ tay A: A bị trừ 1 VP trên bảng điểm tổng, còn B được cộng 1 VP. Tuy nhiên, A vẫn giữ nguyên +1 VP cố định từng nhận ở mốc bậc 2 ảnh hưởng.',
      takeaway:
        'Đừng đếm chắc VP Liên minh nếu bạn mới chỉ đứng ở bậc 4 và đối thủ đang đứng ngay bậc 3 với bài Fremen trên tay.',
    },
    {
      title: 'Tình huống 2: Tranh cãi thời điểm chơi lá Combat Intrigue',
      scenario:
        'Sau khi mọi người đã lần lượt Reveal xong và đang đếm tổng sức mạnh Chiến trận (Combat Strength), một người chơi mới lật lá Combat Intrigue +3 sức mạnh để lật kèo.',
      ruling:
        'Theo luật chính thức, mọi lá Combat Intrigue phải được chơi theo thứ tự lượt trong bước Combat (sau khi tất cả đã xong lượt Đặc vụ và Reveal) trước khi chuyển sang bước phân định thắng thua. Nếu bạn đã tuyên bố "Pass" trong vòng Combat thì không được quay lại đánh lá bài đó nữa.',
      takeaway:
        'Luôn đi đủ vòng xác nhận "Có ai chơi Combat Intrigue nữa không?" trước khi công bố kết quả lá Conflict.',
    },
    {
      title: 'Tình huống 3: Phân xử hòa 3 người có cùng 10 VP',
      scenario:
        'Cuối ván, A, B và C cùng chốt 10 VP. A còn 2 Spice + 3 Solari; B còn 2 Spice + 5 Solari; C còn 1 Spice + 10 Solari.',
      ruling:
        'Xét ưu tiên 1 (Spice) trước: C có ít Spice nhất nên bị loại ngay lập tức dù giàu Solari nhất bàn. Chỉ A và B xét tiếp ưu tiên 2 (Solari), và B chiến thắng chung cuộc với 5 Solari so với 3 của A.',
      takeaway:
        'Khi vòng cuối sắp nổ, đôi khi giữ lại 1–2 Spice dự trữ lại quyết định chức vô địch hơn là dồn hết đi đổi tiền lẻ.',
    },
  ],
  commonMistakes: [
    'Quên trừ lại 1 VP của chủ cũ khi token Liên minh (Alliance) đổi chủ sang người có bậc ảnh hưởng cao hơn.',
    'Kết thúc ván ngay lập tức giữa vòng khi có người chạm 10 VP — luật quy định phải chơi hết vòng đó, giải quyết xong Conflict và lật toàn bộ Endgame Intrigue rồi mới chốt người thắng.',
    'Nhầm thứ tự phân xử hòa: Spice đứng đầu tiên, sau đó mới tới Solari, Nước và lính trong Garrison.',
    'Cộng nhầm quân lính đã hy sinh trong khu vực Conflict vào tiêu chí phụ thứ 4 (chỉ lính còn nằm trong Garrison mới được tính).',
  ],
  beginnerTips: [
    'Ưu tiên lấy Đặc vụ thứ 3 (Swordmaster — tốn 8 Solari) trong vòng 3–4 nếu có đường thu Solari tốt; thêm 1 lượt đi mỗi vòng tạo ra lợi thế kinh tế và nhịp kiểm soát ô vượt trội.',
    'Giữ ít nhất 1–2 đơn vị Nước dự trữ để luôn chủ động vào các ô sa mạc thu Spice lớn hoặc ô rút bài quan trọng thay vì bị kẹt ở ô cơ bản.',
    'Lọc bớt bài khởi đầu yếu (Trash cards) qua các ô Bene Gesserit giúp bộ bài xoay nhanh và rút được các lá Persuasion cao ở nửa sau trận.',
    'Đừng bung hết quân vào vòng Conflict I thưởng ít; hãy tích quân và Combat Intrigue để đánh úp các vòng Conflict II–III thưởng 2 VP.',
  ],
  advancedTips: [
    'Đếm bài đối thủ và đọc lượng Persuasion sau mỗi lượt Reveal: nếu đối thủ đang giữ 6–8 Persuasion, hãy cân nhắc mua trước hoặc để mắt tới lá The Spice Must Flow hay bài đắt giá ở hàng Imperium.',
    'Canh điểm rơi của ô Mentat (tốn 2 Solari, thuê thêm 1 Đặc vụ trong đúng 1 vòng): cực kỳ lợi hại ở vòng 7–8 để vừa cướp Alliance vừa giành quyền đi vào ô Conflict quan trọng mà không cần chi tới 8 Solari cho Swordmaster.',
    'Chơi xoay quanh lợi thế lãnh chúa: với Baron Vladimir Harkonnen hay Duke Leto Atreides, hãy tận dụng sớm nhánh ảnh hưởng phe phái để khóa 3–4 VP an toàn trước khi lao vào cuộc đua vũ trang.',
    'Đừng quá ham mua The Spice Must Flow nếu bộ bài của bạn đang có ít khả năng lọc bài hoặc chưa đạt mốc ảnh hưởng bậc 2 ở ít nhất 2 phe — hụt nhịp tài nguyên ở vòng 6 dễ khiến bạn thua ngược ở vòng 8–9.',
  ],
  customFaqs: [
    {
      question: 'Có người chạm 10 VP giữa vòng thì ván Dune: Imperium có dừng ngay không?',
      answer:
        'Không. Khi có người chạm 10 VP, cả bàn vẫn chơi trọn vẹn vòng hiện tại (bao gồm pha Reveal, giải quyết Conflict và lật thẻ Endgame Intrigue), sau đó người có tổng VP cao nhất mới thắng.',
    },
    {
      question: 'Thứ tự phân xử hòa (tie-breaker) chính thức trong Dune: Imperium là gì?',
      answer:
        'Xét lần lượt: tổng lượng Spice (Hương dược) nhiều nhất → Solari nhiều nhất → Nước (Water) nhiều nhất → số lính còn trong Garrison nhiều nhất.',
    },
    {
      question: 'Nếu mất token Liên minh (Alliance) thì có mất điểm ảnh hưởng bậc 2 không?',
      answer:
        'Không. Điểm +1 VP ở mốc bậc 2 là điểm cố định theo bậc ảnh hưởng của riêng bạn; bạn chỉ mất 1 VP của token Liên minh nếu có đối thủ vượt bậc và lấy token đó.',
    },
    {
      question: 'Quân lính đã tham gia vòng Conflict cuối cùng có được tính vào tie-breaker không?',
      answer:
        'Không. Sau khi giải quyết kết quả Conflict, toàn bộ quân lính đã giao chiến ở khu vực Conflict đều bị trả về kho dự trữ chung (Supply), không quay lại Garrison. Tiêu chí thứ 4 chỉ đếm lính còn đứng trong Garrison.',
    },
    {
      question: 'Nên theo dõi thống kê lãnh chúa (Leader) trong Dune: Imperium như thế nào?',
      answer:
        'Dune: Imperium có 8 lãnh chúa với phong cách chơi rất khác nhau. Khi lưu trận trên HomeBoard, bạn có thể gắn đúng lãnh chúa cho từng người chơi để xem tỷ lệ thắng thực tế của từng nhân vật trong nhóm.',
    },
  ],
}

export default duneImperiumGuide
