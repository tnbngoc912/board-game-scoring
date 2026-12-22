const phucDungGuide = {
  slug: 'phuc-dung-restoration',
  updatedAt: '2026-12-22',
  difficulty: 'Trung bình nhẹ (2.3 / 5) — Board game Việt chủ đề trùng tu Điện Kiến Trung (Huế)',
  overview: [
    'Phục Dựng (Restoration) là tựa board game Việt Nam lấy cảm hứng từ công cuộc trùng tu Điện Kiến Trung tại cố đô Huế. Người chơi vào vai các đội nghệ nhân thu thập vật liệu truyền thống, phân bổ nhân lực và hoàn thiện các hạng mục kiến trúc cung đình theo bản vẽ trong thời lượng gọn gàng 45–60 phút (hỗ trợ 2–4 người chơi).',
    'Khi kết thúc số vòng quy định hoặc hoàn tất tiến độ công trình, điểm số của mỗi đội nghệ nhân được tổng kết qua 6 hạng mục rõ ràng — khớp hoàn toàn với 6 cột điểm đã thiết lập sẵn trên HomeBoard: Công trình, 3 điểm / nghệ nhân, Token đi đầu, Thẻ quản lí, Phát triển và Thành tựu.',
  ],
  scoringGuide: [
    {
      title: '1. Công trình (Hạng mục trùng tu hoàn thiện)',
      detail:
        'Cộng toàn bộ điểm uy tín từ các phần kiến trúc, bản vẽ mái ngói, hoa văn khảm sành sứ hoặc hạng mục mặt tiền Điện Kiến Trung mà đội bạn đã thi công hoàn thiện trong suốt ván đấu. Đây thường là nguồn điểm nền tảng lớn nhất, đòi hỏi đội bạn phối hợp nhịp nhàng giữa việc thu thập vật liệu và chốt đúng bản vẽ đúng thời điểm.',
    },
    {
      title: '2. 3 điểm / nghệ nhân (Đội ngũ nghệ nhân)',
      detail:
        'Đếm tổng số nghệ nhân thuộc đội bạn đang sở hữu hoặc đáp ứng điều kiện tính điểm ở cuối ván, sau đó nhân với 3 điểm mỗi nghệ nhân rồi nhập trực tiếp kết quả vào cột này. Vì mỗi nghệ nhân vừa giúp mở rộng năng lực thi công trong trận vừa tạo ra điểm cố định cuối ván, đây là khoản đầu tư rất đáng cân nhắc ở nửa đầu game.',
    },
    {
      title: '3. Token đi đầu (Lợi thế tiên phong)',
      detail:
        'Ghi nhận điểm thưởng dành cho người đang giữ Token đi đầu (hoặc các mốc thưởng từ token tiên phong) vào thời điểm kết thúc trận. Dù giá trị tuyệt đối không lớn bằng Công trình hay Thẻ quản lí, điểm từ Token đi đầu thường là phần chênh lệch quyết định khi hai đội bám sát nhau ở vòng cuối. Nếu bạn không giữ token này, để trống hoặc nhập 0.',
    },
    {
      title: '4. Thẻ quản lí (Hiệu quả điều phối)',
      detail:
        'Cộng điểm từ các Thẻ quản lí đã thu thập và kích hoạt điều kiện thành công. Các thẻ này thường thưởng thêm điểm dựa trên nhóm hạng mục hoặc tài nguyên bạn đã tối ưu trong quá trình trùng tu, tạo ra hướng đi riêng biệt giữa các đội nghệ nhân trong cùng một bàn chơi.',
    },
    {
      title: '5. Phát triển (Nâng cấp năng lực thi công)',
      detail:
        'Cộng điểm từ các mốc Phát triển mà đội bạn đã mở khóa trên bảng cá nhân. Đầu tư nâng cấp sớm vừa giúp các vòng giữa chạy mượt hơn, giảm áp lực thiếu hụt nhân lực hoặc vật liệu, vừa mang lại điểm thưởng chắc chắn cuối ván.',
    },
    {
      title: '6. Thành tựu (Mục tiêu đặc biệt)',
      detail:
        'Cộng điểm từ các mốc Thành tựu chung hoặc riêng mà đội bạn đạt được trước đối thủ (ví dụ: hoàn thiện đồng bộ nhiều hạng mục kiến trúc hoặc dẫn đầu tiến độ thi công). Đây là hạng mục mang tính cạnh tranh trực tiếp cao nhất vì các đội thường nhắm đến cùng một mục tiêu.',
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
  scoringTable: {
    title: 'Bảng tổng quan 6 cột điểm trong Phục Dựng (Restoration)',
    caption: 'Đối chiếu nhanh cách nhập điểm lên HomeBoard để tránh nhầm đơn vị hoặc cộng trùng',
    headers: ['Cột điểm API', 'Cách ghi nhận điểm', 'Mức độ ổn định', 'Lưu ý kiểm tra cuối ván'],
    rows: [
      ['Công trình', 'Tổng điểm uy tín từ các hạng mục hoàn thiện', 'Cao (nền điểm chính)', 'Chỉ tính các hạng mục đã thi công xong'],
      ['3 điểm / nghệ nhân', 'Số nghệ nhân × 3 điểm', 'Cao (chắc chắn)', 'Nhập tổng điểm đã nhân, không nhập số lượng'],
      ['Token đi đầu', 'Điểm thưởng nếu đang giữ token cuối ván', 'Thấp nhưng dễ đảo chiều', 'Nhập 0 nếu không giữ token khi kết thúc'],
      ['Thẻ quản lí', 'Tổng điểm các thẻ thỏa điều kiện', 'Trung bình (tùy hướng build)', 'Rà lại điều kiện kích hoạt từng thẻ đã giữ'],
      ['Phát triển', 'Điểm từ các mốc nâng cấp bảng cá nhân', 'Cao (không bị cướp)', 'Tách biệt với mốc Thành tựu chung'],
      ['Thành tựu', 'Điểm từ các mục tiêu chung/riêng đạt được', 'Cạnh tranh trực tiếp', 'Tránh cộng trùng với Thẻ quản lí hoặc Phát triển'],
    ],
  },
  tieBreaker:
    'Khi hai hoặc nhiều đội nghệ nhân có cùng tổng điểm cao nhất cuối ván, đối chiếu theo thứ tự ưu tiên trong sách luật đi kèm hộp game (thường xét đội có điểm từ Công trình / số hạng mục hoàn thiện nhiều hơn hoặc lượng tài nguyên dự trữ còn lại nhiều hơn; nếu vẫn bằng nhau thì cùng chia sẻ chiến thắng).',
  callout: {
    type: 'warning',
    title: 'Cẩn thận khi nhập cột "3 điểm / nghệ nhân" trên bảng điểm',
    text: 'Lỗi phổ biến nhất khi mới dùng bảng điểm HomeBoard cho Phục Dựng là nhập số lượng nghệ nhân (ví dụ 4) thay vì giá trị đã nhân 3 (12). Vì cột Tổng điểm chỉ cộng thẳng 6 cột lại với nhau, chỉ một lỗi nhập nhầm ở cột này cũng có thể làm lệch tới 6–10 điểm và đảo ngược hoàn toàn thứ hạng cuối ván.',
  },
  caseStudies: [
    {
      title: 'Tình huống 1: Nhầm giữa số lượng nghệ nhân và điểm quy đổi ở cột "3 điểm / nghệ nhân"',
      scenario:
        'Sau khi kết thúc ván 4 người, đội A có 4 nghệ nhân và đội B có 3 nghệ nhân. Người ghi điểm nhanh tay gõ "4" và "3" vào cột "3 điểm / nghệ nhân", khiến đội A bất ngờ tụt xuống đứng sau đội B dù điểm Công trình và Thẻ quản lí chỉ kém đúng 1 điểm.',
      ruling:
        'Cột "3 điểm / nghệ nhân" yêu cầu nhập tổng điểm đã quy đổi. Đội A phải ghi 4 × 3 = 12 điểm, còn đội B ghi 3 × 3 = 9 điểm. Sau khi sửa lại đúng quy đổi, đội A lấy lại chênh lệch +3 điểm và vượt lên dẫn đầu.',
      takeaway:
        'Sau khi nhập xong bảng điểm, luôn đọc to theo công thức "số nghệ nhân × 3 = điểm nhập" để cả bàn cùng đối chiếu trong 5 giây.',
    },
    {
      title: 'Tình huống 2: Cộng trùng phần thưởng giữa Phát triển và Thành tựu',
      scenario:
        'Một người chơi vừa hoàn thành mốc nâng cấp trên bảng cá nhân vừa nhận một mốc mục tiêu chung gần như cùng lúc ở vòng áp chót. Khi tổng kết cuối ván, người chơi này cộng giá trị của mốc mục tiêu đó vào cả cột Phát triển lẫn cột Thành tựu.',
      ruling:
        'Mọi khoản điểm phải được phân loại đúng một cột duy nhất: nâng cấp trên bảng cá nhân ghi vào Phát triển, còn mục tiêu đặc biệt chung/riêng ghi vào Thành tựu. Phần bị cộng đúp cần được trừ lại ngay trước khi chốt bảng xếp hạng.',
      takeaway:
        'Khi tổng kết từng cột trên HomeBoard, nên chỉ tay trực tiếp vào từng khu vực linh kiện (bản vẽ Công trình → nghệ nhân → token → thẻ → bảng cá nhân → mốc chung) theo đúng thứ tự 6 cột.',
    },
    {
      title: 'Tình huống 3: Bỏ sót Token đi đầu khi cả bàn vội dọn bàn chơi',
      scenario:
        'Hai đội kết thúc ván với tổng điểm sát nút (63 và 64). Trong lúc đang thu gọn thẻ và vật liệu, đội A mới phát hiện mình vẫn đang cầm Token đi đầu chưa được cộng vào cột riêng.',
      ruling:
        'Trước khi cất linh kiện về hộp, luôn giữ nguyên Token đi đầu trên bàn cho tới khi cả bàn xác nhận đã nhập xong cả 6 cột điểm và đối chiếu tổng điểm. Nếu xác nhận đội A thực sự giữ token ở thời điểm kết thúc trận, điểm thưởng từ Token đi đầu phải được cộng đầy đủ.',
      takeaway:
        'Đừng thu dọn bất kỳ token hay thẻ nào trước khi bấm lưu hoặc tải ảnh bảng điểm cuối ván.',
    },
  ],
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
  advancedTips: [
    'Định giá từng lượt hành động ở nửa sau trận theo điểm quy đổi: nếu một nhánh nâng cấp Phát triển không còn đủ vòng để sinh lợi về vật liệu hay nhịp thi công, hãy chuyển thẳng sang chốt Công trình hoặc giữ điều kiện Thẻ quản lí.',
    'Theo dõi sát đội nghệ nhân đang nhắm cùng Thành tựu với bạn. Nếu đối thủ sắp hoàn thành trước, việc chủ động rẽ sang mốc khác giúp bạn tránh bị bỏ phí công chuẩn bị và giữ nhịp điểm đều đặn.',
    'Đừng xem nhẹ lợi thế của Token đi đầu trong bàn 3–4 người: quyền đi trước không chỉ mang về điểm thưởng trực tiếp ở cuối ván mà còn giúp bạn ưu tiên lấy đúng vật liệu hoặc bản vẽ Công trình then chốt.',
    'Khi nhóm bạn chơi nhiều ván liên tiếp, hãy lưu lại bảng điểm 6 cột trên HomeBoard để so sánh cấu trúc điểm thắng thực tế giữa lối chơi tập trung Công trình lớn và lối chơi tối ưu đồng bộ Thẻ quản lí + Phát triển.',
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
      question: 'Nên kiểm tra thứ tự các cột điểm thế nào để không cộng sót hoặc cộng trùng?',
      answer:
        'Nên đọc lần lượt theo đúng 6 cột trên HomeBoard: Công trình → 3 điểm / nghệ nhân → Token đi đầu → Thẻ quản lí → Phát triển → Thành tựu. Luôn giữ nguyên linh kiện trên bàn cho đến khi cả nhóm xác nhận xong tổng điểm.',
    },
    {
      question: 'Làm sao để lưu lại kết quả các ván Phục Dựng cùng nhóm bạn?',
      answer:
        'Bạn có thể nhập điểm trực tiếp vào bảng Tính điểm thử phía trên và tải ảnh bảng điểm PNG ngay lập tức, hoặc đăng nhập HomeBoard để lưu lịch sử ván đấu và thống kê tỷ lệ thắng cho nhóm.',
    },
  ],
}

export default phucDungGuide
