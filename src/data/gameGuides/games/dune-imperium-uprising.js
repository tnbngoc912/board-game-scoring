const duneImperiumUprisingGuide = {
  slug: 'dune-imperium-uprising',
  updatedAt: '2026-12-22',
  difficulty: 'Trung bình khá (3.4 / 5) — nâng cấp nhịp chiến trận & chiều sâu tương tác',
  overview: [
    'Dune: Imperium – Uprising là phiên bản độc lập (standalone) kế thừa nền tảng của Dune: Imperium nhưng bổ sung loạt cơ chế bùng nổ hơn: Điệp viên (Spies), Hợp đồng (Contracts), Giun cát (Sandworms — nhân đôi phần thưởng Chiến trận) và chế độ chơi 6 người (3 đấu 3).',
    'Điều kiện thắng cơ bản ở chế độ 2–4 người vẫn là chạm mốc 10 VP (hoặc hết 10 vòng), tuy nhiên nhịp tăng điểm ở Uprising nhanh và kịch tính hơn hẳn nhờ Sandworms và Battle Icons. Trên HomeBoard, tựa game hỗ trợ 2–6 người chơi (60–120 phút), dùng cột VP kèm đủ 9 lãnh chúa (Feyd-Rautha Harkonnen, Gurney Halleck, Lady Amber Metulli, Lady Jessica, Lady Margot Fenring, Muad\'Dib, Princess Irulan, Shaddam Corrino IV, Staban Tuek) để lưu lịch sử đối đầu.',
  ],
  scoringGuide: [
    {
      title: '1. Chiến trận & nhân đôi thưởng bằng Giun cát (Sandworms)',
      detail:
        'Phần thưởng Chiến trận (Conflict) vẫn là nguồn VP chủ lực, nhưng nếu bạn có ít nhất 1 Giun cát tham chiến trong pha Conflict, toàn bộ phần thưởng bạn nhận được (tài nguyên, VP, v.v.) đều được NHÂN ĐÔI một lần. Một pha thắng Conflict III kèm Sandworm có thể mang về 4 VP chỉ trong một vòng.',
    },
    {
      title: '2. Khớp biểu tượng Chiến trận (Battle Icons)',
      detail:
        'Một điểm mới nổi bật của Uprising: khi bạn thắng một lá bài Conflict có biểu tượng chiến trận giống với một lá Conflict hoặc thẻ Objective bạn đang giữ, bạn lập tức nhận thêm +1 VP. Hãy xếp ngửa các lá Conflict đã thắng cạnh bảng để dễ kiểm tra cặp biểu tượng.',
    },
    {
      title: '3. Ảnh hưởng phe phái & Liên minh (Influence & Alliances)',
      detail:
        'Tương tự bản gốc, chạm bậc 2 ở mỗi trong 4 phe cho +1 VP cố định, và giữ token Liên minh ở bậc 4+ cho thêm +1 VP (nhưng có thể bị cướp mất nếu đối thủ vượt bậc). Trong Uprising, cơ chế Điệp viên (Spies) giúp bạn lẻn vào các ô phe phái đang bị chặn để tranh Liên minh ở vòng cuối.',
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
    totalNote: 'Tổng điểm cuối ván = 3 + 1 + 5 + 1 + 2 = 12 VP (nhập 12 vào cột VP trên HomeBoard).',
  },
  scoringTable: {
    title: 'Bảng so sánh các nguồn VP chính trong Dune: Imperium – Uprising',
    caption: 'Đánh giá tốc độ bứt tốc, độ an toàn và giai đoạn nên tập trung',
    headers: ['Nguồn VP', 'Mức VP thực tế/ván', 'Có bị mất không?', 'Giai đoạn tối ưu'],
    rows: [
      ['Conflict + Sandworm (×2)', '2–6 VP', 'Không (nhận trực tiếp khi thắng)', 'Vòng 4–8 (canh vòng Conflict không có Shield Wall)'],
      ['Khớp Battle Icons', '1–2 VP', 'Không (thưởng khi đủ cặp)', 'Theo dõi từ vòng 2, chốt khi trùng icon'],
      ['Ảnh hưởng bậc 2 (4 phe)', '2–4 VP', 'Không (cố định khi chạm mốc)', 'Vòng 1–6 (nền điểm an toàn)'],
      ['Token Liên minh (bậc 4+)', '0–2 VP', 'Có (bị cướp nếu đối thủ vượt bậc)', 'Vòng 5–8 (dùng Spies lẻn ô tranh chấp)'],
      ['The Spice Must Flow & Intrigue', '1–3 VP', 'Không (Endgame giữ úp tới cuối)', 'Vòng 6–9 (chốt điểm vượt mốc 10 VP)'],
    ],
  },
  tieBreaker:
    'Tương tự bản gốc, khi nhiều người bằng tổng VP cuối trận, xét phân xử hòa lần lượt theo: (1) Spice (Hương dược) nhiều nhất → (2) Solari nhiều nhất → (3) Nước (Water) nhiều nhất → (4) Lính còn trong Garrison nhiều nhất.',
  callout: {
    type: 'warning',
    title: 'Quy tắc vàng Giun cát: Chỉ nhân đôi MỘT lần và KHÔNG nhân đôi Battle Icon',
    text: 'Dù bạn đưa 1 hay 2 Giun cát (Sandworms) vào cùng một trận Conflict, phần thưởng chiến trận vẫn chỉ được nhân đôi MỘT lần duy nhất (mỗi con Giun vẫn đóng góp +3 sức mạnh). Ngoài ra, bạn chỉ lấy được 1 lá Conflict vật lý nên không thể nhân đôi 1 lá thành 2 biểu tượng Battle Icon giống nhau.',
  },
  caseStudies: [
    {
      title: 'Tình huống 1: Đưa 2 Giun cát vào vòng Conflict III',
      scenario:
        'Vòng 7, người chơi A triển khai 2 Sandworms (+6 sức mạnh) cùng 3 lính vào Conflict III có phần thưởng hạng nhất là 2 VP và thắng tuyệt đối.',
      ruling:
        'Thưởng của A được nhân đôi MỘT lần duy nhất: A nhận 4 VP (không phải 8 VP). Việc đưa con Giun cát thứ 2 chỉ giúp tăng sức mạnh chiến đấu để đảm bảo hạng nhất.',
      takeaway:
        'Chỉ đưa thêm Giun cát thứ 2 khi thật sự cần vượt sức mạnh đối thủ ở vòng Conflict quyết định; nếu đã chắc thắng, hãy giữ nhịp hoặc tiết kiệm Nước.',
    },
    {
      title: 'Tình huống 2: Quên kiểm tra biểu tượng Tường chắn (Shield Wall)',
      scenario:
        'Người chơi B lên kế hoạch gọi Giun cát đánh úp vòng Conflict II nhưng không để ý trên lá bài có in biểu tượng Tường chắn (Shield Wall) vẫn còn nguyên vẹn.',
      ruling:
        'Khi Tường chắn chưa bị phá, người chơi bị cấm triển khai Giun cát vào các trận Conflict có biểu tượng Tường chắn. B chỉ được tham chiến bằng lính thường và sức mạnh bài.',
      takeaway:
        'Luôn kiểm tra biểu tượng góc lá Conflict ngay khi bắt đầu vòng trước khi dồn tài nguyên lấy Nước gọi Giun cát.',
    },
    {
      title: 'Tình huống 3: Dùng Điệp viên (Spy) lẻn vào ô để cướp Liên minh vòng cuối',
      scenario:
        'Vòng 8, ô Fremen đã có Đặc vụ của người chơi C đứng chặn. Người chơi D đang đặt sẵn 1 Điệp viên ở nút giao nối liền với ô đó.',
      ruling:
        'Theo luật Uprising, D có thể rút Điệp viên của mình để phái Đặc vụ vào đúng ô đã bị C chiếm, đẩy ảnh hưởng Fremen lên cao hơn C và cướp ngay token Liên minh (+1 VP, còn C bị trừ 1 VP).',
      takeaway:
        'Trong Uprising, không bao giờ coi thường đối thủ đứng ngay sau bạn nếu họ có Điệp viên cắm sẵn ở các nút giao chiến lược.',
    },
  ],
  commonMistakes: [
    'Nhân đôi nhầm thưởng nhiều lần khi có 2 Giun cát tham chiến: có 1 hay 2 Giun cát thì phần thưởng Chiến trận cũng chỉ nhân đôi MỘT lần.',
    'Tự đếm đôi biểu tượng Battle Icon trên cùng 1 lá bài Conflict khi thắng kèm Sandworm.',
    'Dùng Giun cát vào trận đấu có biểu tượng Tường chắn (Shield Wall) khi bức tường chưa bị phá.',
    'Quên trừ lại 1 VP của chủ cũ khi token Liên minh đổi chủ, hoặc bỏ sót năng lực đặc biệt của các lãnh chúa hai mặt như Lady Jessica.',
  ],
  beginnerTips: [
    'Đặt Điệp viên (Spies) từ sớm ở những nút giao quan trọng (như khu vực thu Nước hoặc ô phe Fremen) — Điệp viên vừa giúp vượt mặt đối thủ vừa cho rút thêm bài.',
    'Lấy Móc gọi giun (Maker Hooks) sớm nếu bàn chơi mở nhiều Spice; chỉ cần một cú thắng Conflict có Sandworm là bạn đã tạo cách biệt điểm cực lớn.',
    'Đừng bỏ qua các Hợp đồng (Contracts): chúng cấp nguồn Solari nhanh để bạn mua Swordmaster sớm hơn bản gốc 1–2 vòng.',
    'Quan sát xem ai đang giữ 1 Battle Icon giống với lá Conflict của vòng hiện tại để chặn họ ăn combo +1 VP miễn phí.',
  ],
  advancedTips: [
    'Tối ưu hóa lá bài 2 mặt của Lady Jessica và khả năng chặn nhịp của Staban Tuek/Feyd-Rautha Harkonnen: nắm rõ thời điểm chuyển mặt Reverend Mother hay dồn bài lọc deck tạo lợi thế cực lớn ở vòng 4–6.',
    'Canh điểm rơi của Spy để ép đối thủ tốn lượt: cắm Spy ở các nút nối với ô Swordmaster hoặc ô thu Nước giúp bạn vừa rút bài miễn phí vừa kiểm soát thế chủ động của cả bàn.',
    'Đừng bung hết quân cho trận Conflict hạng nhất nếu bạn đang nhắm tới phần thưởng hạng nhì có sẵn tài nguyên gọi Giun cát cho vòng Conflict III ngay sau đó.',
    'Trong chế độ 6 người (3v3), luôn giao tiếp sớm giữa Chỉ huy (Commander) và 2 Đồng minh để phân vai rõ: một người giữ thế ảnh hưởng phe phái/liên minh, hai người còn lại dồn lực đánh Conflict và điều phối Spice.',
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
        'Ở chế độ 6 người (3 đấu 3), mỗi đội gồm 1 Chỉ huy (Commander) và 2 Đồng minh. Đội nào có tổng điểm đội đạt mốc chiến thắng theo luật 6 người (tính trên thanh điểm chung của đội) sẽ thắng chung cuộc.',
    },
    {
      question: 'Điểm khác biệt lớn nhất khi chấm điểm Uprising so với Dune: Imperium bản gốc là gì?',
      answer:
        'Tổng điểm vẫn tính theo VP và luật phân xử hòa giữ nguyên (Spice → Solari → Nước → Garrison), nhưng Uprising có thêm nguồn VP từ Battle Icons và khả năng nhân đôi thưởng Conflict nhờ Sandworms nên ván đấu thường kết thúc nhanh hơn ở vòng 7–8.',
    },
    {
      question: 'HomeBoard hỗ trợ chọn những lãnh chúa nào khi lưu trận Dune: Imperium – Uprising?',
      answer:
        'Bạn có thể gắn đủ 9 lãnh chúa chính thức: Feyd-Rautha Harkonnen, Gurney Halleck, Lady Amber Metulli, Lady Jessica, Lady Margot Fenring, Muad\'Dib, Princess Irulan, Shaddam Corrino IV và Staban Tuek.',
    },
  ],
}

export default duneImperiumUprisingGuide
