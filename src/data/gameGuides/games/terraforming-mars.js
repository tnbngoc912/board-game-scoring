const terraformingMarsGuide = {
  slug: 'terraforming-mars',
  updatedAt: '2026-12-22',
  difficulty: 'Trung bình khá (3.3 / 5) — giàu chiều sâu xây dựng động cơ (engine building)',
  overview: [
    'Terraforming Mars là tựa game cải tạo hành tinh kinh điển dành cho 1–5 người chơi (thời lượng khoảng 120 phút). Ván đấu kết thúc vào cuối thế hệ (Generation) mà cả 3 chỉ số toàn cầu của Sao Hỏa đều đạt tối đa: Nhiệt độ đạt +8°C, Oxy đạt 14% và đủ 9 mảnh Đại dương đã được đặt lên bản đồ. Sau giai đoạn sản xuất cuối cùng, mọi người có thêm một lượt chuyển đổi thực vật (8 Plants → 1 Cây xanh) theo thứ tự lượt chơi trước khi tổng kết điểm.',
    'Điểm cuối ván gồm 7 hạng mục tách biệt, đúng với 7 cột điểm được cấu hình sẵn trên HomeBoard: Hiệu suất cải tạo, Giải thưởng, Cột mốc, Cây xanh, Thành phố, Thẻ tài nguyên và Thẻ điểm. Việc nhập tách bạch từng cột giúp cả bàn kiểm tra lại cực nhanh, nhất là các hạng mục dễ sót như thẻ Event (đỏ) úp mặt, Thành phố tiếp giáp Cây xanh của đối thủ và tài nguyên trên thẻ xanh.',
  ],
  scoringGuide: [
    {
      title: '1. Hiệu suất cải tạo (Hiệu suất cải tạo — TR)',
      detail:
        'Lấy trực tiếp chỉ số TR hiện tại của bạn trên thanh viền bản đồ (bắt đầu từ 20 ở ván tiêu chuẩn). Mỗi lần bạn góp phần tăng Nhiệt độ, Oxy hoặc đặt Đại dương trong trận, TR đều tăng lên — vừa sinh tiền M€ mỗi thế hệ vừa đóng vai trò là nền điểm gốc lớn nhất cuối ván.',
    },
    {
      title: '2. Giải thưởng (Giải thưởng — Awards)',
      detail:
        'Cả bàn có thể tài trợ tối đa 3 Giải thưởng (chi phí tài trợ tăng dần). Cuối ván, ai dẫn đầu hạng mục được tài trợ nhận +5 điểm, hạng nhì nhận +2 điểm. Lưu ý quan trọng: ở ván 2 người chơi, chỉ trao +5 điểm cho hạng nhất và không có thưởng hạng nhì.',
    },
    {
      title: '3. Cột mốc (Cột mốc — Milestones)',
      detail:
        'Tối đa chỉ có 3 trong 5 Cột mốc được cả bàn nhận trong suốt ván đấu (trả 8 M€ khi đạt điều kiện). Mỗi Cột mốc bạn sở hữu mang về +5 điểm (tối đa +15 điểm nếu ôm trọn cả 3). Đây là tỷ lệ quy đổi tiền sang VP rẻ nhất toàn bộ game.',
    },
    {
      title: '4. Cây xanh (Cây xanh — Greeneries)',
      detail:
        'Mỗi mảnh Cây xanh thuộc sở hữu của bạn trên bản đồ Sao Hỏa mang về +1 điểm, bất kể vị trí đặt ở đâu (kể cả ở lượt chuyển đổi thực vật cuối trận sau khi sản xuất xong).',
    },
    {
      title: '5. Thành phố (Thành phố — Cities)',
      detail:
        'Mỗi mảnh Thành phố của bạn nhận +1 điểm cho MỖI mảnh Cây xanh nằm sát cạnh (tiếp giáp trực tiếp), bất kể mảnh Cây xanh đó là của bạn hay của đối thủ! Một thành phố bao quanh bởi 4–6 cây xanh có thể đem về 4–6 điểm riêng biệt.',
    },
    {
      title: '6. Thẻ tài nguyên (Thẻ tài nguyên — VP trên thẻ)',
      detail:
        'Nhiều thẻ xanh tích lũy Động vật (Animals), Vi sinh vật (Microbes) hoặc Tàu chiến (Fighters) quy đổi ra VP (ví dụ: 1 VP mỗi Động vật, hoặc 1 VP mỗi 2 Vi sinh vật). Đếm riêng mục này để tránh cộng nhầm hoặc quên với điểm in tĩnh.',
    },
    {
      title: '7. Thẻ điểm (Thẻ điểm — VP tĩnh & VP điều kiện)',
      detail:
        'Cộng toàn bộ biểu tượng hành tinh vàng (VP) in ở góc dưới bên phải của các thẻ xanh, thẻ lục và thẻ sự kiện (Event — thẻ đỏ) đã chơi, kể cả các thẻ trừ điểm (-1 hoặc -2 VP) và thẻ tính theo số lượng biểu tượng (như Jovian tags).',
    },
  ],
  scoringExample: {
    title: 'Ví dụ tổng kết điểm cuối ván Terraforming Mars',
    breakdown: [
      'Hiệu suất cải tạo (TR): 38 điểm',
      'Giải thưởng (nhất Thermalist + nhì Banker): 5 + 2 = 7 điểm',
      'Cột mốc (1 mốc Gardener): 5 điểm',
      'Cây xanh (6 mảnh trên bản đồ): 6 điểm',
      'Thành phố (2 thành phố tiếp giáp tổng cộng 7 cây xanh): 7 điểm',
      'Thẻ tài nguyên (Pets 4 thú + Tardigrades 6 vi sinh vật = 4 + 1): 5 điểm',
      'Thẻ điểm (tổng VP trên thẻ xanh/lục/đỏ, đã trừ -1 từ Nuclear Zone): 14 điểm',
    ],
    totalNote: 'Tổng điểm cuối ván = 38 + 7 + 5 + 6 + 7 + 5 + 14 = 82 điểm.',
  },
  scoringTable: {
    title: 'Bảng tổng quan 7 cột điểm trong Terraforming Mars',
    caption: 'So sánh mức điểm thực tế và những điểm cần kiểm tra kỹ khi tổng kết cuối ván',
    headers: ['Cột điểm API', 'Đơn vị tính', 'Mức điểm điển hình', 'Lỗi dễ sót nhất'],
    rows: [
      ['Hiệu suất cải tạo', '1 VP / mức TR', '25–45 VP', 'Quên cộng các lần TR tăng từ thẻ sự kiện hoặc Đại dương'],
      ['Giải thưởng', 'Nhất +5, Nhì +2 (bàn 2 người chỉ +5)', '0–15 VP', 'Trao nhầm điểm hạng nhì khi chơi 2 người'],
      ['Cột mốc', '5 VP / mốc (tối đa 3 mốc cả bàn)', '0–15 VP', 'Tưởng rằng ai đạt điều kiện cũng tự động được nhận'],
      ['Cây xanh', '1 VP / mảnh', '2–10 VP', 'Quên chuyển đổi nốt 8 Plants cuối trận thành Cây xanh'],
      ['Thành phố', '1 VP / Cây xanh kề cạnh', '2–12 VP', 'Bỏ qua Cây xanh của đối thủ nằm tiếp giáp Thành phố'],
      ['Thẻ tài nguyên', 'Theo tỷ lệ in trên từng thẻ', '0–12 VP', 'Chia sai tỷ lệ 1 VP/2 hay 1 VP/3 tài nguyên'],
      ['Thẻ điểm', 'Tổng VP dương/âm trên mọi thẻ đã chơi', '5–30 VP', 'Quên lật xấp thẻ đỏ (Event) có điểm dương hoặc âm'],
    ],
  },
  tieBreaker:
    'Nếu hai hoặc nhiều người bằng tổng điểm, người còn nhiều tiền MegaCredits (M€) nhất ở cuối ván (sau giai đoạn sản xuất cuối cùng) sẽ giành chiến thắng. Nếu vẫn bằng nhau, đồng chiến thắng.',
  callout: {
    type: 'warning',
    title: 'Đừng quên lượt chuyển đổi Cây xanh cuối cùng và xấp thẻ Event (đỏ)!',
    text: 'Sau khi cả 3 chỉ số toàn cầu đạt tối đa và hoàn thành hết thế hệ cuối, cả bàn vẫn thực hiện bước Sản xuất cuối cùng (lấy thêm Plants và M€) rồi mới được đổi từng 8 Plants (hoặc 7 với Ecoline) thành mảnh Cây xanh đặt lên bản đồ. Sau đó, bắt buộc lật TOÀN BỘ xấp thẻ Event (đỏ) để cộng hoặc trừ điểm VP in trên thẻ.',
  },
  caseStudies: [
    {
      title: 'Tình huống 1: Tranh cãi về việc đặt Cây xanh ở lượt cuối khi Oxy đã chạm 14%',
      scenario:
        'Ở cuối thế hệ 10, chỉ số Oxy đã đạt 14% tối đa. Trong pha chuyển đổi thực vật cuối cùng, người chơi A đổi 8 Plants để đặt thêm 1 mảnh Cây xanh lên cạnh Thành phố của mình. Đối thủ phản đối vì cho rằng Oxy đã đầy nên không được đặt Cây xanh nữa.',
      ruling:
        'A hoàn toàn được phép đặt mảnh Cây xanh đó. Khi Oxy đã ở 14%, người chơi vẫn đổi Plants lấy Cây xanh để kiếm điểm Cây xanh (+1 VP) và điểm kề Thành phố (+1 VP mỗi Thành phố sát cạnh), chỉ là không được tăng TR và không tăng chỉ số Oxy nữa.',
      takeaway:
        'Đừng ngừng sản xuất Plants chỉ vì Oxy đã đầy — mỗi 8 Plants cuối trận vẫn có thể mang về 2–3 VP từ Cây xanh và Thành phố.',
    },
    {
      title: 'Tình huống 2: Bỏ sót thẻ đỏ Nuclear Zone (-2 VP) và thẻ Jovian multiplier',
      scenario:
        'Sau khi tổng kết xong 7 cột, hai người chơi A và B bằng điểm nhau (78–78) và chuẩn bị xét tiền M€. Khi kiểm tra lại, bàn chơi phát hiện A có 2 thẻ sự kiện màu đỏ đang úp mặt gồm 1 thẻ -2 VP và 1 thẻ +1 VP.',
      ruling:
        'Bắt buộc lật toàn bộ thẻ Event đã chơi để tính tổng điểm. Thẻ -2 VP và +1 VP kéo tổng điểm của A xuống còn 77 điểm, giúp B giành chiến thắng trực tiếp mà không cần xét đến tiền M€.',
      takeaway:
        'Luôn xếp xấp thẻ đỏ gọn gàng trước mặt và lật kiểm tra từng lá một vào cột Thẻ điểm cuối ván.',
    },
    {
      title: 'Tình huống 3: Hòa hạng nhất ở Giải thưởng (Awards) khi chơi 3–4 người',
      scenario:
        'Ở bàn 4 người, A và B cùng có 6 biểu tượng Science và hòa hạng nhất cho Giải thưởng Scientist; người chơi C có 5 biểu tượng.',
      ruling:
        'Theo luật chính thức, khi có 2 người hòa hạng nhất ở một Giải thưởng, CẢ HAI người đó đều nhận trọn +5 điểm (hạng nhất), và KHÔNG ai nhận +2 điểm hạng nhì cả (C nhận 0 điểm). Chỉ khi duy nhất 1 người hạng nhất thì mới trao tiếp +2 điểm cho người (hoặc các người) hạng nhì.',
      takeaway:
        'Nếu bạn thấy hai đối thủ đang hòa hạng nhất ở một Giải thưởng, hãy cân nhắc trước khi đổ tiền đuổi theo vị trí thứ 3 vì nó sẽ không mang lại điểm nào.',
    },
  ],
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
  advancedTips: [
    'Định giá ván đấu theo số thế hệ còn lại: ở thế hệ 1–4, sản xuất tiền và tài nguyên (đặc biệt là Titanium/Steel) sinh lời cực lớn; từ thế hệ 8 trở đi, hầu hết động cơ sản xuất không còn kịp hoàn vốn — hãy chuyển thẳng sang gom VP trực tiếp.',
    'Trì hoãn việc tài trợ Giải thưởng (Award) cho đến khi bạn chắc chắn có lợi thế dẫn trước, nhưng đừng chờ quá muộn khiến đối thủ khóa mất ô Award cuối cùng với giá rẻ hơn.',
    'Khi chơi chiến thuật thẻ Jovian hoặc thẻ Thẻ tài nguyên (Animals), hãy theo dõi tốc độ cải tạo của bàn: nếu đối thủ đang kéo dài trận đấu, engine điểm nhân theo lượt của bạn càng mạnh; ngược lại nếu bàn kết thúc sớm, hãy đánh thẳng vào Cột mốc và TR.',
    'Luôn tính điểm thưởng đặt ô (Placement Bonus) trên bản đồ Sao Hỏa: đặt một mảnh Đại dương hoặc Cây xanh đúng ô +2 Plants hay +2 Cards có thể tiết kiệm cho bạn tương đương 6–10 M€ ngay giữa ván.',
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
    {
      question: 'Khi hai người hòa hạng nhất ở một Giải thưởng trong bàn 3–5 người thì tính điểm thế nào?',
      answer:
        'Cả hai người hòa hạng nhất đều nhận đủ +5 điểm. Lúc này không có ai được nhận +2 điểm hạng nhì nữa.',
    },
  ],
}

export default terraformingMarsGuide
