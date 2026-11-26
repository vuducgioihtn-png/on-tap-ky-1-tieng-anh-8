import { ExamPaper } from '../types';
import { ExamSectionRange } from './standaloneExam1Data';

export const STANDALONE_EXAM_10_PDF_HREF =
  '/assets/aistudio/B__2____thi_cu_i_k__1_Ti_ng_Anh_8_n_m_2024-2025_c____p__n_-____2_-_Tr_c_nghi_m___2048.vn_e1a1c21c.pdf';

const FARMER_PARENTS_CLOZE_PASSAGE = `My parents are farmers. They work very (1) ______ on the paddy fields. They usually get up very early in the morning. After (2) _______ breakfast, they feed the buffaloes, pigs, chickens, ducks and they collect the eggs. From about eight, they work on the fields. They (3) ________ rice but their main crop is vegetables. From eleven thirty (4) _________ one thirty, they rest and have lunch. They continue to work until five in the afternoon, then they come back home.

My mother feeds the animals again while my father cleans the buffalo shed and the chicken coop. They usually finish their work at about six thirty. Twice a week, my mother takes the vegetables (5) __________ eggs to the town market to sell them then she often buys the things we need for our daily life. She also buys me a small present each time.`;

const WATCHING_TV_PASSAGE = `Most people watch TV in their leisure time. A television is considered essential in every household. It can be the source of entertainment for all members in the family. There are always programmes suitable for different ages, genders and interests,.... Watching TV is a great way to spend time and bond with your family.

Besides the entertainment value, TV shows can also be educational with cooking programmes, documentaries,.... TV is also a way to expand your mind and see places you couldn't in real life. However, spending too much time in front of the TV makes you a couch potato, lazy person who watches TV a lot. It can negatively affect your physical health because you are less likely to exercise. Your creativity and imagination can also be limited because of television.`;

export const STANDALONE_EXAM_10_SECTIONS: ExamSectionRange[] = [
  { id: 'e10_s1', label: 'Section I', title: 'Đọc điền từ · Cuộc sống nông dân (Câu 1–5)', startIdx: 0, endIdx: 4 },
  { id: 'e10_s2', label: 'Section II', title: 'Ngữ âm · Phát âm đuôi -ed (Câu 6)', startIdx: 5, endIdx: 5 },
  { id: 'e10_s3', label: 'Section III', title: 'Ngữ âm · Trọng âm khác (Câu 7)', startIdx: 6, endIdx: 6 },
  { id: 'e10_s4', label: 'Section IV', title: 'Đọc hiểu · Watching TV (Câu 8–12)', startIdx: 7, endIdx: 11 },
  { id: 'e10_s5', label: 'Section V', title: 'Trắc nghiệm Từ vựng & Ngữ pháp (Câu 13–20)', startIdx: 12, endIdx: 19 },
  { id: 'e10_s6', label: 'Section VI', title: 'Chia động từ trong ngoặc (Câu 21–24)', startIdx: 20, endIdx: 23 },
  { id: 'e10_s7', label: 'Section VII', title: 'Sắp xếp từ thành câu hoàn chỉnh (Câu 25–28)', startIdx: 24, endIdx: 27 },
  { id: 'e10_s8', label: 'Section VIII', title: 'Viết lại câu bắt đầu bằng từ gợi ý (Câu 29–32)', startIdx: 28, endIdx: 31 },
];

