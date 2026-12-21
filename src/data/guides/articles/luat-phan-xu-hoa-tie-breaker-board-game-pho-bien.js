const article = {
  slug: 'luat-phan-xu-hoa-tie-breaker-board-game-pho-bien',
  title: 'Tổng Hợp Luật Phân Xử Hòa (Tie-Breaker) Các Board Game Phổ Biến',
  excerpt:
    'Tra cứu nhanh luật phân xử hòa chính thức của Azul, Wingspan, Terraforming Mars, Dune: Imperium, Scythe, Concordia và Lost Ruins of Arnak ngay bên bàn chơi.',
  category: 'tinh-diem',
  categoryLabel: 'Luật & Tính điểm',
  publishedAt: '2026-12-14',
  updatedAt: '2026-12-21',
  readingMinutes: 7,
  keywords: [
    'luật phân xử hòa board game',
    'tie breaker board game',
    'hòa điểm azul',
    'tie breaker dune imperium',
    'tie breaker wingspan',
  ],
  intro: [
    'Không gì hồi hộp bằng một ván board game kéo dài cả tiếng rồi kết thúc với hai người bằng điểm nhau đúng từng đơn vị. Nhưng lúc đó lật lại sách luật tiếng Anh để tìm dòng "Tie-breaker" lại mất rất nhiều thời gian.',
    'Bài viết này tổng hợp ngắn gọn, chính xác luật phân xử hòa chính thức của 8 tựa board game phổ biến nhất tại Việt Nam để bạn lưu lại và tra cứu ngay bên bàn chơi.',
  ],
  sections: [
    {
      id: 'tie-breaker-azul',
      heading: '1. Azul',
      paragraphs: [
        'Khi hai hoặc nhiều người bằng tổng điểm cao nhất, người hoàn thiện được nhiều hàng ngang đủ 5 viên gạch trên bức tường (Wall) hơn sẽ chiến thắng.',
        'Nếu số hàng ngang hoàn thiện vẫn bằng nhau, các người chơi cùng chia sẻ chiến thắng (đồng hạng nhất).',
      ],
    },
    {
      id: 'tie-breaker-wingspan',
      heading: '2. Wingspan',
      paragraphs: [
        'Xét số lượng token thức ăn dư còn lại trong kho cá nhân (personal supply) của mỗi người chơi — không tính thức ăn đã tích trữ (cached) trên lá bài chim. Ai còn nhiều token thức ăn dư hơn sẽ thắng; nếu vẫn bằng nhau thì đồng chiến thắng.',
      ],
    },
    {
      id: 'tie-breaker-terraforming-mars',
      heading: '3. Terraforming Mars',
      paragraphs: [
        'Ai còn nhiều tiền MegaCredits (M€) nhất sau pha sản xuất cuối cùng sẽ giành chiến thắng. Lưu ý chỉ tính tiền M€, không quy đổi Thép (Steel) hay Titan sang tiền. Nếu vẫn hòa thì đồng chiến thắng.',
      ],
    },
    {
      id: 'tie-breaker-dune-imperium',
      heading: '4. Dune: Imperium & Dune: Imperium – Uprising',
      paragraphs: [
        'Cả bản gốc lẫn Uprising đều dùng chung thứ tự phân xử hòa 4 tầng rất chặt chẽ:',
      ],
      bullets: [
        'Ưu tiên 1: Ai còn nhiều Hương dược (Spice) nhất.',
        'Ưu tiên 2: Ai còn nhiều tiền Solari nhất.',
        'Ưu tiên 3: Ai còn nhiều Nước (Water) nhất.',
        'Ưu tiên 4: Ai còn nhiều lính đóng trong Garrison nhất. Nếu bằng nhau cả 4 tiêu chí thì đồng chiến thắng.',
      ],
    },
    {
      id: 'tie-breaker-scythe',
      heading: '5. Scythe',
      paragraphs: [
        'Scythe có chuỗi tiêu chí phân xử hòa dài nhất trong nhóm Euro phổ biến, xét lần lượt theo đúng thứ tự sau: (1) Tổng số Công nhân, Công trình, Tuyển quân (Recruits), Nâng cấp (Upgrades) và Mech đã triển khai → (2) Sức mạnh (Power) → (3) Độ nổi tiếng (Popularity) → (4) Tổng số tài nguyên → (5) Số lãnh thổ kiểm soát → (6) Số ngôi sao thành tựu.',
      ],
    },
    {
      id: 'tie-breaker-lost-ruins-of-arnak',
      heading: '6. Lost Ruins of Arnak',
      paragraphs: [
        'Người có tổng điểm cao hơn ở riêng đường Nghiên Cứu (cộng cả Kính lúp và Quyển sổ) sẽ giành chiến thắng. Nếu vẫn hòa, người đạt đỉnh đền thờ sớm hơn (giữ mảnh thưởng vị trí cao hơn) thắng; nếu vẫn bằng nhau thì cùng chia sẻ chiến thắng.',
      ],
    },
    {
      id: 'tie-breaker-concordia-va-five-tribes',
      heading: '7. Concordia & Five Tribes',
      paragraphs: [
        'Concordia: Nếu một trong các người chơi hòa điểm đang giữ thẻ Praefectus Magnus, người đó thắng. Nếu không ai trong nhóm hòa giữ thẻ này, người hòa điểm ngồi gần nhất sau chủ thẻ Praefectus Magnus theo chiều kim đồng hồ sẽ thắng.',
        'Five Tribes: Luật chính thức không có tiêu chí phụ — nếu bằng tổng điểm cuối ván, tất cả những người đạt điểm cao nhất đều đồng chiến thắng.',
      ],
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
        'Luôn xét Spice (Hương dược) trước, sau đó mới lần lượt tới Solari, Nước (Water) và số lính trong Garrison.',
    },
    {
      question: 'Trong Wingspan, thức ăn đặt trên lá bài chim có tính vào tie-breaker không?',
      answer:
        'Không. Thức ăn đặt trên bài chim đã được tính 1 điểm trực tiếp vào cột Token Trên Bài; chỉ thức ăn thừa trong kho cá nhân mới dùng để phân xử hòa.',
    },
    {
      question: 'Nếu hòa điểm ở Five Tribes thì có xét số tiền vàng không?',
      answer:
        'Không. Theo sách luật gốc của Five Tribes, các người chơi bằng tổng điểm cao nhất sẽ cùng chia sẻ chiến thắng.',
    },
  ],
}

export default article
