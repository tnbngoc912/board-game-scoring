const article = {
  slug: 'cach-tinh-diem-eurogame-khong-bi-nham',
  title: 'Mẹo Tính Điểm Eurogame Nhiều Cột Không Bị Nhầm Cuối Ván',
  excerpt:
    'Quy trình 5 bước tổng kết điểm cho các tựa game nhiều hạng mục như Terraforming Mars, Scythe, Five Tribes, Wingspan và Lost Ruins of Arnak nhanh gọn, minh bạch kèm bảng đối chiếu các bẫy cộng nhầm.',
  category: 'tinh-diem',
  categoryLabel: 'Luật & Tính điểm',
  publishedAt: '2026-12-13',
  updatedAt: '2026-12-22',
  readingMinutes: 10,
  keywords: [
    'cách tính điểm eurogame',
    'tính điểm board game nhiều cột',
    'bảng điểm board game',
    'tính điểm board game online',
    'lỗi tính điểm scythe terraforming mars',
  ],
  tldr: {
    title: 'Tóm tắt nhanh quy trình chốt điểm Eurogame trong 3 phút',
    points: [
      'Giữ nguyên toàn bộ bàn chơi, quân lính và tài nguyên rời cho đến khi cả bàn xác nhận xong tổng điểm cuối cùng.',
      'Chấm điểm theo từng hạng mục (hàng ngang) cho cả bàn cùng lúc thay vì để mỗi người tự cộng nhẩm rồi đọc tổng.',
      'Soát kỹ 3 nhóm dễ sai nhất: cột điểm âm (như Hoảng Sợ), hệ số nhân (như Popularity trong Scythe) và điểm so sánh giữa các người chơi.',
      'Phân biệt rõ tài nguyên cộng điểm trực tiếp với tài nguyên chỉ dùng phân xử hòa (tie-breaker) trước khi gom đồ về hộp.',
    ],
  },
  intro: [
    'Cảm giác quen thuộc sau một ván Terraforming Mars, Five Tribes hay Scythe dài 2 tiếng: ai cũng hào hứng xem mình về mấy, nhưng đến bước cộng 7–10 hạng mục điểm bằng giấy bút thì người cộng nhầm, người quên tính thẻ Event úp xuống, người lại nhầm bậc hệ số Popularity.',
    'Thậm chí chỉ cần một lỗi cộng sót 3–4 điểm cũng đủ làm đảo lộn ngôi nhất nhì của cả buổi chơi. Áp dụng quy trình 5 bước và bảng đối chiếu các bẫy hay nhầm dưới đây sẽ giúp nhóm bạn tổng kết điểm Eurogame chỉ trong 2–3 phút, chính xác tuyệt đối và giữ trọn cảm xúc hồi hộp đến giây cuối.',
  ],
  sections: [
    {
      id: 'bang-doi-chieu-bay-tinh-diem-eurogame',
      heading: 'Bảng đối chiếu nhanh các bẫy tính điểm hay gặp ở 5 Eurogame phổ biến',
      paragraphs: [
        'Trước khi đi vào quy trình từng bước, hãy liếc qua bảng tổng hợp những hạng mục dễ bị cộng nhầm hoặc bỏ sót nhất ở các tựa game Euro nhiều cột tại Việt Nam.',
      ],
      table: {
        caption: 'Hạng mục dễ nhầm và quy tắc xử lý nhanh khi tổng kết cuối ván',
        headers: ['Tựa game', 'Số cột chính', 'Hạng mục dễ nhầm nhất', 'Tài nguyên thừa cuối ván'],
        rows: [
          ['Terraforming Mars', '6–7 cột', 'Quên trừ thẻ Event âm VP; quên đếm cây xanh kề Thành phố', 'M€ chỉ dùng tie-breaker (không đổi Steel/Titan)'],
          ['Scythe', '5–6 cột', 'Nhầm 3 bậc Popularity; quên ô Nhà máy tính là 3 lãnh thổ', 'Tài nguyên tính theo cặp 2 đơn vị (lẻ 1 bỏ qua)'],
          ['Five Tribes', '7–8 cột', 'Quên thưởng +10 VP/người cho Tể tướng vàng (nhiều nhất)', '1 đồng Dinar = 1 VP trực tiếp'],
          ['Wingspan', '6 cột', 'Cộng trùng thức ăn trên bài chim (cached) với kho cá nhân', 'Thức ăn kho cá nhân = 0 VP (chỉ tie-breaker)'],
          ['Lost Ruins of Arnak', '5–6 cột', 'Quên nhập số âm cho lá bài Hoảng Sợ (Fear -1 VP/lá)', 'Không cộng điểm tiền vàng hay la bàn thừa'],
        ],
      },
      callout: {
        type: 'warning',
        title: 'Đừng mặc định tiền thừa luôn đổi ra điểm',
        text: 'Đây là lỗi phản xạ phổ biến nhất khi một nhóm chuyển qua lại giữa nhiều game. Trong Five Tribes mỗi đồng vàng là 1 điểm, nhưng trong Terraforming Mars tiền M€ lại là 0 điểm (chỉ dùng xét hòa). Luôn xác nhận lại luật cuối ván trước khi cầm tiền trên tay cất vào hộp.',
      },
    },
    {
      id: 'buoc-1-khong-don-ban-truoc-khi-chot-diem',
      heading: 'Bước 1: Tuyệt đối không dọn bàn chơi trước khi đọc xong tổng điểm',
      paragraphs: [
        'Nguyên tắc số một của mọi ván Eurogame là giữ nguyên hiện trạng bản đồ, quân lính, tài nguyên và thẻ bài cho đến khi toàn bộ người chơi đã kiểm tra lại bảng điểm và xác nhận xong người chiến thắng (kể cả phân xử hòa nếu có).',
        'Rất nhiều tình huống cần kiểm tra chéo trực tiếp trên bàn: ô Nhà máy (The Factory) được tính bằng 3 lãnh thổ khi chốt điểm trong Scythe; các ô Cây xanh nằm xung quanh Thành phố của bạn trong Terraforming Mars; hay số lượng thẻ xanh dương/xanh lá đã chơi để đối chiếu Mục Tiêu và Giải Thưởng.',
        'Nếu một người lỡ tay thu bài sớm, bàn chơi lập tức mất căn cứ kiểm chứng khi điểm số bị lệch vài đơn vị. Kinh nghiệm thực tế là hãy chụp nhanh một tấm ảnh tổng thể bàn chơi bằng điện thoại ngay sau lượt cuối cùng rồi mới bắt đầu chấm.',
      ],
      bullets: [
        'Giữ nguyên vị trí mọi token trên bản đồ chung và bảng cá nhân cho đến khi hô xong thứ hạng.',
        'Để riêng xấp bài đã chơi (tableau) và xấp bài trên tay chưa dùng để tránh cộng nhầm thẻ trên tay.',
        'Đặc biệt với game có hiệu ứng cuối ván (như lật Intrigue hay pha trồng cây xanh cuối cùng), phải giải quyết dứt điểm rồi mới bắt đầu đếm điểm.',
      ],
    },
    {
      id: 'buoc-2-cham-theo-hang-ngang-tung-cot',
      heading: 'Bước 2: Chấm điểm theo từng hạng mục (hàng ngang), không chấm từng người',
      paragraphs: [
        'Cách chấm thủ công kiểu "mỗi người tự cộng nhẩm tổng điểm của mình rồi đọc ra một con số cuối cùng" là nguồn cơn của cả sai sót lẫn mất vui. Khi một người đọc tổng 87 điểm ngay từ đầu, những người còn lại chẳng còn cảm giác hồi hộp khi nghe điểm nữa.',
        'Thay vào đó, hãy cử một người làm thư ký cầm điện thoại mở bảng điểm nhiều cột (ví dụ bảng tính điểm của HomeBoard) và đọc to lần lượt từng hạng mục theo hàng ngang cho cả bàn cùng đếm và nhập một lượt.',
      ],
      bullets: [
        'Đảm bảo đồng nhất luật: Cả bàn cùng nghe lại đúng quy tắc của cột đó (ví dụ "cột 3: chia cặp 2 tài nguyên trong Scythe") nên không ai áp nhầm hệ số.',
        'Dễ kiểm chéo ngay lập tức: Khi mọi người cùng báo số lượng ở một cột, bạn phát hiện ngay nếu có ai báo con số bất thường (ví dụ 20 điểm Cây xanh trong khi bản đồ chỉ có 12 ô).',
        'Giữ cao trào đến phút chót: Chưa ai biết trước tổng điểm cuối cùng cho tới khi điền xong cột thưởng cuối, khiến khoảnh khắc công bố kết quả kịch tính như một giải đấu thật.',
      ],
      callout: {
        type: 'tip',
        title: 'Mẹo đọc to cả công thức thay vì chỉ đọc kết quả',
        text: 'Với các cột tính theo nhóm hoặc hệ số nhân, hãy tập thói quen đọc theo cấu trúc "số lượng × hệ số = điểm". Ví dụ trong Scythe: "Mình đang ở bậc 2 Popularity, có 4 sao × 4 = 16 điểm". Chỉ mất thêm 2 giây mỗi người nhưng giảm tới 90% lỗi nhân nhầm.',
      },
    },
    {
      id: 'buoc-3-tach-rieng-hang-muc-tru-diem-va-he-so',
      heading: 'Bước 3: Kiểm tra kỹ các cột trừ điểm, hệ số nhân và điểm so sánh',
      paragraphs: [
        'Qua thực tế các buổi chơi Eurogame dài 90–150 phút, hơn 80% lỗi tính nhầm rơi vào đúng 3 nhóm: điểm âm, hệ số nhân và điểm so sánh tương đối giữa các người chơi. Đừng vội bấm xong nếu bạn chưa rà kỹ 3 điểm này:',
      ],
      bullets: [
        'Cột trừ điểm (Điểm âm): Lá Hoảng Sợ (-1 VP/lá) trong Lost Ruins of Arnak, thẻ Event có ghi -1 hoặc -2 VP trong Terraforming Mars, hay nợ/phạt ở một số Eurogame. Nên nhập dấu trừ trực tiếp hoặc tách riêng một cột riêng biệt để tránh vô tình cộng ngược thành điểm dương.',
        'Điểm tính theo hệ số nhân: 3 bậc Popularity trong Scythe (bậc 0–6: sao ×3, lãnh thổ ×2, cặp tài nguyên ×1; bậc 7–12: ×4 / ×3 / ×2; bậc 13–18: ×5 / ×4 / ×3), hoặc điểm theo vị thần trong Concordia. Luôn xác định đúng vị trí mốc hệ số trên bảng trước khi nhân.',
        'Điểm so sánh giữa các người chơi: Giải thưởng Awards (5 điểm nhất, 2 điểm nhì trong bàn 3+ người) của Terraforming Mars, hoặc số Tể tướng vàng (Vizier) trong Five Tribes. Phải kiểm đếm số lượng của TẤT CẢ mọi người cùng lúc rồi mới phân bổ điểm thưởng.',
      ],
      callout: {
        type: 'info',
        title: 'Case study thực tế: Vì sao một ván Scythe bị đổi ngôi nhất nhì?',
        text: 'Cuối ván Scythe 4 người, An tưởng mình thắng với 68$ vì tự cộng bậc 2 Popularity. Khi cả bàn kiểm chéo theo hàng ngang, cả nhóm phát hiện An chỉ mới ở ô số 6 (cuối bậc 1) chứ chưa bước qua mốc 7! Với 5 sao, 6 lãnh thổ và 4 cặp tài nguyên, tổng điểm của An bị tụt đúng 5 + 6 + 4 = 15$, từ 68$ xuống còn 53$ và mất ngôi nhất về tay Bình (61$).',
      },
    },
    {
      id: 'buoc-4-kiem-tra-tai-nguyen-thua-va-tie-breaker',
      heading: 'Bước 4: Chốt tài nguyên thừa và kiểm tra luật phân xử hòa (Tie-breaker)',
      paragraphs: [
        'Sau khi điền xong toàn bộ các cột điểm chính, khoảnh khắc căng thẳng nhất chính là khi hai người dẫn đầu bằng điểm nhau đúng từng đơn vị. Đây là lúc nguyên tắc "không dọn bàn ở Bước 1" phát huy tác dụng tối đa.',
        'Trước khi cất bất kỳ token nào, hãy đối chiếu chính xác hai điều: thứ nhất, bạn đã cộng đủ các nguồn điểm phụ cuối ván chưa (như thẻ thưởng bí mật, đồng xu trên bài hay mốc tài nguyên lẻ); thứ hai, nếu thực sự hòa tổng điểm, thứ tự phân xử hòa của tựa game này xét tiêu chí nào trước.',
        'Ví dụ trong Wingspan, thức ăn dư nằm trong kho cá nhân không cộng điểm nhưng lại quyết định thắng thua khi hòa. Trong Terraforming Mars, Steel và Titan còn dư KHÔNG được quy đổi ra tiền M€ để xét hòa. Bạn có thể lưu sẵn bài Tổng hợp luật phân xử hòa trên HomeBoard để mở tra cứu trong 3 giây.',
      ],
    },
    {
      id: 'buoc-5-luu-bang-diem-va-tai-anh',
      heading: 'Bước 5: Dùng bảng điểm chuẩn trên điện thoại & lưu lại ảnh kết quả',
      paragraphs: [
        'Tập giấy tính điểm đi kèm hộp game thường chỉ có khoảng 50–100 tờ và hết rất nhanh nếu nhóm chơi thường xuyên. Chưa kể khi viết tay dưới ánh đèn quán cà phê, các con số 1 và 7 hay 3 và 8 rất dễ đọc nhầm lúc cộng cột.',
        'Chuyển sang dùng bảng tính điểm mẫu có sẵn cột chuẩn trên HomeBoard giải quyết gọn toàn bộ khâu này: mỗi tựa game đã định sẵn đúng thứ tự cột từ trái sang phải (kèm ghi chú ngắn ngay dưới tên cột), tự động cộng tổng theo thời gian thực và gắn huy hiệu người dẫn đầu ngay khi hoàn tất.',
        'Sau khi chốt xong kết quả, bạn chỉ cần chạm một nút để tải ảnh bảng điểm PNG sắc nét gửi thẳng vào nhóm chat của hội — vừa lưu kỷ niệm buổi chơi, vừa dễ đối chiếu tiến bộ của từng thành viên qua các tuần.',
      ],
      callout: {
        type: 'tip',
        title: 'Phân công cố định 1 thư ký cho mỗi ván',
        text: 'Thay vì để cả 4 người cùng cầm bút cộng riêng lẻ rồi so kết quả mất thời gian, hãy giao 1 người giữ điện thoại nhập điểm và 1 người ngồi đối diện kiểm tra trực tiếp trên bàn. Quy trình 2 người phối hợp này giúp tổng kết một ván Terraforming Mars 4 người trong chưa tới 3 phút.',
      },
    },
  ],
  relatedGameSlugs: [
    'terraforming-mars',
    'scythe',
    'five-tribes-the-djinns-of-naqala',
    'wingspan',
    'lost-ruins-of-arnak',
  ],
  faqs: [
    {
      question: 'Tại sao nên chấm điểm theo từng cột thay vì để mỗi người tự cộng rồi báo tổng?',
      answer:
        'Chấm lần lượt từng cột (hàng ngang) giúp cả bàn đối chiếu chung một quy tắc tính, tránh quên các hạng mục dễ sót như thẻ Event úp xuống hay cột trừ điểm, đồng thời giữ sự hồi hộp cho đến cột cuối cùng.',
    },
    {
      question: 'Trong Scythe, nếu ô Nhà máy (The Factory) có quân của tôi thì tính mấy lãnh thổ?',
      answer:
        'Khi tính điểm cuối ván trong Scythe, ô trung tâm The Factory được tính tương đương 3 lãnh thổ (territories) đối với người chơi đang kiểm soát ô đó (nhân với hệ số lãnh thổ theo bậc Popularity hiện tại).',
    },
    {
      question: 'Có cần tạo tài khoản mới dùng được bảng tính điểm nhiều cột trên HomeBoard không?',
      answer:
        'Không. Bạn chỉ cần mở trang tựa game bất kỳ trong Thư viện Board Game để nhập điểm thử ngay trên trình duyệt và tải ảnh bảng điểm PNG về máy hoàn toàn miễn phí.',
    },
    {
      question: 'Với các cột trừ điểm như Hoảng Sợ (Arnak) hay thẻ Event âm VP, bảng tính điểm online nhập thế nào?',
      answer:
        'Bạn nhập số âm (ví dụ -2 hoặc -3) trực tiếp vào ô điểm của cột đó; hệ thống sẽ tự động trừ thẳng vào tổng điểm cuối ván mà không cần bạn tự nhẩm trước.',
    },
    {
      question: 'Làm sao phát hiện nhanh nếu hai người nghi ngờ bảng điểm cuối ván bị cộng sót?',
      answer:
        'Hãy dựa vào ảnh chụp bàn chơi trước khi dọn và rà lại đúng 3 nhóm hay sót nhất theo thứ tự: cột trừ điểm âm, hệ số nhân (như Popularity hoặc lá thần) và điểm so sánh tương đối (Awards / Viziers).',
    },
  ],
}

export default article
