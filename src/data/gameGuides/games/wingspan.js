const wingspanGuide = {
  slug: 'wingspan',
  updatedAt: '2026-12-22',
  difficulty: 'Trung bình nhẹ (2.4 / 5) — thân thiện cho nhóm gia đình & Euro mới',
  overview: [
    'Wingspan là tựa board game xây dựng động cơ (engine building) dành cho 1–5 người chơi với thời lượng gọn gàng 40–70 phút. Ván đấu kéo dài đúng 4 vòng chơi, số lượt hành động giảm dần theo từng vòng (8, 7, 6 và 5 lượt, tổng cộng 26 lượt cho mỗi người). Người chơi xây dựng khu bảo tồn chim trên 3 môi trường sống: Rừng (kiếm thức ăn), Thảo nguyên (đẻ trứng) và Đầm lầy (rút thêm bài chim).',
    'Toàn bộ điểm số được tổng kết một lần duy nhất sau khi kết thúc vòng 4 theo 6 hạng mục riêng biệt. Bảng tính điểm của HomeBoard đã chia sẵn đúng 6 cột chuẩn theo sổ điểm gốc của Wingspan: Chim, Thẻ Thưởng, Mục Tiêu Vòng, Trứng, Token Trên Bài và Bài Nhét để bạn nhập lần lượt mà không sót bất kỳ nguồn điểm nào.',
  ],
  scoringGuide: [
    {
      title: '1. Chim (Birds)',
      detail:
        'Cộng toàn bộ chỉ số hình lông vũ in trên các lá bài chim đã được đặt vào 3 môi trường sống trên bảng cá nhân của bạn. Những lá bài còn cầm trên tay cuối ván không được tính điểm.',
    },
    {
      title: '2. Thẻ Thưởng (Bonus Cards)',
      detail:
        'Kiểm tra điều kiện trên từng Thẻ Thưởng bạn đang giữ (ví dụ: tỷ lệ chim có sải cánh dưới 65cm, chim có tổ chén…). Mỗi thẻ có các mốc điểm khác nhau tùy mức độ bạn đạt được; cộng tổng tất cả Thẻ Thưởng lại (một số thẻ tính theo phần trăm hoặc đếm chim trên toàn bộ bảng).',
    },
    {
      title: '3. Mục Tiêu Vòng (End-of-Round Goals)',
      detail:
        'Cộng điểm bạn ghi được từ 4 mục tiêu cuối vòng trên bảng chung. Ở mặt Xanh lá (cạnh tranh), người đứng hạng 1–2–3 nhận điểm cố định tăng dần từ vòng 1 đến vòng 4 (nhưng cần đạt tối thiểu 1 đơn vị mục tiêu mới có điểm). Ở mặt Xanh dương, bạn nhận 1 điểm cho mỗi đơn vị đạt được (tối đa 5 điểm/vòng).',
    },
    {
      title: '4. Trứng (Eggs)',
      detail:
        'Mỗi quả trứng còn nằm trên các lá bài chim ở cuối ván mang về 1 điểm. Đây thường là nguồn điểm bùng nổ ở vòng 4 khi người chơi dồn lượt cuối cho hành động đẻ trứng trên hàng Thảo nguyên.',
    },
    {
      title: '5. Token Trên Bài (Food on Cards)',
      detail:
        'Mỗi token thức ăn được tích trữ (cached) trực tiếp trên các lá bài chim nhờ năng lực của chim mang về 1 điểm. Lưu ý: thức ăn thừa nằm trong kho cá nhân (personal supply) KHÔNG được tính điểm, chỉ dùng để phân xử hòa.',
    },
    {
      title: '6. Bài Nhét (Tucked Cards)',
      detail:
        'Mỗi lá bài chim được nhét dưới một lá bài chim khác trên bảng (tucking) mang về 1 điểm. Các combo rút + nhét bài ở môi trường Đầm lầy có thể dễ dàng tạo ra 10–25 điểm từ riêng mục này.',
    },
  ],
  scoringExample: {
    title: 'Ví dụ bảng điểm cuối ván Wingspan (4 người chơi)',
    breakdown: [
      'Chim (9 lá chim trên bảng): 36 điểm',
      'Thẻ Thưởng (2 thẻ hoàn thành): 9 điểm',
      'Mục Tiêu Vòng (vòng 1: 4, vòng 2: 2, vòng 3: 5, vòng 4: 4): 15 điểm',
      'Trứng còn trên bảng: 14 điểm',
      'Token Trên Bài (chim săn mồi & tích trữ hạt): 4 điểm',
      'Bài Nhét (combo đàn chim Đầm lầy): 11 điểm',
    ],
    totalNote: 'Tổng điểm cuối ván = 36 + 9 + 15 + 14 + 4 + 11 = 89 điểm.',
  },
  scoringTable: {
    title: 'Bảng so sánh 6 cột điểm trong Wingspan bản gốc',
    caption: 'Mức điểm tham chiếu cho một ván 85–100 điểm và nguồn sai sót thường gặp',
    headers: ['Cột điểm API', 'Quy tắc quy đổi', 'Mức điểm tốt/ván', 'Giai đoạn ghi điểm chính'],
    rows: [
      ['Chim', 'Tổng chỉ số lông vũ trên bảng', '30–45 điểm', 'Xuyên suốt vòng 1–4'],
      ['Thẻ Thưởng', 'Theo mốc điều kiện từng thẻ', '6–14 điểm', 'Định hướng từ vòng 1, chốt ở vòng 4'],
      ['Mục Tiêu Vòng', 'Mặt xanh lá (hạng 1–3) / xanh dương (1đ/món)', '12–20 điểm', 'Chốt cuối mỗi vòng 1–4'],
      ['Trứng', '1 điểm / quả trứng trên chim', '10–22 điểm', 'Bùng nổ ở vòng 3–4 (Thảo nguyên)'],
      ['Token Trên Bài', '1 điểm / token thức ăn trên bài chim', '2–8 điểm', 'Tích lũy nhờ năng lực nâu mỗi lượt'],
      ['Bài Nhét', '1 điểm / lá bài nhét dưới chim', '5–20 điểm', 'Tăng mạnh từ vòng 2–4 (Đầm lầy)'],
    ],
  },
  tieBreaker:
    'Nếu bằng tổng điểm cuối ván, người còn nhiều token thức ăn dư trong kho cá nhân (personal supply) hơn sẽ thắng. Nếu số thức ăn dư vẫn bằng nhau, các người chơi đồng chiến thắng.',
  callout: {
    type: 'warning',
    title: 'Phân biệt rõ "Token Trên Bài" và thức ăn dư trong kho cá nhân!',
    text: 'Thức ăn bạn tích trữ (cache) trực tiếp trên mặt lá bài chim được tính 1 điểm/token vào cột Token Trên Bài. Ngược lại, mọi token thức ăn nằm ở kho cá nhân (personal supply) bên ngoài bảng chơi hoàn toàn KHÔNG có điểm — chúng chỉ được dùng khi hai người hòa tổng điểm cuối ván.',
  },
  caseStudies: [
    {
      title: 'Tình huống 1: Không đạt đơn vị nào ở Mục Tiêu Vòng mặt Xanh lá',
      scenario:
        'Ở cuối vòng 1 (bàn 3 người), mục tiêu là "Số chim có tổ hình chén trong Rừng". Người chơi A có 2 chim, người chơi B có 1 chim, còn người chơi C có 0 chim. Người chơi C cho rằng mình vẫn đứng hạng 3 nên được nhận 0 hoặc 1 điểm theo ô hạng 3.',
      ruling:
        'Luật chính thức quy định: ở mặt Xanh lá, bạn bắt buộc phải có ít nhất 1 đơn vị khớp mục tiêu vòng đó mới được tính thứ hạng và nhận điểm. Vì C có 0 chim thỏa điều kiện, C nhận đúng 0 điểm dù trên bàn chỉ có 3 người.',
      takeaway:
        'Ở vòng 1 và vòng 2, đôi khi đặt đúng 1 lá chim khớp mục tiêu đã mang về 2–4 điểm rất dễ dàng.',
    },
    {
      title: 'Tình huống 2: Hòa hạng ở Mục Tiêu Vòng mặt Xanh lá',
      scenario:
        'Cuối vòng 2 (mục tiêu hạng 1 = 5 điểm, hạng 2 = 2 điểm, hạng 3 = 1 điểm), người chơi A và B cùng có 3 quả trứng trên chim tổ cầu nên hòa hạng nhất, còn C có 2 quả trứng.',
      ruling:
        'A và B chia đều tổng điểm của 2 hạng bị hòa rồi làm tròn xuống: (5 + 2) / 2 = 3,5 → làm tròn xuống còn 3 điểm mỗi người. Người chơi C đứng tiếp theo nhận 1 điểm của hạng 3.',
      takeaway:
        'Khi làm tròn xuống trong thế hòa, đôi khi cố nhích thêm đúng 1 đơn vị để thoát hòa sẽ cho bạn lời ngay +2 điểm.',
    },
    {
      title: 'Tình huống 3: Cố đánh chim đắt tiền ở vòng 4 thay vì đẻ trứng',
      scenario:
        'Ở 2 lượt cuối cùng của vòng 4, người chơi D muốn đặt 1 lá chim trị giá 6 điểm nhưng phải mất 1 lượt lấy thức ăn ở Rừng rồi mới tốn thêm 1 lượt đặt chim (trừ thêm 1 trứng làm chi phí). Trong khi đó hàng Thảo nguyên của D đã có 3 chim và đang trống 6 ô trứng.',
      ruling:
        'Đánh lá chim 6 điểm nhưng trừ 1 trứng chỉ lời ròng 5 điểm sau 2 lượt (trung bình 2,5 điểm/lượt). Nếu D dành 2 lượt đó để đẻ trứng (mỗi lượt 3–4 trứng + kích hoạt năng lực nâu), D có thể thu về 6–8 điểm chắc chắn ngay lập tức.',
      takeaway:
        'Vòng 4 chỉ có 5 lượt: hãy tính điểm trung bình trên mỗi lượt còn lại (VP/turn) trước khi quyết định chơi thêm chim mới.',
    },
  ],
  commonMistakes: [
    'Cộng nhầm token thức ăn dư trong kho cá nhân vào cột Token Trên Bài — chỉ thức ăn được đặt (cache) lên mặt lá bài chim mới tính 1 điểm/token.',
    'Cộng điểm ở Mục Tiêu Vòng mặt Xanh lá cho người có số lượng bằng 0: nếu bạn không có món nào khớp mục tiêu vòng đó, bạn nhận 0 điểm kể cả khi bàn ít người.',
    'Quên giới hạn sức chứa tổ trứng của từng lá bài chim khi đẻ trứng ở vòng 4.',
    'Đếm nhầm số bài nhét dưới một lá chim do không tách riêng từng chồng bài khi kết thúc ván.',
  ],
  beginnerTips: [
    'Ở vòng 1 và vòng 2, ưu tiên đặt các lá chim có năng lực màu nâu (When Activated) ở Rừng và Thảo nguyên để mỗi lần kích hoạt sinh ra thêm tài nguyên miễn phí.',
    'Đừng cố đặt quá nhiều chim đắt đỏ ở vòng 4: một lượt đẻ 3–4 trứng ở cuối game thường cho 3–4 điểm chắc chắn, đôi khi lời hơn cả việc tốn 2 lượt kiếm thức ăn để đánh một lá chim 5 điểm.',
    'Kiểm tra trước cả 4 Mục Tiêu Vòng ngay từ đầu trận để định hướng chọn chim ngay khi rút bài.',
    'Nếu có combo rút bài + nhét bài ở Đầm lầy, hãy kích hoạt đều tay từ vòng 3 để tích lũy ít nhất 10–15 điểm Bài Nhét.',
  ],
  advancedTips: [
    'Tối ưu hóa "nhịp mở cột": đặt lá chim đầu tiên ở mỗi môi trường sống càng sớm càng tốt để không bị tắc lượt, sau đó dồn 2–3 chim có năng lực màu nâu cộng hưởng cùng một hàng để mỗi lần kích hoạt tạo ra 3–5 giá trị tài nguyên/điểm.',
    'Tận dụng trứng như tiền tệ điều phối: giữ sẵn 1–2 quả trứng trên bảng trước khi đặt chim ở cột thứ 2–4 để không phải tốn nguyên một lượt đẻ trứng giữa chừng chỉ để trả phí đặt chim.',
    'Trong Wingspan bản gốc, hàng Thảo nguyên thường là động cơ mạnh nhất về cuối ván. Hãy sớm tìm các chim có tổ sao (Wild nest) hoặc sức chứa trứng lớn (4–6 trứng) để tránh bị đầy tổ ở 2 lượt cuối.',
    'Để ý tới việc reset khay thức ăn (birdfeeder): khi toàn bộ xúc xắc đều cùng một mặt, bạn được phép tung lại cả khay — đừng ngại chờ đúng thời điểm hoặc lấy sớm tài nguyên hiếm (như chuột/cá) cho các lá chim điểm cao.',
  ],
  customFaqs: [
    {
      question: 'Thức ăn thừa còn lại ở cuối ván Wingspan có được cộng điểm không?',
      answer:
        'Không. Thức ăn còn trong kho cá nhân không mang lại điểm trực tiếp mà chỉ dùng làm tiêu chí phân xử hòa (tie-breaker). Chỉ những token thức ăn được tích trữ trên mặt lá bài chim mới tính 1 điểm mỗi token.',
    },
    {
      question: 'Bài chim còn cầm trên tay cuối game Wingspan có tính điểm không?',
      answer:
        'Không. Chỉ những lá bài chim đã được chơi ra trên 3 môi trường sống và các lá bài đã nhét dưới chim khác (1 điểm/lá) mới được tính điểm.',
    },
    {
      question: 'Nếu hai người hòa hạng ở Mục Tiêu Vòng mặt Xanh lá thì chia điểm thế nào?',
      answer:
        'Cộng tổng điểm của các thứ hạng bị hòa rồi chia đều và làm tròn xuống. Ví dụ hòa hạng 1 (4 điểm) và hạng 2 (1 điểm) ở vòng 1 thì mỗi người nhận (4 + 1) / 2 = 2 điểm (làm tròn xuống).',
    },
    {
      question: 'Điểm số bao nhiêu được xem là cao trong Wingspan bản gốc?',
      answer:
        'Với bản gốc (base game), người mới thường đạt 60–75 điểm; mức 85–100 điểm là một ván chơi rất tốt và vượt mốc 100 điểm thường nhờ chuỗi engine đẻ trứng hoặc nhét bài hoạt động trơn tru.',
    },
    {
      question: 'Thẻ Thưởng có điều kiện "tổ sao (Wild nest)" có được tính cho các mục tiêu tổ cụ thể không?',
      answer:
        'Có! Trong Wingspan, chim có biểu tượng tổ hình ngôi sao (Wild) được tính là bất kỳ loại tổ nào bạn cần cho cả Thẻ Thưởng lẫn Mục Tiêu Vòng (tuy nhiên mỗi lá chim chỉ được đếm 1 lần cho một điều kiện cụ thể).',
    },
  ],
}

export default wingspanGuide
