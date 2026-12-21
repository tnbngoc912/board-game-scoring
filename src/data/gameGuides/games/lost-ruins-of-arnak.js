const arnakGuide = {
  slug: 'lost-ruins-of-arnak',
  updatedAt: '2026-12-21',
  difficulty: 'Trung bình (2.9 / 5) — Deck-building nhẹ kết hợp thám hiểm & tối ưu tài nguyên',
  overview: [
    'Lost Ruins of Arnak kéo dài đúng 5 vòng chơi, mỗi vòng người chơi luân phiên thực hiện hành động thám hiểm khu rừng cổ đại, đánh bại Thần thú, mua Vật phẩm/Cổ vật và leo tháp Nghiên Cứu cho đến khi tất cả đều qua lượt (Pass).',
    'Điểm số được tổng kết hoàn toàn ở cuối vòng 5 dựa trên 6 hạng mục (5 hạng mục cộng điểm và 1 hạng mục trừ điểm Hoảng Sợ). Bảng điểm trên HomeBoard đã tách đủ 6 cột: Nghiên Cứu, Mảnh Đền Thờ, Mảnh Tượng Thần, Thần Thú, Vật Phẩm / Cổ Vật và Hoảng Sợ (nhập số âm cho cột Hoảng Sợ).',
  ],
  scoringGuide: [
    {
      title: '1. Nghiên Cứu (Research Track)',
      detail:
        'Cộng điểm tại vị trí hiện tại của cả 2 biểu tượng Kính lúp (Magnifying Glass) và Quyển sổ (Notebook) trên đường leo Nghiên Cứu. Lưu ý: mỗi biểu tượng được tính điểm ĐỘC LẬP theo bậc nó đang đứng — ví dụ Kính lúp ở bậc 16 điểm và Quyển sổ ở bậc 9 điểm thì tổng cột này là 25 điểm.',
    },
    {
      title: '2. Mảnh Đền Thờ (Temple Tiles)',
      detail:
        'Khi Kính lúp lên đến đỉnh đền thờ, bạn có thể trả tài nguyên để mua các Mảnh Đền Thờ (vàng = 11 điểm, bạc = 6 điểm, đồng = 2 điểm). Cộng tổng toàn bộ Mảnh Đền Thờ bạn đã mua được.',
    },
    {
      title: '3. Mảnh Tượng Thần (Idols & Idol Slots)',
      detail:
        'Mỗi Mảnh Tượng Thần bạn thu thập được trong ván mang về 3 điểm (bất kể bạn đã đặt nó vào ô thưởng hay chưa). Ngoài ra, cộng thêm các điểm thưởng hiện lộ ra ở các ô trống chưa lấp trên bảng cá nhân (0, 1, 2, 3 điểm tùy số ô còn trống nếu bạn không dùng tượng thần để lấy thưởng ngay).',
    },
    {
      title: '4. Thần Thú (Overcome Guardians)',
      detail:
        'Mỗi Thần Thú bạn đã khuất phục thành công trong trận mang về +5 điểm. Lưu ý: nếu bạn không đánh bại Thần Thú ở khu vực có nhà khảo cổ của mình trước khi hết vòng, bạn không bị trừ điểm trực tiếp ở mục này mà sẽ nhận 1 lá Hoảng Sợ vào bộ bài.',
    },
    {
      title: '5. Vật Phẩm / Cổ Vật (Items & Artifacts)',
      detail:
        'Gom toàn bộ bộ bài của bạn (bài trên tay, chồng rút, chồng bỏ và khu vực đã chơi) rồi cộng tổng điểm in ở góc dưới các lá Vật phẩm (Items) và Cổ vật (Artifacts). Các lá bài khởi đầu (Tiền, La bàn) đều có giá trị 0 điểm.',
    },
    {
      title: '6. Hoảng Sợ (Fear Cards — Trừ điểm)',
      detail:
        'Mỗi lá bài Hoảng Sợ còn nằm trong bộ bài của bạn ở cuối trận bị trừ -1 điểm. Khi nhập vào bảng tính nhanh trên HomeBoard, nhớ nhập dấu trừ (ví dụ có 3 lá Hoảng Sợ thì nhập -3) để hệ thống trừ chính xác vào tổng điểm.',
    },
  ],
  scoringExample: {
    title: 'Ví dụ bảng điểm cuối ván Lost Ruins of Arnak',
    breakdown: [
      'Nghiên Cứu (Kính lúp 18 + Quyển sổ 11): 29 điểm',
      'Mảnh Đền Thờ (1 mảnh bạc + 1 mảnh đồng): 6 + 2 = 8 điểm',
      'Mảnh Tượng Thần (4 tượng × 3 = 12 điểm + 1 điểm ô trống chưa dùng): 13 điểm',
      'Thần Thú đã khuất phục (3 thần thú × 5): 15 điểm',
      'Vật Phẩm / Cổ Vật trong bộ bài: 11 điểm',
      'Hoảng Sợ (2 lá còn trong bộ bài): -2 điểm',
    ],
    totalNote: 'Tổng điểm cuối ván = 29 + 8 + 13 + 15 + 11 - 2 = 74 điểm.',
  },
  tieBreaker:
    'Nếu bằng tổng điểm cuối ván, người có tổng điểm ở riêng đường Nghiên Cứu (Kính lúp + Quyển sổ) cao hơn sẽ thắng. Nếu vẫn hòa, người đạt đỉnh đền thờ sớm hơn (sở hữu mảnh thưởng vị trí cao hơn) thắng; nếu vẫn bằng nhau thì đồng chiến thắng.',
  commonMistakes: [
    'Nhập số dương thay vì số âm vào cột Hoảng Sợ trên bảng tính điểm — mỗi lá Hoảng Sợ là -1 điểm.',
    'Quên cộng điểm từ các ô trống trên bảng Tượng Thần (nếu bạn chỉ đặt 1 hoặc 2 tượng vào ô đổi thưởng, các ô chưa che vẫn có chỉ số điểm thưởng ở cuối trận).',
    'Chỉ đếm Kính lúp mà quên cộng điểm vị trí của Quyển sổ trên đường Nghiên Cứu.',
    'Để sót lá Vật phẩm hoặc Cổ vật nằm trong chồng rút hoặc khu vực đã chơi khi đếm điểm cuối ván.',
  ],
  beginnerTips: [
    'Đừng bỏ qua đường Nghiên Cứu: riêng Kính lúp + Quyển sổ + Mảnh Đền Thờ thường chiếm 40–50% tổng điểm của người chiến thắng.',
    'Tuyển Trợ lý (Assistants) càng sớm càng tốt ở vòng 1–2 — mỗi Trợ lý kích hoạt miễn phí 1 lần mỗi vòng, tạo nguồn tài nguyên ổn định suốt 4 vòng còn lại.',
    'Ở vòng 1 và 2, ưu tiên mua các lá Vật phẩm giúp sinh tài nguyên hoặc di chuyển; sang vòng 4–5 mới dồn La bàn mua Cổ vật nhiều điểm.',
    'Chủ động xóa (exile) bài Hoảng Sợ bằng năng lực của bảng nghiên cứu hoặc cổ vật để vừa tránh bị trừ điểm vừa giúp bộ bài không bị rác ở vòng 4–5.',
  ],
  customFaqs: [
    {
      question: 'Trong Lost Ruins of Arnak, tài nguyên thừa (tiền, la bàn, đá quý) cuối ván có quy đổi thành điểm không?',
      answer:
        'Không. Tất cả tài nguyên thừa còn lại sau vòng 5 đều có giá trị 0 điểm, vì vậy ở vòng 5 bạn nên cố gắng tiêu sạch tài nguyên vào việc leo Nghiên Cứu, mua Mảnh Đền Thờ hoặc đánh Thần Thú.',
    },
    {
      question: 'Trợ lý (Assistants) đã tuyển có được cộng điểm cuối ván không?',
      answer:
        'Không trực tiếp. Trợ lý không có điểm VP riêng ở cuối trận, giá trị của họ nằm ở việc hỗ trợ tài nguyên và giúp bạn leo đường Nghiên Cứu hoặc mua Mảnh Đền Thờ nhiều hơn.',
    },
    {
      question: 'Mảnh Tượng Thần đã đặt vào ô lấy thưởng có còn được tính 3 điểm cuối ván không?',
      answer:
        'Có! Mọi Mảnh Tượng Thần bạn sở hữu đều luôn mang về 3 điểm cuối ván. Việc đặt tượng vào ô thưởng trên bảng cá nhân chỉ làm che đi phần điểm thưởng phụ in sẵn trong ô đó (đổi lấy lợi ích tức thì trong trận).',
    },
    {
      question: 'Nhập điểm Hoảng Sợ trên bảng tính nhanh HomeBoard thế nào cho đúng?',
      answer:
        'Bạn chỉ cần nhập số âm tương ứng với số lá Hoảng Sợ còn lại trong bộ bài (ví dụ còn 3 lá thì nhập -3 vào cột Hoảng Sợ). Hệ thống sẽ tự động trừ vào tổng điểm chung.',
    },
  ],
}

export default arnakGuide
