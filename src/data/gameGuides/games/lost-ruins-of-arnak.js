const arnakGuide = {
  slug: 'lost-ruins-of-arnak',
  updatedAt: '2026-12-22',
  difficulty: 'Trung bình (2.9 / 5) — Deck-building nhẹ kết hợp thám hiểm & tối ưu tài nguyên',
  overview: [
    'Lost Ruins of Arnak kéo dài đúng 5 vòng chơi, mỗi vòng người chơi luân phiên thực hiện hành động thám hiểm khu rừng cổ đại, đánh bại Thần thú, mua Vật phẩm/Cổ vật và leo tháp Nghiên Cứu cho đến khi tất cả đều qua lượt (Pass).',
    'Điểm số được tổng kết hoàn toàn ở cuối vòng 5 dựa trên 6 hạng mục (5 hạng mục cộng điểm và 1 hạng mục trừ điểm Hoảng Sợ). Bảng điểm trên HomeBoard dành cho 1–4 người chơi (30–120 phút) đã tách đủ 6 cột: Nghiên Cứu, Mảnh Đền Thờ, Mảnh Tượng Thần, Thần Thú, Vật Phẩm / Cổ Vật và Hoảng Sợ (nhập số âm cho cột Hoảng Sợ).',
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
  scoringTable: {
    title: 'Bảng so sánh 6 cột điểm trong Lost Ruins of Arnak',
    caption: 'Đánh giá tỷ trọng điểm thực tế và ưu tiên đầu tư theo vòng',
    headers: ['Cột điểm', 'Mức điểm thực tế/ván', 'Tính chất', 'Giai đoạn tối ưu'],
    rows: [
      ['Nghiên Cứu', '20–36 điểm', 'Trụ cột lớn nhất (Kính lúp + Quyển sổ)', 'Đều tay từ vòng 1–5 (đặc biệt vòng 3–5)'],
      ['Mảnh Đền Thờ', '2–17+ điểm', 'Vàng 11đ, Bạc 6đ, Đồng 2đ', 'Vòng 4–5 (khi Kính lúp đã lên đỉnh)'],
      ['Mảnh Tượng Thần', '9–18 điểm', '3đ/tượng + điểm ô trống chưa dùng', 'Vòng 1–4 (lấy sớm để dùng ô thưởng)'],
      ['Thần Thú', '5–20 điểm', '+5đ/con (tránh nhận thêm Fear)', 'Vòng 2–5 (cân bằng giữa công & tài nguyên)'],
      ['Vật Phẩm / Cổ Vật', '6–16 điểm', 'Tổng điểm in ở góc dưới bài', 'Vật phẩm vòng 1–2, Cổ vật vòng 4–5'],
      ['Hoảng Sợ', '-4 đến 0 điểm', 'Trừ trực tiếp 1đ/lá còn trong deck', 'Lọc bài (exile) sớm để giữ deck sạch'],
    ],
  },
  tieBreaker:
    'Nếu bằng tổng điểm cuối ván, người có tổng điểm ở riêng đường Nghiên Cứu (Kính lúp + Quyển sổ) cao hơn sẽ thắng. Nếu vẫn hòa, người đạt đỉnh đền thờ sớm hơn (sở hữu mảnh thưởng vị trí cao hơn) thắng; nếu vẫn bằng nhau thì đồng chiến thắng.',
  callout: {
    type: 'warning',
    title: 'Quy tắc vàng cột Hoảng Sợ: Luôn nhập SỐ ÂM trên HomeBoard',
    text: 'Mỗi lá bài Hoảng Sợ còn lại trong bộ bài (kể cả trên tay, chồng rút hay chồng bỏ) bị trừ -1 điểm. Khi nhập điểm lên HomeBoard, bạn bắt buộc gõ dấu trừ (ví dụ -2 hoặc -3) thay vì nhập số dương.',
  },
  caseStudies: [
    {
      title: 'Tình huống 1: Đã đặt Mảnh Tượng Thần vào ô thưởng nhưng phân vân điểm cuối ván',
      scenario:
        'Người chơi A thu thập được 4 Mảnh Tượng Thần và đã đặt cả 4 vào 4 ô thưởng trên bảng cá nhân để lấy tài nguyên tức thì trong trận.',
      ruling:
        'Mọi Mảnh Tượng Thần bạn sở hữu đều luôn được tính +3 điểm bất kể đã đặt vào ô hay chưa (4 × 3 = 12 điểm). A chỉ mất phần điểm thưởng phụ nhỏ in trên các ô đã bị tượng che lấp.',
      takeaway:
        'Đừng ngại đặt Tượng Thần vào ô lấy tài nguyên ở vòng 2–3 — lợi thế tài nguyên sớm thường giúp bạn leo Nghiên Cứu hoặc mua thêm 1 Mảnh Đền Thờ (+6 đến +11 điểm), lời hơn nhiều so với 1–2 điểm ô trống.',
    },
    {
      title: 'Tình huống 2: Quên cộng điểm của Quyển sổ trên đường Nghiên Cứu',
      scenario:
        'Cuối ván, Kính lúp của người chơi B đã lên đỉnh đền thờ (20 điểm), còn Quyển sổ mới dừng ở bậc 9 điểm.',
      ruling:
        'Cả Kính lúp lẫn Quyển sổ đều được tính điểm ĐỘC LẬP theo bậc chúng đang đứng. Điểm cột Nghiên Cứu của B là 20 + 9 = 29 điểm (không phải chỉ tính 20 điểm của Kính lúp).',
      takeaway:
        'Đừng bỏ quên Quyển sổ ở dưới thấp; trong 2 vòng cuối, kéo Quyển sổ lên thêm 2 bậc vừa mang lại tài nguyên thưởng vừa cộng trực tiếp 5–7 điểm rất dễ ăn.',
    },
    {
      title: 'Tình huống 3: Dư nhiều tiền và la bàn sau khi Pass ở vòng 5',
      scenario:
        'Kết thúc vòng 5, người chơi C còn thừa 5 đồng tiền, 4 la bàn và 1 viên đá quý nhưng đã hết hành động.',
      ruling:
        'Toàn bộ tài nguyên thừa trong Lost Ruins of Arnak có giá trị 0 điểm ở cuối ván. C không được quy đổi số tài nguyên này thành bất kỳ điểm thưởng nào.',
      takeaway:
        'Từ đầu vòng 5 hãy tính ngược từng hành động cuối để tiêu sạch tài nguyên vào Mảnh Đền Thờ, Thần Thú hoặc mua thêm bài có điểm VP.',
    },
  ],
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
  advancedTips: [
    'Kiểm soát nhịp lên đỉnh đền thờ: Mảnh Đền Thờ Vàng (11 điểm) có số lượng rất giới hạn. Ở vòng 4, nếu thấy đối thủ chuẩn bị chạm đỉnh, hãy tính trước lộ trình tài nguyên để lấy trước ít nhất 1 mảnh Vàng hoặc Bạc.',
    'Đừng quá ám ảnh với việc đánh sạch mọi Thần Thú: nếu một Thần Thú ở ô xa đòi quá nhiều tài nguyên quý để khuất phục ở vòng 4, đôi khi chấp nhận nhận 1 lá Hoảng Sợ (-1 điểm) để dồn tài nguyên lên bậc Nghiên Cứu (+6 điểm) lại lời hơn.',
    'Tối ưu thứ tự hành động miễn phí: luôn kết hợp biểu tượng di chuyển của bài với hành động Trợ lý trước khi Pass vòng, vì trong Arnak chỉ một chuỗi combo gọn cũng đủ kéo dài vòng 5 thêm 2–3 lượt.',
    'Canh thời điểm nâng cấp Trợ lý từ bạc sang vàng ở giữa trận: một Trợ lý vàng ở vòng 3–4 tạo ra lượng tài nguyên đủ để quyết định trực tiếp bạn có mua được Mảnh Đền Thờ cuối hay không.',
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
        'Có. Mọi Mảnh Tượng Thần bạn sở hữu đều luôn mang về 3 điểm cuối ván. Việc đặt tượng vào ô thưởng trên bảng cá nhân chỉ làm che đi phần điểm thưởng phụ in sẵn trong ô đó (đổi lấy lợi ích tức thì trong trận).',
    },
    {
      question: 'Nếu hai người bằng tổng điểm cuối ván Lost Ruins of Arnak thì phân xử hòa ra sao?',
      answer:
        'Người có tổng điểm ở riêng đường Nghiên Cứu (Kính lúp + Quyển sổ) cao hơn sẽ thắng. Nếu vẫn bằng nhau, người đạt đỉnh đền thờ sớm hơn (giữ mảnh vị trí cao hơn) thắng; nếu vẫn hòa thì đồng chiến thắng.',
    },
    {
      question: 'Nhập điểm Hoảng Sợ trên bảng tính nhanh HomeBoard thế nào cho đúng?',
      answer:
        'Bạn chỉ cần nhập số âm tương ứng với số lá Hoảng Sợ còn lại trong bộ bài (ví dụ còn 3 lá thì nhập -3 vào cột Hoảng Sợ). Hệ thống sẽ tự động trừ vào tổng điểm chung.',
    },
  ],
}

export default arnakGuide
