const scytheGuide = {
  slug: 'scythe',
  updatedAt: '2026-12-21',
  difficulty: 'Trung bình khá (3.4 / 5) — Euro quản lý động cơ kết hợp kiểm soát bản đồ',
  overview: [
    'Scythe kết thúc NGAY LẬP TỨC khi một người chơi đặt ngôi sao thành tựu thứ 6 của mình lên bảng chung (kể cả khi người đó chưa hoàn tất phần hành động còn lại của lượt). Người đặt sao thứ 6 không tự động thắng — thay vào đó, tất cả người chơi cùng quy đổi thành tích sang Tiền (Coins) theo hệ số Độ nổi tiếng (Popularity).',
    'Điểm đặc biệt nhất và cũng dễ tính nhầm nhất của Scythe nằm ở 3 bậc Popularity (Bậc 1: 0–6, Bậc 2: 7–12, Bậc 3: 13–18). Bảng điểm trên HomeBoard đã chia sẵn 6 cột chuẩn: Tiền, Ngôi sao, Lãnh thổ, Tài nguyên, Bonus công trình và Phe (exp) để bạn nhập trực tiếp số tiền quy đổi từng mục.',
  ],
  scoringGuide: [
    {
      title: '1. Tiền mặt hiện có (Tiền)',
      detail:
        'Cộng toàn bộ số tiền xu bạn đang giữ ở cuối trận. Đây là phần điểm cố định không bị ảnh hưởng bởi bậc Popularity.',
    },
    {
      title: '2. Ngôi sao thành tựu (Ngôi sao)',
      detail:
        'Đếm tổng số ngôi sao bạn đã đặt trên bảng thành tựu (tối đa 6 sao), sau đó nhân với hệ số theo bậc Popularity của bạn: Bậc 1 (0–6) = 3 xu/sao; Bậc 2 (7–12) = 4 xu/sao; Bậc 3 (13–18) = 5 xu/sao.',
    },
    {
      title: '3. Lãnh thổ kiểm soát (Lãnh thổ)',
      detail:
        'Đếm số ô lục giác bạn kiểm soát (có nhân vật, Mech, công nhân hoặc công trình không bị quân địch chiếm đóng). Lưu ý: ô Nhà máy trung tâm (The Factory) được tính là 3 lãnh thổ! Nhân tổng lãnh thổ với hệ số Popularity: Bậc 1 = 2 xu; Bậc 2 = 3 xu; Bậc 3 = 4 xu.',
    },
    {
      title: '4. Tài nguyên trên lãnh thổ kiểm soát (Tài nguyên)',
      detail:
        'Đếm tổng số khối tài nguyên (gỗ, dầu, sắt, lương thực) nằm trên các ô lãnh thổ BẠN ĐANG KIỂM SOÁT, chia cho 2 (làm tròn xuống thành từng cặp 2 tài nguyên), rồi nhân hệ số Popularity: Bậc 1 = 1 xu/cặp; Bậc 2 = 2 xu/cặp; Bậc 3 = 3 xu/cặp.',
    },
    {
      title: '5. Bonus công trình (Structure Bonus)',
      detail:
        'Kiểm tra thẻ Bonus công trình của ván đấu (ví dụ: số ô công trình liền kề hồ, hoặc số công trình trên nông trại/lãnh nguyên) để cộng thưởng từ 2 đến 9 xu cố định tùy số lượng bạn đạt được.',
    },
    {
      title: '6. Phe (exp — Bản mở rộng)',
      detail:
        'Dành cho các điểm thưởng đặc thù từ bản mở rộng (ví dụ token bẫy của Togawa, cờ của Albion trong Invaders from Afar, hoặc hiệu ứng bản mở rộng Wind Gambit / Fenris). Nếu chơi bản gốc, để trống hoặc nhập 0.',
    },
  ],
  scoringExample: {
    title: 'Ví dụ tính điểm cuối ván Scythe (Đạt Popularity = 13 — Bậc 3)',
    breakdown: [
      'Tiền mặt đang giữ: 16 xu',
      'Ngôi sao: 5 sao × 5 xu (Bậc 3) = 25 xu',
      'Lãnh thổ: 6 ô thường + Nhà máy (tính 3 ô) = 9 lãnh thổ × 4 xu = 36 xu',
      'Tài nguyên: 7 tài nguyên (= 3 cặp dư 1) × 3 xu = 9 xu',
      'Bonus công trình (3 công trình thỏa điều kiện): 6 xu',
      'Phe (exp — chơi bản gốc): 0 xu',
    ],
    totalNote: 'Tổng điểm cuối ván = 16 + 25 + 36 + 9 + 6 + 0 = 92 xu.',
  },
  tieBreaker:
    'Nếu hai người bằng tổng số tiền, xét phân xử hòa lần lượt theo: (1) Tổng số Công nhân, Công trình, Tuyển quân (Recruits), Nâng cấp (Upgrades) và Mech đã triển khai → (2) Sức mạnh (Power) còn lại → (3) Độ nổi tiếng (Popularity) → (4) Tổng số tài nguyên → (5) Số lãnh thổ kiểm soát → (6) Số ngôi sao đã đặt.',
  commonMistakes: [
    'Quên tính ô Nhà máy trung tâm (The Factory) bằng 3 lãnh thổ — đây là lỗi cực kỳ phổ biến, chỉ riêng việc kiểm soát The Factory ở Popularity Bậc 3 đã mang lại 3 × 4 = 12 xu.',
    'Tính 1 xu cho từng tài nguyên lẻ thay vì chia theo từng cặp 2 tài nguyên (ví dụ 5 tài nguyên chỉ tính 2 cặp, dư 1 không có điểm).',
    'Quên rằng một ô chỉ có công trình của mình (không có quân địch đứng lên) VẪN được tính là lãnh thổ kiểm soát của bạn.',
    'Vẫn cho người đặt ngôi sao thứ 6 đi nốt hành động tầng dưới sau khi đặt sao: theo luật chuẩn, game kết thúc ngay khoảnh khắc sao thứ 6 chạm bảng.',
  ],
  beginnerTips: [
    'Nâng Popularity lên ít nhất Bậc 2 (7+) trước khi kết thúc ván; chênh lệch giữa Bậc 1 và Bậc 2 trên cùng một lượng sao và lãnh thổ thường là 15–25 xu.',
    'Đừng quá ham giao tranh tốn Popularity khi đối thủ có nhiều công nhân trên ô đó — mỗi công nhân bạn đuổi đi làm mất 1 Popularity và có thể kéo bạn tụt hẳn một bậc hệ số.',
    'Xây dựng nhịp hành động tầng trên → tầng dưới (bottom-row action) liên tục để vừa lên sao vừa nhận tiền thưởng tuyển quân miễn phí.',
    'Trong 2 lượt cuối cùng, hãy tản quân và công nhân ra nhiều ô trống quanh khu vực của bạn để tối đa hóa số Lãnh thổ kiểm soát.',
  ],
  customFaqs: [
    {
      question: 'Ô Nhà máy (The Factory) ở giữa bản đồ Scythe tính bằng mấy lãnh thổ khi chấm điểm?',
      answer:
        'The Factory được tính bằng 3 lãnh thổ cho người kiểm soát nó ở cuối ván. Tùy theo bậc Popularity (1, 2 hay 3), riêng ô này mang về 6, 9 hoặc 12 xu.',
    },
    {
      question: 'Ba mốc Popularity trong Scythe nhân hệ số cụ thể như thế nào?',
      answer:
        'Bậc 1 (0–6 Popularity): 3/sao, 2/lãnh thổ, 1/cặp tài nguyên. Bậc 2 (7–12): 4/sao, 3/lãnh thổ, 2/cặp tài nguyên. Bậc 3 (13–18): 5/sao, 4/lãnh thổ, 3/cặp tài nguyên.',
    },
    {
      question: 'Người đặt ngôi sao thứ 6 trong Scythe có chắc chắn thắng không?',
      answer:
        'Không. Đặt ngôi sao thứ 6 chỉ là điều kiện kết thúc ván ngay lập tức. Người có tổng số tiền sau khi quy đổi cao nhất mới là người chiến thắng — rất nhiều ván người có 4–5 sao nhưng Popularity Bậc 3 và nhiều lãnh thổ vẫn thắng ngược.',
    },
    {
      question: 'Công trình đứng một mình trên ô không có Mech hay công nhân có được tính lãnh thổ không?',
      answer:
        'Có, miễn là không có quân của đối thủ đang đứng chiếm trên ô đó. Nếu đối thủ đưa quân vào ô có công trình của bạn, họ sẽ giành quyền kiểm soát ô đó (nhưng bạn vẫn hưởng Bonus công trình từ thẻ chung).',
    },
  ],
}

export default scytheGuide
