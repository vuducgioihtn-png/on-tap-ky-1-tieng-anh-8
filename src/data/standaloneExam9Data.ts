import { ExamPaper } from '../types';
import { ExamSectionRange } from './standaloneExam1Data';

export const STANDALONE_EXAM_9_PDF_HREF =
  '/assets/aistudio/B__2____thi_cu_i_k__1_Ti_ng_Anh_8_n_m_2024-2025_c____p__n_-____1_-_Tr_c_nghi_m___2048.vn_fb159377.pdf';

const KHMER_CLOZE_PASSAGE = `The Khmer live in the southern provinces of Soc Trang, Tra Vinh, and Can Tho. They earn a living by farming, (13) _________ and producing handicraft products. The Khmer live harmoniously with other ethnic groups in the Mekong Delta, while keeping their (14) _________ culture and lifestyle.

The Khmer are Buddhists. There is a temple in every village. The temples are not only places for the Khmer to practise (15) _________ religion. They are the village schools too. At the age of 12, Khmer boys come to live and study in a temple for several years (16) _________ they become adults. There, they learn about Buddhism, and to read and write the Khmer language. They also learn how to behave towards their grandparents, parents, teachers, old people, and others in their community. They (17) _________ basic knowledge of their traditional culture.`;

const BINH_AN_VILLAGE_PASSAGE = `On the fifth day of Tet, Binh An Village holds a longevity celebration for elderly people over 70. This tradition has continued for centuries in the village.

In the morning, everyone dresses nicely and walks to the village temple. According to tradition, the elderly wear traditional ao dai. They sit at the most honourable place. The village leaders congratulate them. They offer each elder a "longevity flag" and a bunch of flowers. Then, each family takes photographs with their elders. At noon, families hold a home party for their elders. It is customary for the family members to cook for their elders. The traditional dishes served are five-colour sticky rice, steamed chicken, spring rolls, and deep-fried fish.

The longevity celebration is important to all villagers. It is an opportunity for them to show their respect to the elders and a great time for family gatherings.`;

export const STANDALONE_EXAM_9_SECTIONS: ExamSectionRange[] = [
  { id: 'e9_s1', label: 'Section I', title: 'Ngữ âm · Trọng âm khác (Câu 1–2)', startIdx: 0, endIdx: 1 },
  { id: 'e9_s2', label: 'Section II', title: 'Ngữ âm · Phát âm khác (Câu 3–4)', startIdx: 2, endIdx: 3 },
  { id: 'e9_s3', label: 'Section III', title: 'Trắc nghiệm Từ vựng & Ngữ pháp (Câu 5–10)', startIdx: 4, endIdx: 9 },
  { id: 'e9_s4', label: 'Section IV', title: 'Chia dạng đúng của từ · Word Form (Câu 11–12)', startIdx: 10, endIdx: 11 },
  { id: 'e9_s5', label: 'Section V', title: 'Đọc điền từ cho sẵn · Người Khmer (Câu 13–17)', startIdx: 12, endIdx: 16 },
  { id: 'e9_s6', label: 'Section VI', title: 'Đọc hiểu trả lời câu hỏi · Lễ mừng thọ Làng Bình An (Câu 18–22)', startIdx: 17, endIdx: 21 },
  { id: 'e9_s7', label: 'Section VII', title: 'Viết lại câu giữ nguyên từ gợi ý (Câu 23–26)', startIdx: 22, endIdx: 25 },
  { id: 'e9_s8', label: 'Section VIII', title: 'Đặt câu hỏi theo từ gợi ý (Câu 27–30)', startIdx: 26, endIdx: 29 },
  { id: 'e9_s9', label: 'Section IX', title: 'Sắp xếp từ thành câu hoàn chỉnh (Câu 31–32)', startIdx: 30, endIdx: 31 },
];

