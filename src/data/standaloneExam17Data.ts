import { ExamPaper } from '../types';
import { ExamSectionRange } from './standaloneExam1Data';

export const STANDALONE_EXAM_17_PDF_HREF =
  '/assets/aistudio/B__3____thi_cu_i_k__1_Ti_ng_Anh_8_n_m_2023-2024_c____p__n_-____3_-_Tr_c_nghi_m___2048.vn_129334ad.pdf';

const DINING_CUSTOMS_CLOZE_PASSAGE = `Each country has its own special traditions and customs just as individuals have their own (18) ___ and daily routines. Many people find it difficult to get used to the customs of another country (19) ___ they go abroad.

For example, in some Asian countries, people do not usually finish everything on their plates, because it is a (20) ___ that they have not had enough to eat. Visitors from the West find it difficult to (21) ___ used to this because they usually eat everything up to show that they liked it. When an Asian host sees their (22) ___ plates, he usually assumes that they want more.`;

const COOBER_PEDY_READING_PASSAGE = `In southern Australia, there is a town where chimneys rise from the sand and there are big red signs warning people of "unmarked holes". This town is Coober Pedy, often known as the "underground" town.

Coober Pedy is a small town over 1,000 miles from Canberra, the country's capital. Today it has about 1,800 residents. Originally, residents of Coober Pedy were opal miners, and even today [it] is still a mining town.

The Coober Pedy region is mostly a treeless desert. Very little plant life exists due to the region's low rainfall and [intense] heat, so most of the residents live underground to escape the heat. They call their underground homes "dugouts". These dugouts remain at a constant temperature, while surface buildings need air conditioning. The average maximum temperature is 30–32°C, but it can get quite cool in the winter.

There are a number of underground hotels and tourist shops in the town. The town has become a popular stopover point and tourist destination.`;

export const STANDALONE_EXAM_17_SECTIONS: ExamSectionRange[] = [
  { id: 'e17_s1', label: 'Phần I', title: 'Giao tiếp hàng ngày (Câu 1–2)', startIdx: 0, endIdx: 1 },
  { id: 'e17_s2', label: 'Phần II', title: 'Tìm từ TRÁI NGHĨA — OPPOSITE (Câu 3–4)', startIdx: 2, endIdx: 3 },
  { id: 'e17_s3', label: 'Phần III', title: 'Ngữ âm · Phát âm & Trọng âm (Câu 5–8)', startIdx: 4, endIdx: 7 },
  { id: 'e17_s4', label: 'Phần IV', title: 'Trắc nghiệm Từ vựng & Ngữ pháp (Câu 9–17)', startIdx: 8, endIdx: 16 },
  { id: 'e17_s5', label: 'Phần V', title: 'Đọc điền từ · Phong tục ăn uống (Câu 18–22)', startIdx: 17, endIdx: 21 },
  { id: 'e17_s6', label: 'Phần VI', title: 'Tìm từ ĐỒNG NGHĨA — CLOSEST (Câu 23–24)', startIdx: 22, endIdx: 23 },
  { id: 'e17_s7', label: 'Phần VII', title: 'Dựng câu từ từ gợi ý (Câu 25–28)', startIdx: 24, endIdx: 27 },
  { id: 'e17_s8', label: 'Phần VIII', title: 'Tìm lỗi sai cần sửa (Câu 29–31)', startIdx: 28, endIdx: 30 },
  { id: 'e17_s9', label: 'Phần IX', title: 'Chọn câu đồng nghĩa gần nhất (Câu 32–35)', startIdx: 31, endIdx: 34 },
  { id: 'e17_s10', label: 'Phần X', title: 'Đọc hiểu · Thị trấn ngầm Coober Pedy (Câu 36–40)', startIdx: 35, endIdx: 39 },
];

