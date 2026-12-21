const wingspanGuide = {
  slug: 'wingspan',
  updatedAt: '2026-12-21',
  difficulty: 'Trung bình nhẹ (2.4 / 5) — thân thiện cho nhóm gia đình & Euro mới',
  overview: [
    'Wingspan kéo dài đúng 4 vòng chơi, số lượt hành động giảm dần theo từng vòng (8, 7, 6 và 5 lượt, tổng cộng 26 lượt cho mỗi người). Người chơi xây dựng khu bảo tồn chim trên 3 môi trường sống: Rừng (kiếm thức ăn), Thảo nguyên (đẻ trứng) và Đầm lầy (rút thêm bài chim).',
    'Toàn bộ điểm số được tổng kết một lần duy nhất sau khi kết thúc vòng 4 theo 6 hạng mục riêng biệt. Bảng tính điểm của HomeBoard đã chia sẵn đúng 6 cột chuẩn theo sổ điểm gốc của Wingspan để bạn nhập lần lượt mà không sót bất kỳ nguồn điểm nào.',
  ],
  scoringGuide: [
    {
      title: '1. Chim (Birds)',
      detail:
        'Cộng toàn bộ chỉ số hình lông vũ in trên các lá bài chim đã được đặt vào 3 môi trường sống trên bảng cá nhân của bạn. Những lá bài còn cầm trên tay không được tính điểm.',
    },
    {
      title: '2. Thẻ Thưởng (Bonus Cards)',
      detail:
        'Kiểm tra điều kiện trên từng Thẻ Thưởng bạn đang giữ (ví dụ: tỷ lệ chim có sải cánh dưới 65cm, chim có tổ chén…). Mỗi thẻ có các mốc điểm khác nhau tùy mức độ bạn đạt được; cộng tổng tất cả Thẻ Thưởng lại.',
    },
    {
      title: '3. Mục Tiêu Vòng (End-of-Round Goals)',
      detail:
        'Cộng điểm bạn ghi được từ 4 mục tiêu cuối vòng trên bảng chung. Ở mặt Xanh lá (cạnh tranh), người đứng hạng 1–2–3 nhận điểm cố định tăng dần từ vòng 1 đến vòng 4 (nhưng cần đạt tối thiểu 1 đơn vị mục tiêu mới có điểm). Ở mặt Xanh dương, bạn nhận 1 điểm cho mỗi đơn vị đạt được (tối đa 5 điểm/vòng).',
    },
    {
      title: '4. Trứng (Eggs)',
      detail:
        'Mỗi quả trứng còn nằm trên các lá bài chim ở cuối ván mang về 1 điểm. Đây thường là nguồn điểm bùng nổ ở vòng 4 khi người chơi dồn lượt cuối cho hành động đẻ trứng.',
    },
    {
      title: '5. Token Trên Bài (Food on Cards)',
      detail:
        'Mỗi token thức ăn được tích trữ (cached) trực tiếp trên các lá bài chim nhờ năng lực của chim mang về 1 điểm. Lưu ý: thức ăn thừa nằm trong kho cá nhân (personal supply) KHÔNG được tính điểm, chỉ dùng để phân xử hòa.',
    },
    {
      title: '6. Bài Nhét (Tucked Cards)',
      detail:
        'Mỗi lá bài chim được nhét dưới một lá bài chim khác trên bảng (tucking) mang về 1 điểm. Các combo ở môi trường Đầm lầy có thể dễ dàng tạo ra 10–25 điểm từ riêng mục này.',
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
  tieBreaker:
    'Nếu bằng tổng điểm cuối ván, người còn nhiều token thức ăn dư trong kho cá nhân (personal supply) hơn sẽ thắng. Nếu số thức ăn dư vẫn bằng nhau, các người chơi đồng chiến thắng.',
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
  ],
}

export default wingspanGuide