export const STANDALONE_EXAM_10: ExamPaper = {
  id: 'standalone_exam_2024_2025_de2',
  code: 'Đề 2024–2025 · Đề 2',
  title: 'Bộ 2 đề thi Cuối kì 1 Tiếng Anh 8 năm 2024–2025 — Đề 2',
  sourceLabel: 'Nguồn: 2048.vn · Bản thi tương tác tạo mới độc lập (32 câu · 6 trang PDF)',
  year: '2024–2025',
  durationMinutes: 45,
  difficulty: 'Chuẩn đề thi',
  description:
    'Trọn vẹn 32 câu hỏi theo đúng 8 mục (Section I – VIII) của Bộ đề 2024–2025 Đề 2: Đọc điền từ về gia đình nông dân, Phát âm -ed, Trọng âm, Đọc hiểu về Watching TV, 8 câu Trắc nghiệm Từ vựng & Ngữ pháp, Chia động từ, Sắp xếp từ và Viết lại câu đồng nghĩa.',
  questions: [
    // =========================================================================
    // SECTION I. READING CLOZE — FARMER PARENTS (QUESTIONS 1–5)
    // =========================================================================
    {
      id: 'se10_q1',
      unit: 2,
      category: 'Đọc hiểu',
      type: 'MCQ',
      instruction: 'I. Read the passage and decide which answer (A, B, C, or D) best fits each space.',
      passageTitle: 'Life on the Farm',
      passageText: FARMER_PARENTS_CLOZE_PASSAGE,
      questionText: '1. They work very (1) ______ on the paddy fields.',
      options: ['harder', 'hardly', 'hard', 'hardest'],
      correctAnswer: 'hard',
      explanation:
        'Sau trạng từ chỉ mức độ "very" dùng trạng từ nguyên thể: "work very hard" (làm việc rất chăm chỉ). Lưu ý bẫy: "hardly" mang nghĩa "hầu như không" → Chọn C.',
    },
    {
      id: 'se10_q2',
      unit: 2,
      category: 'Đọc hiểu',
      type: 'MCQ',
      instruction: 'I. Read the passage and decide which answer (A, B, C, or D) best fits each space.',
      passageTitle: 'Life on the Farm',
      passageText: FARMER_PARENTS_CLOZE_PASSAGE,
      questionText:
        '2. After (2) _______ breakfast, they feed the buffaloes, pigs, chickens, ducks and they collect the eggs.',
      options: ['to have', 'having', 'have', 'had'],
      correctAnswer: 'having',
      explanation:
        'Sau giới từ "After" (khi không có chủ ngữ mới) động từ chia ở dạng danh động từ V-ing → "After having breakfast" (Sau khi ăn sáng) → Chọn B.',
    },
    {
      id: 'se10_q3',
      unit: 2,
      category: 'Đọc hiểu',
      type: 'MCQ',
      instruction: 'I. Read the passage and decide which answer (A, B, C, or D) best fits each space.',
      passageTitle: 'Life on the Farm',
      passageText: FARMER_PARENTS_CLOZE_PASSAGE,
      questionText: '3. They (3) ________ rice but their main crop is vegetables.',
      options: ['cut', 'water', 'grow', 'plant'],
      correctAnswer: 'grow',
      explanation:
        'Cụm động từ chỉ việc trồng trọt, canh tác cây lương thực làm vụ mùa: "grow rice" (trồng lúa). "plant" thường dùng cho hành động gieo/cắm cây giống xuống đất → Chọn C.',
    },
    {
      id: 'se10_q4',
      unit: 2,
      category: 'Đọc hiểu',
      type: 'MCQ',
      instruction: 'I. Read the passage and decide which answer (A, B, C, or D) best fits each space.',
      passageTitle: 'Life on the Farm',
      passageText: FARMER_PARENTS_CLOZE_PASSAGE,
      questionText: '4. From eleven thirty (4) _________ one thirty, they rest and have lunch.',
      options: ['at', 'in', 'from', 'to'],
      correctAnswer: 'to',
      explanation:
        'Cấu trúc khoảng thời gian cố định: "From [giờ bắt đầu] to [giờ kết thúc]" → From eleven thirty to one thirty (Từ 11 giờ 30 đến 1 giờ 30) → Chọn D.',
    },
    {
      id: 'se10_q5',
      unit: 2,
      category: 'Đọc hiểu',
      type: 'MCQ',
      instruction: 'I. Read the passage and decide which answer (A, B, C, or D) best fits each space.',
      passageTitle: 'Life on the Farm',
      passageText: FARMER_PARENTS_CLOZE_PASSAGE,
      questionText:
        '5. Twice a week, my mother takes the vegetables (5) __________ eggs to the town market to sell them then she often buys the things we need for our daily life.',
      options: ['and', 'so', 'therefore', 'but'],
      correctAnswer: 'and',
      explanation:
        'Nối hai danh từ đồng đẳng "the vegetables" và "eggs" → dùng liên từ "and" (rau củ và trứng) → Chọn A.',
    },

    // =========================================================================
    // SECTION II. PRONUNCIATION (QUESTION 6)
    // =========================================================================
    {
      id: 'se10_q6',
      unit: 5,
      category: 'Phát âm & Trọng âm',
      type: 'MCQ',
      instruction:
        'II. Circle the word (A, B, C, or D) whose underlined part is pronounced differently from that of the others.',
      questionText: '6. Choose the word with a different underlined -ed sound:',
      options: ['need[u]ed[/u]', 'book[u]ed[/u]', 'watch[u]ed[/u]', 'miss[u]ed[/u]'],
      correctAnswer: 'need[u]ed[/u]',
      explanation:
        'Quy tắc phát âm đuôi -ed: tận cùng là /t/, /d/ → đọc /ɪd/ (A. needed /ˈniːdɪd/). Các từ B. booked /bʊkt/, C. watched /wɒtʃt/, D. missed /mɪst/ tận cùng là âm vô thanh (/k/, /tʃ/, /s/) nên đọc là /t/ → Chọn A.',
    },

    // =========================================================================
    // SECTION III. WORD STRESS (QUESTION 7)
    // =========================================================================
    {
      id: 'se10_q7',
      unit: 3,
      category: 'Phát âm & Trọng âm',
      type: 'MCQ',
      instruction:
        'III. Circle the word (A, B, C, or D) whose stressed pattern is different from that of the others.',
      questionText: '7. Choose the word with a different primary stress position:',
      options: ['concluding', 'supporting', 'descriptive', 'recipe'],
      correctAnswer: 'recipe',
      explanation:
        'D. recipe /ˈres.ə.pi/ nhấn trọng âm âm tiết thứ 1; các từ A. concluding /kənˈkluː.dɪŋ/, B. supporting /səˈpɔː.tɪŋ/, C. descriptive /dɪˈskrɪp.tɪv/ đều nhấn âm tiết thứ 2 → Chọn D.',
    },

    // =========================================================================
    // SECTION IV. READING COMPREHENSION — WATCHING TV (QUESTIONS 8–12)
    // =========================================================================
    {
      id: 'se10_q8',
      unit: 1,
      category: 'Đọc hiểu',
      type: 'MCQ',
      instruction: 'IV. Read the text and circle the correct answer (A, B, C, or D) for each question.',
      passageTitle: 'Television in Our Leisure Time',
      passageText: WATCHING_TV_PASSAGE,
      questionText: '8. When do most people watch TV?',
      options: ['At night', 'At noon', 'In the evening', 'In their leisure time'],
      correctAnswer: 'In their leisure time',
      explanation:
        'Thông tin ngay câu đầu tiên: "Most people watch TV in their leisure time." (Hầu hết mọi người xem TV trong thời gian rảnh rỗi) → Chọn D.',
    },
    {
      id: 'se10_q9',
      unit: 1,
      category: 'Đọc hiểu',
      type: 'MCQ',
      instruction: 'IV. Read the text and circle the correct answer (A, B, C, or D) for each question.',
      passageTitle: 'Television in Our Leisure Time',
      passageText: WATCHING_TV_PASSAGE,
      questionText: '9. What proves that television serves all members in the family?',
      options: [
        'TV programmes are designed for different genders.',
        'TV programmes are designed for all ages.',
        'TV programmes are designed for different ages, genders and interests.',
        'TV programmes are designed for various interests.',
      ],
      correctAnswer: 'TV programmes are designed for different ages, genders and interests.',
      explanation:
        'Thông tin đoạn 1: "There are always programmes suitable for different ages, genders and interests,...." → Chọn C.',
    },
    {
      id: 'se10_q10',
      unit: 1,
      category: 'Đọc hiểu',
      type: 'MCQ',
      instruction: 'IV. Read the text and circle the correct answer (A, B, C, or D) for each question.',
      passageTitle: 'Television in Our Leisure Time',
      passageText: WATCHING_TV_PASSAGE,
      questionText: '10. What is a great way to spend time and bond with your family?',
      options: ['Expanding our mind', 'Listening to music', 'Watching TV', 'Cooking'],
      correctAnswer: 'Watching TV',
      explanation:
        'Thông tin đoạn 1: "Watching TV is a great way to spend time and bond with your family." → Chọn C.',
    },
    {
      id: 'se10_q11',
      unit: 1,
      category: 'Đọc hiểu',
      type: 'MCQ',
      instruction: 'IV. Read the text and circle the correct answer (A, B, C, or D) for each question.',
      passageTitle: 'Television in Our Leisure Time',
      passageText: WATCHING_TV_PASSAGE,
      questionText: '11. How will you become if you watch TV too much?',
      options: ['A lazy person', 'A sporty person', 'A hard-working person', 'An active person'],
      correctAnswer: 'A lazy person',
      explanation:
        'Thông tin đoạn 2: "spending too much time in front of the TV makes you a couch potato, lazy person who watches TV a lot." → Chọn A.',
    },
    {
      id: 'se10_q12',
      unit: 1,
      category: 'Đọc hiểu',
      type: 'MCQ',
      instruction: 'IV. Read the text and circle the correct answer (A, B, C, or D) for each question.',
      passageTitle: 'Television in Our Leisure Time',
      passageText: WATCHING_TV_PASSAGE,
      questionText: '12. According to the writer, what can TV limit your abilities to?',
      options: [
        'Our future',
        'Our creativity and imagination',
        'Our life',
        'Our thinking',
      ],
      correctAnswer: 'Our creativity and imagination',
      explanation:
        'Thông tin câu cuối bài: "Your creativity and imagination can also be limited because of television." (Sự sáng tạo và trí tưởng tượng của bạn có thể bị hạn chế do TV) → Chọn B.',
    },

    // =========================================================================
    // SECTION V. MULTIPLE CHOICE — VOCABULARY & GRAMMAR (QUESTIONS 13–20)
    // =========================================================================
    {
      id: 'se10_q13',
      unit: 1,
      category: 'Ngữ pháp',
      type: 'MCQ',
      instruction:
        'V. Circle the word or phrase (A, B, C, or D) that best completes each of the following sentences.',
      questionText: '13. People in the countryside prefer ______ the rice they grow in their fields.',
      options: ['ate', 'to eat', 'eats', 'eat'],
      correctAnswer: 'to eat',
      explanation:
        'Cấu trúc Unit 1: "prefer + to V / V-ing" (thích làm gì hơn). Trong 4 đáp án chỉ có B. "to eat" đúng dạng → Chọn B.',
    },
    {
      id: 'se10_q14',
      unit: 1,
      category: 'Từ vựng & Giao tiếp',
      type: 'MCQ',
      instruction:
        'V. Circle the word or phrase (A, B, C, or D) that best completes each of the following sentences.',
      questionText:
        '14. Nam is _______ about sports, he can play basketball, table tennis and golf.',
      options: ['interested', 'keen', 'fond', 'crazy'],
      correctAnswer: 'crazy',
      explanation:
        'Giới từ phía sau là "about" → cụm tính từ "be crazy about + N/V-ing" (rất mê, cuồng nhiệt về cái gì). Lưu ý: interested IN, keen ON, fond OF → Chọn D.',
    },
    {
      id: 'se10_q15',
      unit: 1,
      category: 'Từ vựng & Giao tiếp',
      type: 'MCQ',
      instruction:
        'V. Circle the word or phrase (A, B, C, or D) that best completes each of the following sentences.',
      questionText: '15. I ______ rope because it is a fun and challenging way to get exercise.',
      options: ['love playing', 'prefer to step', 'like to jump', 'enjoy taking'],
      correctAnswer: 'like to jump',
      explanation:
        'Cụm động từ tiếng Anh chuẩn cho môn nhảy dây là "jump rope" (hoặc skip rope) + cấu trúc "like to V" → "I like to jump rope" → Chọn C.',
    },
    {
      id: 'se10_q16',
      unit: 1,
      category: 'Từ vựng & Giao tiếp',
      type: 'MCQ',
      instruction:
        'V. Circle the word or phrase (A, B, C, or D) that best completes each of the following sentences.',
      questionText:
        '16. _____ is a popular form of transportation in my town, and parking is usually free.',
      options: ['Climbing', 'Cycling', 'Running', 'Walking'],
      correctAnswer: 'Cycling',
      explanation:
        'Ngữ cảnh có "form of transportation" (phương tiện di chuyển) và "parking is usually free" (gửi/đỗ xe thường miễn phí) → chỉ có "Cycling" (đi xe đạp) phù hợp → Chọn B.',
    },
    {
      id: 'se10_q17',
      unit: 2,
      category: 'Từ vựng & Giao tiếp',
      type: 'MCQ',
      instruction:
        'V. Circle the word or phrase (A, B, C, or D) that best completes each of the following sentences.',
      questionText: '17. My grandfather often _____ holes in his garden to plant trees.',
      options: ['collects', 'ploughs', 'picks', 'digs'],
      correctAnswer: 'digs',
      explanation:
        'Cụm động từ: "dig holes" (đào hố để trồng cây). Các đáp án khác: collects (thu gom), ploughs (cày ruộng), picks (hái) → Chọn D.',
    },
    {
      id: 'se10_q18',
      unit: 4,
      category: 'Ngữ pháp',
      type: 'MCQ',
      instruction:
        'V. Circle the word or phrase (A, B, C, or D) that best completes each of the following sentences.',
      questionText: '18. _____ is the studio of Viet Nam Television? — In Ha Noi.',
      options: ['Who', 'What', 'Where', 'When'],
      correctAnswer: 'Where',
      explanation:
        'Câu trả lời chỉ địa điểm "In Ha Noi" (Ở Hà Nội) → dùng từ để hỏi nơi chốn "Where" → Chọn C.',
    },
    {
      id: 'se10_q19',
      unit: 1,
      category: 'Ngữ pháp',
      type: 'MCQ',
      instruction:
        'V. Circle the word or phrase (A, B, C, or D) that best completes each of the following sentences.',
      questionText: '19. Henry usually plays badminton _______ Sundays.',
      options: ['in', 'into', 'on', 'at'],
      correctAnswer: 'on',
      explanation:
        'Trước các thứ trong tuần ("Sundays") luôn dùng giới từ "on" → "on Sundays" (vào các ngày Chủ nhật) → Chọn C.',
    },
    {
      id: 'se10_q20',
      unit: 4,
      category: 'Ngữ pháp',
      type: 'MCQ',
      instruction:
        'V. Circle the word or phrase (A, B, C, or D) that best completes each of the following sentences.',
      questionText: "20. She isn't very popular. She has _____ friends.",
      options: ['few', 'much', 'little', 'many'],
      correctAnswer: 'few',
      explanation:
        'Danh từ "friends" là danh từ đếm được số nhiều (loại much, little). Câu trước nói cô ấy không nổi tiếng/được yêu thích lắm → có rất ít bạn → chọn "few" → Chọn A.',
    },

    // =========================================================================
    // SECTION VI. VERB TENSES & FORMS (QUESTIONS 21–24)
    // =========================================================================
    {
      id: 'se10_q21',
      unit: 1,
      category: 'Ngữ pháp',
      type: 'FILL_BLANK',
      instruction: 'VI. Write the correct tense or form of the verbs in brackets.',
      questionText:
        '21. What ............... your mother often (do) ............... in her free time? (Nhập 2 chỗ trống cách nhau bằng dấu /)',
      correctAnswer: 'does / do',
      acceptableAnswers: [
        'does - do',
        'does, do',
        'does do',
        'What does your mother often do in her free time?',
      ],
      hint: 'Có trạng từ "often" (Hiện tại đơn) và chủ ngữ số ít "your mother" → mượn trợ động từ "does", động từ chính giữ nguyên mẫu "do".',
      explanation:
        'Dấu hiệu "often" → thì Hiện tại đơn. Chủ ngữ số ít "your mother" nên câu hỏi dùng trợ động từ "does" và động từ chính nguyên mẫu "do" → What does your mother often do in her free time?',
    },
    {
      id: 'se10_q22',
      unit: 6,
      category: 'Ngữ pháp',
      type: 'FILL_BLANK',
      instruction: 'VI. Write the correct tense or form of the verbs in brackets.',
      questionText: '22. Peter and Mary (come) .............. to Viet Nam next Tet holidays.',
      correctAnswer: 'will come',
      acceptableAnswers: ['are going to come', 'are coming'],
      hint: 'Có mốc thời gian tương lai "next Tet holidays" → chia thì Tương lai đơn (will + V).',
      explanation:
        'Dấu hiệu tương lai "next Tet holidays" (kỳ nghỉ Tết tới) → chia thì Tương lai đơn: "will come" (hoặc tương lai gần "are going to come").',
    },
    {
      id: 'se10_q23',
      unit: 5,
      category: 'Ngữ pháp',
      type: 'FILL_BLANK',
      instruction: 'VI. Write the correct tense or form of the verbs in brackets.',
      questionText: "23. Last year, our class (visit) .............. Uncle Ho's Mausoleum in Ha Noi.",
      correctAnswer: 'visited',
      hint: 'Có dấu hiệu quá khứ "Last year" → thêm -ed vào động từ có quy tắc "visit".',
      explanation:
        'Dấu hiệu "Last year" (năm ngoái) → chia thì Quá khứ đơn: "visit" là động từ có quy tắc → "visited".',
    },
    {
      id: 'se10_q24',
      unit: 1,
      category: 'Ngữ pháp',
      type: 'FILL_BLANK',
      instruction: 'VI. Write the correct tense or form of the verbs in brackets.',
      questionText:
        '24. He enjoys (play) .............. computer games with his friends in their leisure time.',
      correctAnswer: 'playing',
      hint: 'Sau động từ "enjoy" luôn dùng dạng V-ing.',
      explanation:
        'Cấu trúc Unit 1: "enjoy + V-ing" (thích làm gì) → "enjoys playing".',
    },

    // =========================================================================
    // SECTION VII. REARRANGE WORDS / PHRASES (QUESTIONS 25–28)
    // =========================================================================
    {
      id: 'se10_q25',
      unit: 1,
      category: 'Viết & Sắp xếp câu',
      type: 'REARRANGE',
      instruction:
        'VII. Rearrange the words / phrases in the correct order to make meaningful sentences.',
      questionText: '25. in the evening. / going jogging / enjoys / My friends',
      segments: ['in the evening.', 'going jogging', 'enjoys', 'My friends'],
      correctAnswer: 'My friends enjoys going jogging in the evening.',
      hint: 'Trật tự: Chủ ngữ + enjoys + V-ing + trạng ngữ chỉ thời gian.',
      explanation:
        'Trật tự câu chuẩn: S + enjoys + going jogging + in the evening → My friends enjoys going jogging in the evening. (Lưu ý nhỏ: đề in gốc dùng "My friends" đi với "enjoys", về ngữ pháp chuẩn chủ ngữ số ít sẽ là "My friend enjoys...").',
    },
    {
      id: 'se10_q26',
      unit: 2,
      category: 'Viết & Sắp xếp câu',
      type: 'REARRANGE',
      instruction:
        'VII. Rearrange the words / phrases in the correct order to make meaningful sentences.',
      questionText: "26. my uncle's house / I / in a small village. / stayed at",
      segments: ["my uncle's house", 'I', 'in a small village.', 'stayed at'],
      correctAnswer: "I stayed at my uncle's house in a small village.",
      hint: 'Chủ ngữ "I" + động từ "stayed at" + địa điểm cụ thể + địa điểm rộng hơn.',
      explanation:
        'Trật tự câu: S (I) + V (stayed at) + nơi ở cụ thể (my uncle\'s house) + cụm nơi chốn rộng hơn (in a small village.) → I stayed at my uncle\'s house in a small village.',
    },
    {
      id: 'se10_q27',
      unit: 1,
      category: 'Viết & Sắp xếp câu',
      type: 'REARRANGE',
      instruction:
        'VII. Rearrange the words / phrases in the correct order to make meaningful sentences.',
      questionText: "27. with / I'll / my sister. / spend time / doing arts and crafts",
      segments: ['with', "I'll", 'my sister.', 'spend time', 'doing arts and crafts'],
      correctAnswer: "I'll spend time doing arts and crafts with my sister.",
      hint: 'Cấu trúc: spend time + V-ing + with someone.',
      explanation:
        'Cấu trúc Unit 1: "spend time + V-ing" (dành thời gian làm gì) → I\'ll spend time doing arts and crafts with my sister.',
    },
    {
      id: 'se10_q28',
      unit: 1,
      category: 'Viết & Sắp xếp câu',
      type: 'REARRANGE',
      instruction:
        'VII. Rearrange the words / phrases in the correct order to make meaningful sentences.',
      questionText: '28. I think / and / taking pictures is / I love it. / lots of fun,',
      segments: ['I think', 'and', 'taking pictures is', 'I love it.', 'lots of fun,'],
      correctAnswer: 'I think taking pictures is lots of fun, and I love it.',
      hint: 'Vế 1: "I think taking pictures is lots of fun," + "and" + vế 2 "I love it."',
      explanation:
        'Cấu trúc câu ghép với "and": I think taking pictures is lots of fun, and I love it. (Tôi nghĩ chụp ảnh rất thú vị và tôi thích nó.)',
    },

    // =========================================================================
    // SECTION VIII. SENTENCE COMPLETION / REWRITE (QUESTIONS 29–32)
    // =========================================================================
    {
      id: 'se10_q29',
      unit: 1,
      category: 'Viết & Sắp xếp câu',
      type: 'FILL_BLANK',
      instruction: 'VIII. Complete the sentences beginning with the word(s) given.',
      questionText:
        '29. She loves to cook in her free time.\n=> She likes _____________________________________.',
      correctAnswer: 'She likes cooking in her free time.',
      acceptableAnswers: [
        'She likes to cook in her free time.',
        'cooking in her free time',
        'cooking in her free time.',
        'to cook in her free time',
        'to cook in her free time.',
      ],
      hint: 'Sau "like" dùng V-ing ("cooking") hoặc "to V" ("to cook") và giữ nguyên phần còn lại.',
      explanation:
        'Động từ "love" và "like" đều đi với V-ing hoặc to V → She likes cooking in her free time. (hoặc She likes to cook in her free time.)',
    },
    {
      id: 'se10_q30',
      unit: 1,
      category: 'Viết & Sắp xếp câu',
      type: 'FILL_BLANK',
      instruction: 'VIII. Complete the sentences beginning with the word(s) given.',
      questionText:
        '30. Nam hates making noise in the classroom.\n=> Nam does _____________________________________.',
      correctAnswer: 'Nam does not like making noise in the classroom.',
      acceptableAnswers: [
        "Nam doesn't like making noise in the classroom.",
        'not like making noise in the classroom',
        'not like making noise in the classroom.',
        'Nam does not enjoy making noise in the classroom.',
        'not enjoy making noise in the classroom',
        'not enjoy making noise in the classroom.',
        'Nam does not love making noise in the classroom.',
        'not love making noise in the classroom',
        'not love making noise in the classroom.',
      ],
      hint: 'Thay "hates" bằng phủ định "does not like / enjoy" + giữ nguyên V-ing phía sau.',
      explanation:
        '"hate + V-ing" (ghét làm gì) = "does not like / enjoy + V-ing" (không thích làm gì) → Nam does not like making noise in the classroom.',
    },
    {
      id: 'se10_q31',
      unit: 6,
      category: 'Viết & Sắp xếp câu',
      type: 'FILL_BLANK',
      instruction: 'VIII. Complete the sentences beginning with the word(s) given.',
      questionText:
        "31. If you don't study hard, you will fail the final exam.\n=> Unless _______________________________________.",
      correctAnswer: 'Unless you study hard, you will fail the final exam.',
      acceptableAnswers: [
        'you study hard, you will fail the final exam',
        'you study hard, you will fail the final exam.',
        'Unless you study hard, you will fall the final exam.',
        'you study hard, you will fall the final exam',
        'you study hard, you will fall the final exam.',
      ],
      hint: 'Unless = If ... not. Bỏ "don\'t" ở vế đầu và giữ nguyên vế sau.',
      explanation:
        'Công thức câu điều kiện loại 1 (Unit 6): "If you don\'t + V..." = "Unless you + V..." (Trừ khi bạn học chăm chỉ, bạn sẽ trượt kỳ thi cuối kỳ) → Unless you study hard, you will fail the final exam.',
    },
    {
      id: 'se10_q32',
      unit: 6,
      category: 'Viết & Sắp xếp câu',
      type: 'FILL_BLANK',
      instruction: 'VIII. Complete the sentences beginning with the word(s) given.',
      questionText:
        '32. We get up early in the morning. We go to school on time.\n=> If ___________________________________________.',
      correctAnswer: 'If we get up early in the morning, we will go to school on time.',
      acceptableAnswers: [
        'we get up early in the morning, we will go to school on time',
        'we get up early in the morning, we will go to school on time.',
        'If we get up early in the morning, we go to school on time.',
        'we get up early in the morning, we go to school on time',
        'we get up early in the morning, we go to school on time.',
      ],
      hint: 'Câu điều kiện loại 1: If + S + V (hiện tại đơn), S + will + V (nguyên mẫu).',
      explanation:
        'Nối hai câu bằng câu điều kiện loại 1 (Unit 6): If + S + V(hiện tại đơn), S + will + V → If we get up early in the morning, we will go to school on time.',
    },
  ],
};
