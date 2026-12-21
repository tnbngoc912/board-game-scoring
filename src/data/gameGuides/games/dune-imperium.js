const duneImperiumGuide = {
  slug: 'dune-imperium',
  updatedAt: '2026-12-21',
  difficulty: 'Trung bình khá (3.0 / 5) — kết hợp Deck-building & Worker Placement căng thẳng',
  overview: [
    'Dune: Imperium là cuộc đua giành điểm Chiến thắng (Victory Points — VP) kéo dài tối đa 10 vòng, hoặc kết thúc sớm ngay cuối vòng mà có ít nhất một người chơi chạm mốc 10 VP (sau khi giải quyết xong Chiến trận và các lá bài Mưu đồ cuối trận).',
    'Khác với dòng Euro "salad điểm", mỗi 1 VP trong Dune: Imperium đều cực kỳ quý giá và cạnh tranh gay gắt đến tận vòng cuối. Vì chỉ cần ghi nhận tổng số VP (cột VP) cùng lãnh chúa đã chọn trong 8 lãnh chúa (Paul Atreides, Baron Harkonnen, Duke Leto…), bạn có thể nhập ngay kết quả trên HomeBoard để lưu lịch sử đối đầu theo từng nhân vật.',
  ],
  scoringGuide: [
    {
      title: '1. Điểm từ Chiến trận (Conflict Rewards)',
      detail:
        'Mỗi vòng có 1 lá bài Chiến trận (Conflict) với phần thưởng 1–2 VP cho người thắng (đặc biệt ở giai đoạn Conflict III cuối trận). Giành chiến thắng đúng các vòng Conflict II và III thường chiếm tới 40–50% tổng VP của người vô địch.',
    },
    {
      title: '2. Ảnh hưởng phe phái (Faction Influence & Alliances)',
      detail:
        'Đạt mốc bậc 2 ảnh hưởng ở mỗi trong 4 phe (Emperor, Spacing Guild, Bene Gesserit, Fremen) cho ngay +1 VP cố định (tối đa 4 VP). Người đầu tiên đạt bậc 4 của một phe sẽ giữ token Liên minh (+1 VP), nhưng token này có thể bị đối thủ cướp mất nếu họ vượt lên bậc ảnh hưởng cao hơn bạn.',
    },
    {
      title: '3. Lá bài Mưu đồ (Endgame & Combat Intrigue Cards)',
      detail:
        'Các lá Intrigue màu cam/vàng có chữ Endgame mang lại 1–2 VP ẩn vào cuối ván khi thỏa điều kiện (ví dụ: giữ nhiều Hương dược, có nhiều lá Fremen, hoặc kiểm soát liên minh). Đừng quên lật toàn bộ lá Endgame Intrigue ngay sau vòng cuối trước khi chốt điểm.',
    },
    {
      title: '4. Thẻ The Spice Must Flow & mua VP trực tiếp',
      detail:
        'Mỗi lá bài The Spice Must Flow mua với giá 9 Persuasion mang về ngay +1 VP (lưu ý: lá bài này không có tác dụng gì khi rút lên tay ngoài việc cộng điểm, nên cần cân nhắc thời điểm mua để không làm loãng bộ bài quá sớm).',
    },
  ],
  scoringExample: {
    title: 'Ví dụ cấu trúc 11 VP của người thắng ván Dune: Imperium',
    breakdown: [
      'Điểm ảnh hưởng bậc 2 ở 3 phe (Fremen, Bene Gesserit, Spacing Guild): +3 VP',
      'Token Liên minh (Alliance) phe Fremen (giữ được đến cuối ván): +1 VP',
      'Thắng 2 vòng Conflict II (+1 và +1) và 1 vòng Conflict III (+2): +4 VP',
      'Mua 2 lá The Spice Must Flow ở vòng 7 và vòng 8: +2 VP',
      'Lật 1 lá Endgame Intrigue cuối trận: +1 VP',
    ],
    totalNote: 'Tổng điểm cuối ván = 3 + 1 + 4 + 2 + 1 = 11 VP (kích hoạt kết thúc ván ngay cuối vòng 8).',
  },
  tieBreaker:
    'Nếu nhiều người bằng tổng VP cuối ván, xét phân xử hòa lần lượt theo thứ tự: (1) Nhiều Hương dược (Spice) nhất → (2) Nhiều Solari nhất → (3) Nhiều Nước (Water) nhất → (4) Nhiều lính đóng trong Garrison nhất. Nếu vẫn bằng nhau cả 4 tiêu chí, các người chơi đồng chiến thắng.',
  commonMistakes: [
    'Quên trừ lại 1 VP của chủ cũ khi token Liên minh (Alliance) đổi chủ sang người có bậc ảnh hưởng cao hơn.',
    'Kết thúc ván ngay lập tức giữa vòng khi có người chạm 10 VP — luật quy định phải chơi hết vòng đó, giải quyết xong Conflict và lật toàn bộ Endgame Intrigue rồi mới chốt người thắng (người chạm 10 VP trước vẫn có thể thua ngược 11–10).',
    'Nhầm thứ tự phân xử hòa: Spice đứng đầu tiên, sau đó mới tới Solari, Nước và lính trong Garrison.',
    'Chơi lá Combat Intrigue sau khi đã qua bước Reveal: bạn chỉ được dùng Combat Intrigue trong pha Chiến trận trước khi xác định kết quả.',
  ],
  beginnerTips: [
    'Ưu tiên lấy Đặc vụ thứ 3 (Swordmaster — tốn 8 Solari) trong vòng 3–4 nếu có đường thu Solari tốt; thêm 1 lượt đi mỗi vòng tạo ra lợi thế kinh tế khổng lồ.',
    'Giữ ít nhất 1–2 đơn vị Nước dự trữ để luôn chủ động vào các ô sa mạc thu Spice lớn hoặc ô rút bài quan trọng.',
    'Lọc bớt bài khởi đầu yếu (Trash cards) qua các ô Bene Gesserit giúp bộ bài xoay nhanh và rút được các lá Persuasion cao ở nửa sau trận.',
    'Đừng bung hết quân vào vòng Conflict I thưởng ít; hãy tích quân và Combat Intrigue để đánh úp các vòng Conflict III thưởng 2 VP.',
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
      question: 'Nên theo dõi thống kê lãnh chúa (Leader) trong Dune: Imperium như thế nào?',
      answer:
        'Dune: Imperium có 8 lãnh chúa với phong cách chơi rất khác nhau. Khi lưu trận trên HomeBoard, bạn có thể gắn đúng lãnh chúa cho từng người chơi để xem tỷ lệ thắng thực tế của từng nhân vật trong nhóm.',
    },
  ],
}

export default duneImperiumGuide
