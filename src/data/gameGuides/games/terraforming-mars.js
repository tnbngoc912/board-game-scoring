const terraformingMarsGuide = {
  slug: 'terraforming-mars',
  updatedAt: '2026-12-21',
  difficulty: 'Trung bình khá (3.3 / 5) — giàu chiều sâu xây dựng động cơ (engine building)',
  overview: [
    'Terraforming Mars kết thúc vào cuối thế hệ (Generation) mà cả 3 chỉ số toàn cầu của Sao Hỏa đều đạt tối đa: Nhiệt độ đạt +8°C, Oxy đạt 14% và đủ 9 mảnh Đại dương đã được đặt lên bản đồ. Sau giai đoạn sản xuất cuối cùng, mọi người có thêm một lượt chuyển đổi thực vật (8 Plants → 1 Cây xanh) theo thứ tự lượt chơi trước khi tổng kết điểm.',
    'Điểm cuối ván gồm 7 hạng mục tách biệt, đúng với 7 cột điểm được cấu hình sẵn trên HomeBoard. Việc nhập tách bạch từng cột giúp cả bàn kiểm tra lại cực nhanh, nhất là các hạng mục dễ sót như Cây xanh, Thành phố và tài nguyên trên thẻ.',
  ],
  scoringGuide: [
    {
      title: '1. Hiệu suất cải tạo (Terraform Rating — TR)',
      detail:
        'Lấy trực tiếp chỉ số TR hiện tại của bạn trên thanh viền bản đồ (bắt đầu từ 20 ở ván tiêu chuẩn). Mỗi lần bạn góp phần tăng Nhiệt độ, Oxy hoặc đặt Đại dương trong trận, TR đều tăng lên và vừa sinh tiền mỗi thế hệ vừa là điểm gốc cuối ván.',
    },
    {
      title: '2. Cột mốc (Milestones)',
      detail:
        'Tối đa chỉ có 3 trong 5 Cột mốc được cả bàn nhận trong suốt ván đấu (trả 8 M€ khi đạt điều kiện). Mỗi Cột mốc bạn sở hữu mang về +5 điểm (tối đa +15 điểm nếu ôm trọn cả 3).',
    },
    {
      title: '3. Giải thưởng (Awards)',
      detail:
        'Cả bàn có thể tài trợ tối đa 3 Giải thưởng. Cuối ván, ai dẫn đầu hạng mục được tài trợ nhận +5 điểm, hạng nhì nhận +2 điểm (lưu ý: ở ván 2 người chơi, chỉ trao +5 điểm cho hạng nhất, không có thưởng hạng nhì).',
    },
    {
      title: '4. Cây xanh (Greeneries)',
      detail:
        'Mỗi mảnh Cây xanh thuộc sở hữu của bạn trên bản đồ Sao Hỏa mang về +1 điểm, bất kể vị trí đặt ở đâu.',
    },
    {
      title: '5. Thành phố (Cities)',
      detail:
        'Mỗi mảnh Thành phố của bạn nhận +1 điểm cho MỖI mảnh Cây xanh nằm sát cạnh (tiếp giáp trực tiếp), bất kể mảnh Cây xanh đó là của bạn hay của đối thủ! Một thành phố bao quanh bởi 4–6 cây xanh có thể đem về 4–6 điểm riêng biệt.',
    },
    {
      title: '6. Thẻ tài nguyên (VP từ tài nguyên trên thẻ)',
      detail:
        'Nhiều thẻ xanh tích lũy Động vật (Animals), Vi sinh vật (Microbes) hoặc Tàu chiến (Fighters) quy đổi ra VP (ví dụ: 1 VP mỗi Động vật, hoặc 1 VP mỗi 2 Vi sinh vật). Đếm riêng mục này để tránh cộng nhầm với điểm in tĩnh.',
    },
    {
      title: '7. Thẻ điểm (VP tĩnh & VP điều kiện trên thẻ)',
      detail:
        'Cộng toàn bộ biểu tượng hành tinh vàng (VP) in ở góc dưới bên phải của các thẻ xanh, thẻ lục và thẻ sự kiện (Event — thẻ đỏ) đã chơi, kể cả các thẻ trừ điểm (-1 hoặc -2 VP) và thẻ tính theo số lượng biểu tượng (như Jovian tags).',
    },
  ],
  scoringExample: {
    title: 'Ví dụ tổng kết điểm cuối ván Terraforming Mars',
    breakdown: [
      'Hiệu suất cải tạo (TR): 38 điểm',
      'Cột mốc (1 mốc Gardener): 5 điểm',
      'Giải thưởng (nhất Thermalist + nhì Banker): 5 + 2 = 7 điểm',
      'Cây xanh (6 mảnh trên bản đồ): 6 điểm',
      'Thành phố (2 thành phố tiếp giáp tổng cộng 7 cây xanh): 7 điểm',
      'Thẻ tài nguyên (Pets 4 thú + Tardigrades 6 vi sinh vật = 4 + 1): 5 điểm',
      'Thẻ điểm (tổng VP trên thẻ xanh/lục/đỏ, đã trừ -1 từ Nuclear Zone): 14 điểm',
    ],
    totalNote: 'Tổng điểm cuối ván = 38 + 5 + 7 + 6 + 7 + 5 + 14 = 82 điểm.',
  },
  tieBreaker:
    'Nếu hai hoặc nhiều người bằng tổng điểm, người còn nhiều tiền MegaCredits (M€) nhất ở cuối ván (sau giai đoạn sản xuất cuối cùng) sẽ giành chiến thắng. Nếu vẫn bằng nhau, đồng chiến thắng.',
  commonMistakes: [
    'Quên đếm thẻ Sự kiện (Event — viền đỏ) nằm úp xuống ở cuối trận: các thẻ này vẫn có điểm dương hoặc điểm âm (ví dụ -1 VP, -2 VP) và phải lật lên cộng đầy đủ.',
    'Chỉ đếm Cây xanh của mình quanh Thành phố: luật cho phép Thành phố ăn điểm từ Cây xanh của BẤT KỲ người chơi nào nằm kề cạnh.',
    'Quên đổi nốt 8 Plants thành Cây xanh ở pha chuyển đổi cuối trận sau khi đã thực hiện bước sản xuất cuối cùng.',
    'Trao thưởng hạng nhì (+2 điểm) cho Giải thưởng (Awards) khi chơi bàn 2 người — luật chuẩn quy định bàn 2 người chỉ có thưởng hạng nhất (+5 điểm).',
  ],
  beginnerTips: [
    'Đừng mua quá nhiều thẻ ở pha nghiên cứu mỗi thế hệ: mỗi thẻ tốn 3 M€ kể cả khi chưa chơi, giữ tay gọn 2–4 thẻ khả thi sẽ giúp kinh tế chạy nhanh hơn nhiều.',
    'Cột mốc (Milestones) chỉ tốn 8 M€ cho 5 VP — đây là tỷ lệ quy đổi rẻ nhất game. Hãy canh điều kiện ngay từ thế hệ 3–5 để giành ít nhất 1 mốc.',
    'Nếu nhóm bạn đang đẩy tốc độ cải tạo nhanh (kết thúc ở thế hệ 8–9), tập trung vào TR, Cây xanh và Cột mốc thay vì đầu tư những động cơ chậm sinh lời ở thế hệ 11–12.',
    'Đặt Thành phố ở vị trí kẹp giữa các cụm Cây xanh sẵn có của đối thủ là cách kiếm 3–4 VP rất tiết kiệm.',
  ],
  customFaqs: [
    {
      question: 'Thành phố trong Terraforming Mars có ăn điểm từ Cây xanh của đối thủ không?',
      answer:
        'Có. Mỗi Thành phố của bạn nhận 1 điểm cho mỗi mảnh Cây xanh tiếp giáp trực tiếp với nó, không phân biệt mảnh Cây xanh đó thuộc về người chơi nào.',
    },
    {
      question: 'Khi nào kết thúc ván Terraforming Mars và có được sản xuất thêm lần cuối không?',
      answer:
        'Khi cả Nhiệt độ (+8°C), Oxy (14%) và 9 Đại dương đều hoàn tất, mọi người chơi hết thế hệ đó, thực hiện pha sản xuất cuối cùng (để lấy thêm Thực vật và Tiền), rồi chuyển đổi Thực vật thành Cây xanh trước khi tính điểm.',
    },
    {
      question: 'Trong ván 2 người, Giải thưởng (Awards) có tính điểm hạng nhì không?',
      answer:
        'Không. Ở chế độ 2 người chơi, mỗi Giải thưởng chỉ trao 5 điểm cho người đứng đầu (hoặc cả hai nếu hòa hạng nhất) và không trao 2 điểm cho hạng nhì.',
    },
    {
      question: 'Thẻ đỏ (Event) đã úp xuống có được cộng hoặc trừ điểm cuối trận không?',
      answer:
        'Có. Dù các tag trên thẻ đỏ không còn hiệu lực sau khi chơi, biểu tượng VP dương hoặc âm trên thẻ đỏ vẫn bắt buộc phải lật lên tính vào cột Thẻ điểm cuối ván.',
    },
  ],
}

export default terraformingMarsGuide