export const STANDALONE_EXAM_17: ExamPaper = {
  id: 'standalone_exam_2023_2024_de3',
  code: 'Đề 2023–2024 · Đề 3',
  title: 'Bộ 3 đề thi Cuối kì 1 Tiếng Anh 8 năm 2023–2024 — Đề 3',
  sourceLabel: 'Nguồn: 2048.vn · Bản thi tương tác tạo mới độc lập (40 câu · 8 trang PDF)',
  year: '2023–2024',
  durationMinutes: 60,
  difficulty: 'Chuẩn đề thi',
  description:
    'Trọn vẹn 40 câu hỏi trắc nghiệm Bộ 3 đề thi Cuối kì 1 Tiếng Anh 8 năm 2023–2024 (Đề 3): Giao tiếp, Trái/Đồng nghĩa, Phát âm – Trọng âm, Từ vựng – Ngữ pháp, Đọc điền từ Phong tục ăn uống Á – Âu, Dựng câu, Tìm lỗi sai, Câu đồng nghĩa và Đọc hiểu thị trấn ngầm Coober Pedy.',
  questions: [
    // =========================================================================
    // PART I. COMMUNICATION EXCHANGES (Q1–2)
    // =========================================================================
    {
      id: 'se17_q1',
      unit: 1,
      category: 'Từ vựng & Giao tiếp',
      type: 'MCQ',
      instruction: 'Mark the letter A, B, C, or D to indicate the most suitable response to complete each exchange.',
      questionText: 'Câu 1. Peter: "Would you like to join us for the party?" — Mary: "___"',
      options: [
        'Great. I really had a good time.',
        "I hope you won't invite me.",
        "That's good.",
        'I am sorry. I am not free.',
      ],
      correctAnswer: 'I am sorry. I am not free.',
      explanation:
        'Lời mời tham gia bữa tiệc (chưa diễn ra): phương án A dùng quá khứ "had" sai thì; B và C không phù hợp -> D là lời từ chối lịch sự hợp ngữ cảnh nhất.',
    },
    {
      id: 'se17_q2',
      unit: 5,
      category: 'Từ vựng & Giao tiếp',
      type: 'MCQ',
      instruction: 'Mark the letter A, B, C, or D to indicate the most suitable response to complete each exchange.',
      questionText: 'Câu 2. Peter: "I will take you to the airport." — Mary: "___"',
      options: [
        'That sounds so weird!',
        "Oh. That's very kind of you",
        "Sure. It's very entertaining.",
        "That's not all right.",
      ],
      correctAnswer: "Oh. That's very kind of you",
      explanation: 'Khi ai đó đề nghị giúp đỡ, ta cảm ơn lịch sự bằng câu "Oh. That\'s very kind of you" (Ôi, bạn thật tốt bụng).',
    },

    // =========================================================================
    // PART II. OPPOSITE IN MEANING (Q3–4)
    // =========================================================================
    {
      id: 'se17_q3',
      unit: 1,
      category: 'Từ vựng & Giao tiếp',
      type: 'MCQ',
      instruction: 'Mark the letter A, B, C, or D to indicate the word OPPOSITE in meaning to the underlined word(s).',
      questionText: 'Câu 3. My family members [dislike] staying inside.',
      options: ['need', 'hate', 'wants', 'love'],
      correctAnswer: 'love',
      explanation: '"dislike" (không thích) trái nghĩa với "love" (yêu thích).',
    },
    {
      id: 'se17_q4',
      unit: 6,
      category: 'Từ vựng & Giao tiếp',
      type: 'MCQ',
      instruction: 'Mark the letter A, B, C, or D to indicate the word OPPOSITE in meaning to the underlined word(s).',
      questionText: "Câu 4. I'm sure we will not [waste] money on unnecessary things.",
      options: ['spend', 'get', 'make', 'save'],
      correctAnswer: 'save',
      explanation: '"waste" (lãng phí) trái nghĩa với "save" (tiết kiệm).',
    },

    // =========================================================================
    // PART III. PRONUNCIATION & STRESS (Q5–8)
    // =========================================================================
    {
      id: 'se17_q5',
      unit: 5,
      category: 'Phát âm & Trọng âm',
      type: 'MCQ',
      instruction: 'Mark the letter A, B, C, or D to indicate the word whose underlined part differs in pronunciation.',
      questionText: 'Câu 5. Chọn từ có chữ cái gạch chân đầu tiên (c) phát âm khác với các từ còn lại:',
      options: ['circle', 'centre', 'custom', 'cinema'],
      correctAnswer: 'custom',
      explanation:
        'Chữ "c" trong "custom" (/ˈkʌstəm/) phát âm là /k/, còn trong "circle", "centre", "cinema" (trước i, e) phát âm là /s/.',
    },
    {
      id: 'se17_q6',
      unit: 4,
      category: 'Phát âm & Trọng âm',
      type: 'MCQ',
      instruction: 'Mark the letter A, B, C, or D to indicate the word whose underlined part differs in pronunciation.',
      questionText: 'Câu 6. Chọn từ có chữ cái gạch chân (g) phát âm khác với các từ còn lại:',
      options: ['engineer', 'gender', 'globe', 'change'],
      correctAnswer: 'globe',
      explanation:
        'Chữ "g" trong "globe" (/ɡləʊb/) phát âm là /ɡ/, còn trong "engineer", "gender", "change" phát âm là /dʒ/.',
    },
    {
      id: 'se17_q7',
      unit: 5,
      category: 'Phát âm & Trọng âm',
      type: 'MCQ',
      instruction: 'Mark the letter A, B, C, or D to indicate the word which differs in primary stress.',
      questionText: 'Câu 7. Chọn từ có trọng âm chính khác với các từ còn lại:',
      options: ['promotion', 'mission', 'question', 'mention'],
      correctAnswer: 'promotion',
      explanation:
        '"mission" (1), "question" (1), "mention" (1) đều nhấn âm tiết thứ nhất; riêng "promotion" (/prəˈməʊʃn/) nhấn âm tiết thứ 2.',
    },
    {
      id: 'se17_q8',
      unit: 6,
      category: 'Phát âm & Trọng âm',
      type: 'MCQ',
      instruction: 'Mark the letter A, B, C, or D to indicate the word which differs in primary stress.',
      questionText: 'Câu 8. Chọn từ có trọng âm chính khác với các từ còn lại:',
      options: ['behave', 'open', 'advise', 'improve'],
      correctAnswer: 'open',
      explanation:
        '"behave" (2), "advise" (2), "improve" (2) đều nhấn âm tiết thứ 2; riêng "open" (/ˈəʊpən/) nhấn âm tiết thứ nhất.',
    },

    // =========================================================================
    // PART IV. VOCABULARY & GRAMMAR MCQ (Q9–17)
    // =========================================================================
    {
      id: 'se17_q9',
      unit: 4,
      category: 'Từ vựng & Giao tiếp',
      type: 'MCQ',
      instruction: 'Mark the letter A, B, C, or D to indicate the correct answer.',
      questionText: 'Câu 9. Ethnic minority girls wear a lot of beautiful ___ on special occasions.',
      options: ['decorative items', 'lifestyle', 'festivals', 'habit'],
      correctAnswer: 'decorative items',
      explanation: '"decorative items" (đồ trang sức/vật trang trí) phù hợp với động từ "wear" (đeo/mặc).',
    },
    {
      id: 'se17_q10',
      unit: 6,
      category: 'Ngữ pháp',
      type: 'MCQ',
      instruction: 'Mark the letter A, B, C, or D to indicate the correct answer.',
      questionText: "Câu 10. I'm sure we ___ the bus. It's still early.",
      options: ['not missing', 'not miss', 'will not miss', "doesn't meet"],
      correctAnswer: 'will not miss',
      explanation: 'Sau "I\'m sure" diễn tả dự đoán tương lai ta dùng thì Tương lai đơn: "will not miss".',
    },
    {
      id: 'se17_q11',
      unit: 4,
      category: 'Từ vựng & Giao tiếp',
      type: 'MCQ',
      instruction: 'Mark the letter A, B, C, or D to indicate the correct answer.',
      questionText: 'Câu 11. Each group of people in Viet Nam has its own lifestyle, ___ and even language.',
      options: ['habit', 'ceremony', 'costume', 'festival'],
      correctAnswer: 'costume',
      explanation: 'Mỗi dân tộc ở Việt Nam có lối sống, trang phục truyền thống ("costume") và thậm chí cả ngôn ngữ riêng.',
    },
    {
      id: 'se17_q12',
      unit: 6,
      category: 'Từ vựng & Giao tiếp',
      type: 'MCQ',
      instruction: 'Mark the letter A, B, C, or D to indicate the correct answer.',
      questionText: 'Câu 12. It was a big change in ___ when my family moved to the countryside.',
      options: ['lifestyle', 'festivals', 'habit', 'decorative items'],
      correctAnswer: 'lifestyle',
      explanation: '"a big change in lifestyle" = một sự thay đổi lớn về lối sống khi chuyển về vùng quê.',
    },
    {
      id: 'se17_q13',
      unit: 5,
      category: 'Từ vựng & Giao tiếp',
      type: 'MCQ',
      instruction: 'Mark the letter A, B, C, or D to indicate the correct answer.',
      questionText: 'Câu 13. The 22nd SEA Games had a fabulous opening ___ in My Dinh National Stadium.',
      options: ['costume', 'ceremony', 'custom', 'speciality'],
      correctAnswer: 'ceremony',
      explanation: 'Cụm từ cố định "opening ceremony" = lễ khai mạc.',
    },
    {
      id: 'se17_q14',
      unit: 4,
      category: 'Ngữ pháp',
      type: 'MCQ',
      instruction: 'Mark the letter A, B, C, or D to indicate the correct answer.',
      questionText: "Câu 14. I'm searching for ___ information about the lifestyle of the Van Kieu.",
      options: ['some', 'an', 'many', 'a'],
      correctAnswer: 'some',
      explanation: '"information" là danh từ không đếm được trong câu khẳng định nên dùng "some" (không dùng a/an/many).',
    },
    {
      id: 'se17_q15',
      unit: 5,
      category: 'Từ vựng & Giao tiếp',
      type: 'MCQ',
      instruction: 'Mark the letter A, B, C, or D to indicate the correct answer.',
      questionText: 'Câu 15. I love attending local ____ in my area because they are unique.',
      options: ['habit', 'lifestyle', 'festivals', 'decorative items'],
      correctAnswer: 'festivals',
      explanation: 'Cụm từ "attend local festivals" (tham dự các lễ hội địa phương), phù hợp với đại từ số nhiều "they".',
    },
    {
      id: 'se17_q16',
      unit: 5,
      category: 'Ngữ pháp',
      type: 'MCQ',
      instruction: 'Mark the letter A, B, C, or D to indicate the correct answer.',
      questionText: 'Câu 16. Tet is coming. I see ___ flowers and ornamental trees everywhere.',
      options: ['Ø', 'the', 'much', 'a'],
      correctAnswer: 'Ø',
      explanation: 'Danh từ đếm được số nhiều nói chung chung ("flowers and ornamental trees") dùng mạo từ rỗng (Ø).',
    },
    {
      id: 'se17_q17',
      unit: 6,
      category: 'Ngữ pháp',
      type: 'MCQ',
      instruction: 'Mark the letter A, B, C, or D to indicate the correct answer.',
      questionText: "Câu 17. If the bridge ___, we won't be able to cross the river.",
      options: ['collapse', 'collapsing', 'collapses', 'collapsed'],
      correctAnswer: 'collapses',
      explanation: 'Câu điều kiện loại 1: If + S + V (Hiện tại đơn), S + will/won\'t + V. Chủ ngữ số ít "the bridge" -> "collapses".',
    },

    // =========================================================================
    // PART V. READING CLOZE — DINING CUSTOMS (Q18–22)
    // =========================================================================
    {
      id: 'se17_q18',
      unit: 5,
      category: 'Đọc hiểu',
      type: 'MCQ',
      instruction: 'Read the following passage and choose the word or phrase that best fits each numbered blank.',
      passageTitle: 'Dining Customs Around the World',
      passageText: DINING_CUSTOMS_CLOZE_PASSAGE,
      questionText: 'Câu 18. Each country has its own special traditions and customs just as individuals have their own (18) ___ and daily routines.',
      options: ['practices', 'habits', 'styles', 'fashions'],
      correctAnswer: 'habits',
      explanation: 'Cụm từ tự nhiên "habits and daily routines" (thói quen và nếp sinh hoạt hằng ngày) của mỗi cá nhân.',
    },
    {
      id: 'se17_q19',
      unit: 5,
      category: 'Đọc hiểu',
      type: 'MCQ',
      instruction: 'Read the following passage and choose the word or phrase that best fits each numbered blank.',
      passageTitle: 'Dining Customs Around the World',
      passageText: DINING_CUSTOMS_CLOZE_PASSAGE,
      questionText: 'Câu 19. Many people find it difficult to get used to the customs of another country (19) ___ they go abroad.',
      options: ['when', 'after', 'where', 'why'],
      correctAnswer: 'when',
      explanation: 'Liên từ chỉ thời gian "when" (khi): Nhiều người thấy khó quen với phong tục nước khác khi họ đi nước ngoài.',
    },
    {
      id: 'se17_q20',
      unit: 5,
      category: 'Đọc hiểu',
      type: 'MCQ',
      instruction: 'Read the following passage and choose the word or phrase that best fits each numbered blank.',
      passageTitle: 'Dining Customs Around the World',
      passageText: DINING_CUSTOMS_CLOZE_PASSAGE,
      questionText: 'Câu 20. ... because it is a (20) ___ that they have not had enough to eat.',
      options: ['warning', 'sign', 'symbol', 'icon'],
      correctAnswer: 'sign',
      explanation: '"a sign that..." = một dấu hiệu cho thấy rằng họ ăn chưa đủ no.',
    },
    {
      id: 'se17_q21',
      unit: 5,
      category: 'Đọc hiểu',
      type: 'MCQ',
      instruction: 'Read the following passage and choose the word or phrase that best fits each numbered blank.',
      passageTitle: 'Dining Customs Around the World',
      passageText: DINING_CUSTOMS_CLOZE_PASSAGE,
      questionText: 'Câu 21. Visitors from the West find it difficult to (21) ___ used to this because they usually eat everything up to show that they liked it.',
      options: ['look', 'get', 'maintain', 'make'],
      correctAnswer: 'get',
      explanation: 'Cụm động từ cố định "get used to sth" = làm quen với điều gì.',
    },
    {
      id: 'se17_q22',
      unit: 5,
      category: 'Đọc hiểu',
      type: 'MCQ',
      instruction: 'Read the following passage and choose the word or phrase that best fits each numbered blank.',
      passageTitle: 'Dining Customs Around the World',
      passageText: DINING_CUSTOMS_CLOZE_PASSAGE,
      questionText: 'Câu 22. When an Asian host sees their (22) ___ plates, he usually assumes that they want more.',
      options: ['clean', 'empty', 'full', 'dirty'],
      correctAnswer: 'empty',
      explanation: 'Khách phương Tây ăn hết sạch thức ăn, nên khi chủ nhà châu Á nhìn thấy những chiếc đĩa trống ("empty plates"), họ tưởng khách muốn ăn thêm.',
    },

    // =========================================================================
    // PART VI. CLOSEST IN MEANING (Q23–24)
    // =========================================================================
    {
      id: 'se17_q23',
      unit: 1,
      category: 'Từ vựng & Giao tiếp',
      type: 'MCQ',
      instruction: 'Mark the letter A, B, C, or D to indicate the word CLOSEST in meaning to the underlined word.',
      questionText: 'Câu 23. The movie [starts] at 8.15 this evening.',
      options: ['begins', 'stops', 'ends', 'show'],
      correctAnswer: 'begins',
      explanation: '"starts" (bắt đầu) đồng nghĩa với "begins".',
    },
    {
      id: 'se17_q24',
      unit: 1,
      category: 'Từ vựng & Giao tiếp',
      type: 'MCQ',
      instruction: 'Mark the letter A, B, C, or D to indicate the word CLOSEST in meaning to the underlined word.',
      questionText: 'Câu 24. I [love] listening to music with good earphones.',
      options: ['enjoy', 'avoid', 'dislike', 'hate'],
      correctAnswer: 'enjoy',
      explanation: '"love" (yêu thích) đồng nghĩa với "enjoy" (thích thú).',
    },

    // =========================================================================
    // PART VII. SENTENCE BUILDING FROM CUES (Q25–28)
    // =========================================================================
    {
      id: 'se17_q25',
      unit: 5,
      category: 'Viết & Sắp xếp câu',
      type: 'MCQ',
      instruction: 'Mark the letter A, B, C, or D to indicate the sentence that is best built from the given cues.',
      questionText: 'Câu 25. My family / have / custom / cook / sticky rice / on special occasions.',
      options: [
        'My family has the custom of cook sticky rice on special occasions.',
        'My family has the custom of cooking sticky rice on special occasions.',
        'My family has the custom of cooked sticky rice on special occasions.',
        'My family has the custom of cooking a sticky rice on special occasions.',
      ],
      correctAnswer: 'My family has the custom of cooking sticky rice on special occasions.',
      explanation: 'Cấu trúc "have the custom of + V-ing" và danh từ không đếm được "sticky rice" không dùng mạo từ "a".',
    },
    {
      id: 'se17_q26',
      unit: 5,
      category: 'Viết & Sắp xếp câu',
      type: 'MCQ',
      instruction: 'Mark the letter A, B, C, or D to indicate the sentence that is best built from the given cues.',
      questionText: 'Câu 26. I think / there / some similarities / a custom / a tradition.',
      options: [
        'I think there are some similarities between a custom or a tradition.',
        'I think there is some similarities between a custom and a tradition.',
        'I think there are some similarities between a custom and a tradition.',
        'I think there are any similarities between a custom and a tradition.',
      ],
      correctAnswer: 'I think there are some similarities between a custom and a tradition.',
      explanation:
        'Danh từ số nhiều "some similarities" đi với "there are" (câu khẳng định dùng "some", không dùng "any") và cặp giới từ "between A and B".',
    },
    {
      id: 'se17_q27',
      unit: 6,
      category: 'Viết & Sắp xếp câu',
      type: 'MCQ',
      instruction: 'Mark the letter A, B, C, or D to indicate the sentence that is best built from the given cues.',
      questionText: 'Câu 27. Doctors / warn them / adopt / healthier lifestyle / they / overweight.',
      options: [
        'Doctors warn them to adopt a healthier lifestyle because they are overweight.',
        'Doctors warn them to adopt a healthier lifestyle; therefore, they are overweight.',
        'Doctors warn them to adopt a healthier lifestyle although they are overweight.',
        'Doctors warn them to adopt a healthier lifestyle unless they are overweight.',
      ],
      correctAnswer: 'Doctors warn them to adopt a healthier lifestyle because they are overweight.',
      explanation: 'Liên từ nguyên nhân "because" hợp nghĩa: Bác sĩ cảnh báo họ nên áp dụng lối sống lành mạnh hơn vì họ bị thừa cân.',
    },
    {
      id: 'se17_q28',
      unit: 5,
      category: 'Viết & Sắp xếp câu',
      type: 'MCQ',
      instruction: 'Mark the letter A, B, C, or D to indicate the sentence that is best built from the given cues.',
      questionText: 'Câu 28. Americans / decorate / homes / make / look scary / Halloween.',
      options: [
        'Americans decorate their homes to make them look scary at Halloween.',
        'Americans decorates their homes to make them look scary at Halloween.',
        'Americans decorate their homes make them look scary at Halloween.',
        'Americans decorate his homes to make them look scary at Halloween.',
      ],
      correctAnswer: 'Americans decorate their homes to make them look scary at Halloween.',
      explanation: 'Chủ ngữ số nhiều "Americans" -> "decorate their homes" + "to make them look scary" (chỉ mục đích).',
    },

    // =========================================================================
    // PART VIII. ERROR CORRECTION (Q29–31)
    // =========================================================================
    {
      id: 'se17_q29',
      unit: 6,
      category: 'Ngữ pháp',
      type: 'MCQ',
      instruction: 'Mark the letter A, B, C, or D to indicate the underlined part that needs correction.',
      questionText: 'Câu 29. [Would] you [go] to her party [if] she sends you [an] invitation?',
      options: ['Would', 'an', 'if', 'go'],
      correctAnswer: 'Would',
      explanation: 'Mệnh đề điều kiện "if she sends" chia Hiện tại đơn (câu điều kiện loại 1) nên mệnh đề chính phải dùng "Will" thay vì "Would".',
    },
    {
      id: 'se17_q30',
      unit: 6,
      category: 'Ngữ pháp',
      type: 'MCQ',
      instruction: 'Mark the letter A, B, C, or D to indicate the underlined part that needs correction.',
      questionText: "Câu 30. The farmers [will] work [in] the field unless it [doesn't rain] [heavily].",
      options: ["doesn't rain", 'in', 'heavily', 'will'],
      correctAnswer: "doesn't rain",
      explanation: '"unless = if ... not" bản thân đã mang nghĩa phủ định nên không dùng "doesn\'t rain" -> sửa thành "rains".',
    },
    {
      id: 'se17_q31',
      unit: 5,
      category: 'Ngữ pháp',
      type: 'MCQ',
      instruction: 'Mark the letter A, B, C, or D to indicate the underlined part that needs correction.',
      questionText: 'Câu 31. Bat Trang [Village] is famous [on] [the] traditional craft [of] pottery making.',
      options: ['Village', 'the', 'of', 'on'],
      correctAnswer: 'on',
      explanation: 'Cụm tính từ đúng là "be famous for sth" (nổi tiếng về điều gì) -> sửa giới từ "on" thành "for".',
    },

    // =========================================================================
    // PART IX. SIMILAR MEANING SENTENCES (Q32–35)
    // =========================================================================
    {
      id: 'se17_q32',
      unit: 1,
      category: 'Viết & Sắp xếp câu',
      type: 'MCQ',
      instruction: 'Mark the letter A, B, C, or D to indicate the sentence that has a similar meaning to the first one.',
      questionText: 'Câu 32. She likes to hang out with friends on Saturday.',
      options: [
        "She's interested in hang out with friends on Saturday.",
        "She's keen on hanging out with friends on Saturday.",
        "She's fancy hanging out with friends on Saturday.",
        "She's interested on hanging out with friends on Saturday.",
      ],
      correctAnswer: "She's keen on hanging out with friends on Saturday.",
      explanation:
        'Cấu trúc "be keen on + V-ing" = like to V / V-ing. (A sai "hang" thiếu -ing; C sai vì "fancy" là động từ thường không đi với "is"; D sai giới từ "interested on").',
    },
    {
      id: 'se17_q33',
      unit: 2,
      category: 'Viết & Sắp xếp câu',
      type: 'MCQ',
      instruction: 'Mark the letter A, B, C, or D to indicate the sentence that has a similar meaning to the first one.',
      questionText: 'Câu 33. The black dress is more expensive than the white one.',
      options: [
        'The white dress is not as cheap than the black one.',
        'The white dress is cheaper than the black one.',
        'The white dress is as cheap as the black one.',
        'The white dress is more expensive than the black one.',
      ],
      correctAnswer: 'The white dress is cheaper than the black one.',
      explanation: 'Chiếc váy đen đắt hơn chiếc váy trắng = Chiếc váy trắng rẻ hơn chiếc váy đen ("cheaper than").',
    },
    {
      id: 'se17_q34',
      unit: 6,
      category: 'Viết & Sắp xếp câu',
      type: 'MCQ',
      instruction: 'Mark the letter A, B, C, or D to indicate the sentence that has a similar meaning to the first one.',
      questionText: 'Câu 34. Be careful or you may lose your money.',
      options: [
        'Because you are careful, you may lose your money.',
        'If you are not careful, you may not lose your money.',
        'If you are not careful, you may lose your money.',
        'If you are careful, you may lose your money.',
      ],
      correctAnswer: 'If you are not careful, you may lose your money.',
      explanation: 'Cấu trúc mệnh lệnh "V + or + S + will/may + V" tương đương câu điều kiện loại 1 phủ định: "If you are not careful, you may lose your money."',
    },
    {
      id: 'se17_q35',
      unit: 3,
      category: 'Viết & Sắp xếp câu',
      type: 'MCQ',
      instruction: 'Mark the letter A, B, C, or D to indicate the sentence that has a similar meaning to the first one.',
      questionText: 'Câu 35. He was very busy; however, he spent the whole day helping me.',
      options: [
        'He was very busy, but he spent the whole day helping me.',
        'He was very busy, or he spent the whole day helping me.',
        'He was very busy, so he spent the whole day helping me.',
        'He was very busy, and he spent the whole day helping me.',
      ],
      correctAnswer: 'He was very busy, but he spent the whole day helping me.',
      explanation: 'Trạng từ liên kết chỉ sự tương phản "; however," tương đương với liên từ đẳng lập ", but".',
    },

    // =========================================================================
    // PART X. READING COMPREHENSION — COOBER PEDY (Q36–40)
    // =========================================================================
    {
      id: 'se17_q36',
      unit: 6,
      category: 'Đọc hiểu',
      type: 'MCQ',
      instruction: 'Read the following passage and mark the letter A, B, C, or D to indicate the correct answer.',
      passageTitle: 'Coober Pedy — The Underground Town',
      passageText: COOBER_PEDY_READING_PASSAGE,
      questionText: 'Câu 36. What is special about people in Coober Pedy?',
      options: [
        'They live underground.',
        'They are coal miners.',
        'They need air conditioning.',
        'They receive many tourists.',
      ],
      correctAnswer: 'They live underground.',
      explanation: 'Theo bài đọc: "...often known as the \'underground\' town" và "most of the residents live underground to escape the heat."',
    },
    {
      id: 'se17_q37',
      unit: 6,
      category: 'Đọc hiểu',
      type: 'MCQ',
      instruction: 'Read the following passage and mark the letter A, B, C, or D to indicate the correct answer.',
      passageTitle: 'Coober Pedy — The Underground Town',
      passageText: COOBER_PEDY_READING_PASSAGE,
      questionText: 'Câu 37. People in Coober Pedy live in "dugouts" because _____.',
      options: [
        'very little plant life exists',
        'they can do the mining there',
        'it is much cooler there',
        'there are many hotels there',
      ],
      correctAnswer: 'it is much cooler there',
      explanation:
        'Theo đoạn 3: "...most of the residents live underground to escape the heat. They call their underground homes \'dugouts\'. These dugouts remain at a constant temperature..." (dưới đó mát mẻ hơn nhiều).',
    },
    {
      id: 'se17_q38',
      unit: 6,
      category: 'Đọc hiểu',
      type: 'MCQ',
      instruction: 'Read the following passage and mark the letter A, B, C, or D to indicate the correct answer.',
      passageTitle: 'Coober Pedy — The Underground Town',
      passageText: COOBER_PEDY_READING_PASSAGE,
      questionText: 'Câu 38. The underlined word "it" in the passage ("...and even today [it] is still a mining town") refers to _____.',
      options: ['Coober Pedy', 'opal', 'Canberra', 'capital city'],
      correctAnswer: 'Coober Pedy',
      explanation: '"it is still a mining town" (nó vẫn là một thị trấn khai mỏ) -> đại từ "it" thay thế cho thị trấn "Coober Pedy".',
    },
    {
      id: 'se17_q39',
      unit: 6,
      category: 'Đọc hiểu',
      type: 'MCQ',
      instruction: 'Read the following passage and mark the letter A, B, C, or D to indicate the correct answer.',
      passageTitle: 'Coober Pedy — The Underground Town',
      passageText: COOBER_PEDY_READING_PASSAGE,
      questionText: 'Câu 39. The underlined word "intense" in the passage ("low rainfall and [intense] heat") probably means _____.',
      options: ['weak', 'strong', 'quiet', 'interesting'],
      correctAnswer: 'strong',
      explanation: '"intense heat" (cái nóng gay gắt/dữ dội) -> "intense" gần nghĩa nhất với "strong".',
    },
    {
      id: 'se17_q40',
      unit: 6,
      category: 'Đọc hiểu',
      type: 'MCQ',
      instruction: 'Read the following passage and mark the letter A, B, C, or D to indicate the correct answer.',
      passageTitle: 'Coober Pedy — The Underground Town',
      passageText: COOBER_PEDY_READING_PASSAGE,
      questionText: 'Câu 40. Which of the following is NOT true, according to the passage?',
      options: [
        'There are none of tourist shops in the town.',
        'The average maximum temperature in Coober Pedy region is 30-32°C.',
        'There are big red warning signs in Coober Pedy.',
        'Houses underground in Coober Pedy are called "dugouts"',
      ],
      correctAnswer: 'There are none of tourist shops in the town.',
      explanation:
        'Đoạn cuối ghi rõ: "There are a number of underground hotels and tourist shops in the town." (Có nhiều cửa hàng du lịch) nên câu A sai sự thật.',
    },
  ],
};
