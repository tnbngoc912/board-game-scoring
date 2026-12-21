const azulGuide = {
  slug: 'azul',
  updatedAt: '2026-12-21',
  difficulty: 'Dễ làm quen (1.8 / 5) — học luật trong 5 phút',
  overview: [
    'Azul diễn ra qua nhiều vòng (thường 5 đến 6 vòng) cho đến khi có ít nhất một người chơi hoàn thành trọn vẹn một hàng ngang gồm 5 viên gạch trên bức tường (Wall). Khi điều kiện này kích hoạt, mọi người vẫn hoàn tất phần tính điểm của vòng hiện tại rồi mới cộng thêm thưởng cuối ván.',
    'Khác với nhiều game chỉ cộng điểm một lần ở cuối trận, điểm trong Azul được tính liên tục sau mỗi vòng (từ gạch đặt lên tường trừ điểm sàn vỡ) rồi mới cộng các mốc thưởng lớn ở cuối game. Vì bảng điểm trên HomeBoard theo kiểu nhập tổng điểm cuối ván, bạn có thể theo dõi điểm từng vòng trên thanh điểm của bảng cá nhân hoặc cộng lại toàn bộ để ghi nhận kết quả chuẩn xác.',
  ],
  scoringGuide: [
    {
      title: '1. Điểm đặt gạch lên tường sau mỗi vòng (Tile Placement)',
      detail:
        'Mỗi hàng mẫu bên trái đầy gạch sẽ chuyển 1 viên sang ô tương ứng trên tường 5×5 (từ trên xuống dưới). Nếu viên gạch vừa đặt đứng độc lập (không chạm ngang hay dọc với viên nào khác), bạn nhận 1 điểm. Nếu nó nối liền thành một hàng ngang hoặc cột dọc liên tục, bạn đếm tổng số viên trong chuỗi đó để cộng điểm. Trường hợp viên gạch tạo đồng thời cả chuỗi ngang lẫn chuỗi dọc, bạn cộng cả hai chuỗi (viên vừa đặt được tính 2 lần).',
    },
    {
      title: '2. Điểm trừ ở hàng sàn (Floor Line)',
      detail:
        'Mọi viên gạch thừa không xếp được vào hàng mẫu, cùng với token Người đi đầu (-1), đều rơi xuống hàng sàn và bị trừ điểm cuối vòng theo thứ tự: -1, -1, -2, -2, -2, -3, -3 (tối đa -14 điểm trong một vòng). Lưu ý điểm tổng của người chơi không bao giờ tụt xuống dưới 0.',
    },
    {
      title: '3. Thưởng hoàn thiện hàng ngang cuối ván (+2 điểm / hàng)',
      detail:
        'Mỗi hàng ngang đủ cả 5 viên gạch trên tường mang về thêm 2 điểm thưởng. Vì chính việc hoàn thiện 1 hàng ngang kích hoạt kết thúc ván, người chủ động đóng game luôn có tối thiểu +2 điểm từ mục này.',
    },
    {
      title: '4. Thưởng hoàn thiện cột dọc cuối ván (+7 điểm / cột)',
      detail:
        'Mỗi cột dọc đủ cả 5 viên gạch mang về +7 điểm. Đây là nguồn điểm rất mạnh và thường quyết định thắng thua ở những ván đấu căng thẳng giữa các người chơi đã quen luật.',
    },
    {
      title: '5. Thưởng hoàn thiện bộ 5 viên cùng màu (+10 điểm / màu)',
      detail:
        'Nếu bạn đặt đủ cả 5 viên cùng một màu lên tường (mỗi hàng 1 viên), bạn nhận ngay +10 điểm thưởng. Hoàn thành được 1 đến 2 bộ màu thường giúp điểm tổng vượt mốc 75–90 điểm.',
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
  tieBreaker:
    'Nếu hai hoặc nhiều người chơi có cùng tổng điểm cao nhất, người hoàn thiện được nhiều hàng ngang đủ 5 viên trên tường hơn sẽ giành chiến thắng. Nếu số hàng ngang hoàn thiện vẫn bằng nhau, các người chơi đó cùng chia sẻ chiến thắng (đồng hạng nhất).',
  commonMistakes: [
    'Đếm thiếu viên gạch vừa đặt khi tạo giao điểm chữ T hoặc chữ thập: nếu viên mới nối liền 3 viên ngang và 4 viên dọc, bạn nhận 3 + 4 = 7 điểm (không phải 6 điểm).',
    'Để điểm bị âm dưới 0 sau khi trừ hàng sàn: theo luật chuẩn, điểm thấp nhất là 0, không ghi số âm.',
    'Quên nhặt token Người đi đầu (-1) khi là người đầu tiên bốc gạch từ khu vực trung tâm bàn chơi.',
    'Xếp gạch vào một hàng mẫu mà màu đó đã có sẵn trên tường ở cùng hàng ngang — luật cấm điều này, toàn bộ gạch lấy phải rơi thẳng xuống hàng sàn.',
  ],
  beginnerTips: [
    'Ưu tiên xây cụm gạch dính liền ở 2–3 cột giữa (cột 2, 3, 4) ngay từ vòng 1–2 để mỗi viên đặt xuống đều ăn combo cả ngang lẫn dọc.',
    'Hàng mẫu số 4 và số 5 rất dễ bị kẹt dở dang sang vòng sau; chỉ đặt gạch vào đó khi bạn nhìn thấy đủ số lượng màu cần thiết trên các đĩa.',
    'Theo dõi bảng của đối thủ ở vòng 4–5: đôi khi ép đối thủ ôm 4–5 viên gạch thừa xuống sàn (-8 đến -11 điểm) hiệu quả hơn là cố kiếm thêm 3 điểm cho mình.',
    'Đừng quá cố chấp đóng ván sớm chỉ để ăn +2 điểm hàng ngang nếu đối thủ đang sẵn sàng hoàn tất 2 cột dọc (+14) hoặc 1 bộ màu (+10).',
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
      question: 'Hai người bằng điểm cuối ván Azul thì phân xử hòa ra sao?',
      answer:
        'Người có nhiều hàng ngang hoàn thiện đủ 5 viên trên tường hơn sẽ thắng. Nếu vẫn bằng nhau thì hai người đồng chiến thắng.',
    },
    {
      question: 'Nên ghi điểm Azul bằng bảng tính nhanh trên HomeBoard lúc nào?',
      answer:
        'Trong lúc chơi bạn đẩy chốt điểm trên bảng cá nhân sau mỗi vòng, đến cuối ván cộng thưởng hàng/cột/màu rồi nhập tổng điểm của từng người vào bảng tính nhanh trên HomeBoard để xếp hạng và tải ảnh lưu kết quả.',
    },
  ],
}

export default azulGuide
