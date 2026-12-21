const phucDungGuide = {
  slug: 'phuc-dung-restoration',
  updatedAt: '2026-12-21',
  difficulty: 'Trung bình nhẹ (2.3 / 5) — Board game Việt chủ đề trùng tu Điện Kiến Trung (Huế)',
  overview: [
    'Phục Dựng (Restoration) là tựa board game Việt Nam lấy cảm hứng từ công cuộc trùng tu Điện Kiến Trung tại cố đô Huế. Người chơi vào vai các đội nghệ nhân thu thập vật liệu truyền thống, phân bổ nhân lực và hoàn thiện các hạng mục kiến trúc cung đình theo bản vẽ trong thời lượng gọn gàng 45–60 phút.',
    'Khi kết thúc số vòng quy định hoặc hoàn tất tiến độ công trình, điểm số của mỗi đội nghệ nhân được tổng kết qua 6 hạng mục rõ ràng — khớp hoàn toàn với 6 cột điểm đã thiết lập sẵn trên HomeBoard: Công trình, 3 điểm / nghệ nhân, Token đi đầu, Thẻ quản lí, Phát triển và Thành tựu.',
  ],
  scoringGuide: [
    {
      title: '1. Công trình (Hạng mục trùng tu hoàn thiện)',
      detail:
        'Cộng toàn bộ điểm uy tín từ các phần kiến trúc, bản vẽ mái ngói, hoa văn khảm sành sứ hoặc hạng mục mặt tiền Điện Kiến Trung mà đội bạn đã thi công hoàn thiện trong suốt ván đấu. Đây thường là nguồn điểm nền tảng lớn nhất.',
    },
    {
      title: '2. 3 điểm / nghệ nhân (Đội ngũ nghệ nhân)',
      detail:
        'Đếm tổng số nghệ nhân thuộc đội bạn đang sở hữu hoặc đáp ứng điều kiện tính điểm ở cuối ván, sau đó nhân với 3 điểm mỗi nghệ nhân rồi nhập trực tiếp kết quả vào cột này.',
    },
    {
      title: '3. Token đi đầu (Lợi thế tiên phong)',
      detail:
        'Ghi nhận điểm thưởng dành cho người đang giữ Token đi đầu (hoặc các mốc thưởng từ token tiên phong) vào thời điểm kết thúc trận. Nếu bạn không giữ token này, để trống hoặc nhập 0.',
    },
    {
      title: '4. Thẻ quản lí (Hiệu quả điều phối)',
      detail:
        'Cộng điểm từ các Thẻ quản lí đã thu thập và kích hoạt điều kiện thành công. Các thẻ này thường thưởng thêm điểm dựa trên nhóm hạng mục hoặc tài nguyên bạn đã tối ưu trong quá trình trùng tu.',
    },
    {
      title: '5. Phát triển (Nâng cấp năng lực thi công)',
      detail:
        'Cộng điểm từ các mốc Phát triển mà đội bạn đã mở khóa trên bảng cá nhân. Đầu tư nâng cấp sớm vừa giúp các vòng giữa chạy mượt hơn vừa mang lại điểm thưởng chắc chắn cuối ván.',
    },
    {
      title: '6. Thành tựu (Mục tiêu đặc biệt)',
      detail:
        'Cộng điểm từ các mốc Thành tựu chung hoặc riêng mà đội bạn đạt được trước đối thủ (ví dụ: hoàn thiện đồng bộ nhiều hạng mục kiến trúc hoặc dẫn đầu tiến độ thi công).',
    },
  ],
  scoringExample: {
    title: 'Ví dụ bảng điểm cuối ván Phục Dựng (Restoration)',
    breakdown: [
      'Công trình (các hạng mục trùng tu đã hoàn thiện): 28 điểm',
      '3 điểm / nghệ nhân (4 nghệ nhân × 3): 12 điểm',
      'Token đi đầu: 2 điểm',
      'Thẻ quản lí: 9 điểm',
      'Phát triển (các mốc nâng cấp đã mở): 8 điểm',
      'Thành tựu: 6 điểm',
    ],
    totalNote: 'Tổng điểm cuối ván = 28 + 12 + 2 + 9 + 8 + 6 = 65 điểm.',
  },
  tieBreaker:
    'Khi hai hoặc nhiều đội nghệ nhân có cùng tổng điểm cao nhất cuối ván, đối chiếu theo thứ tự ưu tiên trong sách luật đi kèm hộp game (thường xét đội có điểm từ Công trình / số hạng mục hoàn thiện nhiều hơn hoặc lượng tài nguyên dự trữ còn lại nhiều hơn; nếu vẫn bằng nhau thì cùng chia sẻ chiến thắng).',
  commonMistakes: [
    'Nhập số lượng nghệ nhân (ví dụ 4) thay vì giá trị đã nhân 3 (12 điểm) vào cột "3 điểm / nghệ nhân" trên bảng tính điểm.',
    'Quên cộng điểm từ Token đi đầu ở vòng cuối cùng khi cả bàn vội vàng dọn bàn chơi.',
    'Bỏ sót điều kiện cộng điểm của Thẻ quản lí với các hạng mục Công trình đã hoàn thành từ những vòng đầu.',
    'Không phân biệt rõ phần thưởng Phát triển (nâng cấp bảng cá nhân) với Thành tựu (mục tiêu chung) dẫn đến cộng trùng 2 lần.',
  ],
  beginnerTips: [
    'Đọc kỹ các mốc Thành tựu và Thẻ quản lí ngay từ đầu ván để chọn bản vẽ Công trình đi theo cùng một hướng thay vì xây dàn trải.',
    'Chiêu mộ thêm nghệ nhân sớm ở nửa đầu trận: mỗi nghệ nhân vừa tăng sức làm việc qua các vòng vừa đóng góp chắc chắn +3 điểm ở cuối ván.',
    'Cân đối giữa việc đẩy tiến độ Công trình và nâng cấp đường Phát triển để không bị hụt vật liệu ở 2 vòng cuối.',
    'Sử dụng bảng tính điểm trực tiếp trên HomeBoard để nhập tách bạch 6 cột ngay sau khi kết thúc ván, giúp nhóm dễ nhìn lại xem hướng đi nào (Công trình, Quản lí hay Phát triển) mang lại hiệu quả cao nhất.',
  ],
  customFaqs: [
    {
      question: 'Phục Dựng (Restoration) chơi phù hợp nhất với nhóm mấy người?',
      answer:
        'Phục Dựng hỗ trợ 2–4 người chơi với thời lượng khoảng 45–60 phút. Bàn 3–4 người tạo ra mức độ cạnh tranh bản vẽ và vật liệu thú vị nhất mà vẫn giữ nhịp chơi gọn gàng.',
    },
    {
      question: 'Cột "3 điểm / nghệ nhân" trên bảng điểm HomeBoard nhập số lượng hay nhập điểm đã nhân?',
      answer:
        'Bạn nhập trực tiếp số điểm đã nhân 3 (ví dụ có 4 nghệ nhân thì nhập 12) để cột Tổng điểm tự động cộng chính xác với 5 hạng mục còn lại.',
    },
    {
      question: 'Phục Dựng có phù hợp cho người mới bắt đầu chơi board game chiến thuật không?',
      answer:
        'Rất phù hợp. Chủ đề trùng tu Điện Kiến Trung gần gũi với người chơi Việt Nam, các hạng mục tính điểm rõ ràng (6 cột) và thời lượng dưới 1 giờ nên dễ hướng dẫn cho cả nhóm bạn mới làm quen dòng Euro.',
    },
    {
      question: 'Làm sao để lưu lại kết quả các ván Phục Dựng cùng nhóm bạn?',
      answer:
        'Bạn có thể nhập điểm trực tiếp vào bảng Tính điểm thử phía trên và tải ảnh bảng điểm PNG ngay lập tức, hoặc đăng nhập HomeBoard để lưu lịch sử ván đấu và thống kê tỷ lệ thắng cho nhóm.',
    },
  ],
}

export default phucDungGuide
