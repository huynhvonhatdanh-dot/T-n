import type { ExamMode, MCQQuestion, TFQuestion } from '../types/exam';

export const EXAM_MODES: Array<{
  id: ExamMode;
  title: string;
  subtitle: string;
  mins: number;
  modeLabel: string;
}> = [
  {
    id: 'full',
    title: '1. Thi tổng hợp toàn bộ đề cương',
    subtitle: '60 câu trắc nghiệm + 2 câu đọc tư liệu Đúng/Sai · 45 phút',
    mins: 45,
    modeLabel: 'Thi tổng hợp toàn bộ đề cương',
  },
  {
    id: 'kttx15',
    title: '2. Thi thử chuẩn KTTX 15 phút',
    subtitle: 'Ngẫu nhiên 16 câu trắc nghiệm + 1 câu đọc tư liệu · 15 phút',
    mins: 15,
    modeLabel: 'Thi thử chuẩn KTTX 15 phút',
  },
  {
    id: 'bai5',
    title: '3a. Luyện chuyên đề Bài 5',
    subtitle: '34 câu Văn minh Hy Lạp – La Mã cổ đại · 30 phút',
    mins: 30,
    modeLabel: 'Luyện chuyên đề Bài 5: Hy Lạp – La Mã',
  },
  {
    id: 'bai6',
    title: '3b. Luyện chuyên đề Bài 6',
    subtitle: '26 câu CM Công nghiệp + 2 câu đọc tư liệu · 30 phút',
    mins: 30,
    modeLabel: 'Luyện chuyên đề Bài 6: CM Công nghiệp',
  },
];