export const STANDALONE_EXAM_9: ExamPaper = {
  id: 'standalone_exam_2024_2025_de1',
  code: 'Đề 2024–2025 · Đề 1',
  title: 'Bộ 2 đề thi Cuối kì 1 Tiếng Anh 8 năm 2024–2025 — Đề 1',
  sourceLabel: 'Nguồn: 2048.vn · Bản thi tương tác tạo mới độc lập (32 câu · 5 trang PDF)',
  year: '2024–2025',
  durationMinutes: 45,
  difficulty: 'Chuẩn đề thi',
  description:
    'Trọn vẹn 32 câu hỏi theo đúng 9 mục (Section I – IX) của Bộ đề 2024–2025 Đề 1: Trọng âm, Phát âm, Trắc nghiệm, Word Form, Đọc điền từ cho sẵn về người Khmer, Đọc hiểu trả lời câu hỏi về Lễ mừng thọ Làng Bình An, Viết lại câu, Đặt câu hỏi và Sắp xếp từ.',
  questions: [
    // =========================================================================
    // SECTION I. STRESS PATTERN (QUESTIONS 1–2)
    // =========================================================================
    {
      id: 'se9_q1',
      unit: 1,
      category: 'Phát âm & Trọng âm',
      type: 'MCQ',
      instruction:
        'I. Choose the word A, B, C, or D whose stress pattern is different from the others.',
      questionText: '1. Choose the word with a different primary stress position:',
      options: ['fancy', 'leisure', 'crazy', 'prefer'],
      correctAnswer: 'prefer',
      explanation:
        'D. prefer /prɪˈfɜːr/ nhấn trọng âm âm tiết thứ 2; các từ A. fancy /ˈfænsi/, B. leisure /ˈleʒər/, C. crazy /ˈkreɪzi/ đều nhấn âm tiết thứ 1 → Chọn D.',
    },
    {
      id: 'se9_q2',
      unit: 5,
      category: 'Phát âm & Trọng âm',
      type: 'MCQ',
      instruction:
        'I. Choose the word A, B, C, or D whose stress pattern is different from the others.',
      questionText: '2. Choose the word with a different primary stress position:',
      options: ['contestant', 'festival', 'family', 'bullying'],
      correctAnswer: 'contestant',
      explanation:
        'A. contestant /kənˈtestənt/ nhấn trọng âm âm tiết thứ 2; các từ B. festival /ˈfestɪvl/, C. family /ˈfæməli/, D. bullying /ˈbʊliɪŋ/ đều nhấn âm tiết thứ 1 → Chọn A.',
    },

    // =========================================================================
    // SECTION II. PRONUNCIATION (QUESTIONS 3–4)
    // =========================================================================
    {
      id: 'se9_q3',
      unit: 4,
      category: 'Phát âm & Trọng âm',
      type: 'MCQ',
      instruction:
        'II. Find the word A, B, C, or D which has a different sound in the part underlined.',
      questionText: '3. Choose the word with a different underlined sound:',
      options: ['re[u]c[/u]eive', '[u]c[/u]ommunal', '[u]c[/u]ulture', 'stair[u]c[/u]ase'],
      correctAnswer: 're[u]c[/u]eive',
      explanation:
        'A. receive /rɪˈsiːv/ có chữ "c" đứng trước "e" nên phát âm là /s/; các từ B. communal /kəˈmjuːnl/, C. culture /ˈkʌltʃər/, D. staircase /ˈsteəkeɪs/ đều có chữ "c" phát âm là /k/ → Chọn A.',
    },
    {
      id: 'se9_q4',
      unit: 5,
      category: 'Phát âm & Trọng âm',
      type: 'MCQ',
      instruction:
        'II. Find the word A, B, C, or D which has a different sound in the part underlined.',
      questionText: '4. Choose the word with a different underlined sound:',
      options: ['bri[u]ng[/u]', 'si[u]ng[/u]', 'lo[u]ng[/u]evity', 'spri[u]ng[/u]'],
      correctAnswer: 'lo[u]ng[/u]evity',
      explanation:
        'C. longevity /lɒnˈdʒevəti/ có "ng" phát âm là /ndʒ/; các từ A. bring /brɪŋ/, B. sing /sɪŋ/, D. spring /sprɪŋ/ đều phát âm là /ŋ/ → Chọn C.',
    },

    // =========================================================================
    // SECTION III. MULTIPLE CHOICE (QUESTIONS 5–10)
    // =========================================================================
    {
      id: 'se9_q5',
      unit: 5,
      category: 'Từ vựng & Giao tiếp',
      type: 'MCQ',
      instruction: 'III. Choose the best answer A, B, C, or D to complete the sentences.',
      questionText:
        '5. Traditionally, the Vietnamese prepare _________ to worship their ancestors during Tet.',
      options: ['worshipping', 'pray', 'decoration', 'offerings'],
      correctAnswer: 'offerings',
      explanation:
        'Cụm từ Unit 5: "prepare offerings to worship ancestors" (chuẩn bị lễ vật để cúng tổ tiên). "offerings" (n): đồ cúng, lễ vật → Chọn D.',
    },
    {
      id: 'se9_q6',
      unit: 1,
      category: 'Từ vựng & Giao tiếp',
      type: 'MCQ',
      instruction: 'III. Choose the best answer A, B, C, or D to complete the sentences.',
      questionText: "6. My brother spends lots of time surfing the net, but I'm not _________ it.",
      options: ['about', 'to', 'into', 'in'],
      correctAnswer: 'into',
      explanation:
        'Cấu trúc Unit 1 diễn tả sở thích: "be into + N/V-ing" (rất thích, say mê việc gì). "I\'m not into it" = tôi không hứng thú với việc đó → Chọn C.',
    },
    {
      id: 'se9_q7',
      unit: 2,
      category: 'Ngữ pháp',
      type: 'MCQ',
      instruction: 'III. Choose the best answer A, B, C, or D to complete the sentences.',
      questionText: '7. After his accident last month, now he is driving _________.',
      options: ['more careful', 'careful', 'more carefully', 'carefullier'],
      correctAnswer: 'more carefully',
      explanation:
        'Bổ nghĩa cho động từ thường "driving" phải dùng trạng từ (adverb), ở đây so sánh hơn giữa bây giờ và trước vụ tai nạn → "more carefully" (cẩn thận hơn) → Chọn C.',
    },
    {
      id: 'se9_q8',
      unit: 3,
      category: 'Ngữ pháp',
      type: 'MCQ',
      instruction: 'III. Choose the best answer A, B, C, or D to complete the sentences.',
      questionText: '8. Tom worked harder than Mi; _________, he got worse results in the exam.',
      options: ['so', 'however', 'and', 'therefore'],
      correctAnswer: 'however',
      explanation:
        'Hai mệnh đề mang nghĩa tương phản (Tom học chăm hơn Mi, nhưng kết quả thi lại kém hơn) và đứng giữa dấu chấm phẩy ";" và dấu phẩy "," → dùng trạng từ liên kết "however" (tuy nhiên) → Chọn B.',
    },
    {
      id: 'se9_q9',
      unit: 6,
      category: 'Từ vựng & Giao tiếp',
      type: 'MCQ',
      instruction: 'III. Choose the best answer A, B, C, or D to complete the sentences.',
      questionText: '9. To _________ thinking, there are better services in the city.',
      options: ['my way of', 'the', 'opinion of', 'way'],
      correctAnswer: 'my way of',
      explanation:
        'Cụm từ diễn đạt quan điểm cá nhân chuẩn: "To my way of thinking," (= In my opinion: Theo cách nghĩ của tôi) → Chọn A.',
    },
    {
      id: 'se9_q10',
      unit: 5,
      category: 'Ngữ pháp',
      type: 'MCQ',
      instruction: 'III. Choose the best answer A, B, C, or D to complete the sentences.',
      questionText: '10. Many people visit flower villages to take _________ photos.',
      options: ['a', 'an', 'How', 'zero article'],
      correctAnswer: 'zero article',
      explanation:
        'Danh từ đếm được số nhiều "photos" nói chung (chụp ảnh) không dùng mạo từ a/an/the → chọn "zero article" (không dùng mạo từ). Cụm cố định: "take photos" → Chọn D.',
    },

    // =========================================================================
    // SECTION IV. WORD FORM (QUESTIONS 11–12)
    // =========================================================================
    {
      id: 'se9_q11',
      unit: 5,
      category: 'Từ vựng & Giao tiếp',
      type: 'FILL_BLANK',
      instruction: 'IV. Fill in each blank with the suitable form of the word given.',
      questionText:
        '11. People _________ bamboo poles with small bells and lanterns for New Year. (decoration)',
      correctAnswer: 'decorate',
      hint: 'Chủ ngữ số nhiều "People" cần một động từ chính ở thì hiện tại đơn từ gốc "decoration".',
      explanation:
        'Vị trí còn thiếu động từ chính chia ở thì Hiện tại đơn (diễn tả phong tục) theo chủ ngữ số nhiều "People". Danh từ "decoration" → động từ "decorate" (trang trí).',
    },
    {
      id: 'se9_q12',
      unit: 5,
      category: 'Từ vựng & Giao tiếp',
      type: 'FILL_BLANK',
      instruction: 'IV. Fill in each blank with the suitable form of the word given.',
      questionText: '12. The _________ of shishi-mai are excellent at acrobatics. (perform)',
      correctAnswer: 'performers',
      hint: 'Động từ to-be là "are" (số nhiều) → cần danh từ chỉ người biểu diễn ở dạng số nhiều.',
      explanation:
        'Sau "The" và trước động từ số nhiều "are" cần danh từ chỉ người ở dạng số nhiều. Động từ "perform" (biểu diễn) → "performers" (những người biểu diễn điệu múa sư tử shishi-mai).',
    },

    // =========================================================================
    // SECTION V. CLOZE WITH WORD BOX — THE KHMER (QUESTIONS 13–17)
    // =========================================================================
    {
      id: 'se9_q13',
      unit: 4,
      category: 'Đọc hiểu',
      type: 'FILL_BLANK',
      instruction:
        'V. Complete the passage with the words in the box: [ unique · fishing · before · their · learn ]',
      passageTitle: 'The Khmer People (Word box: unique · fishing · before · their · learn)',
      passageText: KHMER_CLOZE_PASSAGE,
      questionText:
        '13. They earn a living by farming, (13) _________ and producing handicraft products.',
      correctAnswer: 'fishing',
      hint: 'Cần một danh động từ (V-ing) song song với "farming" và "producing" trong bảng từ cho sẵn.',
      explanation:
        'Cấu trúc song song sau giới từ "by": farming, fishing, and producing... (họ kiếm sống bằng nghề trồng trọt, đánh bắt cá và làm đồ thủ công) → Điền "fishing".',
    },
    {
      id: 'se9_q14',
      unit: 4,
      category: 'Đọc hiểu',
      type: 'FILL_BLANK',
      instruction:
        'V. Complete the passage with the words in the box: [ unique · fishing · before · their · learn ]',
      passageTitle: 'The Khmer People (Word box: unique · fishing · before · their · learn)',
      passageText: KHMER_CLOZE_PASSAGE,
      questionText:
        '14. The Khmer live harmoniously with other ethnic groups in the Mekong Delta, while keeping their (14) _________ culture and lifestyle.',
      correctAnswer: 'unique',
      hint: 'Giữa tính từ sở hữu "their" và danh từ "culture and lifestyle" cần một tính từ.',
      explanation:
        'Trước danh từ "culture and lifestyle" cần một tính từ mô tả bản sắc riêng → "unique" (độc đáo) → "keeping their unique culture and lifestyle".',
    },
    {
      id: 'se9_q15',
      unit: 4,
      category: 'Đọc hiểu',
      type: 'FILL_BLANK',
      instruction:
        'V. Complete the passage with the words in the box: [ unique · fishing · before · their · learn ]',
      passageTitle: 'The Khmer People (Word box: unique · fishing · before · their · learn)',
      passageText: KHMER_CLOZE_PASSAGE,
      questionText:
        '15. The temples are not only places for the Khmer to practise (15) _________ religion.',
      correctAnswer: 'their',
      hint: 'Trước danh từ "religion" cần một tính từ sở hữu chỉ "của người Khmer".',
      explanation:
        'Trước danh từ "religion" (tôn giáo) cần tính từ sở hữu tương ứng với "the Khmer" → "their" (tôn giáo của họ).',
    },
    {
      id: 'se9_q16',
      unit: 4,
      category: 'Đọc hiểu',
      type: 'FILL_BLANK',
      instruction:
        'V. Complete the passage with the words in the box: [ unique · fishing · before · their · learn ]',
      passageTitle: 'The Khmer People (Word box: unique · fishing · before · their · learn)',
      passageText: KHMER_CLOZE_PASSAGE,
      questionText:
        '16. At the age of 12, Khmer boys come to live and study in a temple for several years (16) _________ they become adults.',
      correctAnswer: 'before',
      hint: 'Liên từ chỉ thời gian nối hai mệnh đề ("trước khi họ trưởng thành").',
      explanation:
        'Cần liên từ chỉ thời gian nối với mệnh đề "they become adults": các cậu bé Khmer vào chùa sống và học vài năm TRƯỚC KHI trưởng thành → Điền "before".',
    },
    {
      id: 'se9_q17',
      unit: 4,
      category: 'Đọc hiểu',
      type: 'FILL_BLANK',
      instruction:
        'V. Complete the passage with the words in the box: [ unique · fishing · before · their · learn ]',
      passageTitle: 'The Khmer People (Word box: unique · fishing · before · their · learn)',
      passageText: KHMER_CLOZE_PASSAGE,
      questionText: '17. They (17) _________ basic knowledge of their traditional culture.',
      correctAnswer: 'learn',
      hint: 'Động từ chính còn lại trong bảng từ cho sẵn mang nghĩa "học hỏi".',
      explanation:
        'Sau chủ ngữ "They" cần động từ nguyên mẫu chia hiện tại đơn → "learn" (học kiến thức cơ bản về văn hóa truyền thống của họ).',
    },

    // =========================================================================
    // SECTION VI. READING COMPREHENSION — OPEN Q&A (QUESTIONS 18–22)
    // =========================================================================
    {
      id: 'se9_q18',
      unit: 5,
      category: 'Đọc hiểu',
      type: 'FILL_BLANK',
      instruction: 'VI. Read the passage and answer the questions below.',
      passageTitle: 'Longevity Celebration in Binh An Village',
      passageText: BINH_AN_VILLAGE_PASSAGE,
      questionText: '18. When does Binh An Village hold a longevity celebration?',
      correctAnswer: 'On the fifth day of Tet.',
      acceptableAnswers: [
        'On the fifth day of Tet',
        'the fifth day of Tet',
        'On the 5th day of Tet.',
        'On the 5th day of Tet',
        'Binh An Village holds a longevity celebration on the fifth day of Tet.',
        'It holds a longevity celebration on the fifth day of Tet.',
      ],
      hint: 'Tìm mốc thời gian ngay câu đầu tiên của bài đọc.',
      explanation:
        'Thông tin ngay câu đầu tiên: "On the fifth day of Tet, Binh An Village holds a longevity celebration for elderly people over 70." → Trả lời: On the fifth day of Tet. (vào ngày mùng 5 Tết).',
    },
    {
      id: 'se9_q19',
      unit: 5,
      category: 'Đọc hiểu',
      type: 'FILL_BLANK',
      instruction: 'VI. Read the passage and answer the questions below.',
      passageTitle: 'Longevity Celebration in Binh An Village',
      passageText: BINH_AN_VILLAGE_PASSAGE,
      questionText: '19. What do the elderly wear, according to tradition?',
      correctAnswer: 'They wear traditional ao dai.',
      acceptableAnswers: [
        'Traditional ao dai.',
        'traditional ao dai',
        'The elderly wear traditional ao dai.',
        'According to tradition, the elderly wear traditional ao dai.',
        'According to tradition, they wear traditional ao dai.',
      ],
      hint: 'Tìm cụm "According to tradition" ở đoạn 2.',
      explanation:
        'Thông tin đoạn 2: "According to tradition, the elderly wear traditional ao dai." → Trả lời: They wear traditional ao dai. (hoặc viết ngắn: Traditional ao dai).',
    },
    {
      id: 'se9_q20',
      unit: 5,
      category: 'Đọc hiểu',
      type: 'FILL_BLANK',
      instruction: 'VI. Read the passage and answer the questions below.',
      passageTitle: 'Longevity Celebration in Binh An Village',
      passageText: BINH_AN_VILLAGE_PASSAGE,
      questionText: '20. Do family members take photographs with their elders?',
      correctAnswer: 'Yes, they do.',
      acceptableAnswers: ['Yes, they do', 'Yes.', 'Yes'],
      hint: 'Câu hỏi Yes/No — kiểm tra câu "each family takes photographs with their elders." ở đoạn 2.',
      explanation:
        'Thông tin đoạn 2: "Then, each family takes photographs with their elders." → Câu hỏi Yes/No với trợ động từ "Do" và chủ ngữ số nhiều "family members" → Trả lời: Yes, they do.',
    },
    {
      id: 'se9_q21',
      unit: 5,
      category: 'Đọc hiểu',
      type: 'FILL_BLANK',
      instruction: 'VI. Read the passage and answer the questions below.',
      passageTitle: 'Longevity Celebration in Binh An Village',
      passageText: BINH_AN_VILLAGE_PASSAGE,
      questionText: '21. Who cooks at the home party?',
      correctAnswer: 'The family members.',
      acceptableAnswers: [
        'The family members',
        'Family members.',
        'Family members',
        'The family members do.',
        'Family members do.',
        'The family members cook for their elders.',
        'The family members cook at the home party.',
        'Family members cook for their elders.',
      ],
      hint: 'Tìm từ khóa "cook" ở gần cuối đoạn 2.',
      explanation:
        'Thông tin đoạn 2: "At noon, families hold a home party for their elders. It is customary for the family members to cook for their elders." → Trả lời: The family members (cook for their elders).',
    },
    {
      id: 'se9_q22',
      unit: 5,
      category: 'Đọc hiểu',
      type: 'FILL_BLANK',
      instruction: 'VI. Read the passage and answer the questions below.',
      passageTitle: 'Longevity Celebration in Binh An Village',
      passageText: BINH_AN_VILLAGE_PASSAGE,
      questionText: '22. Why is the longevity celebration important to all villagers?',
      correctAnswer:
        'Because it is an opportunity for them to show their respect to the elders and a great time for family gatherings.',
      acceptableAnswers: [
        'It is an opportunity for them to show their respect to the elders and a great time for family gatherings.',
        'Because it is an opportunity for them to show their respect to the elders and a great time for family gatherings',
        'It is an opportunity for them to show their respect to the elders and a great time for family gatherings',
      ],
      hint: 'Xem câu cuối cùng của đoạn 3 để tìm lý do.',
      explanation:
        'Thông tin đoạn 3: "The longevity celebration is important to all villagers. It is an opportunity for them to show their respect to the elders and a great time for family gatherings." → Trả lời: Because it is an opportunity for them to show their respect to the elders and a great time for family gatherings.',
    },

    // =========================================================================
    // SECTION VII. SENTENCE TRANSFORMATION (QUESTIONS 23–26)
    // =========================================================================
    {
      id: 'se9_q23',
      unit: 6,
      category: 'Viết & Sắp xếp câu',
      type: 'FILL_BLANK',
      instruction:
        "VII. Rewrite each sentence so that the meaning stays the same. Use the word in brackets and you mustn't change it.",
      questionText: '23. We travelled to Hue on the train. (by)',
      correctAnswer: 'We travelled to Hue by train.',
      acceptableAnswers: ['We traveled to Hue by train.'],
      hint: 'Chuyển cụm phương tiện "on the train" sang "by + phương tiện" (không có "the").',
      explanation:
        'Cấu trúc phương tiện đi lại: "on the train" = "by train" (không có mạo từ giữa "by" và tên phương tiện) → We travelled to Hue by train.',
    },
    {
      id: 'se9_q24',
      unit: 3,
      category: 'Viết & Sắp xếp câu',
      type: 'FILL_BLANK',
      instruction:
        "VII. Rewrite each sentence so that the meaning stays the same. Use the word in brackets and you mustn't change it.",
      questionText:
        '24. Mai is the head of the music club, so she knows the members very well. (therefore)',
      correctAnswer:
        'Mai is the head of the music club; therefore, she knows the members very well.',
      acceptableAnswers: [
        'Mai is the head of the music club. Therefore, she knows the members very well.',
        'Mai is the head of the music club, therefore, she knows the members very well.',
        'Mai is the head of the music club; therefore she knows the members very well.',
      ],
      hint: 'Thay ", so" bằng "; therefore," để giữ nguyên quan hệ nguyên nhân – kết quả.',
      explanation:
        'Liên từ "so" (vì vậy) tương đương trạng từ liên kết "therefore" (do đó). Lưu ý dấu câu chuẩn: "; therefore," → Mai is the head of the music club; therefore, she knows the members very well.',
    },
    {
      id: 'se9_q25',
      unit: 4,
      category: 'Viết & Sắp xếp câu',
      type: 'FILL_BLANK',
      instruction:
        "VII. Rewrite each sentence so that the meaning stays the same. Use the word in brackets and you mustn't change it.",
      questionText: '25. A lot of people in remote areas travel on foot. (Many)',
      correctAnswer: 'Many people in remote areas travel on foot.',
      hint: 'Thay lượng từ "A lot of" trước danh từ đếm được số nhiều "people" bằng "Many".',
      explanation:
        '"A lot of + danh từ đếm được số nhiều" = "Many + danh từ đếm được số nhiều" → Many people in remote areas travel on foot.',
    },
    {
      id: 'se9_q26',
      unit: 2,
      category: 'Viết & Sắp xếp câu',
      type: 'FILL_BLANK',
      instruction:
        "VII. Rewrite each sentence so that the meaning stays the same. Use the word in brackets and you mustn't change it.",
      questionText: "26. Mai doesn't dance as beautifully as Hoa. (more)",
      correctAnswer: 'Hoa dances more beautifully than Mai.',
      acceptableAnswers: ['Hoa dances more beautifully than Mai does.'],
      hint: 'Đảo "Hoa" lên làm chủ ngữ và dùng so sánh hơn với trạng từ dài "more beautifully than".',
      explanation:
        'Mai không múa đẹp bằng Hoa = Hoa múa đẹp hơn Mai. So sánh hơn của trạng từ dài "beautifully" là "more beautifully" → Hoa dances more beautifully than Mai.',
    },

    // =========================================================================
    // SECTION VIII. CHANGE INTO QUESTIONS (QUESTIONS 27–30)
    // =========================================================================
    {
      id: 'se9_q27',
      unit: 4,
      category: 'Viết & Sắp xếp câu',
      type: 'FILL_BLANK',
      instruction: 'VIII. Change the sentences into questions, using the given word(s).',
      questionText:
        '27. Women play an important role in a Jrai family.\n=> Do _____________________________________?',
      correctAnswer: 'Do women play an important role in a Jrai family?',
      acceptableAnswers: [
        'women play an important role in a Jrai family',
        'women play an important role in a Jrai family?',
      ],
      hint: 'Câu hỏi Yes/No thì hiện tại đơn: Do + S + V-nguyên mẫu...?',
      explanation:
        'Đổi câu khẳng định thì Hiện tại đơn sang câu hỏi Yes/No với trợ động từ "Do": Do + women + play an important role in a Jrai family?',
    },
    {
      id: 'se9_q28',
      unit: 5,
      category: 'Viết & Sắp xếp câu',
      type: 'FILL_BLANK',
      instruction: 'VIII. Change the sentences into questions, using the given word(s).',
      questionText:
        '28. I attended the Ban Flower Festival in Dien Bien last year.\n=> Did ____________________________________?',
      correctAnswer: 'Did you attend the Ban Flower Festival in Dien Bien last year?',
      acceptableAnswers: [
        'you attend the Ban Flower Festival in Dien Bien last year',
        'you attend the Ban Flower Festival in Dien Bien last year?',
        'Did I attend the Ban Flower Festival in Dien Bien last year?',
        'I attend the Ban Flower Festival in Dien Bien last year',
        'I attend the Ban Flower Festival in Dien Bien last year?',
      ],
      hint: 'Chuyển "I" → "you" và đưa động từ "attended" về nguyên mẫu "attend" sau "Did".',
      explanation:
        'Câu hỏi Yes/No thì Quá khứ đơn: Did + S + V-nguyên mẫu...? Đổi đại từ "I" thành "you" và "attended" về nguyên mẫu "attend" → Did you attend the Ban Flower Festival in Dien Bien last year?',
    },
    {
      id: 'se9_q29',
      unit: 4,
      category: 'Viết & Sắp xếp câu',
      type: 'FILL_BLANK',
      instruction: 'VIII. Change the sentences into questions, using the given word(s).',
      questionText:
        '29. There are about 74,000 Katu people in Viet Nam.\n=> How many _______________________________?',
      correctAnswer: 'How many Katu people are there in Viet Nam?',
      acceptableAnswers: [
        'Katu people are there in Viet Nam',
        'Katu people are there in Viet Nam?',
        'How many Katu people are there in Vietnam?',
        'Katu people are there in Vietnam',
        'Katu people are there in Vietnam?',
      ],
      hint: 'Cấu trúc hỏi số lượng: How many + N (số nhiều) + are there + địa điểm?',
      explanation:
        'Đặt câu hỏi cho số lượng "about 74,000": How many + danh từ đếm được số nhiều (Katu people) + are there + in Viet Nam? → How many Katu people are there in Viet Nam?',
    },
    {
      id: 'se9_q30',
      unit: 4,
      category: 'Viết & Sắp xếp câu',
      type: 'FILL_BLANK',
      instruction: 'VIII. Change the sentences into questions, using the given word(s).',
      questionText:
        '30. We can find the most beautiful terraced fields in Mu Cang Chai.\n=> Where __________________________________?',
      correctAnswer: 'Where can we find the most beautiful terraced fields?',
      acceptableAnswers: [
        'can we find the most beautiful terraced fields',
        'can we find the most beautiful terraced fields?',
        'Where can you find the most beautiful terraced fields?',
        'can you find the most beautiful terraced fields',
        'can you find the most beautiful terraced fields?',
      ],
      hint: 'Hỏi nơi chốn (bỏ "in Mu Cang Chai") và đảo động từ khuyết thiếu "can" lên trước chủ ngữ.',
      explanation:
        'Đặt câu hỏi cho địa điểm "in Mu Cang Chai": Where + can + we + find the most beautiful terraced fields?',
    },

    // =========================================================================
    // SECTION IX. REARRANGE WORDS / PHRASES (QUESTIONS 31–32)
    // =========================================================================
    {
      id: 'se9_q31',
      unit: 5,
      category: 'Viết & Sắp xếp câu',
      type: 'REARRANGE',
      instruction: 'IX. Rearrange the given words / phrases to make meaningful sentences.',
      questionText: '31. you / Perhaps / start / the / eating / host / should / wait for / to / .',
      segments: ['you', 'Perhaps', 'start', 'the', 'eating.', 'host', 'should', 'wait for', 'to'],
      correctAnswer: 'Perhaps you should wait for the host to start eating.',
      hint: 'Trạng từ "Perhaps" đầu câu + "you should wait for + ai + to V".',
      explanation:
        'Cấu trúc lời khuyên phép lịch sự trên bàn ăn (Unit 5): Perhaps + S + should + wait for + O + to start + V-ing → Perhaps you should wait for the host to start eating. (Có lẽ bạn nên đợi chủ nhà bắt đầu ăn trước.)',
    },
    {
      id: 'se9_q32',
      unit: 6,
      category: 'Viết & Sắp xếp câu',
      type: 'REARRANGE',
      instruction: 'IX. Rearrange the given words / phrases to make meaningful sentences.',
      questionText: '32. is / to teach / for / children / parents / It / a good idea / to cook / .',
      segments: ['is', 'to teach', 'for', 'children', 'parents', 'It', 'a good idea', 'to cook.'],
      correctAnswer: 'It is a good idea for parents to teach children to cook.',
      hint: 'Cấu trúc chủ ngữ giả: It is a good idea + for + ai + to V + ai + to V.',
      explanation:
        'Cấu trúc chuẩn: "It is a good idea for + O1 (parents) + to teach + O2 (children) + to cook." (Bố mẹ dạy con cái nấu ăn là một ý kiến hay.)',
    },
  ],
};
