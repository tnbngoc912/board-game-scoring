const scytheGuide = {
  slug: 'scythe',
  updatedAt: '2026-12-22',
  difficulty: 'Trung bình khá (3.4 / 5) — Euro quản lý động cơ kết hợp kiểm soát bản đồ',
  overview: [
    'Scythe là tựa board game chiến thuật dành cho 1–7 người chơi (thời lượng tiêu chuẩn khoảng 115 phút) kết hợp chặt chẽ giữa tối ưu hóa động cơ sản xuất (engine building) và kiểm soát khu vực trên bản đồ Đông Âu giả tưởng. Ván đấu kết thúc NGAY LẬP TỨC khi một người chơi đặt ngôi sao thành tựu thứ 6 của mình lên bảng chung (kể cả khi người đó chưa hoàn tất phần hành động còn lại của lượt).',
    'Điểm đặc biệt nhất và cũng dễ tính nhầm nhất của Scythe nằm ở 3 bậc Độ nổi tiếng (Popularity: Bậc 1 từ 0–6, Bậc 2 từ 7–12, Bậc 3 từ 13–18). Người đặt sao thứ 6 không tự động thắng — tất cả người chơi cùng quy đổi thành tích sang Tiền (Coins) theo hệ số Popularity riêng của mình. Bảng điểm trên HomeBoard đã chia sẵn 6 cột chuẩn: Tiền, Ngôi sao, Lãnh thổ, Tài nguyên, Bonus công trình và Phe (exp) để bạn nhập trực tiếp số tiền quy đổi từng mục.',
  ],
  scoringGuide: [
    {
      title: '1. Tiền mặt hiện có (Tiền)',
      detail:
        'Cộng toàn bộ số tiền xu bạn đang giữ ở cuối trận (bao gồm cả tiền kiếm được từ các hành động tầng dưới, Encounter, thẻ Factory hay tiền thưởng tuyển quân). Đây là phần điểm cố định hoàn toàn, không bị ảnh hưởng bởi bậc Popularity của bạn.',
    },
    {
      title: '2. Ngôi sao thành tựu (Ngôi sao)',
      detail:
        'Đếm tổng số ngôi sao bạn đã đặt trên bảng thành tựu (tối đa 6 sao), sau đó nhân với hệ số theo bậc Popularity của bạn: Bậc 1 (0–6) = 3 xu/sao; Bậc 2 (7–12) = 4 xu/sao; Bậc 3 (13–18) = 5 xu/sao. Chênh lệch giữa Bậc 1 và Bậc 3 ở người có 6 sao lên tới 12 xu.',
    },
    {
      title: '3. Lãnh thổ kiểm soát (Lãnh thổ)',
      detail:
        'Đếm số ô lục giác bạn kiểm soát (ô có nhân vật, Mech, công nhân hoặc công trình không bị quân địch chiếm đóng). Lưu ý đặc biệt: ô Nhà máy trung tâm (The Factory) được tính là 3 lãnh thổ! Nhân tổng lãnh thổ với hệ số Popularity: Bậc 1 = 2 xu; Bậc 2 = 3 xu; Bậc 3 = 4 xu.',
    },
    {
      title: '4. Tài nguyên trên lãnh thổ kiểm soát (Tài nguyên)',
      detail:
        'Đếm tổng số khối tài nguyên (gỗ, dầu, sắt, lương thực) nằm trên các ô lãnh thổ BẠN ĐANG KIỂM SOÁT, chia cho 2 (làm tròn xuống thành từng cặp 2 tài nguyên), rồi nhân hệ số Popularity: Bậc 1 = 1 xu/cặp; Bậc 2 = 2 xu/cặp; Bậc 3 = 3 xu/cặp. Tài nguyên nằm trên ô đã bị địch cướp không được tính cho bạn mà tính cho kẻ chiếm ô.',
    },
    {
      title: '5. Bonus công trình (Bonus công trình)',
      detail:
        'Kiểm tra thẻ Bonus công trình chung của ván đấu (ví dụ: số ô công trình liền kề hồ, số công trình trên nông trại/lãnh nguyên, hoặc các ô tạo thành đường thẳng) để cộng thưởng cố định theo mốc ghi trên thẻ (thường từ 2 đến 9 xu). Hạng mục này không nhân với Popularity.',
    },
    {
      title: '6. Phe (exp — Bản mở rộng)',
      detail:
        'Dành cho các điểm thưởng đặc thù từ bản mở rộng (ví dụ token bẫy của Togawa, token cờ của Albion trong Invaders from Afar, hoặc các hiệu ứng chấm điểm bổ sung của Wind Gambit / The Rise of Fenris). Nếu chơi bản gốc, để trống hoặc nhập 0.',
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
  scoringTable: {
    title: 'Bảng hệ số quy đổi theo 3 bậc Popularity trong Scythe',
    caption: 'Cột Tiền, Bonus công trình và Phe (exp) là điểm cố định; 3 cột còn lại nhân trực tiếp theo bậc Popularity',
    headers: ['Hạng mục điểm (Cột API)', 'Bậc 1 (0–6)', 'Bậc 2 (7–12)', 'Bậc 3 (13–18)'],
    rows: [
      ['Ngôi sao', '3 xu / ngôi sao', '4 xu / ngôi sao', '5 xu / ngôi sao'],
      ['Lãnh thổ (The Factory = 3 ô)', '2 xu / lãnh thổ', '3 xu / lãnh thổ', '4 xu / lãnh thổ'],
      ['Tài nguyên (làm tròn xuống theo cặp 2)', '1 xu / cặp', '2 xu / cặp', '3 xu / cặp'],
      ['Tiền', 'Giá trị thực (không nhân)', 'Giá trị thực (không nhân)', 'Giá trị thực (không nhân)'],
      ['Bonus công trình', 'Theo mốc thẻ (không nhân)', 'Theo mốc thẻ (không nhân)', 'Theo mốc thẻ (không nhân)'],
      ['Phe (exp)', 'Theo luật phe/bản mở rộng', 'Theo luật phe/bản mở rộng', 'Theo luật phe/bản mở rộng'],
    ],
  },
  tieBreaker:
    'Nếu hai người bằng tổng số tiền, xét phân xử hòa lần lượt theo: (1) Tổng số Công nhân, Công trình, Tuyển quân (Recruits), Nâng cấp (Upgrades) và Mech đã triển khai → (2) Sức mạnh (Power) còn lại → (3) Độ nổi tiếng (Popularity) → (4) Tổng số tài nguyên → (5) Số lãnh thổ kiểm soát → (6) Số ngôi sao đã đặt.',
  callout: {
    type: 'warning',
    title: 'Sao thứ 6 cắt ngang lượt ngay lập tức — đừng đánh nốt hành động tầng dưới!',
    text: 'Khoảnh khắc một người đặt ngôi sao thành tựu thứ 6 lên bảng chung, ván đấu chấm dứt NGAY LẬP TỨC. Nếu bạn vừa hoàn thành sao thứ 6 nhờ hành động tầng trên (ví dụ: đạt mốc Popularity hoặc thắng trận chiến), bạn KHÔNG được thực hiện tiếp hành động tầng dưới trong lượt đó — và đối thủ cũng không có thêm lượt gỡ.',
  },
  caseStudies: [
    {
      title: 'Tình huống 1: Thắng 6 sao nhưng vẫn thua người 4 sao vì rớt Popularity',
      scenario:
        'Người chơi A vội vàng tấn công ô có 3 công nhân của đối thủ để giành ngôi sao chiến đấu thứ 2, đặt sao thứ 6 và kết thúc ván. Nhưng cái giá là Popularity của A tụt từ 7 (Bậc 2) xuống 4 (Bậc 1). Người chơi B mới chỉ có 4 sao nhưng giữ chắc Popularity = 13 (Bậc 3) và kiểm soát The Factory.',
      ruling:
        'Theo đúng luật, A chỉ được nhân hệ số Bậc 1 (6×3 = 18 xu từ sao + 2 xu/lãnh thổ), trong khi B hưởng hệ số Bậc 3 (4×5 = 20 xu từ sao + 12 xu riêng ô The Factory + 4 xu mỗi ô thường). B thắng ngược dù ít hơn tới 2 sao.',
      takeaway:
        'Trước khi thực hiện một pha giao tranh đuổi công nhân đối thủ, hãy tính ngay chi phí cơ hội của việc tụt 1 bậc Popularity (thường mất 15–25 xu cuối ván).',
    },
    {
      title: 'Tình huống 2: Tranh cãi quyền kiểm soát ô có công trình và tài nguyên',
      scenario:
        'Trên một ô nông trại có 1 công trình (Mill) của người chơi A cùng 4 khối lương thực. Lượt áp chót, người chơi B di chuyển 1 Mech vào ô đó (không có quân A đứng bảo vệ).',
      ruling:
        'B chiếm quyền kiểm soát ô đó ngay khi đứng lên ô: khi chấm điểm, B được tính +1 Lãnh thổ và hưởng toàn bộ 4 khối lương thực (= 2 cặp) trên ô đó. Tuy nhiên, nếu công trình Mill thỏa điều kiện thẻ Bonus công trình của ván đấu, A vẫn là người hưởng điểm Bonus công trình đó (trừ khi luật thẻ ghi rõ ngược lại).',
      takeaway:
        'Ở 2 lượt cuối, không bao giờ để lại đống tài nguyên lớn trên ô chỉ có công trình mà không có ít nhất 1 nhân vật hoặc Mech canh giữ.',
    },
    {
      title: 'Tình huống 3: Đặt sao thứ 6 bằng hành động tầng trên có được làm hành động tầng dưới?',
      scenario:
        'Người chơi C thực hiện hành động tầng trên là Bolster để lên sao Power thứ 6. Sau khi đặt sao, C định chạy tiếp hành động tầng dưới (Build) để lấy thêm 3 xu và hoàn thành Bonus công trình.',
      ruling:
        'Không hợp lệ. Luật chính thức của Scythe quy định ván đấu kết thúc ngay khoảnh khắc ngôi sao thứ 6 được đặt lên bảng (ngoại lệ duy nhất là một số năng lực đặc biệt như việc Saxony có thể đặt nhiều hơn 6 sao, hoặc hành động phải hoàn tất trước khi kiểm tra). Trong tình huống này, C không được làm tiếp hành động tầng dưới Build.',
      takeaway:
        'Nếu muốn ăn thêm tiền và công trình từ hành động tầng dưới, hãy làm theo thứ tự giúp sao thứ 6 nổ ra ở bước cuối cùng của lượt thay vì giữa lượt.',
    },
  ],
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
  advancedTips: [
    'Quản trị nhịp độ ván đấu theo đồng hồ 16–20 lượt: nếu bàn có phe tốc độ cao (như Rusviet hoặc Crimea), hãy ưu tiên lấy thẻ Factory sớm và chạy hành động tầng dưới hiệu quả để không bị ngắt ván khi mới chỉ có 2–3 sao.',
    'Canh thời điểm mở Khóa ô (Spread): thay vì dồn 4 công nhân và 2 Mech trên cùng một ô, hãy rải từng công nhân ra các ô giáp ranh trước lượt kết thúc ván để nhân 3–4 lần số ô lãnh thổ mà không tốn thêm tài nguyên.',
    'Tối ưu hóa hành động sản xuất cuối cùng: trước khi ván đấu sắp kết thúc 1 lượt, một cú Produce để lại 4–6 tài nguyên ở Popularity Bậc 3 có thể đổi ngay thành 6–9 xu, hiệu quả ngang với cả một công trình lớn.',
    'Theo dõi chặt Power và thẻ Combat của đối thủ khi có tranh chấp The Factory: một trận thua ở lượt cuối vừa mất quyền kiểm soát 3 lãnh thổ (9–12 xu) vừa mất sạch tài nguyên đang chất trên ô trung tâm.',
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
    {
      question: 'Nếu chơi bản gốc không dùng bản mở rộng thì cột "Phe (exp)" trên HomeBoard nhập gì?',
      answer:
        'Bạn chỉ cần để trống hoặc nhập 0. Cột này được thiết kế sẵn cho các điểm thưởng đặc thù khi nhóm bạn chơi kèm bản mở rộng như Invaders from Afar, The Wind Gambit hoặc The Rise of Fenris.',
    },
  ],
}

export default scytheGuide