export const MCQ_BANK: MCQQuestion[] = [
  // --- PHẦN I: BÀI 5 (34 CÂU) ---
  {
    uid: 'b5_1',
    section: 'bai5',
    origNum: 1,
    question: 'Hệ thống chữ La-tinh là thành tựu sáng tạo của cư dân',
    options: ['La Mã cổ đại.', 'Ấn Độ cổ đại.', 'Hy Lạp cổ đại.', 'Ả-rập cổ đại.'],
    answer: 0,
    explanation:
      'Trên cơ sở tiếp thu chữ cái Hy Lạp, người La Mã cổ đại đã sáng tạo ra hệ thống chữ cái La-tinh (gồm 26 chữ cái) được sử dụng phổ biến trên thế giới ngày nay.',
  },
  {
    uid: 'b5_2',
    section: 'bai5',
    origNum: 2,
    question: 'Về chữ viết, người Hy Lạp cổ đại đã sáng tạo ra',
    options: ['chữ La-tinh.', 'chữ La Mã.', 'hệ thống 24 chữ cái.', 'hệ thống chữ số.'],
    answer: 2,
    explanation:
      'Trên cơ sở tiếp thu chữ viết của người Phê-ni-xi, người Hy Lạp cổ đại đã sáng tạo ra hệ thống 24 chữ cái (bổ sung thêm các nguyên âm).',
  },
  {
    uid: 'b5_3',
    section: 'bai5',
    origNum: 3,
    question: 'Hệ thống chữ số La Mã ngày nay chúng ta vẫn đang sử dụng là cống hiến lớn của cư dân quốc gia cổ đại nào?',
    options: ['Hy Lạp cổ đại.', 'La Mã cổ đại.', 'Ai Cập cổ đại.', 'Trung Quốc cổ đại.'],
    answer: 1,
    explanation:
      'Người La Mã cổ đại đã sáng tạo ra hệ thống chữ số La Mã (I, V, X, L, C, D, M) vẫn được dùng rộng rãi ngày nay.',
  },
  {
    uid: 'b5_4',
    section: 'bai5',
    origNum: 4,
    question: 'Thành tựu nào dưới đây thuộc nền văn minh Hy Lạp – La Mã cổ đại?',
    options: ['Chữ tượng hình.', 'Chữ hình nêm.', 'Chữ số La Mã.', 'Chữ số 0.'],
    answer: 2,
    explanation:
      'Chữ tượng hình của Ai Cập, chữ hình nêm của Lưỡng Hà, chữ số 0 của Ấn Độ; chữ số La Mã thuộc văn minh Hy Lạp – La Mã.',
  },
  {
    uid: 'b5_5',
    section: 'bai5',
    origNum: 5,
    question: 'Nội dung nào dưới đây là thành tựu văn hóa của cư dân Hy Lạp cổ đại?',
    options: ['Hệ chữ cái La-tinh.', 'Tượng thần Vệ nữ Mi-lô.', 'Hệ đếm lấy số 10 làm cơ sở.', 'Kim tự tháp Kê-ốp.'],
    answer: 1,
    explanation:
      'Tượng thần Vệ nữ thành Mi-lô là kiệt tác điêu khắc tiêu biểu của Hy Lạp cổ đại.',
  },
  {
    uid: 'b5_6',
    section: 'bai5',
    origNum: 6,
    question: 'Một trong những thành tựu về lịch pháp của nền văn minh Hy Lạp – La Mã cổ đại là đã sáng tạo ra',
    options: ['Công lịch.', 'lịch Vạn niên.', 'lịch âm.', 'lịch vạn sự.'],
    answer: 0,
    explanation:
      'Người La Mã cổ đại (thời Xê-da) đã cải tiến lịch Ai Cập thành lịch Giu-li-an, sau này hoàn chỉnh thành Công lịch ngày nay.',
  },
  {
    uid: 'b5_7',
    section: 'bai5',
    origNum: 7,
    question: 'Quốc gia cổ đại nào được mệnh danh là "Quê hương của triết học phương Tây"?',
    options: ['Hy Lạp – La Mã.', 'Ai Cập.', 'Ấn Độ.', 'Trung Quốc.'],
    answer: 0,
    explanation:
      'Hy Lạp – La Mã cổ đại được coi là quê hương của triết học phương Tây với hai trường phái lớn là duy vật và duy tâm.',
  },
  {
    uid: 'b5_8',
    section: 'bai5',
    origNum: 8,
    question: 'Người được mệnh danh là "cha đẻ của y học phương Tây" là',
    options: ['Pli-ni-út.', 'Ptô-lê-mê.', 'Tuy-xi-đít.', 'Hi-pô-crát.'],
    answer: 3,
    explanation:
      'Danh y Hi-pô-crát người Hy Lạp được tôn vinh là "cha đẻ của y học phương Tây" với lời thề Hi-pô-crát nổi tiếng.',
  },
  {
    uid: 'b5_9',
    section: 'bai5',
    origNum: 9,
    question: 'Nhà sử học đầu tiên của Hy Lạp – La Mã là',
    options: ['Ti-tút Li-vi-út.', 'Tuy-xi-đít.', 'Pô-li-bi-út.', 'Hê-rô-đốt.'],
    answer: 3,
    explanation:
      'Hê-rô-đốt là nhà sử học đầu tiên của Hy Lạp cổ đại, được mệnh danh là "người cha của sử học phương Tây".',
  },
  {
    uid: 'b5_10',
    section: 'bai5',
    origNum: 10,
    question: '"Hãy cho tôi một điểm tựa tôi sẽ nhấc bổng Trái Đất lên", là câu nói của ai?',
    options: ['Ác-si-mét.', 'Ta-lét.', 'Tu-xi-đít.', 'A-ri-xtốt.'],
    answer: 0,
    explanation:
      'Đây là câu nói nổi tiếng của nhà toán học, vật lí học Ác-si-mét khi phát hiện ra nguyên lí đòn bẩy.',
  },
  {
    uid: 'b5_11',
    section: 'bai5',
    origNum: 11,
    question: '"Vội vàng là cha của sự thất bại", là câu nói của ai?',
    options: ['Ác-si-mét.', 'Ta-lét.', 'Pô-li-bi-út.', 'Hê-rô-đốt.'],
    answer: 3,
    explanation:
      'Đây là câu nói nổi tiếng được ghi lại của nhà sử học Hy Lạp cổ đại Hê-rô-đốt.',
  },
  {
    uid: 'b5_12',
    section: 'bai5',
    origNum: 12,
    question: 'Đền Pác-tê-nông là công trình kiến trúc tiêu biểu của quốc gia cổ đại nào?',
    options: ['Ai Cập.', 'Ấn Độ.', 'Hy Lạp.', 'La Mã.'],
    answer: 2,
    explanation:
      'Đền Pác-tê-nông (Parthenon) tọa lạc trên đồi A-crô-pô-lít ở A-ten (Hy Lạp).',
  },
  {
    uid: 'b5_13',
    section: 'bai5',
    origNum: 13,
    question: 'Đấu trường Cô-li-dê là công trình kiến trúc tiêu biểu của quốc gia cổ đại nào?',
    options: ['Ai Cập.', 'Ấn Độ.', 'Hy Lạp.', 'La Mã.'],
    answer: 3,
    explanation:
      'Đấu trường Cô-li-dê (Colosseum) nằm ở Rô-ma, là công trình kiến trúc vĩ đại của La Mã cổ đại.',
  },
  {
    uid: 'b5_14',
    section: 'bai5',
    origNum: 14,
    question: 'I-li-át và Ô-đi-xê của Hô-me là áng hùng ca về cuộc chiến giữa các thành bang Hy Lạp với',
    options: ['đế quốc Ba Tư.', 'Ai Cập.', 'La Mã.', 'thành Tơ-roa.'],
    answer: 3,
    explanation:
      'Hai bộ sử thi I-li-át và Ô-đi-xê phản ánh cuộc chiến tranh giữa liên quân các thành bang Hy Lạp với thành Tơ-roa và hành trình trở về của anh hùng Ô-đi-xê.',
  },
  {
    uid: 'b5_15',
    section: 'bai5',
    origNum: 15,
    question: 'Hai bộ sử thi nổi tiếng của Hy Lạp cổ đại có tên là',
    options: ['I-li-át và Ô-đi-xê.', 'Rô-mê-ô và Ju-li-ét.', 'Ka-li-đa-sa và Sơ-kun-tơ-la.', 'Ma-ha-bra-ha-ta và Ra-ma-ya-na.'],
    answer: 0,
    explanation:
      'I-li-át và Ô-đi-xê là hai bộ sử thi kiệt tác của nhà thơ mù Hô-me thời Hy Lạp cổ đại.',
  },
  {
    uid: 'b5_16',
    section: 'bai5',
    origNum: 16,
    question: 'Phát minh lớn nhất của người La Mã cổ đại về vật liệu sản xuất là',
    options: ['gạch nung.', 'phiến đá.', 'bê tông.', 'lưỡi cày.'],
    answer: 2,
    explanation:
      'Người La Mã cổ đại đã phát minh ra bê tông (xi măng La Mã), giúp xây dựng nên các công trình mái vòm, cầu cống, đấu trường bền vững hàng nghìn năm.',
  },
  {
    uid: 'b5_17',
    section: 'bai5',
    origNum: 17,
    question: 'Thành tựu nào về khoa học tự nhiên của người Hy Lạp – La Mã thời cổ đại còn có giá trị tới ngày nay?',
    options: ['Đòn bẩy và ròng rọc.', 'Bảng chữ cái La-tinh.', 'Bộ Công lịch.', 'Đền Pác-tê-nông.'],
    answer: 0,
    explanation:
      'Nguyên lí đòn bẩy và ròng rọc thuộc lĩnh vực khoa học tự nhiên (vật lí học) có giá trị ứng dụng to lớn đến ngày nay.',
  },
  {
    uid: 'b5_18',
    section: 'bai5',
    origNum: 18,
    question: 'Ai là tác giả của tác phẩm Thần khúc?',
    options: ['Đan-tê.', 'Bô-ca-xi-ô.', 'Sếch-xpia.', 'Xéc-van-téc.'],
    answer: 0,
    explanation:
      'Đan-tê A-li-ghi-ê-ri (người Ý) là tác giả của trường ca nổi tiếng "Thần khúc" mở đầu cho văn học Phục hưng.',
  },
  {
    uid: 'b5_19',
    section: 'bai5',
    origNum: 19,
    question: 'Đôn Ki-hô-tê là tác phẩm văn học nổi tiếng của tác giả nào?',
    options: ['Ra-bơ-le.', 'Xéc-van-téc.', 'Bô-ca-xi-ô.', 'Pê-trác-ca.'],
    answer: 1,
    explanation:
      'Tiểu thuyết "Đôn Ki-hô-tê" là kiệt tác của nhà văn Tây Ban Nha Mi-guen đơ Xéc-van-téc.',
  },
  {
    uid: 'b5_20',
    section: 'bai5',
    origNum: 20,
    question: 'Nhà Thiên văn học thời kì Phục hưng nổi tiếng với thuyết Nhật tâm là',
    options: ['G. Bô-ca-xi-ô.', 'Ph. Ra-bơ-le.', 'Ph. Pê-trác-ca.', 'N. Cô-péc-ních.'],
    answer: 3,
    explanation:
      'Ni-cô-lai Cô-péc-ních đề xướng thuyết Nhật tâm (Mặt Trời là trung tâm của vũ trụ, Trái Đất quay quanh Mặt Trời).',
  },
  {
    uid: 'b5_21',
    section: 'bai5',
    origNum: 21,
    question: 'Thành tựu kĩ thuật nào dưới đây đã tác động tới sự phát triển của nhiều ngành sản xuất thời Phục hưng ở Tây Âu?',
    options: ['Máy dệt chạy bằng hơi nước.', 'Sự cải tiến guồng nước.', 'Sự đổi mới trong luyện kim.', 'Máy hơi nước ra đời.'],
    answer: 1,
    explanation:
      'Thời Phục hưng ở Tây Âu đạt nhiều tiến bộ kĩ thuật, tiêu biểu là sự cải tiến guồng nước tác động mạnh mẽ tới nhiều ngành sản xuất thủ công nghiệp.',
  },
  {
    uid: 'b5_22',
    section: 'bai5',
    origNum: 22,
    question: 'Danh họa kiệt xuất của thời kì Phục hưng ở Tây Âu với tác phẩm La Giô-công-đơ là',
    options: ['Lê-ô-na đơ Vanh-xi.', 'Mi-ken-lăng-giơ.', 'Ni-cô-lai Cô-péc-ních.', 'Phơ-răng-xoa Ra-bơ-le.'],
    answer: 0,
    explanation:
      'Lê-ô-na đơ Vanh-xi là tác giả bức họa nổi tiếng "La Giô-công-đơ" (Nàng Mô-na-li-sa).',
  },
  {
    uid: 'b5_23',
    section: 'bai5',
    origNum: 23,
    question: 'Một trong những tác phẩm tiêu biểu của danh họa Lê-ô-na đơ Vanh-xi là',
    options: ['Nàng Mô-na-li-sa.', 'Sự sáng tạo A-đam.', 'Đức mẹ Sít-tin.', 'Trường học A-ten.'],
    answer: 0,
    explanation:
      'Nàng Mô-na-li-sa là tác phẩm tiêu biểu của Lê-ô-na đơ Vanh-xi ("Sự sáng tạo A-đam" của Mi-ken-lăng-giơ; "Đức mẹ Sít-tin" và "Trường học A-ten" của Ra-pha-en).',
  },
  {
    uid: 'b5_24',
    section: 'bai5',
    origNum: 24,
    question: 'Danh họa Lê-ô-na đơ Vanh-xi là tác giả của bức tranh nào dưới đây?',
    options: ['Bữa tiệc cuối cùng.', 'Sự sáng tạo A-đam.', 'Sự ra đời của thần Vệ nữ.', 'Đức mẹ Sít-tin.'],
    answer: 0,
    explanation:
      '"Bữa tiệc cuối cùng" là bức bích họa nổi tiếng của Lê-ô-na đơ Vanh-xi.',
  },
  {
    uid: 'b5_25',
    section: 'bai5',
    origNum: 25,
    question: 'Tượng thần Vệ nữ thành Mi-lô, tượng Lực sĩ ném đĩa, tượng thần Dớt,... đạt được tính chuẩn xác trong tạo hình. Điều đó chứng tỏ',
    options: [
      'Con người mơ ước vẻ đẹp hoàn hảo như các vị thần.',
      'Khát vọng vươn tới sự hoàn hảo trong vẻ đẹp hình thể của con người.',
      'Chỉ có vị thần mới có được vẻ đẹp hoàn hảo về hình thể.',
      'Thần linh và con người đều giống nhau, yêu cái đẹp và sự hoàn mỹ.',
    ],
    answer: 1,
    explanation:
      'Nghệ thuật điêu khắc Hy Lạp cổ đại tôn vinh vẻ đẹp chuẩn mực, cân đối và khát vọng vươn tới sự hoàn mỹ về hình thể của con người.',
  },
  {
    uid: 'b5_26',
    section: 'bai5',
    origNum: 26,
    question: 'Trong thần thoại Hy Lạp, các vị thần thường được mô tả như thế nào?',
    options: [
      'Mang hình hài và có đời sống tình cảm như con người.',
      'Dung mạo dị thường, sức khoẻ và trí tuệ hơn người.',
      'Có nhiều phép thần thông nhưng không có tình cảm.',
      'Hình dáng rồng nhưng có tình cảm như con người.',
    ],
    answer: 0,
    explanation:
      'Khác với thần linh phương Đông thường có hình dạng kì bí, các vị thần Hy Lạp mang hình hài con người và có đầy đủ hỉ, nộ, ái, ố như con người.',
  },
  {
    uid: 'b5_27',
    section: 'bai5',
    origNum: 27,
    question: 'Mục đích chính khi tổ chức Thế vận hội Ô-lim-píc là gì?',
    options: ['Rèn luyện sức khoẻ cho nhân dân.', 'Tăng cường tình đoàn kết.', 'Tôn vinh các vị thần.', 'Nâng cao tinh thần thượng võ.'],
    answer: 2,
    explanation:
      'Thế vận hội Ô-lim-píc cổ đại được tổ chức 4 năm một lần tại Ô-lim-pi-a nhằm tôn vinh thần Dớt và các vị thần.',
  },
  {
    uid: 'b5_28',
    section: 'bai5',
    origNum: 28,
    question: 'Thế vận hội Ô-lim-píc ngày nay tiếp thu điều gì từ Thế vận hội Ô-lim-píc của Hy Lạp cổ đại?',
    options: ['Ba năm một lần.', 'Quy mô toàn thế giới.', 'Nhằm tôn vinh các vị thần.', 'Đề cao tinh thần thượng võ.'],
    answer: 3,
    explanation:
      'Thế vận hội Ô-lim-píc hiện đại kế thừa chu kì 4 năm một lần và tinh thần thể thao cao thượng, thượng võ, hòa bình từ Hy Lạp cổ đại.',
  },
  {
    uid: 'b5_29',
    section: 'bai5',
    origNum: 29,
    question: 'Đặc điểm chữ viết của văn minh Hy Lạp – La Mã cổ đại là',
    options: ['đơn giản, dễ nhớ, dễ ghép chữ.', 'nhiều hình, nhiều nét, khó viết.', 'là những hình vẽ, khó lưu truyền.', 'được tạo ra từ những chữ số.'],
    answer: 0,
    explanation:
      'Hệ chữ cái phiên âm của Hy Lạp – La Mã rất đơn giản, ngắn gọn, dễ học, dễ nhớ và dễ ghép chữ để biểu đạt mọi ý tưởng.',
  },
  {
    uid: 'b5_30',
    section: 'bai5',
    origNum: 30,
    question: 'Đâu là những thể loại tạo nguồn cảm hứng và phong phú cho nền văn học cổ đại Hy Lạp – La Mã?',
    options: ['Thần thoại, thơ, văn xuôi, kịch.', 'Kí sự, thần thoại, truyện cười.', 'Văn học dân gian, truyện ngắn.', 'Tiểu thuyết, thơ ca, kịch.'],
    answer: 0,
    explanation:
      'Văn học Hy Lạp – La Mã cổ đại phong phú với các thể loại chính: thần thoại, thơ (sử thi, thơ trữ tình), văn xuôi và kịch.',
  },
  {
    uid: 'b5_31',
    section: 'bai5',
    origNum: 31,
    question: 'Nội dung nào sau đây không thuộc phong trào Văn hóa Phục hưng?',
    options: [
      'Đề cao giá trị con người và quyền tự do cá nhân.',
      'Đề cao quyền độc lập của các dân tộc trên thế giới.',
      'Lên án Giáo hội Cơ Đốc giáo và xã hội phong kiến.',
      'Xây dựng thế giới quan tiến bộ của giai cấp tư sản.',
    ],
    answer: 1,
    explanation:
      'Văn hóa Phục hưng tập trung vào chủ nghĩa nhân văn (đề cao con người, tự do cá nhân, chống thần quyền và phong kiến), chưa đặt ra vấn đề quyền độc lập của các dân tộc trên toàn thế giới.',
  },
  {
    uid: 'b5_32',
    section: 'bai5',
    origNum: 32,
    question: 'Nội dung nào dưới đây không phải là tư tưởng mới của văn minh thời Phục hưng ở Tây Âu thời trung đại?',
    options: [
      'Lên án, đả kích giai cấp phong kiến.',
      'Chống lại các quan điểm phản khoa học.',
      'Vua là con trời, quyền lực tối cao.',
      'Đề cao giá trị chân chính của con người.',
    ],
    answer: 2,
    explanation:
      '"Vua là con trời, quyền lực tối cao" là tư tưởng quân chủ chuyên chế phong kiến, trái ngược hoàn toàn với tư tưởng nhân văn tiến bộ thời Phục hưng.',
  },
  {
    uid: 'b5_33',
    section: 'bai5',
    origNum: 33,
    question: 'Nội dung nào dưới đây không phải là ý nghĩa của văn minh thời Phục hưng?',
    options: [
      'Kế thừa và phát huy những giá trị của các nền văn minh trước.',
      'Góp phần biến đổi xã hội, chuẩn bị cho sự xác lập của chủ nghĩa tư bản.',
      'Cổ vũ giai cấp phong kiến và Giáo hội Thiên chúa giáo cải tiến xã hội.',
      'Đóng góp những giá trị to lớn cho nền văn minh nhân loại.',
    ],
    answer: 2,
    explanation:
      'Phong trào Phục hưng là cuộc đấu tranh tư tưởng của giai cấp tư sản nhằm đả kích, phê phán chế độ phong kiến và Giáo hội Thiên Chúa giáo, không phải để cổ vũ họ cải tiến.',
  },
  {
    uid: 'b5_34',
    section: 'bai5',
    origNum: 34,
    question: 'Một trong những thành công của nghệ thuật hội họa và điêu khắc của văn minh Phục hưng ở Tây Âu hậu kì trung đại là',
    options: [
      'đường nét trên cơ thể nhân vật hoàn chỉnh, cân đối về tỉ lệ.',
      'phong cảnh với màu sắc tươi sáng, cái nhìn hiện đại về thế giới.',
      'sự đối lập về màu sắc thể hiện sâu sắc sự trọn vẹn của cảnh vật.',
      'sử dụng các màu sắc rực rỡ, tương phản và quy luật xa gần.',
    ],
    answer: 0,
    explanation:
      'Hội họa và điêu khắc Phục hưng đạt trình độ mẫu mực với đường nét cơ thể nhân vật hoàn chỉnh, cân đối tỉ lệ giải phẫu và giàu tính hiện thực.',
  },

  // --- PHẦN II: BÀI 6 (26 CÂU) ---
  {
    uid: 'b6_1',
    section: 'bai6',
    origNum: 1,
    question: 'Cuộc cách mạng công nghiệp lần thứ nhất diễn ra trong khoảng thời gian nào?',
    options: [
      'Cuối thế kỉ XVII – đầu thế kỉ XVIII.',
      'Cuối thế kỉ XVIII – đầu thế kỉ XIX.',
      'Cuối thế kỉ XIX – đầu thế kỉ XX.',
      'Cuối thế kỉ XX – đầu thế kỉ XXI.',
    ],
    answer: 1,
    explanation:
      'Cách mạng công nghiệp lần thứ nhất diễn ra từ nửa sau thế kỉ XVIII đến giữa thế kỉ XIX (tập trung vào cuối thế kỉ XVIII – đầu thế kỉ XIX).',
  },
  {
    uid: 'b6_2',
    section: 'bai6',
    origNum: 2,
    question: 'Nước nào sau đây đi tiên phong trong cuộc Cách mạng công nghiệp lần thứ nhất?',
    options: ['Pháp.', 'Anh.', 'Đức.', 'Mĩ.'],
    answer: 1,
    explanation:
      'Nước Anh có đủ điều kiện về vốn, nhân công, tài nguyên và thể chế tiến bộ nên đi tiên phong trong Cách mạng công nghiệp lần thứ nhất.',
  },
  {
    uid: 'b6_3',
    section: 'bai6',
    origNum: 3,
    question: 'Phát minh quan trọng hàng đầu của cuộc Cách mạng công nghiệp lần thứ nhất là gì?',
    options: ['Máy dệt Gien-ni.', 'Máy hơi nước.', 'Đầu máy xe lửa.', 'Bóng đèn điện.'],
    answer: 1,
    explanation:
      'Máy hơi nước của Giêm Oát (1784) là phát minh quan trọng hàng đầu, tạo ra nguồn động lực mới cho mọi ngành sản xuất và giao thông.',
  },
  {
    uid: 'b6_4',
    section: 'bai6',
    origNum: 4,
    question: 'Phát minh tiêu biểu của cuộc Cách mạng công nghiệp lần thứ hai là',
    options: ['điện và động cơ điện.', 'động cơ chạy bằng xăng dầu.', 'xe hơi.', 'xe lửa.'],
    answer: 0,
    explanation:
      'Cuộc Cách mạng công nghiệp lần thứ hai gắn liền với những phát minh về điện, động cơ điện và động cơ đốt trong.',
  },
  {
    uid: 'b6_5',
    section: 'bai6',
    origNum: 5,
    question: 'Cuộc Cách mạng công nghiệp lần thứ nhất trên thế giới được bắt đầu trong lĩnh vực nào dưới đây?',
    options: ['Luyện thép.', 'Công nghiệp luyện kim.', 'Giao thông vận tải.', 'Ngành dệt.'],
    answer: 3,
    explanation:
      'Cách mạng công nghiệp lần thứ nhất ở Anh bắt đầu từ ngành công nghiệp nhẹ, cụ thể là ngành dệt.',
  },
  {
    uid: 'b6_6',
    section: 'bai6',
    origNum: 6,
    question: 'Năm 1764, Giêm Ha-gri-vơ chế tạo ra',
    options: ['"thoi bay".', 'máy dệt chạy bằng sức nước.', 'máy kéo sợi Gien-ni.', 'máy hơi nước.'],
    answer: 2,
    explanation:
      'Năm 1764, Giêm Ha-gri-vơ sáng chế ra máy kéo sợi Gien-ni (lấy tên con gái ông), giúp tăng năng suất kéo sợi lên gấp nhiều lần.',
  },
  {
    uid: 'b6_7',
    section: 'bai6',
    origNum: 7,
    question: 'Năm 1784, Giêm Oát đã phát minh ra',
    options: ['máy kéo sợi Gien-ni.', 'máy dệt chạy bằng sức nước.', 'máy hơi nước.', 'đầu máy xe lửa.'],
    answer: 2,
    explanation: 'Năm 1784, Giêm Oát hoàn thiện và phát minh ra máy hơi nước vạn năng.',
  },
  {
    uid: 'b6_8',
    section: 'bai6',
    origNum: 8,
    question: 'Năm 1807, Rô-bớt Phơn-tơn ứng dụng động cơ hơi nước đã chế tạo thành công',
    options: ['tàu thuỷ chở khách đầu tiên.', 'máy hơi nước đầu tiên.', 'máy kéo sợi chạy bằng sức nước.', 'máy kéo sợi Gien-ni.'],
    answer: 0,
    explanation:
      'Năm 1807, Rô-bớt Phơn-tơn (người Mĩ) chế tạo thành công tàu thủy chạy bằng động cơ hơi nước.',
  },
  {
    uid: 'b6_9',
    section: 'bai6',
    origNum: 9,
    question: 'Nhà bác học nào sau đây đã phát minh ra bóng đèn điện?',
    options: ['Ghe-oóc Xi-môn Ôm.', 'Mai-Cơn Pha-ra-đây.', 'Thô-mát Ê-đi-xơn.', 'E.K. Len-xơ.'],
    answer: 2,
    explanation:
      'Nhà phát minh người Mĩ Thô-mát Ê-đi-xơn đã chế tạo thành công bóng đèn sợi đốt thương mại vào năm 1879.',
  },
  {
    uid: 'b6_10',
    section: 'bai6',
    origNum: 10,
    question: 'Người phát minh ra chiếc điện thoại đầu tiên trên thế giới là',
    options: ['Ni-cô-lai Tét-la.', 'A-lếch-xan-đơ G. Beo.', 'Ghê-ôóc Xi-môn Ôm.', 'Giêm Pre-xcốt Giun.'],
    answer: 1,
    explanation:
      'Năm 1876, A-lếch-xan-đơ Gra-ham Beo (Alexander Graham Bell) phát minh ra chiếc điện thoại đầu tiên.',
  },
  {
    uid: 'b6_11',
    section: 'bai6',
    origNum: 11,
    question: 'Cách mạng công nghiệp thời kì cận đại đã đưa đến sự hình thành các giai cấp trong xã hội là',
    options: ['tư sản và vô sản.', 'tư sản và quý tộc mới.', 'tư sản và tiểu tư sản.', 'tư sản công, thương nghiệp.'],
    answer: 0,
    explanation:
      'Cách mạng công nghiệp làm biến đổi cấu trúc xã hội, hình thành hai giai cấp cơ bản đối kháng nhau là tư sản công nghiệp và vô sản công nghiệp.',
  },
  {
    uid: 'b6_12',
    section: 'bai6',
    origNum: 12,
    question: 'Nguồn năng lượng bắt đầu được sử dụng từ cuộc Cách mạng công nghiệp lần thứ hai là',
    options: ['than đá.', 'thuỷ điện.', 'điện.', 'dầu mỏ.'],
    answer: 2,
    explanation:
      'Từ cuộc Cách mạng công nghiệp lần thứ hai, năng lượng điện (và dầu mỏ) bắt đầu được khai thác và ứng dụng rộng rãi thay thế dần hơi nước.',
  },
  {
    uid: 'b6_13',
    section: 'bai6',
    origNum: 13,
    question: 'Cách mạng công nghiệp lần thứ hai được khởi đầu bằng các phát minh về',
    options: ['cơ học.', 'hơi nước.', 'năng lượng.', 'điện.'],
    answer: 3,
    explanation:
      'Cách mạng công nghiệp lần thứ hai được khởi đầu bằng những phát minh đột phá về điện năng.',
  },
  {
    uid: 'b6_14',
    section: 'bai6',
    origNum: 14,
    question: 'Cuộc cách mạng công nghiệp lần thứ hai diễn ra trong khoảng thời gian nào?',
    options: [
      'Cuối thế kỉ XVII – đầu thế kỉ XVIII.',
      'Cuối thế kỉ XVIII – đầu thế kỉ XIX.',
      'Cuối thế kỉ XIX – đầu thế kỉ XX.',
      'Cuối thế kỉ XX – đầu thế kỉ XXI.',
    ],
    answer: 2,
    explanation:
      'Cách mạng công nghiệp lần thứ hai diễn ra từ thập niên 70 của thế kỉ XIX đến đầu thế kỉ XX (năm 1914).',
  },
  {
    uid: 'b6_15',
    section: 'bai6',
    origNum: 15,
    question: 'Từ thập niên 70 của thế kỉ XIX đến năm 1914 đã diễn ra',
    options: [
      'cuộc Cách mạng công nghiệp lần thứ hai.',
      'cuộc chiến tranh thế giới thứ nhất.',
      'các cuộc Cách mạng công nghiệp thời cận đại.',
      'các cuộc cách mạng tư sản ở Tây Âu.',
    ],
    answer: 0,
    explanation:
      'Mốc thời gian từ thập niên 70 của thế kỉ XIX đến năm 1914 (khi Thế chiến I bùng nổ) là giai đoạn diễn ra Cách mạng công nghiệp lần thứ hai.',
  },
  {
    uid: 'b6_16',
    section: 'bai6',
    origNum: 16,
    question: 'Một trong những ý nghĩa của các cuộc Cách mạng công nghiệp thời kì cận đại đối với sự phát triển kinh tế là',
    options: [
      'giải phóng sức lao động, thay đổi cách thức lao động con người.',
      'làm xuất hiện nhiều trung tâm công nghiệp và thành thị đông dân.',
      'góp phần nâng cao đời sống vật chất và tinh thần của con người.',
      'thúc đẩy sự giao lưu, kết nối văn hóa giữa các quốc gia, châu lục.',
    ],
    answer: 0,
    explanation:
      'Giải phóng sức lao động và thay đổi cách thức tổ chức lao động là ý nghĩa trực tiếp đối với kinh tế – sản xuất (các ý B, C thuộc về xã hội; ý D thuộc về văn hóa).',
  },
  {
    uid: 'b6_17',
    section: 'bai6',
    origNum: 17,
    question: 'Một trong những ý nghĩa của các cuộc Cách mạng công nghiệp thời kì cận đại đối với sự phát triển kinh tế là',
    options: [
      'thúc đẩy quá trình thị trường hoá nền kinh tế và xã hội hoá sản xuất.',
      'làm xuất hiện nhiều trung tâm công nghiệp và thành thị đông dân.',
      'góp phần nâng cao đời sống vật chất và tinh thần của con người.',
      'thúc đẩy sự giao lưu, kết nối văn hóa giữa các quốc gia, châu lục.',
    ],
    answer: 0,
    explanation:
      'Ý nghĩa đối với kinh tế của cách mạng công nghiệp cận đại là thúc đẩy thị trường hóa nền kinh tế và xã hội hóa sản xuất.',
  },
  {
    uid: 'b6_18',
    section: 'bai6',
    origNum: 18,
    question: 'Phát minh nào trong cuộc cách mạng công nghiệp đã tạo tiền đề cho sự ra đời và phát triển của ô tô, máy bay và thúc đẩy ngành khai thác dầu mỏ?',
    options: [
      'Phương pháp nấu than cốc.',
      'Chế tạo ra hệ thống máy tự động.',
      'Phát minh Động cơ đốt trong.',
      'Phương pháp luyện kim "put-đinh".',
    ],
    answer: 2,
    explanation:
      'Động cơ đốt trong sử dụng nhiên liệu xăng, dầu đã tạo tiền đề cho sự ra đời của ô tô, máy bay và thúc đẩy ngành khai thác dầu mỏ.',
  },
  {
    uid: 'b6_19',
    section: 'bai6',
    origNum: 19,
    question: 'Thành tựu nào của cuộc Cách mạng công nghiệp lần thứ nhất đã mở ra kỉ nguyên sản xuất cơ khí và cơ giới hoá?',
    options: [
      'Máy kéo sợi Gien-ni.',
      'Máy hơi nước.',
      'Tàu thuỷ chạy bằng hơi nước.',
      'Xe lửa chạy bằng hơi nước.',
    ],
    answer: 1,
    explanation:
      'Máy hơi nước giúp các nhà máy không còn phụ thuộc vào sức nước hay sức gió, mở ra kỉ nguyên sản xuất cơ khí hóa.',
  },
  {
    uid: 'b6_20',
    section: 'bai6',
    origNum: 20,
    question: 'Thành tựu khoa học và kĩ thuật quan trọng nhất của cuộc Cách mạng công nghiệp lần thứ hai từ giữa thế kỉ XIX đến đầu thế kỉ XX là',
    options: [
      'máy hơi nước và điện.',
      'động cơ đốt trong và ô tô.',
      'máy hơi nước và điện thoại.',
      'điện và động cơ đốt trong.',
    ],
    answer: 3,
    explanation:
      'Điện năng và động cơ đốt trong là hai trụ cột kĩ thuật quan trọng nhất của Cách mạng công nghiệp lần thứ hai.',
  },
  {
    uid: 'b6_21',
    section: 'bai6',
    origNum: 21,
    question: 'Phát minh nào dưới đây không là thành tựu của cuộc cách mạng công nghiệp lần thứ 1?',
    options: ['Động cơ hơi nước.', 'Động cơ điện.', 'Đầu máy xe lửa.', 'Máy kéo sợi Gien-ni.'],
    answer: 1,
    explanation:
      'Động cơ điện là thành tựu của Cách mạng công nghiệp lần thứ hai, không phải lần thứ nhất.',
  },
  {
    uid: 'b6_22',
    section: 'bai6',
    origNum: 22,
    question: 'Trong cuộc cách mạng công nghiệp lần thứ nhất ở thế kỉ XVIII – XIX, phát minh kĩ thuật nào đã tạo ra bước chuyển căn bản trong nền sản xuất tư bản chủ nghĩa?',
    options: ['Động cơ đốt trong.', 'Máy kéo sợi Gien-ni.', 'Máy tính điện tử.', 'Máy hơi nước.'],
    answer: 3,
    explanation:
      'Máy hơi nước của Giêm Oát tạo ra bước chuyển căn bản từ lao động thủ công sang sản xuất cơ khí bằng máy móc.',
  },
  {
    uid: 'b6_23',
    section: 'bai6',
    origNum: 23,
    question: 'Đặc điểm cơ bản của cuộc cách mạng công nghiệp lần thứ hai là gì?',
    options: [
      'Ứng dụng năng lượng hơi nước vào sản xuất để tăng năng suất lao động.',
      'Ứng dụng điện năng vào sản xuất hàng loạt, dây chuyền trên quy mô lớn.',
      'Ứng dụng điện tử và công nghệ thông tin vào tự động hóa sản xuất.',
      'Vạn vật kết nối dựa trên nền tảng công nghệ sinh học, kĩ thuật số.',
    ],
    answer: 1,
    explanation:
      'Cách mạng công nghiệp lần thứ hai gắn với điện khí hóa và sản xuất dây chuyền hàng loạt quy mô lớn (ý A là lần 1, C là lần 3, D là lần 4).',
  },
  {
    uid: 'b6_24',
    section: 'bai6',
    origNum: 24,
    question: 'Nội dung nào dưới đây phản ánh không đúng ý nghĩa của việc phát minh ra máy hơi nước ở Anh (1784)?',
    options: [
      'Lao động bằng tay được thay thế dần bằng máy móc.',
      'Tốc độ sản xuất và năng suất lao động tăng vượt bậc.',
      'Tạo ra động lực mới, khởi đầu quá trình công nghiệp hóa.',
      'Biến nước Anh trở thành "công xưởng của thế giới".',
    ],
    answer: 3,
    explanation:
      'Nước Anh trở thành "công xưởng của thế giới" là kết quả tổng hợp của toàn bộ cuộc cách mạng công nghiệp ở Anh tới giữa thế kỉ XIX, không chỉ riêng phát minh máy hơi nước năm 1784.',
  },
  {
    uid: 'b6_25',
    section: 'bai6',
    origNum: 25,
    question: 'Tác dụng của việc phát minh ra phương pháp sử dụng lò cao trong luyện kim trong cuộc cách mạng công nghiệp ở thế kỉ XVIII – XIX là',
    options: [
      'thúc đẩy việc ứng dụng điện vào cuộc sống.',
      'dẫn đến sự ra đời của các nguyên liệu mới.',
      'dẫn đến sự ra đời và phát triển của động cơ cơ học.',
      'đẩy mạnh quá trình công nghiệp hóa đất nước.',
    ],
    answer: 1,
    explanation:
      'Phát minh lò cao trong luyện kim giúp nấu chảy quặng sắt với than cốc, tạo ra gang, thép chất lượng cao – những nguyên liệu mới quan trọng để chế tạo máy móc.',
  },
  {
    uid: 'b6_26',
    section: 'bai6',
    origNum: 26,
    question: 'Các cuộc cách mạng công nghiệp thời cận đại có ý nghĩa như thế nào đối với sự phát triển kinh tế?',
    options: [
      'Tăng năng suất lao động, sản lượng công nghiệp tăng lên nhanh chóng.',
      'Hình thành hai giai cấp cơ bản của xã hội tư bản là: tư sản và vô sản.',
      'Nâng cao đời sống vật chất và tinh thần của con người.',
      'Đưa nhân loại bước sang nền văn minh hậu công nghiệp.',
    ],
    answer: 0,
    explanation:
      'Tăng năng suất lao động và làm sản lượng công nghiệp tăng nhanh là ý nghĩa trực tiếp đối với kinh tế (B, C là ý nghĩa xã hội; D là kết quả của cách mạng công nghiệp hiện đại).',
  },
];

