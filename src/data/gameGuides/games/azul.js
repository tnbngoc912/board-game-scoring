const azulGuide = {
  slug: 'azul',
  updatedAt: '2026-12-22',
  difficulty: 'Dễ làm quen (1.8 / 5) — học luật trong 5 phút nhưng rất sâu về đọc bàn và chặn đối thủ',
  overview: [
    'Azul diễn ra qua nhiều vòng (thường 5 đến 6 vòng) cho đến khi có ít nhất một người chơi hoàn thành trọn vẹn một hàng ngang gồm 5 viên gạch trên bức tường (Wall). Khi điều kiện này kích hoạt, cả bàn vẫn hoàn tất phần trang trí tường và tính điểm của vòng hiện tại rồi mới cộng thêm các mốc thưởng lớn cuối ván.',
    'Khác với nhiều game chỉ cộng điểm một lần ở cuối trận, điểm trong Azul được tính liên tục sau mỗi vòng (từ gạch đặt lên tường trừ điểm hàng sàn vỡ) rồi mới chốt thưởng hàng ngang, cột dọc và bộ màu. Trên HomeBoard, tựa game dành cho 2–4 người chơi (30–45 phút) và dùng bảng tính nhanh theo cột Tổng để bạn ghi nhận kết quả cuối ván, xếp hạng và lưu lịch sử nhóm.',
  ],
  scoringGuide: [
    {
      title: '1. Điểm đặt gạch lên tường sau mỗi vòng (Tile Placement)',
      detail:
        'Mỗi hàng mẫu bên trái đã xếp đầy gạch sẽ chuyển 1 viên sang ô tương ứng trên bức tường 5×5 (lần lượt từ hàng 1 xuống hàng 5). Nếu viên gạch vừa đặt đứng độc lập (không chạm ngang hay dọc với viên nào khác), bạn nhận 1 điểm. Nếu nó nối liền thành một chuỗi ngang hoặc chuỗi dọc liên tục, bạn đếm tổng số viên trong chuỗi đó để cộng điểm. Trường hợp viên gạch tạo đồng thời cả chuỗi ngang lẫn chuỗi dọc, bạn cộng cả hai chuỗi (viên vừa đặt được tính vào cả hai).',
    },
    {
      title: '2. Điểm trừ ở hàng sàn (Floor Line)',
      detail:
        'Mọi viên gạch thừa không xếp được vào hàng mẫu, cùng với token Người đi đầu (-1), đều rơi xuống hàng sàn và bị trừ điểm cuối vòng theo thứ tự: -1, -1, -2, -2, -2, -3, -3 (tối đa -14 điểm trong một vòng). Nếu số ô bị trừ vượt quá điểm hiện có, điểm tổng của người chơi chỉ dừng lại ở 0 chứ không bao giờ bị âm.',
    },
    {
      title: '3. Thưởng hoàn thiện hàng ngang cuối ván (+2 điểm / hàng)',
      detail:
        'Mỗi hàng ngang đủ cả 5 viên gạch trên tường mang về thêm 2 điểm thưởng. Vì chính việc hoàn thiện 1 hàng ngang là điều kiện kích hoạt kết thúc ván, người chủ động đóng game luôn có tối thiểu +2 điểm từ mục này.',
    },
    {
      title: '4. Thưởng hoàn thiện cột dọc cuối ván (+7 điểm / cột)',
      detail:
        'Mỗi cột dọc đủ cả 5 viên gạch mang về +7 điểm. Đây là nguồn điểm rất hiệu quả và thường tạo cách biệt quyết định giữa các người chơi đã quen nhịp tính chuỗi.',
    },
    {
      title: '5. Thưởng hoàn thiện bộ 5 viên cùng màu (+10 điểm / màu)',
      detail:
        'Nếu bạn đặt đủ cả 5 viên cùng một màu lên tường (mỗi hàng đúng 1 viên), bạn nhận ngay +10 điểm thưởng. Hoàn thành được 1 đến 2 bộ màu kèm vài cột dọc thường đưa điểm tổng vượt mốc 75–90 điểm.',
    },
  ],
  scoringExample: {
    title: 'Ví dụ tính điểm cuối ván Azul của một người chơi',
    breakdown: [
      'Điểm tích lũy trên thanh điểm sau 5 vòng (đã trừ hàng sàn qua các vòng): 52 điểm',
      'Hoàn thiện 2 hàng ngang đủ 5 viên: 2 × 2 = +4 điểm',
      'Hoàn thiện 2 cột dọc đủ 5 viên: 2 × 7 = +14 điểm',
      'Hoàn thiện 1 bộ 5 viên màu xanh dương: 1 × 10 = +10 điểm',
    ],
    totalNote: 'Tổng điểm cuối ván = 52 + 4 + 14 + 10 = 80 điểm (nhập 80 vào cột Tổng trên HomeBoard).',
  },
  scoringTable: {
    title: 'Bảng so sánh các nguồn điểm và mức phạt trong Azul',
    caption: 'Đánh giá nhanh biên độ điểm, rủi ro bị chặn và giai đoạn tối ưu',
    headers: ['Nguồn điểm', 'Mức điểm thực tế/ván', 'Tính chất', 'Giai đoạn tối ưu'],
    rows: [
      ['Đặt gạch tạo chuỗi (ngang + dọc)', '45–65 điểm', 'Tích lũy từng vòng, ổn định', 'Vòng 2–5 (gom cụm ở cột giữa)'],
      ['Hoàn thiện hàng ngang (+2/hàng)', '2–6 điểm', 'Thấp nhưng dùng để đóng ván', 'Vòng 5–6 (chủ động chốt khi dẫn trước)'],
      ['Hoàn thiện cột dọc (+7/cột)', '7–21 điểm', 'Mạnh, dễ giữ thế chủ động', 'Vòng 3–6 (ưu tiên cột 2, 3, 4)'],
      ['Bộ 5 viên cùng màu (+10/màu)', '10–20 điểm', 'Điểm bùng nổ nhưng dễ bị canh chặn', 'Lên khung sớm, hoàn tất vòng cuối'],
      ['Điểm trừ hàng sàn (Floor Line)', '-2 đến -14 điểm/vòng', 'Không kéo điểm xuống dưới 0', 'Quản lý kỹ ở vòng 4–5 (dễ ôm gạch thừa)'],
    ],
  },
  tieBreaker:
    'Nếu hai hoặc nhiều người chơi có cùng tổng điểm cao nhất, người hoàn thiện được nhiều hàng ngang đủ 5 viên trên tường hơn sẽ giành chiến thắng. Nếu số hàng ngang hoàn thiện vẫn bằng nhau, các người chơi đó cùng chia sẻ chiến thắng (đồng hạng nhất).',
  callout: {
    type: 'warning',
    title: 'Quy tắc vàng giao điểm chữ T & chữ thập: Đếm cả hai chuỗi',
    text: 'Khi đặt 1 viên gạch nối liền cả chuỗi ngang lẫn chuỗi dọc, viên gạch vừa đặt PHẢI được tính hai lần — một lần cho hàng ngang, một lần cho cột dọc. Ví dụ nối thành 3 viên ngang và 4 viên dọc sẽ nhận 3 + 4 = 7 điểm (không phải 6 điểm). Đây là lỗi cộng sót phổ biến nhất trên bàn chơi Azul.',
  },
  caseStudies: [
    {
      title: 'Tình huống 1: Hàng sàn trừ vượt quá số điểm đang có',
      scenario:
        'Cuối vòng 1, người chơi A đặt được 2 viên gạch rời (được 2 điểm) nhưng phải ôm token Người đi đầu và 3 viên gạch thừa trên hàng sàn (-1, -1, -2, -2 = -6 điểm).',
      ruling:
        'Theo luật chính thức, điểm của người chơi không bao giờ tụt xuống dưới 0. Sau khi cộng 2 rồi trừ 6, chốt điểm của A dừng lại ở 0 chứ không ghi -4.',
      takeaway:
        'Ở vòng 1 khi điểm đang thấp, đôi khi chủ động nhận sớm token Người đi đầu (-1) để giành lượt mở vòng 2 lại cực kỳ có lợi nếu hàng sàn chưa bị đầy.',
    },
    {
      title: 'Tình huống 2: Bốc gạch nhưng không có hàng mẫu hợp lệ để xếp',
      scenario:
        'Ở lượt cuối vòng 4, người chơi B bắt buộc phải bốc 3 viên màu xanh từ khu trung tâm, nhưng hàng mẫu 1–3 đã đầy, hàng 4 đang chứa màu khác, còn hàng 5 trên tường đã có sẵn viên xanh.',
      ruling:
        'Luật cấm đặt gạch vào hàng mẫu mà màu đó đã tồn tại trên bức tường cùng hàng ngang. Toàn bộ 3 viên gạch xanh mà B vừa bốc phải rơi thẳng xuống hàng sàn và chịu phạt theo các ô trống tiếp theo.',
      takeaway:
        'Cuối mỗi vòng hãy luôn đếm trước số màu còn lại ở trung tâm và trên đĩa để tránh bị ép "ôm bom" ở lượt chốt.',
    },
    {
      title: 'Tình huống 3: Đóng ván sớm khi hàng ngang chưa mang lại lợi thế',
      scenario:
        'Cuối vòng 5, người chơi C hoàn thiện hàng ngang số 1 (+2 điểm) để kích hoạt kết thúc ván khi đang dẫn trước 6 điểm trên thanh điểm.',
      ruling:
        'Ván đấu vẫn tiếp tục hoàn tất phần đặt gạch của toàn bộ người chơi trong vòng 5 rồi mới cộng thưởng cuối ván. Nếu đối thủ D kịp hoàn thiện 1 cột dọc (+7) và 1 bộ màu (+10) trong cùng vòng đó, D sẽ lật ngược thế cờ dù C là người đóng ván.',
      takeaway:
        'Trước khi quyết định chốt hàng ngang thứ 5, hãy nhẩm nhanh tổng thưởng cột dọc (+7) và bộ màu (+10) mà đối thủ có thể ăn trong vòng này.',
    },
  ],
  commonMistakes: [
    'Đếm thiếu viên gạch vừa đặt khi tạo giao điểm chữ T hoặc chữ thập: viên mới phải được tính vào cả chuỗi ngang lẫn chuỗi dọc.',
    'Để điểm bị âm dưới 0 sau khi trừ hàng sàn: theo luật chuẩn, điểm thấp nhất là 0, không ghi số âm.',
    'Quên nhặt token Người đi đầu (-1) vào hàng sàn khi là người đầu tiên bốc gạch từ khu vực trung tâm bàn chơi.',
    'Xếp gạch vào một hàng mẫu mà màu đó đã có sẵn trên tường ở cùng hàng ngang — luật cấm điều này, toàn bộ gạch lấy phải rơi thẳng xuống hàng sàn.',
  ],
  beginnerTips: [
    'Ưu tiên xây cụm gạch dính liền ở 2–3 cột giữa (cột 2, 3, 4) ngay từ vòng 1–2 để mỗi viên đặt xuống đều ăn combo cả ngang lẫn dọc.',
    'Hàng mẫu số 4 và số 5 rất dễ bị kẹt dở dang sang vòng sau; chỉ đặt gạch vào đó khi bạn nhìn thấy đủ số lượng màu cần thiết trên các đĩa.',
    'Theo dõi bảng của đối thủ ở vòng 4–5: đôi khi ép đối thủ ôm 4–5 viên gạch thừa xuống sàn (-8 đến -11 điểm) hiệu quả hơn là cố kiếm thêm 3 điểm cho mình.',
    'Đừng quá cố chấp đóng ván sớm chỉ để ăn +2 điểm hàng ngang nếu đối thủ đang sẵn sàng hoàn tất 2 cột dọc (+14) hoặc 1 bộ màu (+10).',
  ],
  advancedTips: [
    'Tính trước nhịp hết gạch của túi rút: một ván Azul có đúng 20 viên mỗi màu. Ở vòng 4–5, nếu thấy màu bạn cần đã nằm nhiều trên tường hoặc trong hộp bỏ, hãy chuyển sớm sang mục tiêu cột dọc hoặc bộ màu khác thay vì chờ đợi mù quáng.',
    'Chủ động lấy token Người đi đầu đúng lúc: ở vòng 2–4, hy sinh -1 điểm để được đi trước và gom trọn 3–4 viên màu khan hiếm ở đĩa đầu tiên thường mang lại chênh lệch +6 đến +10 điểm so với đi cuối.',
    'Dùng hàng mẫu 4–5 làm "kho tạm" có kiểm soát: đôi khi đặt 2 viên cùng màu vào hàng 5 giúp bạn né được phạt sàn ở vòng hiện tại, miễn là bạn kiểm soát được màu đó để không tự khóa mình ở vòng sau.',
    'Kỹ thuật ép lượt (hate-drafting) ở bàn 2–3 người: quan sát ô còn trống duy nhất của đối thủ trên tường và bốc sạch màu đó khỏi đĩa nếu số gạch ít, buộc họ phải nhận gạch lẻ rơi thẳng xuống hàng sàn -2/-3.',
  ],
  customFaqs: [
    {
      question: 'Trong Azul, nếu điểm bị trừ ở hàng sàn lớn hơn điểm hiện có thì có bị âm không?',
      answer:
        'Không. Theo luật chính thức của Azul, điểm của người chơi không bao giờ giảm xuống dưới 0. Nếu bạn đang có 2 điểm mà hàng sàn bị trừ 4 điểm, điểm của bạn chỉ dừng lại ở 0.',
    },
    {
      question: 'Đặt một viên gạch tạo cả hàng ngang lẫn cột dọc trong Azul được tính điểm thế nào?',
      answer:
        'Bạn đếm tổng số viên liên tiếp của hàng ngang chứa viên đó, rồi cộng thêm tổng số viên liên tiếp của cột dọc chứa viên đó. Viên gạch vừa đặt được tính vào cả hai chuỗi.',
    },
    {
      question: 'Khi nào một ván Azul kết thúc?',
      answer:
        'Ván đấu kết thúc ngay sau giai đoạn trang trí tường của vòng mà có ít nhất một người chơi hoàn thiện trọn vẹn 1 hàng ngang 5 viên gạch. Sau đó mọi người mới tính thêm thưởng hàng ngang (+2), cột dọc (+7) và bộ 5 viên cùng màu (+10).',
    },
    {
      question: 'Nếu một hàng mẫu ở vòng cuối chưa đầy gạch thì có bị trừ điểm hay chuyển lên tường không?',
      answer:
        'Không. Các hàng mẫu chưa đầy vẫn giữ nguyên ở đó (không bị trừ điểm, không được chuyển lên tường). Chỉ những viên gạch nằm ở hàng sàn mới bị trừ điểm cuối vòng.',
    },
    {
      question: 'Hai người bằng điểm cuối ván Azul thì phân xử hòa ra sao?',
      answer:
        'Người có nhiều hàng ngang hoàn thiện đủ 5 viên trên tường hơn sẽ thắng. Nếu số hàng ngang hoàn thiện vẫn bằng nhau thì hai người đồng chiến thắng.',
    },
  ],
}

export default azulGuide
