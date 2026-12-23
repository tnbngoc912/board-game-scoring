const article = {
  slug: 'meo-choi-azul-cho-nguoi-moi-dat-diem-cao',
  title: 'Mẹo Chơi Azul Cho Người Mới: 5 Chiến Thuật Dễ Đạt 80+ Điểm',
  excerpt:
    'Làm sao hạn chế bị trừ điểm hàng sàn, xây cụm ăn điểm kép ở 3 cột giữa và chốt trọn combo cột dọc +7, bộ 5 màu +10 trong Azul? Tổng hợp 5 nguyên tắc thực chiến kèm bảng điểm chuẩn.',
  category: 'nhap-mon',
  categoryLabel: 'Mẹo & Chiến thuật',
  publishedAt: '2026-12-16',
  updatedAt: '2026-12-22',
  readingMinutes: 9,
  keywords: [
    'mẹo chơi azul',
    'chiến thuật azul',
    'cách chơi azul điểm cao',
    'hướng dẫn tính điểm azul',
    'cách đạt 80 điểm azul',
  ],
  tldr: {
    title: '5 thói quen giúp bạn nâng điểm trung bình Azul từ 50 lên 80+',
    points: [
      'Dồn gạch vào 3 cột giữa (cột 2, 3, 4) ngay từ vòng 1–2 để mỗi viên gạch mới ở vòng sau đều ăn điểm kép cả ngang lẫn dọc.',
      'Tránh đặt mù quáng vào hàng mẫu 4 và 5 nếu chưa chắc sẽ đủ gạch lấp đầy ngay trong cùng vòng đấu.',
      'Ưu tiên hoàn thiện 1–2 cột dọc (+7 điểm) và 1 bộ 5 viên cùng màu (+10 điểm) thay vì chỉ chạy theo hàng ngang (+2 điểm).',
      'Đừng ngại nhận token Người đi đầu (-1) để lấy cụm gạch đẹp; hãy sợ cảnh ôm 4–5 viên gạch thừa rơi sàn (-8 đến -11 điểm).',
    ],
  },
  intro: [
    'Trong những ván Azul đầu tiên, hầu hết người mới chỉ đạt khoảng 45–60 điểm vì thường chọn màu gạch theo cảm tính và hay bị dồn gạch thừa xuống hàng sàn vào cuối vòng. Ngược lại, những người chơi quen tay thường xuyên cán mốc 80–95 điểm dù vẫn dùng đúng lượng gạch như nhau.',
    'Azul hoàn toàn không có yếu tố bài bí mật hay điểm ẩn — toàn bộ bí mật nằm ở cách quản lý nhịp đặt gạch và định vị cụm tường. Chỉ cần điều chỉnh 5 thói quen tính toán thực tế dưới đây, điểm số của bạn sẽ tăng vọt ngay từ ván tiếp theo.',
  ],
  sections: [
    {
      id: 'bang-gia-tri-diem-va-phat-san-azul',
      heading: 'Bảng quy chiếu nhanh: Điểm thưởng cuối trận và mức phạt hàng sàn',
      paragraphs: [
        'Trước khi tối ưu nước đi, hãy nắm thật rõ chênh lệch giữa các nguồn cộng điểm và cái giá cực đắt của việc rơi gạch thừa xuống hàng sàn.',
      ],
      table: {
        caption: 'So sánh giá trị điểm thưởng và mức trừ điểm hàng sàn (Floor Line) trong Azul',
        headers: ['Hạng mục', 'Điều kiện / Số lượng', 'Điểm tác động', 'Lưu ý chiến thuật & Tie-breaker'],
        rows: [
          ['Hàng ngang hoàn thiện', 'Đủ 5 viên cùng 1 hàng ngang', '+2 điểm', 'Kích hoạt kết thúc ván; LÀ tiêu chí tie-breaker'],
          ['Cột dọc hoàn thiện', 'Đủ 5 viên cùng 1 cột dọc', '+7 điểm', 'Không tính vào tie-breaker nhưng điểm rất cao'],
          ['Bộ 5 viên cùng màu', 'Đủ 5 viên cùng màu trên tường', '+10 điểm', 'Không tính vào tie-breaker; nguồn bứt phá chính'],
          ['Rơi sàn 1–2 viên', 'Token đi đầu + 0/1 gạch thừa', '-1 / -2 điểm', 'Chấp nhận được nếu đổi lấy quyền chọn trước'],
          ['Rơi sàn 3–4 viên', '3 hoặc 4 gạch thừa cuối vòng', '-4 / -6 điểm', 'Bắt đầu gây tụt hạng đáng kể'],
          ['Rơi sàn 5–7 viên', '5 / 6 / 7 gạch thừa cuối vòng', '-8 / -11 / -14 điểm', 'Có thể xóa sạch công sức của cả 1 vòng chơi'],
        ],
      },
      callout: {
        type: 'warning',
        title: 'Đừng nhầm luật trừ điểm hàng sàn lũy tiến',
        text: '7 ô hàng sàn trong Azul có mức phạt tăng dần là -1, -1, -2, -2, -2, -3, -3. Vì vậy rơi thêm viên thứ 5 trở đi rất đau — ví dụ từ 4 viên (-6) lên 6 viên (-11) chỉ chênh 2 viên gạch nhưng bạn mất thêm tận 5 điểm.',
      },
    },
    {
      id: 'uu-tien-xay-cum-o-giua-tuong',
      heading: '1. Xây cụm gạch dính liền ở 3 cột giữa ngay từ vòng 1–2',
      paragraphs: [
        'Mỗi viên gạch đứng cô lập trên tường chỉ cho đúng 1 điểm. Ngược lại, một viên gạch lấp vào giao điểm của một hàng ngang 3 viên và một cột dọc 3 viên mang lại tới 6 điểm ngay lập tức (3 ngang + 3 dọc).',
        'Thay vì đặt gạch rải rác ở cột 1 và cột 5 (hai mép tường ít hướng nối liền nhất), hãy tập trung lấp dần cột 2, cột 3 và cột 4 theo hình chữ thập hoặc hình khối chữ nhật dính liền từ vòng đầu. Nhờ vậy, gần như mọi viên gạch bạn đặt ở vòng 3–5 đều tự động ăn điểm kép theo cả hai chiều.',
      ],
      callout: {
        type: 'info',
        title: 'Ví dụ con số thực tế về sức mạnh của cụm gạch',
        text: 'Cùng đặt 5 viên gạch trong 1 vòng: nếu xếp rời rạc bạn chỉ nhận đúng 5 điểm. Nhưng nếu 5 viên đó đều bám sát vào cụm 3×3 ở giữa tường, tổng điểm ngay trong vòng có thể đạt 18–22 điểm — chênh lệch tới gần 15 điểm chỉ sau 1 vòng đấu.',
      },
    },
    {
      id: 'can-than-hang-4-va-hang-5',
      heading: '2. Không đặt mù quáng vào hàng mẫu 4 và 5',
      paragraphs: [
        'Hàng mẫu số 4 và số 5 bên trái bảng cá nhân là cái bẫy lớn nhất với người mới chơi. Khi bạn đặt 1–2 viên vào hàng 5 mà cuối vòng không gom đủ số gạch còn lại để đẩy lên tường, màu gạch đó sẽ bị khóa chết sang tận vòng sau và làm tê liệt khả năng xoay xở của bạn.',
        'Nguyên tắc an toàn để giữ bảng luôn thông thoáng là:',
      ],
      bullets: [
        'Chỉ bỏ gạch vào hàng 4 hoặc 5 khi bạn nhặt được một cụm lớn (ít nhất 3 viên cùng màu trong 1 lượt), hoặc nhìn thấy rõ trên các đĩa vẫn còn đủ số viên màu đó để chốt trong vòng hiện tại.',
        'Ưu tiên hoàn tất hàng 1, 2 và 3 trước vì chỉ cần 1–3 viên là lên tường ngay, giúp xoay vòng nhanh và sớm tạo nhân (lõi cụm) ở 3 cột giữa.',
        'Kiểm tra xem màu bạn định đặt vào hàng 4–5 đã tồn tại trên hàng ngang tương ứng của bức tường chưa — nếu rồi, bạn không được phép đặt màu đó vào hàng đó nữa.',
      ],
    },
    {
      id: 'chon-muc-tieu-cot-doc-7-va-bo-mau-10',
      heading: '3. Nhắm rõ 1–2 cột dọc (+7) và 1 bộ màu (+10) từ vòng 3',
      paragraphs: [
        'Hãy nhìn lại bảng thưởng ở trên: hoàn thành 1 hàng ngang chỉ được +2 điểm (dù nó kích hoạt kết thúc ván), trong khi 1 cột dọc mang về +7 điểm và 1 bộ 5 viên cùng màu mang về tới +10 điểm.',
        'Vì vậy từ đầu vòng 3, bạn nên dừng lại 10 giây soi bức tường của mình: màu nào bạn đã có 3 viên trên tường? Cột nào ở giữa đã có 3–4 viên? Hãy dồn ưu tiên lấy những màu gạch phục vụ đồng thời cả mục tiêu cột dọc lẫn bộ màu. Chỉ cần chốt được 2 cột dọc (+14) và 1 bộ màu (+10), bạn đã nắm chắc 24 điểm thưởng cuối trận — đủ để vượt mặt hầu hết đối thủ.',
      ],
      callout: {
        type: 'tip',
        title: 'Mẹo đọc nhịp màu theo đường chéo',
        text: 'Trên bức tường Azul, mỗi màu xuất hiện đúng 1 lần trên mỗi hàng và mỗi cột theo đường chéo. Nhờ đặc điểm này, nếu bạn quyết định gom bộ 5 viên cùng màu (ví dụ màu Xanh Dương), hãy xác định sớm vị trí Xanh Dương ở hàng 4 và 5 để không lỡ đặt màu khác chắn mất nhịp.',
      },
    },
    {
      id: 'kiem-soat-token-di-dau-va-hang-san',
      heading: '4. Đừng sợ nhặt token Người đi đầu (-1) nếu ăn được cụm gạch đẹp',
      paragraphs: [
        'Rất nhiều người mới né tránh khu vực trung tâm chỉ vì ngại mất -1 điểm từ token Người đi đầu. Thực tế trong Azul, quyền được chọn gạch ĐẦU TIÊN ở vòng sau thường có giá trị tương đương 4–6 điểm, vì bạn được lấy nguyên cụm gạch đẹp ở đĩa trước khi đối thủ kịp chia lẻ hoặc lấy mất màu bạn cần.',
        'Ngược lại, thứ bạn thực sự phải dè chừng là tình huống cuối vòng bị đối thủ "ép" nhặt một cụm 4–5 viên màu mình không có chỗ đặt và phải thả toàn bộ xuống sàn (-8 đến -11 điểm). Hãy luôn để ý số lượng gạch còn lại trên bàn vào cuối mỗi vòng để tránh bị rơi vào thế "ôm bom".',
      ],
    },
    {
      id: 'quan-sat-thoi-diem-dong-game',
      heading: '5. Tính nhịp đóng ván ở vòng 5 (và nhớ luật tie-breaker)',
      paragraphs: [
        'Azul không có số vòng cố định — ván đấu sẽ kết thúc ngay cuối vòng có bất kỳ người chơi nào hoàn thành được 1 hàng ngang đủ 5 viên gạch. Ở vòng 4–5, hãy thường xuyên liếc sang bảng của người dẫn đầu hoặc người ngồi cạnh:',
      ],
      bullets: [
        'Chủ động đóng ván sớm ở vòng 5: Nếu thấy đối thủ đang chờ thêm 1 vòng nữa để hoàn thành liền 2 cột dọc (+14) hoặc bộ màu (+10), việc bạn chốt hàng ngang thứ 5 sớm dù chỉ ăn +2 điểm lại là nước đi cắt đường sống và quyết định chiến thắng.',
        'Kéo dài ván nếu bạn đang tích cực hơn: Nếu bạn còn 1–2 lượt nữa là chốt bộ màu +10, hãy tạm tránh đặt viên cuối vào hàng ngang sắp đầy để kéo ván sang vòng 6.',
        'Nhớ kỹ luật phân xử hòa: Nếu cuối ván bằng điểm nhau, người có nhiều hàng ngang đủ 5 viên trên Wall hơn sẽ thắng (cột dọc và bộ màu không được tính).',
      ],
    },
  ],
  relatedGameSlugs: ['azul', 'wingspan', 'concordia'],
  faqs: [
    {
      question: 'Trong Azul, nên ưu tiên hoàn thiện hàng ngang hay cột dọc trước?',
      answer:
        'Cột dọc thưởng +7 điểm trong khi hàng ngang chỉ thưởng +2 điểm (và lại kích hoạt kết thúc ván). Vì vậy hãy ưu tiên xây cột dọc ở 3 cột giữa trước, và chỉ chốt hàng ngang khi bạn đã sẵn sàng kết thúc trận đấu hoặc muốn chặn đối thủ hoàn thiện combo lớn ở vòng sau.',
    },
    {
      question: 'Bao nhiêu điểm trong Azul được xem là chơi giỏi?',
      answer:
        'Ở bàn 2–4 người, đạt 75–85 điểm là mức chơi tốt, còn vượt mốc 90–100 điểm thường đồng nghĩa với việc bạn hoàn thiện được ít nhất 2 cột dọc, 1–2 bộ màu và hạn chế tối đa điểm trừ hàng sàn.',
    },
    {
      question: 'Có mẹo nào để không tính nhầm điểm khi đặt gạch liền kề trong Azul?',
      answer:
        'Hãy đếm tách bạch hai lần: đếm tổng số viên liên tiếp theo chiều ngang (nếu >= 2 viên), sau đó đếm tổng số viên liên tiếp theo chiều dọc (nếu >= 2 viên) rồi cộng hai số lại. Nếu viên mới đứng hoàn toàn một mình không chạm cạnh nào thì chỉ cộng 1 điểm.',
    },
    {
      question: 'Nếu bị rơi quá 7 viên gạch xuống hàng sàn trong cùng 1 vòng thì tính thế nào?',
      answer:
        'Hàng sàn chỉ có tối đa 7 ô (tổng mức phạt tối đa là -14 điểm trong một vòng). Các viên gạch thừa từ viên thứ 8 trở đi được bỏ thẳng vào nắp hộp (bỏ đi) chứ không bị trừ thêm điểm nữa.',
    },
    {
      question: 'Trong Azul có thể bị âm điểm khi rơi sàn ở vòng 1 không?',
      answer:
        'Không. Tổng điểm trên bảng Azul không bao giờ xuống dưới 0. Nếu bạn mới có 2 điểm mà bị phạt -4 điểm ở hàng sàn, điểm của bạn chỉ dừng lại ở mức 0 chứ không tính thành -2.',
    },
  ],
}

export default article