export const TF_BANK: TFQuestion[] = [
  {
    uid: 'tf_1',
    section: 'tulieu',
    origNum: 1,
    title: 'Câu 1 (Đọc tư liệu – Trích từ đề cương)',
    passage:
      '“Các cuộc cách mạng công nghiệp lần thứ nhất và lần thứ hai đã làm thay đổi diện mạo các nước tư bản. Máy hơi nước đã tạo ra nguồn động lực mới, dùng máy móc thay thế sức lao động của con người, khởi đầu quá trình công nghiệp hóa. Những tiến bộ về kĩ thuật cũng đã mở ra khả năng lớn trong việc thúc đẩy sản xuất, sản lượng công nghiệp tăng lên nhanh chóng. Với thành tựu của cuộc cách mạng công nghiệp lần thứ nhất, máy móc đã thay thế cho lao động tay chân của con người và chuyển nền sản xuất từ thủ công sang cơ khí hóa. Cuộc cách mạng công nghiệp lần thứ hai đã chuyển nền sản xuất từ cơ khí hóa sang điện khí hóa, làm thay đổi căn bản nền sản xuất và cơ cấu kinh tế tư bản chủ nghĩa.”',
    source: '(Sách giáo khoa Lịch sử 10, bộ Cánh diều, tr.35)',
    statements: [
      {
        key: 'a',
        text: 'Đoạn trích phản ánh tác động toàn diện của các cuộc cách mạng công nghiệp thời cận đại đối với đời sống con người.',
        answer: false,
        explanation:
          'SAI. Đoạn trích chủ yếu đề cập đến tác động đối với sản xuất, công nghiệp hóa và cơ cấu kinh tế, chưa phản ánh toàn diện mọi mặt đời sống xã hội – văn hóa con người.',
      },
      {
        key: 'b',
        text: 'Với sự ra đời của máy hơi nước, lần đầu tiên lao động máy móc đã thay thế cho lao động tay chân của con người.',
        answer: false,
        explanation:
          'SAI. Trước khi máy hơi nước hoàn thiện, các máy móc kéo sợi/dệt (như máy Gien-ni) đã bước đầu thay thế lao động tay chân; máy hơi nước tạo nguồn động lực mới thúc đẩy mạnh mẽ quá trình cơ khí hóa.',
      },
      {
        key: 'c',
        text: 'Cách mạng công nghiệp lần thứ nhất mở ra thời kì cơ khí hóa sản xuất, còn cách mạng công nghiệp lần thứ hai mở ra thời kì điện khí hóa và tự động hóa nền sản xuất.',
        answer: false,
        explanation:
          'SAI. Cách mạng công nghiệp lần thứ hai mở ra thời kì điện khí hóa; tự động hóa nền sản xuất thuộc về các cuộc cách mạng công nghiệp thời hiện đại (lần thứ ba, thứ tư).',
      },
      {
        key: 'd',
        text: 'Cả hai cuộc cách mạng công nghiệp lần thứ nhất và lần thứ hai đều làm thay đổi cách thức sản xuất để tạo của cải vật chất của con người.',
        answer: true,
        explanation:
          'ĐÚNG. Cả hai cuộc cách mạng đều biến đổi phương thức sản xuất từ thủ công sang cơ khí hóa rồi điện khí hóa, làm tăng mạnh sản lượng của cải vật chất.',
      },
    ],
  },
  {
    uid: 'tf_2',
    section: 'tulieu',
    origNum: 2,
    title: 'Câu 2 (Nhận định bổ sung từ trang tư liệu – Tác động xã hội của CM Công nghiệp)',
    passage:
      'Bối cảnh tác động xã hội của Cách mạng công nghiệp thời cận đại: Sự phát triển của nền đại công nghiệp cơ khí làm thay đổi sâu sắc đời sống xã hội và cấu trúc giai cấp ở các nước tư bản Tây Âu và Bắc Mĩ.',
    source: '(Tổng hợp kiến thức Bài 6 – Lịch sử 10)',
    statements: [
      {
        key: 'a',
        text: 'Cuộc cách mạng công nghiệp làm xuất hiện nhiều trung tâm công nghiệp mới và thành thị đông dân.',
        answer: true,
        explanation:
          'ĐÚNG. Quá trình công nghiệp hóa thu hút lao động từ nông thôn ra thành thị, hình thành các đô thị công nghiệp lớn.',
      },
      {
        key: 'b',
        text: 'Giai cấp vô sản công nghiệp ra đời gắn liền với nền đại công nghiệp cơ khí.',
        answer: true,
        explanation:
          'ĐÚNG. Công nhân làm thuê trong các công xưởng, nhà máy hợp thành giai cấp vô sản hiện đại.',
      },
      {
        key: 'c',
        text: 'Trong xã hội tư bản, giai cấp công nhân bị tư sản áp bức bóc lột nặng nề thông qua pháp luật hà khắc và sức mạnh thô bạo.',
        answer: true,
        explanation:
          'ĐÚNG. Thời kì đầu chủ nghĩa tư bản công nghiệp, công nhân phải làm việc nhiều giờ trong điều kiện khắc nghiệt với đồng lương rẻ mạt và chịu sự đàn áp của giai cấp tư sản.',
      },
      {
        key: 'd',
        text: 'Mâu thuẫn đối kháng giữa giai cấp công nhân và tư sản đã tạo ra những tiền đề dẫn đến các cuộc cách mạng tư sản.',
        answer: false,
        explanation:
          'SAI. Các cuộc cách mạng tư sản nổ ra do mâu thuẫn giữa lực lượng sản xuất tư bản chủ nghĩa với chế độ phong kiến/thực dân; mâu thuẫn giữa vô sản và tư sản dẫn đến phong trào đấu tranh của giai cấp công nhân.',
      },
    ],
  },
];
