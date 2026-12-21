const duneImperiumUprisingGuide = {
  slug: 'dune-imperium-uprising',
  updatedAt: '2026-12-21',
  difficulty: 'Trung bình khá (3.4 / 5) — nâng cấp nhịp chiến trận & chiều sâu tương tác',
  overview: [
    'Dune: Imperium – Uprising là phiên bản độc lập (standalone) kế thừa nền tảng của Dune: Imperium nhưng bổ sung loạt cơ chế bùng nổ hơn: Điệp viên (Spies), Hợp đồng (Contracts), Giun cát (Sandworms — nhân đôi phần thưởng Chiến trận) và chế độ chơi 6 người (3 đấu 3).',
    'Điều kiện thắng cơ bản ở chế độ 2–4 người vẫn là chạm mốc 10 VP (hoặc hết 10 vòng), tuy nhiên nhịp tăng điểm ở Uprising nhanh và kịch tính hơn hẳn nhờ Sandworms. Với 9 lãnh chúa mới (Feyd-Rautha, Muad’Dib, Lady Jessica, Shaddam IV…), việc chấm điểm VP và ghi nhận nhân vật trên HomeBoard giúp nhóm dễ so sánh meta từng ván.',
  ],
  scoringGuide: [
    {
      title: '1. Chiến trận & nhân đôi thưởng bằng Giun cát (Sandworms)',
      detail:
        'Phần thưởng Chiến trận (Conflict) vẫn là nguồn VP chủ lực, nhưng nếu bạn có ít nhất 1 Giun cát tham chiến trong pha Conflict, toàn bộ phần thưởng bạn nhận được (bao gồm cả VP và biểu tượng khớp bài) đều được NHÂN ĐÔI. Một pha thắng Conflict III kèm Sandworm có thể mang về 4 VP chỉ trong một vòng.',
    },
    {
      title: '2. Khớp biểu tượng Chiến trận (Battle Icons)',
      detail:
        'Một điểm mới nổi bật của Uprising: khi bạn thắng các lá bài Conflict có cùng biểu tượng chiến trận (ví dụ 2 biểu tượng giống nhau), bạn lập tức nhận thêm +1 VP. Hãy xếp ngửa các lá Conflict đã thắng cạnh bảng để dễ kiểm tra cặp biểu tượng.',
    },
    {
      title: '3. Ảnh hưởng phe phái & Liên minh (Influence & Alliances)',
      detail:
        'Tương tự bản gốc, chạm bậc 2 ở mỗi trong 4 phe cho +1 VP, và giữ token Liên minh ở bậc 4+ cho thêm +1 VP. Trong Uprising, cơ chế Điệp viên (Spies) giúp bạn lẻn vào các ô phe phái đang bị chặn để tranh Liên minh ở vòng cuối.',
    },
    {
      title: '4. The Spice Must Flow, Endgame Intrigue & Hợp đồng',
      detail:
        'Mua The Spice Must Flow (+1 VP), hoàn thành các lá Endgame Intrigue và tận dụng tiền/tài nguyên từ Hợp đồng (Contracts) để bứt tốc ở vòng 6–8. Ở chế độ 6 người chơi (3v3), hai đội cộng gộp điểm trên thanh điểm chung theo luật đội.',
    },
  ],
  scoringExample: {
    title: 'Ví dụ một cú bứt tốc 12 VP cuối ván Dune: Imperium – Uprising',
    breakdown: [
      'Ảnh hưởng bậc 2 ở 3 phe: +3 VP',
      'Giữ 1 token Liên minh (Fremen): +1 VP',
      'Thắng 1 vòng Conflict II (+1 VP) và 1 vòng Conflict III có Sandworm nhân đôi (+4 VP): +5 VP',
      'Khớp 1 cặp biểu tượng chiến trận (Battle Icons) từ 2 lá Conflict thắng: +1 VP',
      '1 lá The Spice Must Flow + 1 lá Endgame Intrigue: +2 VP',
    ],
    totalNote: 'Tổng điểm cuối ván = 3 + 1 + 5 + 1 + 2 = 12 VP.',
  },
  tieBreaker:
    'Tương tự bản gốc, khi nhiều người bằng tổng VP cuối trận, xét phân xử hòa lần lượt theo: (1) Spice (Hương dược) nhiều nhất → (2) Solari nhiều nhất → (3) Nước (Water) nhiều nhất → (4) Lính còn trong Garrison nhiều nhất.',
  commonMistakes: [
    'Nhân đôi nhầm thưởng nhiều lần khi có 2 Giun cát tham chiến: có 1 hay 2 Giun cát thì phần thưởng Chiến trận cũng chỉ nhân đôi MỘT lần (tuy nhiên mỗi Giun cát vẫn đóng góp +3 sức mạnh chiến đấu).',
    'Quên cộng +1 VP khi ghép đủ 1 cặp Battle Icons giống nhau từ các lá bài Conflict đã thắng (lưu ý: nếu thắng kèm Sandworm, bạn chỉ nhận thêm biểu tượng theo đúng quy định in trên lá Conflict, không tự ý đếm đôi 1 lá thành 1 cặp trừ khi có quy định rõ).',
    'Dùng Giun cát vào trận đấu có biểu tượng Tường chắn (Shield Wall) khi bức tường chưa bị phá bằng bom nguyên tử (Family Atomics).',
    'Bỏ sót phần thưởng từ lá bài Objective (mục tiêu khởi đầu) hoặc năng lực riêng của các lãnh chúa có 2 mặt như Lady Jessica.',
  ],
  beginnerTips: [
    'Đặt Điệp viên (Spies) từ sớm ở những nút giao quan trọng (như khu vực thu Nước hoặc ô phe Fremen) — Điệp viên vừa giúp vượt mặt đối thủ vừa cho rút thêm bài.',
    'Lấy Móc gọi giun (Maker Hooks) sớm nếu bàn chơi mở nhiều Spice; chỉ cần một cú thắng Conflict có Sandworm là bạn đã tạo cách biệt điểm cực lớn.',
    'Đừng bỏ qua các Hợp đồng (Contracts): chúng cấp nguồn Solari nhanh để bạn mua Swordmaster sớm hơn bản gốc 1–2 vòng.',
    'Quan sát xem ai đang giữ 1 Battle Icon giống với lá Conflict của vòng hiện tại để chặn họ ăn combo +1 VP miễn phí.',
  ],
  customFaqs: [
    {
      question: 'Có 2 Giun cát (Sandworms) trong cùng một trận chiến có được nhân 4 phần thưởng không?',
      answer:
        'Không. Dù bạn đưa 1 hay nhiều Giun cát vào trận, phần thưởng Chiến trận chỉ được nhân đôi tối đa một lần. Lợi ích của việc đưa thêm Giun cát là tăng thêm +3 sức mạnh chiến đấu mỗi con.',
    },
    {
      question: 'Cách tính điểm cặp biểu tượng Chiến trận (Battle Icons) trong Uprising hoạt động thế nào?',
      answer:
        'Khi bạn giành được một lá bài Conflict có biểu tượng chiến trận khớp với một lá Conflict (hoặc thẻ Objective) bạn đã sở hữu, bạn nhận ngay +1 VP. Mỗi cặp khớp chỉ tính thưởng một lần.',
    },
    {
      question: 'Dune: Imperium – Uprising chơi 6 người thì tính điểm như thế nào?',
      answer:
        'Ở chế độ 6 người (3 đấu 3), mỗi đội gồm 1 Chỉ huy (Commander) và 2 Đồng minh. Đội nào có tổng điểm đội đạt mốc chiến thắng theo luật 6 người (thường tính trên thanh điểm chung của đội) sẽ thắng chung cuộc.',
    },
    {
      question: 'Điểm khác biệt lớn nhất khi chấm điểm Uprising so với Dune: Imperium bản gốc là gì?',
      answer:
        'Tổng điểm vẫn tính theo VP và luật phân xử hòa giữ nguyên (Spice → Solari → Nước → Garrison), nhưng Uprising có thêm nguồn VP từ Battle Icons và khả năng nhân đôi thưởng Conflict nhờ Sandworms nên ván đấu thường kết thúc ở vòng 7–8 với biên độ điểm cao hơn.',
    },
  ],
}

export default duneImperiumUprisingGuide
