const article = {
  slug: 'theo-doi-lich-su-va-ty-le-thang-nhom-board-game',
  title: 'Cách Theo Dõi Lịch Sử Ván Đấu & Tỷ Lệ Thắng Cho Hội Chơi Board Game',
  excerpt:
    'Tại sao các nhóm chơi board game lâu năm đều ghi chép lịch sử trận đấu? Hướng dẫn đọc tỷ lệ thắng công bằng theo sĩ số, theo dõi meta phe phái và quy trình lưu trận 30 giây trên HomeBoard.',
  category: 'to-chuc-nhom',
  categoryLabel: 'Kinh nghiệm nhóm chơi',
  publishedAt: '2026-12-19',
  updatedAt: '2026-12-22',
  readingMinutes: 9,
  keywords: [
    'lưu lịch sử chơi board game',
    'theo dõi tỷ lệ thắng board game',
    'app tính điểm board game nhóm',
    'bảng xếp hạng board game',
    'quản lý nhóm board game',
    'cách tính win rate board game',
  ],
  tldr: {
    title: 'Tóm tắt nhanh cho quản trị viên hội board game',
    points: [
      'Ghi lại lịch sử ván đấu biến các buổi tụ tập rời rạc thành "mùa giải" có kỷ lục điểm, thống kê kệ game và câu chuyện vui để cả nhóm hào hứng quay lại.',
      'Đừng so sánh thẳng tỷ lệ thắng (win rate) giữa bàn 2 người (kỳ vọng 50%) và bàn 4 người (kỳ vọng 25%); hãy luôn đặt con số cạnh sĩ số trung bình.',
      'Ngoài số trận thắng, hãy theo dõi thêm tỷ lệ về nhì (top 2), điểm trung bình theo từng game và lịch sử phe phái/lãnh chúa để đánh giá đúng thực lực.',
      'Giữ quy trình ghi điểm dưới 30 giây cuối ván trên HomeBoard để việc lưu lịch sử trở thành thói quen nhẹ nhàng chứ không phải gánh nặng.',
    ],
  },
  intro: [
    'Nếu bạn và hội bạn chơi board game đều đặn mỗi tuần hoặc mỗi tháng, chắc hẳn đã hơn một lần cả bàn tranh luận vui: "Tuần trước ai thắng ván Dune: Imperium?", "Kỷ lục điểm cao nhất của nhóm ở Azul là bao nhiêu?", hay "Phe nào trong Terra Mystica hay thắng nhất bàn mình?".',
    'Việc ghi chép lịch sử trận đấu không phải để biến buổi chơi vui thành giải đấu căng thẳng. Ngược lại, sau khoảng 10–15 ván được lưu lại, những con số đó biến những buổi tối rời rạc thành một "mùa giải" đầy kỷ niệm và mở ra rất nhiều góc nhìn bất ngờ về chính hội chơi của bạn.',
  ],
  sections: [
    {
      id: '3-loi-ich-cua-viec-luu-lich-su-van-dau',
      heading: '4 lợi ích bất ngờ khi nhóm chơi lưu lịch sử ván đấu',
      paragraphs: [
        'Ban đầu nhiều nhóm chỉ mở web tính điểm để khỏi cộng nhẩm bằng giấy, nhưng chỉ sau 1–2 tháng duy trì, dữ liệu bắt đầu tạo ra giá trị rõ rệt:',
      ],
      bullets: [
        'Tạo mục tiêu phá kỷ lục tự nhiên: Nhìn thấy kỷ lục điểm cao nhất của nhóm (ví dụ 94 điểm Wingspan, 138 điểm Concordia hay 112 điểm Azul) khiến mọi người hào hứng thử nghiệm hướng build mới thay vì chơi mãi một bài cũ.',
        'Đánh thức những hộp game bị "đóng bụi": Thống kê số lượt chơi theo từng tựa game giúp nhóm phát hiện ngay những hộp game rất hay trên kệ nhưng cả nửa năm chưa lên bàn.',
        'Phát hiện meta phe phái / nhân vật của riêng nhóm: Với các game bất đối xứng như Dune: Imperium, Dune: Imperium – Uprising hay Scythe, gắn tên lãnh chúa vào từng trận giúp bạn biết nhân vật nào đang thực sự mạnh hay chỉ là "cảm giác".',
        'Lưu lại kỷ niệm buổi chơi: Một danh sách trận đấu kèm ngày giờ, điểm số từng cột và ghi chú phân xử hòa giúp cả hội dễ dàng ôn lại những cú lật kèo kinh điển sau nhiều tháng.',
      ],
    },
    {
      id: 'doc-ty-le-thang-sao-cho-cong-bang',
      heading: 'Bảng chuẩn đọc tỷ lệ thắng công bằng theo sĩ số bàn chơi',
      paragraphs: [
        'Sai lầm phổ biến nhất khi xem bảng xếp hạng nhóm là dùng chung một thước đo cho mọi ván đấu. Trên thực tế, tỷ lệ thắng kỳ vọng của một người chơi ngang trình độ phụ thuộc trực tiếp vào số người ngồi cùng bàn.',
        'Trước khi trêu bạn mình là "tỷ lệ thắng thấp", hãy đối chiếu với bảng mốc tham chiếu thực tế bên dưới:',
      ],
      table: {
        caption: 'Mốc đánh giá tỷ lệ thắng (Win Rate) tham chiếu theo sĩ số bàn chơi',
        headers: ['Sĩ số trung bình', 'Mức cân bằng (Kỳ vọng)', 'Phong độ tốt (Trên trung bình)', 'Áp đảo nhóm chơi'],
        rows: [
          ['2 người', '50%', '58% – 65%', 'Trên 65%'],
          ['3 người', '33%', '40% – 48%', 'Trên 48%'],
          ['4 người', '25%', '32% – 40%', 'Trên 40%'],
          ['5 người', '20%', '26% – 34%', 'Trên 34%'],
          ['6 người', '17%', '22% – 30%', 'Trên 30%'],
        ],
      },
      callout: {
        type: 'warning',
        title: 'Đừng để "bẫy mẫu nhỏ" đánh lừa',
        text: 'Một thành viên thắng 2/2 ván sẽ hiện tỷ lệ thắng 100%, nhưng điều đó chưa nói lên nhiều bằng một người thắng 7/20 ván (35%) ở bàn 4 người. Hãy thống nhất chỉ xét bảng xếp hạng mùa giải cho những người đã tham gia tối thiểu 5–10 ván.',
      },
    },
    {
      id: 'case-study-doc-du-lieu-nhom-4-nguoi',
      heading: 'Ví dụ thực tế: Đọc bảng thống kê 20 ván của một nhóm 4 người',
      paragraphs: [
        'Giả sử nhóm bạn gồm 4 người (An, Bình, Chi, Dũng) đã chơi tổng cộng 20 ván chiến thuật trong một quý. An thắng 7 ván (35%), Bình thắng 5 ván (25%), Chi thắng 5 ván (25%) và Dũng thắng 3 ván (15%).',
        'Nếu chỉ nhìn số trận thắng, dễ thấy Dũng đang "đội sổ". Nhưng khi mở sâu hơn vào lịch sử chi tiết từng ván trên HomeBoard, câu chuyện thường thú vị hơn nhiều:',
      ],
      bullets: [
        'Tỷ lệ Top 2 (nhất + nhì): Có thể Dũng tuy chỉ thắng 3 ván nhưng có tới 9 lần về nhì (sát nút 1–2 điểm hoặc thua tie-breaker), chứng tỏ khả năng kiểm soát trận đấu rất ổn định.',
        'Điểm trung bình theo từng game: Nếu An chỉ thắng đậm ở Dune: Imperium (thắng 5/6 ván) nhưng lại hay đứng cuối ở Azul, nhóm đã có thể nhận ra "sở trường" rõ nét của từng thành viên.',
        'Chênh lệch điểm số: Nhìn biên độ điểm giữa hạng 1 và hạng 4 giúp nhóm biết tựa game nào đang bị lệch trình độ, từ đó linh hoạt đổi game hoặc chia đội để mọi người đều vui.',
      ],
      callout: {
        type: 'info',
        title: 'Mẹo giữ không khí vui vẻ khi công bố bảng xếp hạng',
        text: 'Thay vì chỉ tôn vinh người thắng nhiều nhất, hãy trao thêm các danh hiệu vui mỗi quý như "Vua về nhì", "Kỷ lục gia một ván" (điểm cao nhất lịch sử ở 1 tựa game) hoặc "Người thử nhiều phe mới nhất". Ai cũng sẽ có động lực chơi tiếp!',
      },
    },
    {
      id: 'quy-trinh-luu-tran-nhanh-tren-homeboard',
      heading: 'Quy trình lưu trận chỉ mất 30 giây trên HomeBoard (BGScore)',
      paragraphs: [
        'Lý do lớn nhất khiến các nhóm bỏ dở việc ghi chép sau vài tuần là dùng bảng tính Excel rườm rà trên điện thoại. Để biến việc lưu trận thành thói quen bền vững, chỉ cần giữ quy trình ngắn gọn đúng 3 bước:',
      ],
      bullets: [
        'Bước 1 — Dùng đúng chế độ cho buổi chơi: Nếu chỉ chơi thử với nhóm bạn mới, mở thẳng trang tựa game trong Thư viện Board Game, nhập điểm trên bảng tính thử và bấm "Tải ảnh bảng điểm" gửi vào nhóm chat. Nếu chơi với hội cố định, mở trực tiếp trong Nhóm chơi của bạn.',
        'Bước 2 — Nhập điểm từng cột song song lúc mọi người dọn bàn: Chỉ cần 1 người đọc số liệu trên điện thoại, các thành viên khác đọc điểm từng hạng mục (ví dụ Chim, Trứng, Thẻ thưởng trong Wingspan). App tự động cộng tổng để loại bỏ sai sót cộng nhẩm.',
        'Bước 3 — Gắn phe phái và lưu ghi chú ngắn (nếu cần): Với game có phe/lãnh chúa, chọn đúng tên nhân vật cho từng người rồi bấm Lưu. Nếu ván đó phân xử hòa đặc biệt (ví dụ thắng bằng Spice ở Dune), ghi chú 1 dòng ngắn để sau này tra lại dễ dàng.',
      ],
      callout: {
        type: 'tip',
        title: 'Mẹo cho tựa game lạ chưa có trong thư viện',
        text: 'Với những hộp game hiếm hoặc bản indie mới mua chưa có sẵn trên thư viện công khai, quản trị viên nhóm có thể tự tạo cấu trúc cột điểm riêng cho nhóm mình chỉ trong chưa đầy 1 phút và tái sử dụng cho mọi ván sau đó.',
      },
    },
    {
      id: 'chuan-hoa-quy-tac-ghi-diem',
      heading: '3 quy ước nhỏ để lịch sử cả nhóm luôn minh bạch',
      paragraphs: [
        'Trước khi bắt đầu "mùa giải" đầu tiên của nhóm, bạn nên thống nhất nhanh 3 nguyên tắc sau trong nhóm chat để tránh tranh luận về sau:',
      ],
      bullets: [
        'Chỉ lưu ván chơi hoàn chỉnh: Những ván đang chơi dở phải dừng vì hết giờ không nên ghi vào bảng xếp hạng chính thức.',
        'Ghi đúng cả kết quả đồng chiến thắng: Nếu một ván hòa sau khi xét hết tie-breaker theo luật gốc (như Five Tribes không có tiêu chí phụ), hãy công nhận cả hai đều thắng.',
        'Chốt mùa giải theo quý hoặc nửa năm: Reset bảng xếp hạng thành tích định kỳ (nhưng vẫn giữ nguyên kỷ lục lịch sử và tổng số ván) giúp thành viên mới gia nhập vẫn có cơ hội đua top ngay lập tức.',
      ],
    },
  ],
  relatedGameSlugs: ['azul', 'dune-imperium', 'concordia', 'wingspan', 'scythe'],
  faqs: [
    {
      question: 'Tạo nhóm lưu lịch sử ván đấu trên HomeBoard có mất phí không?',
      answer:
        'Hoàn toàn miễn phí. Bạn có thể tạo nhóm, mời thành viên, lưu lịch sử trận đấu, thống kê tỷ lệ thắng và tùy chỉnh tủ game riêng cho nhóm mà không mất phí.',
    },
    {
      question: 'Có thể lưu tên phe phái hoặc nhân vật từng người chọn trong ván không?',
      answer:
        'Có. Với các tựa game có cấu hình phe phái như Dune: Imperium, Dune: Imperium – Uprising, Eclipse hay Terra Mystica, HomeBoard cho phép gắn đúng phe phái hoặc lãnh chúa cho từng người chơi trong mỗi ván.',
    },
    {
      question: 'Nếu chỉ có một người trong nhóm dùng tài khoản HomeBoard thì có lưu điểm cho cả bàn được không?',
      answer:
        'Được. Chỉ cần 1 người làm quản trị viên tạo nhóm và thêm tên các thành viên là có thể ghi điểm và lưu lịch sử cho cả hội chơi.',
    },
    {
      question: 'Nên theo dõi bao nhiêu ván thì tỷ lệ thắng mới có ý nghĩa?',
      answer:
        'Với nhóm 4 người chơi đều đặn, mốc tối thiểu khoảng 10–15 ván trên cùng một tựa game hoặc 20+ ván tổng hợp sẽ giúp tỷ lệ thắng bớt nhiễu do yếu tố may rủi đầu mùa.',
    },
    {
      question: 'Ghi chép lịch sử thắng thua có làm buổi chơi mất tự nhiên hay căng thẳng không?',
      answer:
        'Không nếu nhóm giữ tinh thần vui vẻ: hãy xem thống kê như cuốn "nhật ký mùa giải" để nhớ lại các ván hay và tôn vinh nhiều hạng mục vui (Vua về nhì, Kỷ lục điểm) chứ không chỉ người đứng đầu.',
    },
  ],
}

export default article
