const concordiaGuide = {
  slug: 'concordia',
  updatedAt: '2026-12-21',
  difficulty: 'Trung bình (3.0 / 5) — luật chơi cực tinh gọn nhưng tính điểm cuối ván rất giàu chiến thuật',
  overview: [
    'Concordia kết thúc ngay khi một người chơi mua lá bài Nhân vật cuối cùng trên bàn HOẶC xây xong ngôi nhà thứ 15 của mình. Người kích hoạt kết thúc ván nhận ngay thẻ Concordia trị giá +7 điểm, và tất cả những người chơi khác được đi thêm đúng 1 lượt cuối cùng trước khi tiến hành tổng kết điểm.',
    'Điểm đặc sắc nhất của Concordia là mọi điểm số đều bị giấu kín cho đến cuối ván và được tính dựa trên các vị thần La Mã in ở phần chân của những lá bài Nhân vật bạn đang sở hữu. Vì tổng điểm được cộng dồn trực tiếp theo từng vị thần trên thanh viền bản đồ, bạn có thể kiểm tra theo 6 vị thần dưới đây rồi nhập kết quả vào cột Tổng trên HomeBoard.',
  ],
  scoringGuide: [
    {
      title: '1. Vesta — Điểm từ Tiền và Hàng hóa còn lại',
      detail:
        'Bán toàn bộ hàng hóa còn trong nhà kho ra tiền (Sestertii) theo giá thị trường (Gạch 3, Lúa 4, Công cụ 5, Rượu 6, Vải 7), cộng với tiền mặt sẵn có. Cứ mỗi 10 Sestertii (làm tròn xuống) mang về 1 điểm cho mỗi lá bài Vesta bạn sở hữu (thường chỉ có 1 lá Vesta khởi đầu).',
    },
    {
      title: '2. Jupiter — Điểm từ số Thành phố không sản xuất Gạch',
      detail:
        'Đếm số thành phố bạn đã xây nhà KHÔNG phải thành phố gạch (tức thành phố lúa, công cụ, rượu, vải), tối đa 15 điểm cho mỗi lá Jupiter. Sau đó nhân với tổng số lá bài Jupiter trong bộ bài của bạn.',
    },
    {
      title: '3. Saturnus — Điểm từ số Tỉnh đã có mặt',
      detail:
        'Đếm số Tỉnh (Provinces) có ít nhất 1 ngôi nhà của bạn (dù xây 1 hay 3 nhà trong cùng một tỉnh thì tỉnh đó cũng chỉ tính 1 lần). Nhân số tỉnh này với số lá bài Saturnus bạn sở hữu.',
    },
    {
      title: '4. Mercurius — Điểm từ sự đa dạng Loại hàng hóa',
      detail:
        'Đếm số loại hàng hóa khác nhau mà bạn đã xây nhà sản xuất (tối đa 5 loại: Gạch, Lúa, Công cụ, Rượu, Vải; không tính Muối ở bản mở rộng Salsa trừ khi dùng luật Salsa). Mỗi loại hàng mang về 2 điểm (tối đa 10 điểm/lá Mercurius), nhân với số lá Mercurius bạn có.',
    },
    {
      title: '5. Mars — Điểm từ số Thương nhân (Colonists) trên bản đồ',
      detail:
        'Đếm tổng số thương nhân (cả tàu thuyền lẫn thương nhân đường bộ) bạn đã đưa ra bản đồ (tối đa 6 thương nhân). Mỗi thương nhân mang về 2 điểm (tối đa 12 điểm/lá Mars), nhân với số lá Mars bạn sở hữu.',
    },
    {
      title: '6. Minerva — Điểm chuyên môn hóa từng loại hàng',
      detail:
        'Các lá bài Chuyên gia (Mason, Farmer, Smith, Vintner, Weaver) mang biểu tượng Minerva. Mỗi lá thưởng từ 3 đến 5 điểm (ghi rõ trên lá bài) cho MỖI thành phố sản xuất đúng loại hàng hóa đó mà bạn đã xây nhà.',
    },
  ],
  scoringExample: {
    title: 'Ví dụ bảng tính điểm cuối ván Concordia (bản đồ Imperium)',
    breakdown: [
      'Thẻ Concordia (người đóng game): +7 điểm',
      'Vesta (1 lá × 28 Sestertii sau khi bán hàng = 2 nhóm 10): 2 điểm',
      'Jupiter (3 lá × 10 thành phố không phải gạch): 30 điểm',
      'Saturnus (4 lá × 9 tỉnh đã đặt chân): 36 điểm',
      'Mercurius (2 lá × 5 loại hàng × 2 điểm): 20 điểm',
      'Mars (2 lá × 4 thương nhân trên bản đồ × 2 điểm): 16 điểm',
      'Minerva (1 lá Weaver × 3 thành phố vải × 5 điểm): 15 điểm',
    ],
    totalNote: 'Tổng điểm cuối ván = 7 + 2 + 30 + 36 + 20 + 16 + 15 = 126 điểm.',
  },
  tieBreaker:
    'Nếu hai hoặc nhiều người chơi có cùng tổng điểm cao nhất, người đang giữ thẻ Praefectus Magnus (nếu có) sẽ thắng. Nếu không ai trong nhóm hòa giữ thẻ này, người ngồi kế tiếp sau người giữ thẻ Praefectus Magnus theo chiều kim đồng hồ (người lẽ ra được nhận thẻ tiếp theo) sẽ thắng.',
  commonMistakes: [
    'Đếm nhầm thành phố sản xuất Gạch (Brick) vào điểm của thần Jupiter — Jupiter chỉ tính các thành phố KHÔNG sản xuất gạch.',
    'Tính điểm Saturnus theo số lượng nhà thay vì số lượng Tỉnh: xây 3 nhà trong cùng 1 tỉnh vẫn chỉ được tính là 1 tỉnh cho Saturnus.',
    'Quên nhân điểm của vị thần với SỐ LÁ BÀI mang tên vị thần đó trong bộ bài (nhiều người mới chỉ tính như thể có 1 lá).',
    'Quên bán hết hàng hóa còn trong nhà kho ra tiền mặt trước khi chia cho 10 để tính điểm thần Vesta.',
  ],
  beginnerTips: [
    'Nhớ công thức vàng của Concordia: Điểm = (Thành tích trên bản đồ) × (Số lá bài vị thần tương ứng). Mua nhiều bài cùng 1–2 vị thần rồi tối ưu bản đồ theo đúng hướng đó sẽ tạo điểm bùng nổ.',
    'Đừng đợi đến cuối game mới mua bài Nhân vật: mua bài sớm không chỉ tăng hệ số điểm mà còn giúp chu kỳ hành động dài hơn trước khi phải tốn lượt chơi lá Tribune.',
    'Nếu bàn chơi có nhiều người tranh nhau mua Saturnus, hãy rẽ nhánh sang bộ đôi Mars (thả đủ 6 thương nhân) + Mercurius (mở đủ 5 loại hàng) hoặc Minerva (chuyên sâu vải/rượu) để ít bị cạnh tranh giá bài.',
    'Tranh thủ mở rộng sang nhiều tỉnh mới sớm để vừa hưởng lợi mỗi khi người khác kích hoạt Prefect vừa tích lũy điểm Saturnus.',
  ],
  customFaqs: [
    {
      question: 'Thần Jupiter trong Concordia có tính các thành phố Gạch không?',
      answer:
        'Không. Jupiter chỉ tính 1 điểm cho mỗi thành phố KHÔNG sản xuất gạch (Lúa, Công cụ, Rượu, Vải), tối đa 15 điểm cho mỗi lá bài Jupiter bạn sở hữu.',
    },
    {
      question: 'Tại sao nhiều người chơi xong ván đầu Concordia vẫn cảm thấy khó ước lượng ai đang thắng?',
      answer:
        'Vì Concordia không có thanh điểm chạy trong trận; điểm phụ thuộc vào số lá bài vị thần mỗi người mua được. Nếu muốn làm quen nhanh, bạn có thể áp dụng luật tính điểm nháp giữa ván (Intermediate Scoring) theo hướng dẫn trong rulebook.',
    },
    {
      question: 'Mức điểm bao nhiêu được xem là tốt trong một ván Concordia tiêu chuẩn?',
      answer:
        'Người mới chơi thường đạt 80–105 điểm. Khi đã quen nhịp mua bài và tối ưu bộ thần, điểm thắng thường rơi vào khoảng 120–150+ điểm tùy bản đồ và số người chơi.',
    },
    {
      question: 'Luật phân xử hòa (tie-breaker) trong Concordia hoạt động thế nào?',
      answer:
        'Người giữ thẻ Praefectus Magnus thắng nếu nằm trong nhóm hòa. Nếu người giữ thẻ đó không hòa điểm, người hòa điểm ngồi gần nhất sau họ theo chiều kim đồng hồ sẽ giành chiến thắng.',
    },
  ],
}

export default concordiaGuide
