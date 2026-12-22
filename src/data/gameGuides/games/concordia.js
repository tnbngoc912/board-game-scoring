const concordiaGuide = {
  slug: 'concordia',
  updatedAt: '2026-12-22',
  difficulty: 'Trung bình (3.0 / 5) — luật chơi cực tinh gọn nhưng tính điểm cuối ván rất giàu chiến thuật',
  overview: [
    'Concordia kết thúc ngay khi một người chơi mua lá bài Nhân vật cuối cùng trên bàn HOẶC xây xong ngôi nhà thứ 15 của mình. Người kích hoạt kết thúc ván nhận ngay thẻ Concordia trị giá +7 điểm, và tất cả những người chơi khác được đi thêm đúng 1 lượt cuối cùng trước khi tiến hành tổng kết điểm.',
    'Điểm đặc sắc nhất của Concordia là mọi điểm số đều bị giấu kín cho đến cuối ván và được tính dựa trên các vị thần La Mã in ở phần chân của những lá bài Nhân vật bạn đang sở hữu. Trên HomeBoard, tựa game dành cho 2–5 người chơi (100 phút) và dùng bảng tính nhanh theo cột Tổng để bạn ghi nhận kết quả sau khi cộng điểm từng vị thần.',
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
        'Các lá bài Chuyên gia (Mason, Farmer, Smith, Vintner, Weaver) mang biểu tượng Minerva. Mỗi lá thưởng từ 3 đến 5 điểm (ghi rõ trên lá bài: Gạch/Lúa/Công cụ 3đ, Rượu 4đ, Vải 5đ) cho MỖI thành phố sản xuất đúng loại hàng hóa đó mà bạn đã xây nhà.',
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
    totalNote: 'Tổng điểm cuối ván = 7 + 2 + 30 + 36 + 20 + 16 + 15 = 126 điểm (nhập 126 vào cột Tổng trên HomeBoard).',
  },
  scoringTable: {
    title: 'Bảng so sánh 6 vị thần tính điểm trong Concordia',
    caption: 'Quy tắc nhân hệ số, trần điểm mỗi lá và độ cạnh tranh trên thị trường bài',
    headers: ['Vị thần', 'Công thức / 1 lá', 'Trần điểm / lá', 'Đặc điểm chiến thuật'],
    rows: [
      ['Vesta', '1đ / 10 Sestertii', 'Không giới hạn', 'Thường ít ai mua thêm, chủ yếu chốt tiền lẻ cuối ván'],
      ['Jupiter', '1đ / thành phố ≠ Gạch', '15 điểm', 'Nguồn điểm cực mạnh nếu xây rộng 10–14 nhà'],
      ['Saturnus', '1đ / Tỉnh có nhà', 'Theo số Tỉnh bản đồ', 'Bị tranh giành nhiều nhất vì dễ đạt 9–11 tỉnh'],
      ['Mercurius', '2đ / loại hàng khác nhau', '10 điểm', 'Rất hiệu quả khi mở đủ cả 5 loại hàng từ sớm'],
      ['Mars', '2đ / thương nhân trên bàn', '12 điểm', 'Dễ tối ưu nhất nếu đẩy sớm đủ 6 thương nhân'],
      ['Minerva', '3–5đ / thành phố đúng loại', 'Theo bản đồ', 'Điểm bùng nổ cho lối chơi chuyên sâu Vải (5đ) hoặc Rượu (4đ)'],
    ],
  },
  tieBreaker:
    'Nếu hai hoặc nhiều người chơi có cùng tổng điểm cao nhất, người đang giữ thẻ Praefectus Magnus (nếu có) sẽ thắng. Nếu không ai trong nhóm hòa giữ thẻ này, người ngồi kế tiếp sau người giữ thẻ Praefectus Magnus theo chiều kim đồng hồ (người lẽ ra được nhận thẻ tiếp theo) sẽ thắng.',
  callout: {
    type: 'warning',
    title: 'Quy tắc vàng của Concordia: Điểm = (Thành tích) × (Số lá bài thần)',
    text: 'Nhiều người mới chỉ đếm số tỉnh hoặc số thành phố một lần rồi quên nhân với SỐ LÁ BÀI mang tên vị thần đó trong bộ bài của mình. Khi tính điểm cuối ván, hãy gom toàn bộ lá bài Nhân vật theo từng nhóm thần (Vesta, Jupiter, Saturnus, Mercurius, Mars, Minerva) rồi mới nhân điểm từng nhóm.',
  },
  caseStudies: [
    {
      title: 'Tình huống 1: Đếm nhầm thành phố Gạch vào điểm Jupiter',
      scenario:
        'Cuối ván, người chơi A đã xây 12 ngôi nhà, trong đó có 3 thành phố sản xuất Gạch, và đang sở hữu 3 lá Jupiter.',
      ruling:
        'Thần Jupiter chỉ tính điểm cho các thành phố KHÔNG sản xuất gạch (Lúa, Công cụ, Rượu, Vải). Vì vậy A chỉ có 9 thành phố hợp lệ và nhận 9 × 3 = 27 điểm (chứ không phải 12 × 3 = 36 điểm).',
      takeaway:
        'Nếu đã đi theo hướng Jupiter, ở nửa sau trận hãy ưu tiên xây vào thành phố Lúa/Công cụ/Rượu/Vải ngay cả khi chi phí xây cao hơn Gạch.',
    },
    {
      title: 'Tình huống 2: Xây 3 nhà trong cùng 1 Tỉnh khi tính Saturnus',
      scenario:
        'Trong cùng 1 tỉnh ở Ý, người chơi B có tới 3 ngôi nhà (nhằm khai thác chung mỗi khi đánh Prefect). Cuối ván B có 4 lá Saturnus.',
      ruling:
        'Saturnus chỉ đếm số Tỉnh có ít nhất 1 ngôi nhà của bạn. Dù có 3 nhà trong cùng tỉnh đó, tỉnh ấy vẫn chỉ được tính là 1 lần (1 × 4 = 4 điểm cho riêng tỉnh này).',
      takeaway:
        'Muốn tối đa hóa Saturnus, hãy rải mỗi tỉnh 1 ngôi nhà trước thay vì dồn hết vào các tỉnh đông đúc gần Roma.',
    },
    {
      title: 'Tình huống 3: Phân xử hòa khi không ai giữ thẻ Praefectus Magnus',
      scenario:
        'A, B và C ngồi theo chiều kim đồng hồ: A → B → C. Cuối ván, B và C hòa 132 điểm cao nhất, còn thẻ Praefectus Magnus đang nằm ở tay A.',
      ruling:
        'Theo luật chính thức, xét từ người giữ thẻ Praefectus Magnus (A) đi theo chiều kim đồng hồ: B ngồi ngay sau A nên B chiến thắng chung cuộc.',
      takeaway:
        'Praefectus Magnus không chỉ nhân đôi tài nguyên lúc đánh Prefect mà còn ảnh hưởng trực tiếp tới quyền ưu tiên khi hòa điểm ở vòng cuối.',
    },
  ],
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
  advancedTips: [
    'Quản trị nhịp lá Diplomat: sao chép hành động Senator hoặc Architect của đối thủ giúp bạn mua bài Nhân vật và mở rộng nhà nhanh gấp rưỡi mà không làm chậm vòng xoay bộ bài.',
    'Đừng vội gom quá nhiều nhà vào cuối game bằng giá đắt chỉ để lấy thẻ Concordia (+7 điểm) nếu việc đó khiến bạn bỏ lỡ 1 lượt mua lá Senator/Jupiter trị giá +12 đến +15 điểm.',
    'Đếm số lá bài còn lại trên hàng trưng bày để ước lượng thời điểm ván đấu kết thúc: trong bàn 4–5 người, game thường khép lại ngay khi hàng bài còn 0–2 lá chứ không chờ ai xây đủ 15 nhà.',
    'Chơi xoay quanh vị trí Minerva mạnh: chỉ cần mua sớm Weaver (Vải, 5đ/nhà) hoặc Vintner (Rượu, 4đ/nhà) rồi chiếm 4 thành phố cùng loại, riêng 1 lá bài đó đã tạo ra 16–20 điểm — vượt xa giá trị một lá Saturnus thông thường.',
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
      question: 'Khi nào một ván Concordia kết thúc và ai được đi lượt cuối?',
      answer:
        'Ván đấu kích hoạt kết thúc ngay khi một người mua lá bài Nhân vật cuối cùng hoặc xây ngôi nhà thứ 15. Người đó nhận ngay thẻ Concordia (+7 điểm) và tất cả những người chơi khác được đi thêm đúng 1 lượt cuối cùng trước khi tính điểm.',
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
