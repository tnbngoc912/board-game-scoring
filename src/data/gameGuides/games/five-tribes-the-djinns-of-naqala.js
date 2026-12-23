const fiveTribesGuide = {
  slug: 'five-tribes-the-djinns-of-naqala',
  updatedAt: '2026-12-22',
  difficulty: 'Trung bình (2.8 / 5) — cơ chế Mancala giải đố chiến thuật cực đã não',
  overview: [
    'Five Tribes: The Djinns of Naqala kết thúc vào cuối vòng mà một người chơi đặt hết toàn bộ 8 con Lạc đà (11 con ở ván 2 người) lên bản đồ HOẶC không còn nước đi hợp lệ nào trên bàn. Ngay lúc đó, mọi người tiến hành tổng kết 8 nguồn điểm khác nhau — điển hình của dòng game Euro "salad điểm".',
    'Vì số hạng mục nhiều và có công thức tính riêng cho Tể tướng vàng lẫn bộ Hàng hóa, việc cộng nhẩm bằng giấy rất dễ sót. Bảng điểm trên HomeBoard dành cho 2–4 người chơi (40–80 phút) đã chia đủ đúng 8 cột theo sổ điểm chính thức: Tiền, Tể tướng (vàng), Trưởng lão (trắng), Thần đèn, Cây dừa, Cung điện, Lạc đà và Hàng hóa.',
  ],
  scoringGuide: [
    {
      title: '1. Tiền (Gold Coins — GC)',
      detail:
        'Mỗi đồng tiền vàng bạn còn giữ ở cuối ván (bao gồm cả tiền kiếm được từ thương nhân xanh lục, bán hàng hóa và trừ đi tiền đã đấu giá thứ tự lượt chơi) tương đương 1 điểm.',
    },
    {
      title: '2. Tể tướng (vàng — Viziers)',
      detail:
        'Mỗi Tể tướng vàng bạn sở hữu mang về 1 điểm gốc. ĐẶC BIỆT: bạn nhận thêm +10 điểm cho MỖI đối thủ có số Tể tướng vàng ÍT HƠN hẳn bạn! Ví dụ ở bàn 4 người, nếu bạn có 5 Tể tướng và cả 3 đối thủ đều có dưới 5, bạn nhận 5 + (3 × 10) = 35 điểm.',
    },
    {
      title: '3. Trưởng lão (trắng — Elders)',
      detail:
        'Mỗi Trưởng lão trắng còn lại trước mặt bạn ở cuối trận (chưa tiêu để mua hoặc kích hoạt Thần đèn) mang về 2 điểm.',
    },
    {
      title: '4. Thần đèn (Djinns)',
      detail:
        'Cộng toàn bộ chỉ số điểm in ở góc các lá bài Thần đèn (Djinn) bạn đã triệu hồi, đồng thời kiểm tra kỹ các Thần đèn có năng lực cộng điểm thưởng cuối ván (ví dụ cộng thêm điểm cho Cây dừa, Cung điện hoặc Tể tướng).',
    },
    {
      title: '5. Cây dừa (Palm Trees)',
      detail:
        'Mỗi Cây dừa nằm trên các ô đất có đặt Lạc đà của bạn mang về +3 điểm. Cây dừa ở ô đất chưa ai kiểm soát không tính cho ai.',
    },
    {
      title: '6. Cung điện (Palaces)',
      detail:
        'Mỗi Cung điện nằm trên các ô đất có đặt Lạc đà của bạn mang về +5 điểm. Một ô đất xanh có nhiều Cung điện có thể giúp bạn bứt phá 15–20 điểm chỉ nhờ một nước chiếm ô.',
    },
    {
      title: '7. Lạc đà (Ô đất kiểm soát — Tiles)',
      detail:
        'Cộng toàn bộ chỉ số điểm in trực tiếp trên các ô đất bản đồ mà bạn đã đặt Lạc đà kiểm soát (thường từ 4 đến 15 điểm mỗi ô, chưa bao gồm Cây dừa và Cung điện nằm trên đó).',
    },
    {
      title: '8. Hàng hóa (Merchandise Sets)',
      detail:
        'Chia các lá bài Hàng hóa (không tính Fakir) thành các bộ gồm các loại KHÁC NHAU để tối đa hóa điểm theo bảng: 1 loại = 1đ, 2 = 3đ, 3 = 7đ, 4 = 13đ, 5 = 21đ, 6 = 30đ, 7 = 40đ, 8 = 50đ, 9 loại đủ bộ = 60 điểm! Nếu có nhiều lá trùng nhau, bạn có thể tách thành bộ thứ hai rồi cộng tiếp.',
    },
  ],
  scoringExample: {
    title: 'Ví dụ bảng điểm cuối ván Five Tribes (bàn 4 người)',
    breakdown: [
      'Tiền vàng còn lại: 42 điểm',
      'Tể tướng (vàng): 4 tể tướng, nhiều hơn 2 đối thủ → 4 + (2 × 10) = 24 điểm',
      'Trưởng lão (trắng): 5 trưởng lão × 2 = 10 điểm',
      'Thần đèn: 2 thần đèn (6đ + 8đ) = 14 điểm',
      'Cây dừa: 3 cây trên ô mình kiểm soát × 3 = 9 điểm',
      'Cung điện: 2 cung điện × 5 = 10 điểm',
      'Lạc đà (tổng giá trị 5 ô đất kiểm soát): 34 điểm',
      'Hàng hóa (1 bộ 6 loại = 30đ + 1 bộ 2 loại = 3đ): 33 điểm',
    ],
    totalNote: 'Tổng điểm cuối ván = 42 + 24 + 10 + 14 + 9 + 10 + 34 + 33 = 176 điểm.',
  },
  scoringTable: {
    title: 'Bảng quy đổi điểm Bộ Hàng hóa (Merchandise) trong Five Tribes',
    caption: 'Ghép càng nhiều loại khác nhau trong 1 bộ, biên độ điểm tăng càng mạnh (Fakir = 0 điểm)',
    headers: ['Số loại khác nhau', 'Điểm bộ', 'Tăng thêm so với bậc trước', 'Gợi ý chiến thuật'],
    rows: [
      ['1 – 2 loại', '1đ / 3đ', '+2đ', 'Nên bán sớm lấy vàng nếu không định gom bộ'],
      ['3 – 4 loại', '7đ / 13đ', '+4đ / +6đ', 'Mức an toàn cho bộ thứ hai ở cuối ván'],
      ['5 – 6 loại', '21đ / 30đ', '+8đ / +9đ', 'Điểm ngọt rất hiệu quả so với tiền đấu giá'],
      ['7 – 8 loại', '40đ / 50đ', '+10đ / +10đ', 'Thường tạo cách biệt đủ thắng ở bàn 3–4 người'],
      ['9 loại (đủ bộ)', '60đ', '+10đ', 'Rất hiếm nhưng gần như chắc suất top đầu'],
    ],
  },
  tieBreaker:
    'Theo luật chính thức của Five Tribes, nếu hai hoặc nhiều người chơi bằng tổng điểm cao nhất cuối ván, họ cùng chia sẻ chiến thắng (không có tiêu chí phân xử hòa phụ).',
  callout: {
    type: 'warning',
    title: 'Quy tắc vàng Tể tướng (vàng): Chỉ +10 với người ÍT HƠN HẲN',
    text: 'Thưởng +10 điểm của Tể tướng vàng KHÔNG áp dụng cho người có cùng số Tể tướng với bạn. Ở bàn 4 người, nếu A và B cùng có 5 Tể tướng còn C và D có 2 và 1, thì cả A lẫn B đều chỉ nhận 5 + (2 × 10) = 25 điểm (không phải 35 điểm).',
  },
  caseStudies: [
    {
      title: 'Tình huống 1: Hai người hòa số Tể tướng vàng cao nhất',
      scenario:
        'Cuối ván 4 người, A có 4 Tể tướng, B có 4 Tể tướng, C có 3 Tể tướng và D có 0 Tể tướng.',
      ruling:
        'Cả A và B đều chỉ hơn đúng 2 người chơi (C và D), nên mỗi người nhận 4 + (2 × 10) = 24 điểm. C hơn D nên nhận 3 + (1 × 10) = 13 điểm. D nhận 0 điểm.',
      takeaway:
        'Nếu đối thủ đang đứng ngay sau bạn đúng 1 Tể tướng vàng, bỏ tiền đấu giá để giật thêm 1 quân vàng có thể tạo ra chênh lệch tới 11–21 điểm.',
    },
    {
      title: 'Tình huống 2: Chia nhầm bộ Hàng hóa và tính nhầm Fakir',
      scenario:
        'Cuối ván, người chơi B có 1 bộ 5 loại hàng khác nhau, thêm 2 lá trùng loại và 2 lá Fakir (Nô lệ) chưa kịp dùng.',
      ruling:
        '2 lá Fakir có giá trị 0 điểm và tuyệt đối không được tính vào bộ Hàng hóa. B chỉ tách các lá Hàng hóa thật: bộ 5 loại = 21 điểm + bộ 2 loại (nếu 2 lá dư khác nhau) = 3 điểm, tổng cộng 24 điểm.',
      takeaway:
        'Hãy tiêu hết lá Fakir để kích hoạt Thần đèn hoặc tăng lực cho Sát thủ/Thương nhân ngay trước vòng cuối.',
    },
    {
      title: 'Tình huống 3: Quên tách cột Lạc đà với Cây dừa và Cung điện',
      scenario:
        'Người chơi C chiếm một ô đất xanh in số 12, trên đó có sẵn 2 Cây dừa và 1 Cung điện.',
      ruling:
        'Khi nhập lên HomeBoard, ô đất gốc 12 điểm nhập vào cột Lạc đà; 2 Cây dừa (2 × 3 = 6 điểm) nhập vào cột Cây dừa; 1 Cung điện (1 × 5 = 5 điểm) nhập vào cột Cung điện. Tổng riêng ô đó mang lại 12 + 6 + 5 = 23 điểm.',
      takeaway:
        'Tách đúng 3 cột giúp bạn dễ đối soát lại từng ô trên bản đồ mà không bao giờ cộng trùng hay cộng thiếu.',
    },
  ],
  commonMistakes: [
    'Tính nhầm điểm thưởng Tể tướng vàng khi hòa số lượng: luật chỉ thưởng +10 điểm cho mỗi đối thủ có số Tể tướng ÍT HƠN HẲN bạn.',
    'Cộng nhầm bài Nô lệ/Fakir vào bộ Hàng hóa: lá Fakir chỉ có giá trị 0 điểm ở cuối ván.',
    'Quên cộng giá trị gốc in trên ô đất (cột Lạc đà) tách riêng với điểm Cây dừa (+3) và Cung điện (+5) nằm trên chính ô đất đó.',
    'Chỉ chia Hàng hóa thành 1 bộ duy nhất mà bỏ quên các lá trùng màu — các lá dư vẫn có thể ghép thành bộ thứ 2, thứ 3 để ăn thêm điểm.',
  ],
  beginnerTips: [
    'Đừng vội đấu giá 12–18 vàng để đi đầu trừ khi nước đi đó mang lại chênh lệch trên 20 điểm (như chiếm ô 15 điểm kèm Cung điện hoặc cướp Thần đèn mạnh).',
    'Luôn để mắt tới bộ lạc Tể tướng vàng: chỉ cần đứng trên 2–3 đối thủ là bạn đã có ngay 20–30 điểm cộng thêm cực lớn.',
    'Giữ lại các lá Hàng hóa khác loại thay vì bán sớm lấy vài đồng lẻ, vì bước nhảy điểm từ 5 → 6 → 7 loại (21 → 30 → 40 điểm) rất có lời.',
    'Tận dụng Sát thủ đỏ (Assassins) để dọn nốt quân cuối cùng trên một ô đất giá trị cao (10–15 điểm) và đặt Lạc đà chiếm ngay trong cùng lượt.',
  ],
  advancedTips: [
    'Đấu giá 0 vàng có chiến thuật: khi bàn chơi chưa lộ nước đi đột biến nào rõ ràng, hãy chọn mức 0 để tiết kiệm tiền (vì 1 vàng = 1 điểm) và quan sát đối thủ tự mở ra các nước ăn điểm mới sau khi di chuyển meeple.',
    'Trong ván 2 người, việc trả giá cao để đi hai lượt liên tiếp (double turn) cực kỳ mạnh — nó cho phép bạn tự "dọn mâm" rồi chiếm ngay ô 15 điểm kèm Cung điện ở lượt thứ hai trước khi đối thủ kịp phản ứng.',
    'Ưu tiên triệu hồi các Thần đèn có khả năng tạo điểm cộng dồn cuối ván (như nhân đôi giá trị Cây dừa, Cung điện hoặc Tể tướng) càng sớm càng tốt để định hình lại kế hoạch chiếm ô.',
    'Chủ động giữ lại 1–2 con Lạc đà chưa đặt nếu bạn đang thắng thế về Hàng hóa và Tể tướng vàng; ngược lại, nếu dẫn điểm ở các ô đất và đang bị đối thủ đuổi sát bộ Hàng hóa, hãy đóng ván sớm ngay khi có cơ hội.',
  ],
  customFaqs: [
    {
      question: 'Hai người có cùng số Tể tướng vàng cao nhất trong Five Tribes thì tính thưởng +10 điểm thế nào?',
      answer:
        'Cả hai chỉ nhận +10 điểm cho mỗi đối thủ có số Tể tướng ÍT HƠN HẲN họ (không nhận +10 điểm từ người đang hòa với mình). Ví dụ ở bàn 4 người có 2 người cùng 5 Tể tướng, 2 người kia có 2 và 1, thì mỗi người dẫn đầu nhận 5 + (2 × 10) = 25 điểm.',
    },
    {
      question: 'Lá bài Fakir (Nô lệ) còn cầm trên tay cuối ván Five Tribes có được tính điểm không?',
      answer:
        'Không. Fakir không được ghép vào bộ Hàng hóa và không có điểm cuối ván, vì vậy hãy cố gắng tiêu hết Fakir trong trận để tăng hiệu quả hành động hoặc gọi Thần đèn.',
    },
    {
      question: 'Bảng quy đổi điểm bộ Hàng hóa (Merchandise) trong Five Tribes cụ thể là bao nhiêu?',
      answer:
        'Từ 1 đến 9 loại hàng khác nhau tương ứng: 1 → 1đ, 2 → 3đ, 3 → 7đ, 4 → 13đ, 5 → 21đ, 6 → 30đ, 7 → 40đ, 8 → 50đ, và đủ 9 loại → 60 điểm.',
    },
    {
      question: 'Khi nào một ván Five Tribes kết thúc?',
      answer:
        'Ván đấu kết thúc ngay cuối vòng mà có một người chơi đặt hết toàn bộ Lạc đà của mình (8 con ở ván 3–4 người, 11 con ở ván 2 người) hoặc không còn bất kỳ nước đi hợp lệ nào trên bản đồ.',
    },
    {
      question: 'Điểm số trung bình để thắng một ván Five Tribes là khoảng bao nhiêu?',
      answer:
        'Ở bàn 3–4 người, điểm thắng thường nằm trong khoảng 140–185 điểm; ở bàn 2 người (mỗi người đi 2 lượt/vòng và có 11 Lạc đà), điểm thắng thường cao hơn, khoảng 180–230 điểm.',
    },
  ],
}

export default fiveTribesGuide
