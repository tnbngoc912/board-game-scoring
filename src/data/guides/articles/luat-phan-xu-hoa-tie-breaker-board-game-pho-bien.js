const article = {
  slug: 'luat-phan-xu-hoa-tie-breaker-board-game-pho-bien',
  title: 'Tổng Hợp Luật Phân Xử Hòa (Tie-Breaker) Các Board Game Phổ Biến',
  excerpt:
    'Tra cứu nhanh luật phân xử hòa chính thức của Azul, Wingspan, Terraforming Mars, Dune: Imperium, Scythe, Concordia, Lost Ruins of Arnak và Five Tribes kèm bảng tổng hợp và xử lý tình huống tranh cãi thực tế.',
  category: 'tinh-diem',
  categoryLabel: 'Luật & Tính điểm',
  publishedAt: '2026-12-14',
  updatedAt: '2026-12-22',
  readingMinutes: 10,
  keywords: [
    'luật phân xử hòa board game',
    'tie breaker board game',
    'hòa điểm azul',
    'tie breaker dune imperium',
    'tie breaker wingspan',
    'xử lý hòa điểm scythe',
  ],
  tldr: {
    title: 'Tóm tắt nhanh khi cần chốt thắng thua ngay bên bàn chơi',
    points: [
      'Luôn đối chiếu đúng thứ tự ưu tiên từ trái sang phải; đừng mặc định "nhiều tiền nhất thắng" vì nhiều game xét tài nguyên hoặc mục tiêu phụ trước.',
      'Phân biệt rõ tài nguyên dự trữ trong kho cá nhân (personal supply) với tài nguyên đã khóa/đặt trên bài (như thức ăn cached trong Wingspan).',
      'Với các tựa game không có tie-breaker (như Five Tribes) hoặc vẫn hòa sau tầng cuối cùng, luật chính thức luôn công nhận đồng chiến thắng.',
      'Ghi chú lại kết quả phân xử hòa ngay khi lưu trận trên HomeBoard để bảng xếp hạng nhóm minh bạch và dễ đối chiếu về sau.',
    ],
  },
  intro: [
    'Không gì hồi hộp bằng một ván board game kéo dài hơn một tiếng rồi kết thúc với hai hoặc ba người bằng điểm nhau đúng từng đơn vị. Thế nhưng đúng khoảnh khắc cao trào đó, cả bàn lại mất thêm 10 phút để lật lại sách luật tiếng Anh tìm dòng "Tie-breaker" nằm lẩn khuất ở cuối trang.',
    'Bài viết này tổng hợp chính xác luật phân xử hòa chính thức của 8 tựa board game phổ biến nhất tại Việt Nam, đi kèm bảng tra cứu 3 giây, những hiểu nhầm thường gây tranh cãi và tình huống xử lý thực tế để bạn lưu lại dùng ngay trên điện thoại.',
  ],
  sections: [
    {
      id: 'bang-tra-cuu-nhanh',
      heading: 'Bảng tra cứu nhanh Tie-Breaker 8 board game phổ biến',
      paragraphs: [
        'Nếu đang ở cuối ván đấu và chỉ cần biết ngay ai thắng, hãy quét nhanh bảng tổng hợp theo thứ tự ưu tiên bên dưới rồi đối chiếu chi tiết ngoại lệ ở từng mục sau.',
      ],
      table: {
        caption: 'Thứ tự xét phân xử hòa chính thức (từ trái sang phải)',
        headers: ['Tựa game', 'Ưu tiên 1', 'Ưu tiên 2+', 'Vẫn hòa?'],
        rows: [
          ['Azul', 'Nhiều hàng ngang đủ 5 gạch trên Wall', 'Không có', 'Đồng chiến thắng'],
          ['Wingspan', 'Nhiều token thức ăn dư trong kho cá nhân', 'Không có (không tính cached)', 'Đồng chiến thắng'],
          ['Terraforming Mars', 'Nhiều tiền MegaCredits (M€) sau sản xuất cuối', 'Không quy đổi Steel/Titan', 'Đồng chiến thắng'],
          ['Dune: Imperium & Uprising', 'Nhiều Hương dược (Spice)', 'Solari → Nước (Water) → Lính Garrison', 'Đồng chiến thắng'],
          ['Scythe', 'Tổng đơn vị/công trình/nâng cấp đã triển khai', 'Power → Popularity → Tài nguyên → Lãnh thổ → Sao', 'Đồng chiến thắng'],
          ['Lost Ruins of Arnak', 'Tổng điểm đường Nghiên Cứu (Kính lúp + Sổ)', 'Mảnh thưởng đỉnh đền thờ cao hơn', 'Đồng chiến thắng'],
          ['Concordia', 'Giữ thẻ Praefectus Magnus', 'Ngồi gần nhất sau chủ thẻ theo chiều kim đồng hồ', 'Không bao giờ hòa'],
          ['Five Tribes', 'Không có tiêu chí phụ', 'Không có', 'Đồng chiến thắng'],
        ],
      },
      callout: {
        type: 'tip',
        title: 'Mẹo tra cứu nhanh trước khi dọn bàn',
        text: 'Đừng vội gom token tài nguyên hay tiền về hộp ngay khi vừa cộng xong cột điểm chính. Nhiều ván game bị mất khả năng phân xử hòa chính xác chỉ vì người chơi đã cất sạch Spice, thức ăn dư hoặc MegaCredits vào khay chung.',
      },
    },
    {
      id: 'tie-breaker-azul',
      heading: '1. Azul — Đếm hàng ngang hoàn thiện trên Wall',
      paragraphs: [
        'Khi hai hoặc nhiều người bằng tổng điểm cao nhất, người hoàn thiện được nhiều hàng ngang đủ 5 viên gạch trên bức tường (Wall) hơn sẽ chiến thắng. Nếu số hàng ngang hoàn thiện vẫn bằng nhau, tất cả những người chơi đó cùng chia sẻ chiến thắng (đồng hạng nhất).',
        'Trong thực tế, tình huống hay xảy ra nhất là một người chạy nhanh kết thúc ván bằng đúng 1 hàng ngang hoàn thiện, còn người kia không hoàn thiện hàng ngang thứ 2 nhưng lại ăn đậm cột dọc và nhóm 5 viên cùng màu.',
      ],
      callout: {
        type: 'warning',
        title: 'Lỗi tranh cãi hay gặp ở Azul',
        text: 'Cột dọc đủ 5 viên (được +7 điểm) hay hoàn thành 5 viên cùng màu (+10 điểm) KHÔNG được tính vào tiêu chí phân xử hòa. Luật gốc Azul chỉ xét duy nhất số hàng ngang (horizontal rows) đủ 5 viên.',
      },
    },
    {
      id: 'tie-breaker-wingspan',
      heading: '2. Wingspan — Thức ăn dư trong kho cá nhân',
      paragraphs: [
        'Wingspan xét số lượng token thức ăn dư còn lại trong kho cá nhân (personal supply) của mỗi người chơi sau khi đã hoàn tất toàn bộ năng lực cuối ván (màu hồng/trắng/nâu nếu còn hiệu lực). Ai giữ nhiều token thức ăn dư hơn sẽ giành chiến thắng.',
        'Trong trường hợp số lượng thức ăn dư cũng bằng nhau, hai hoặc nhiều người chơi cùng đồng chiến thắng — sách luật không xét đến số trứng dư hay số lá bài trên tay.',
      ],
      bullets: [
        'Tính vào tie-breaker: Mọi loại token thức ăn (cá, hạt, sâu, chuột, quả mọng) còn nằm tự do trước mặt bạn.',
        'KHÔNG tính vào tie-breaker: Thức ăn đã tích trữ (cached) trên lá bài chim — phần đó đã được quy đổi thành +1 điểm/token trong cột Token Trên Bài.',
        'Lưu ý tình huống đặc biệt: Nếu bạn dùng chim có năng lực đổi thức ăn lấy thẻ hoặc đẻ trứng ngay trước khi kết thúc ván, hãy cân nhắc xem 1 token thức ăn dư có giá trị hơn cho tie-breaker nếu bảng điểm đang rất sát nhau.',
      ],
    },
    {
      id: 'tie-breaker-terraforming-mars',
      heading: '3. Terraforming Mars — Chỉ tính tiền mặt MegaCredits (M€)',
      paragraphs: [
        'Người chơi còn lại nhiều tiền MegaCredits (M€) nhất sau khi giải quyết pha sản xuất cuối cùng và pha trồng cây xanh (Greenery) cuối ván sẽ chiến thắng. Nếu cả tiền M€ cũng bằng nhau, các người chơi đồng chiến thắng.',
        'Điểm mấu chốt khiến nhiều bàn chơi tranh luận là việc xử lý hai tài nguyên Thép (Steel) và Titan đang tồn đọng trong kho.',
      ],
      callout: {
        type: 'warning',
        title: 'Không quy đổi Steel, Titan hay cây cỏ sang M€',
        text: 'Dù Steel có giá trị tương đương 2 M€ và Titan tương đương 3 M€ khi mua thẻ Công trình/Vũ trụ trong ván, luật gốc Terraforming Mars KHÔNG cho phép quy đổi các tài nguyên đó sang tiền mặt khi xét tie-breaker. Hãy kiểm tra đúng tổng tiền M€ thực có trên bảng người chơi.',
      },
    },
    {
      id: 'tie-breaker-dune-imperium',
      heading: '4. Dune: Imperium & Dune: Imperium – Uprising — Chuỗi 4 tầng',
      paragraphs: [
        'Cả bản gốc lẫn Uprising đều dùng chung thứ tự phân xử hòa 4 tầng rất chặt chẽ vì mỗi điểm Chiến thắng (VP) trong game đều có giá trị rất lớn và rất dễ xảy ra thế trận 10–10 hoặc 11–11 ở vòng cuối.',
      ],
      bullets: [
        'Ưu tiên 1 — Hương dược (Spice): Ai còn nhiều Spice nhất sau khi giải quyết xong Conflict và lật Endgame Intrigue sẽ thắng.',
        'Ưu tiên 2 — Solari: Nếu Spice bằng nhau, xét tổng tiền Solari hiện có.',
        'Ưu tiên 3 — Nước (Water): Nếu vẫn bằng, xét lượng Water còn lại trên bảng cá nhân.',
        'Ưu tiên 4 — Lính trong Garrison: Cuối cùng xét số quân lính còn đóng trong doanh trại (Garrison). Nếu bằng nhau cả 4 tiêu chí thì đồng chiến thắng.',
      ],
      callout: {
        type: 'info',
        title: 'Tình huống thực tế với lá bài Mưu đồ cuối trận',
        text: 'Nếu một lá Intrigue hoặc hiệu ứng Conflict cuối cùng buộc bạn phải trả Spice/Solari để lấy VP, hãy trừ tài nguyên đó trước khi xét tie-breaker. Ngoài ra, quân lính đã hy sinh trong khu vực Conflict cuối vòng đã quay về nguồn chung chứ KHÔNG quay về Garrison, nên không được cộng vào ưu tiên thứ 4.',
      },
    },
    {
      id: 'tie-breaker-scythe',
      heading: '5. Scythe — Chuỗi phân xử dài nhất nhóm Euro',
      paragraphs: [
        'Scythe có tới 6 tầng tiêu chí phụ vì bản đồ và bảng người chơi rất giàu tài nguyên. Xét đúng theo thứ tự sau cho nhóm người chơi bằng tiền ($) cao nhất:',
      ],
      bullets: [
        'Tầng 1: Tổng số Công nhân (Workers), Công trình (Buildings), Tuyển quân (Recruits), Nâng cấp (Upgrades) và Mech đã triển khai trên bản đồ/bảng cá nhân.',
        'Tầng 2: Chỉ số Sức mạnh quân sự (Power) trên thanh Power.',
        'Tầng 3: Độ nổi tiếng (Popularity) trên thanh trái tim.',
        'Tầng 4: Tổng số token tài nguyên đang nằm trên các ô lãnh thổ bạn kiểm soát.',
        'Tầng 5: Tổng số lãnh thổ (Territories) kiểm soát cuối ván.',
        'Tầng 6: Tổng số ngôi sao thành tựu (Stars) đã đặt lên bảng Triumph.',
      ],
      callout: {
        type: 'warning',
        title: 'Đừng nhầm tầng 1 với số ngôi sao',
        text: 'Nhiều nhóm chơi mới thường lôi số ngôi sao (Stars) ra xét ngay khi hòa tiền. Trong luật gốc Scythe, tổng đơn vị đã triển khai đứng ở tầng 1, còn Stars mãi tới tầng 6 mới được xét tới.',
      },
    },
    {
      id: 'tie-breaker-lost-ruins-of-arnak',
      heading: '6. Lost Ruins of Arnak — Đường Nghiên Cứu quyết định',
      paragraphs: [
        'Khi hai người bằng tổng điểm cuối ván, chỉ cộng riêng tổng điểm trên đường Nghiên Cứu (gồm cả quân Kính lúp lẫn Quyển sổ). Ai cao điểm Nghiên Cứu hơn sẽ thắng.',
        'Nếu tổng điểm Nghiên Cứu vẫn bằng nhau, người leo lên đỉnh đền thờ sớm hơn (đang giữ mảnh thưởng có giá trị điểm cao hơn ở đỉnh đền) sẽ thắng. Nếu vẫn hòa ở tầng này thì đồng chiến thắng.',
      ],
      callout: {
        type: 'tip',
        title: 'Bài học chiến thuật khi ván đấu cân tài cân sức',
        text: 'Trên bàn Arnak 3–4 người, nếu bước vào vòng 5 mà bạn thấy điểm số đang bám sát với đối thủ, việc đẩy thêm một bậc ở đường Nghiên Cứu (nhất là đẩy quyển sổ vượt qua Kính lúp để mở khóa thêm điểm) mang lại lợi thế kép: vừa cộng điểm chắc chắn vừa nắm sẵn ưu thế tie-breaker.',
      },
    },
    {
      id: 'tie-breaker-concordia-va-five-tribes',
      heading: '7. Concordia & Five Tribes — Hai thái cực đối lập',
      paragraphs: [
        'Concordia là tựa game hiếm hoi trong danh sách này đảm bảo KHÔNG BAO GIỜ có kết quả hòa: nếu một trong những người chơi bằng điểm đang giữ thẻ Praefectus Magnus, người đó thắng. Nếu không ai trong nhóm hòa giữ thẻ này, người hòa điểm ngồi gần nhất sau chủ thẻ Praefectus Magnus theo chiều kim đồng hồ sẽ chiến thắng.',
        'Ngược lại, Five Tribes hoàn toàn KHÔNG có tiêu chí phụ nào. Theo sách luật chính thức, mọi người chơi đạt tổng điểm cao nhất đều đồng chiến thắng, bất kể số vàng Dinar hay số Djinn mỗi người đang cầm.',
      ],
    },
    {
      id: 'quy-trinh-3-buoc-chot-ket-qua',
      heading: 'Quy trình 3 bước xử lý hòa điểm công bằng cho nhóm bạn',
      paragraphs: [
        'Để tránh mất vui cuối buổi chơi vì tranh luận luật phụ, nhóm của bạn có thể thống nhất áp dụng quy trình ngắn gọn sau đây trước khi dọn bàn:',
      ],
      bullets: [
        'Bước 1 — Giữ nguyên hiện trường trước khi kiểm tra lại tổng điểm: Chụp lại một bức ảnh bảng điểm và bàn cá nhân nếu bàn có nhiều tài nguyên rời (như Scythe, Terraforming Mars hoặc Wingspan).',
        'Bước 2 — Đếm lại chính xác các hạng mục dễ sót trước khi dùng tie-breaker: Hơn một nửa các "trận hòa" ở bàn board game thực chất biến mất sau khi rà lại một cột điểm bị cộng sót (như bonus màu trong Azul, lá Endgame Intrigue trong Dune hay tiền đổi tài nguyên cuối ván ở Terraforming Mars).',
        'Bước 3 — Chốt đúng luật gốc và lưu ghi chú trận đấu: Tra bảng ở đầu bài này để phân xử minh bạch. Nếu dùng luật nhà (house rule) cho cả nhóm, hãy thống nhất từ trước khi bốc lá bài đầu tiên thay vì đổi ngay lúc đang hòa.',
      ],
      callout: {
        type: 'info',
        title: 'Case study thực tế: Khi 3 người cùng hòa 10 VP ở Dune: Imperium',
        text: 'Giả sử A có 2 Spice + 3 Solari, B có 2 Spice + 5 Solari và C có 1 Spice + 10 Solari. Khi xét ưu tiên 1 (Spice), C bị loại ngay lập tức dù nhiều Solari nhất bàn. Chỉ A và B bước sang ưu tiên 2 (Solari) và B giành chiến thắng chung cuộc với 5 Solari so với 3 của A.',
      },
    },
  ],
  relatedGameSlugs: [
    'azul',
    'wingspan',
    'terraforming-mars',
    'dune-imperium',
    'scythe',
    'concordia',
    'lost-ruins-of-arnak',
    'five-tribes-the-djinns-of-naqala',
  ],
  faqs: [
    {
      question: 'Trong Dune: Imperium, nếu hòa VP thì xét Solari trước hay Spice trước?',
      answer:
        'Luôn xét Spice (Hương dược) trước, sau đó mới lần lượt tới Solari, Nước (Water) và số lính còn đóng trong Garrison. Nếu C có 10 Solari nhưng ít Spice hơn A và B thì C vẫn thua ở ngay tầng 1.',
    },
    {
      question: 'Trong Wingspan, thức ăn đặt trên lá bài chim có tính vào tie-breaker không?',
      answer:
        'Không. Thức ăn đặt trên bài chim (cached food) đã được tính 1 điểm trực tiếp vào cột Token Trên Bài; chỉ token thức ăn thừa nằm trong kho cá nhân mới dùng để phân xử hòa.',
    },
    {
      question: 'Trong Azul, hoàn thành 1 cột dọc đủ 5 viên có thắng tie-breaker trước 1 hàng ngang không?',
      answer:
        'Không. Luật gốc Azul chỉ xét duy nhất số hàng ngang đủ 5 viên gạch trên Wall. Cột dọc đủ 5 viên và bộ 5 viên cùng màu chỉ cộng điểm thưởng (+7 và +10) chứ không tham gia phân xử hòa.',
    },
    {
      question: 'Nếu hòa điểm ở Five Tribes thì có xét số tiền vàng (Dinar) không?',
      answer:
        'Không. Theo sách luật gốc của Five Tribes, tiền vàng đã được tính trực tiếp 1-1 vào tổng điểm cuối ván rồi, nên nếu vẫn bằng tổng điểm cao nhất thì các người chơi sẽ cùng chia sẻ chiến thắng.',
    },
    {
      question: 'Concordia có thể xảy ra đồng chiến thắng không?',
      answer:
        'Không. Nhờ cơ chế thẻ Praefectus Magnus làm mốc xác định theo chiều kim đồng hồ, mỗi ván Concordia luôn tìm ra đúng một người chiến thắng duy nhất.',
    },
  ],
}

export default article
