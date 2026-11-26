import { ExamPaper } from '../types';
import { ExamSectionRange } from './standaloneExam1Data';

export const STANDALONE_EXAM_15_PDF_HREF =
  '/assets/aistudio/B__3____thi_cu_i_k__1_Ti_ng_Anh_8_n_m_2023-2024_c____p__n_-____1_-_Tr_c_nghi_m___2048.vn_920504eb.pdf';

const TET_HOLIDAY_CLOZE_PASSAGE = `Tet holiday is (11) ......... on the first day of the Lunar New Year (12) ........... Viet Nam.

Some weeks before the New Year, the Vietnamese clean their houses and paint the walls. New clothes are bought for the occasion. One or two days before the festival, people (13) ........ Banh Chung, which is a traditional cake, and many kinds of jam. On New Year's Eve, the whole family gets together for a reunion dinner. Every member of the family should be present during the dinner in which many (14) .............. kinds of dishes are served. On New Year morning, the young members of the family pay their respects to the elders.

And the children receive (15) ......... wrapped in red tiny envelopes. Then people go to visit their neighbors, friends and relatives.`;

const CINDERELLA_READING_PASSAGE = `Once upon a time, there was a young girl called Cinderella. Cinderella was living happily with her family when her mother died. Her father married an evil widow with two daughters. Cinderella's stepmother and two stepsisters mistreated her. She had to wear old clothes and work hard while the sisters wore fancy clothes and had fun.

A good witch helped Cinderella. She turned Cinderella's old dress into a beautiful gown. Cinderella went to a party and a handsome prince politely invited her to dance with him. He fell in love with her and wanted to find out who she was. Cinderella left the party in a hurry and didn't tell the prince her name, but she left a glass slipper, and the prince used that to find her. They got married and lived happily ever after.`;

export const STANDALONE_EXAM_15_SECTIONS: ExamSectionRange[] = [
  { id: 'e15_s1', label: 'Section I', title: 'Trắc nghiệm Ngữ âm, Từ vựng & Ngữ pháp (Câu 1–10)', startIdx: 0, endIdx: 9 },
  { id: 'e15_s2', label: 'Section II', title: 'Đọc điền từ · Ngày Tết ở Việt Nam (Câu 11–15)', startIdx: 10, endIdx: 14 },
  { id: 'e15_s3', label: 'Section III', title: 'Đọc hiểu trả lời câu hỏi · Cinderella (Câu 16–20)', startIdx: 15, endIdx: 19 },
  { id: 'e15_s4', label: 'Section IV', title: 'Sắp xếp từ thành câu hoàn chỉnh (Câu 21–25)', startIdx: 20, endIdx: 24 },
  { id: 'e15_s5', label: 'Section V', title: 'Viết lại câu đồng nghĩa (Câu 26–30)', startIdx: 25, endIdx: 29 },
];

export const STANDALONE_EXAM_15: ExamPaper = {
  id: 'standalone_exam_2023_2024_de1',
  code: 'Đề 2023–2024 · Đề 1',
  title: 'Bộ 3 đề thi Cuối kì 1 Tiếng Anh 8 năm 2023–2024 — Đề 1',
  sourceLabel: 'Nguồn: 2048.vn · Bản thi tương tác tạo mới độc lập (30 câu · 5 trang PDF)',
  year: '2023–2024',
  durationMinutes: 45,
  difficulty: 'Chuẩn đề thi',
  description:
    'Trọn vẹn 30 câu hỏi theo đúng 5 phần của Bộ 3 đề thi Cuối kì 1 Tiếng Anh 8 năm 2023–2024 (Đề 1): Trắc nghiệm Ngữ âm – Từ vựng – Ngữ pháp, Đọc điền từ về Tết cổ truyền, Đọc hiểu trả lời câu hỏi truyện Cinderella, Sắp xếp từ và Viết lại câu đồng nghĩa.',
  questions: [
    // =========================================================================
    // SECTION I. MULTIPLE CHOICE — PHONETICS, VOCAB & GRAMMAR (Q1–10)
    // =========================================================================
    {
      id: 'se15_q1',
      unit: 5,
      category: 'Phát âm & Trọng âm',
      type: 'MCQ',
      instruction: 'Circle the best option A, B, C, or D to complete each sentence. Find the word which has different sound in the part underlined.',
      questionText: 'Câu 1. Chọn từ có phần gạch chân (-ed) phát âm khác với các từ còn lại:',
      options: ['entertained', 'wandered', 'preserved', 'crossed'],
      correctAnswer: 'crossed',
      explanation:
        'Đuôi -ed trong "crossed" (/krɒst/) phát âm là /t/ vì âm cuối là phụ âm vô thanh /s/. Các từ còn lại "entertained", "wandered", "preserved" phát âm đuôi -ed là /d/.',
    },
    {
      id: 'se15_q2',
      unit: 5,
      category: 'Phát âm & Trọng âm',
      type: 'MCQ',
      instruction: 'Find the word which has different stress.',
      questionText: 'Câu 2. Chọn từ có trọng âm chính rơi vào vị trí khác với các từ còn lại:',
      options: ['concentration', 'composition', 'consideration', 'conversation'],
      correctAnswer: 'consideration',
      explanation:
        'Danh từ tận cùng -tion có trọng âm rơi vào âm tiết ngay trước nó: con-cen-TRA-tion (3), com-po-SI-tion (3), con-ver-SA-tion (3); riêng con-si-de-RA-tion rơi vào âm tiết thứ 4.',
    },
    {
      id: 'se15_q3',
      unit: 5,
      category: 'Ngữ pháp',
      type: 'MCQ',
      instruction: 'Circle the best option A, B, C, or D to complete each sentence.',
      questionText: 'Câu 3. While I ........ the performance, I met one of my old friends.',
      options: ['watched', 'was watching', 'watch', 'am watching'],
      correctAnswer: 'was watching',
      explanation:
        'Hành động đang diễn ra trong quá khứ (While + QKTD: was watching) thì có hành động khác xen vào (QKĐ: met).',
    },
    {
      id: 'se15_q4',
      unit: 5,
      category: 'Từ vựng & Giao tiếp',
      type: 'MCQ',
      instruction: 'Circle the best option A, B, C, or D to complete each sentence.',
      questionText: 'Câu 4. The ........ of quan ho singing has been recognized as a world heritage.',
      options: ['preservation', 'procession', 'song', 'performance'],
      correctAnswer: 'preservation',
      explanation:
        '"preservation" (sự bảo tồn): Việc bảo tồn làn điệu dân ca quan họ đã được công nhận là di sản thế giới.',
    },
    {
      id: 'se15_q5',
      unit: 5,
      category: 'Ngữ pháp',
      type: 'MCQ',
      instruction: 'Circle the best option A, B, C, or D to complete each sentence.',
      questionText: 'Câu 5. Saint Giong was unable to talk, smile, or walk ..... he was three years old.',
      options: ['even though', 'because', 'while', 'if'],
      correctAnswer: 'even though',
      explanation:
        '"even though" (mặc dù) nối hai mệnh đề mang nghĩa tương phản: Thánh Gióng vẫn chưa biết nói, cười hay đi mặc dù đã ba tuổi.',
    },
    {
      id: 'se15_q6',
      unit: 5,
      category: 'Ngữ pháp',
      type: 'MCQ',
      instruction: 'Circle the best option A, B, C, or D to complete each sentence.',
      questionText: "Câu 6. It's a rule, so everyone ...... strictly follow it.",
      options: ["doesn't have to", "shouldn't", 'has to', 'should'],
      correctAnswer: 'has to',
      explanation:
        'Diễn tả sự bắt buộc do quy định/luật lệ bên ngoài ("It\'s a rule"), với chủ ngữ số ít "everyone" ta dùng "has to".',
    },
    {
      id: 'se15_q7',
      unit: 1,
      category: 'Ngữ pháp',
      type: 'MCQ',
      instruction: 'Circle the best option A, B, C, or D to complete each sentence.',
      questionText: 'Câu 7. I detest ......... so early in the morning.',
      options: ['get up', 'getting up', 'gets up', 'to get up'],
      correctAnswer: 'getting up',
      explanation:
        'Động từ chỉ sự ghét bỏ "detest" luôn theo sau bởi danh động từ V-ing: detest + V-ing (ghét làm gì).',
    },
    {
      id: 'se15_q8',
      unit: 5,
      category: 'Ngữ pháp',
      type: 'MCQ',
      instruction: 'Circle the best option A, B, C, or D to complete each sentence.',
      questionText: "Câu 8. Lang Lieu couldn't buy any special food ...... he was very poor.",
      options: ['although', 'when', 'while', 'because'],
      correctAnswer: 'because',
      explanation:
        '"because" (bởi vì) chỉ nguyên nhân: Lang Liêu không thể mua món ăn đặc biệt nào vì chàng rất nghèo.',
    },
    {
      id: 'se15_q9',
      unit: 5,
      category: 'Ngữ pháp',
      type: 'MCQ',
      instruction: 'Circle the best option A, B, C, or D to complete each sentence.',
      questionText: 'Câu 9. The girl was crying when a fairy .......',
      options: ['appears', 'was appearing', 'appeared', 'is appearing'],
      correctAnswer: 'appeared',
      explanation:
        'Hành động đang xảy ra (was crying - QKTD) thì hành động khác bất ngờ xen vào sau "when" chia Quá khứ đơn: "appeared".',
    },
    {
      id: 'se15_q10',
      unit: 2,
      category: 'Ngữ pháp',
      type: 'MCQ',
      instruction: 'Circle the best option A, B, C, or D to complete each sentence.',
      questionText: 'Câu 10. The tortoise runs ........ than the hare.',
      options: ['more slow', 'slowly', 'slower', 'more slowly'],
      correctAnswer: 'more slowly',
      explanation:
        'Sau động từ thường "runs" cần trạng từ. Trạng từ dài "slowly" ở dạng so sánh hơn là "more slowly" (+ than).',
    },

    // =========================================================================
    // SECTION II. READING CLOZE — TET HOLIDAY (Q11–15)
    // =========================================================================
    {
      id: 'se15_q11',
      unit: 5,
      category: 'Đọc hiểu',
      type: 'MCQ',
      instruction: 'Choose the correct word for each blank in the following passage.',
      passageTitle: 'Tet Holiday in Viet Nam',
      passageText: TET_HOLIDAY_CLOZE_PASSAGE,
      questionText: 'Câu 11. Tet holiday is (11) ......... on the first day of the Lunar New Year...',
      options: ['celebrate', 'celebrated', 'celebration', 'celebrates'],
      correctAnswer: 'celebrated',
      explanation:
        'Cấu trúc bị động thì Hiện tại đơn (is + V3/ed): Ngày Tết được tổ chức vào ngày mùng 1 Tết Nguyên đán -> "celebrated".',
    },
    {
      id: 'se15_q12',
      unit: 5,
      category: 'Đọc hiểu',
      type: 'MCQ',
      instruction: 'Choose the correct word for each blank in the following passage.',
      passageTitle: 'Tet Holiday in Viet Nam',
      passageText: TET_HOLIDAY_CLOZE_PASSAGE,
      questionText: 'Câu 12. ... on the first day of the Lunar New Year (12) ........... Viet Nam.',
      options: ['in', 'on', 'at', 'with'],
      correctAnswer: 'in',
      explanation:
        'Trước tên quốc gia (Viet Nam) ta dùng giới từ chỉ địa điểm "in": in Viet Nam.',
    },
    {
      id: 'se15_q13',
      unit: 5,
      category: 'Đọc hiểu',
      type: 'MCQ',
      instruction: 'Choose the correct word for each blank in the following passage.',
      passageTitle: 'Tet Holiday in Viet Nam',
      passageText: TET_HOLIDAY_CLOZE_PASSAGE,
      questionText: 'Câu 13. One or two days before the festival, people (13) ........ Banh Chung, which is a traditional cake...',
      options: ['sell', 'do', 'make', 'buy'],
      correctAnswer: 'make',
      explanation:
        'Cụm từ cố định "make Banh Chung" (gói/làm bánh chưng) phù hợp ngữ cảnh chuẩn bị trước Tết.',
    },
    {
      id: 'se15_q14',
      unit: 5,
      category: 'Đọc hiểu',
      type: 'MCQ',
      instruction: 'Choose the correct word for each blank in the following passage.',
      passageTitle: 'Tet Holiday in Viet Nam',
      passageText: TET_HOLIDAY_CLOZE_PASSAGE,
      questionText: 'Câu 14. Every member of the family should be present during the dinner in which many (14) .............. kinds of dishes are served.',
      options: ['differ', 'different', 'differently', 'differences'],
      correctAnswer: 'different',
      explanation:
        'Trước danh từ "kinds of dishes" cần một tính từ bổ nghĩa -> "different" (nhiều loại món ăn khác nhau).',
    },
    {
      id: 'se15_q15',
      unit: 5,
      category: 'Đọc hiểu',
      type: 'MCQ',
      instruction: 'Choose the correct word for each blank in the following passage.',
      passageTitle: 'Tet Holiday in Viet Nam',
      passageText: TET_HOLIDAY_CLOZE_PASSAGE,
      questionText: 'Câu 15. And the children receive (15) ......... wrapped in red tiny envelopes.',
      options: ['fruit', 'gifts', 'candy', 'lucky money'],
      correctAnswer: 'lucky money',
      explanation:
        'Trẻ em nhận tiền lì xì ("lucky money") được đựng trong những phong bao đỏ nhỏ ("red tiny envelopes").',
    },

    // =========================================================================
    // SECTION III. READING COMPREHENSION — CINDERELLA (Q16–20)
    // =========================================================================
    {
      id: 'se15_q16',
      unit: 5,
      category: 'Đọc hiểu',
      type: 'FILL_BLANK',
      instruction: 'Read the passage and answer these questions below.',
      passageTitle: 'Cinderella',
      passageText: CINDERELLA_READING_PASSAGE,
      questionText: "Câu 16. What did Cinderella's father do when his wife died?",
      correctAnswer: 'He married an evil widow with two daughters.',
      acceptableAnswers: [
        'He married an evil widow with two daughters',
        'Her father married an evil widow with two daughters.',
        'Her father married an evil widow with two daughters',
        "Cinderella's father married an evil widow with two daughters.",
      ],
      hint: 'Tìm câu thứ 3 trong đoạn 1: "Her father married..."',
      explanation:
        'Theo bài đọc: "Her father married an evil widow with two daughters." (Cha cô bé cưới một bà góa độc ác có hai cô con gái).',
    },
    {
      id: 'se15_q17',
      unit: 5,
      category: 'Đọc hiểu',
      type: 'FILL_BLANK',
      instruction: 'Read the passage and answer these questions below.',
      passageTitle: 'Cinderella',
      passageText: CINDERELLA_READING_PASSAGE,
      questionText: "Câu 17. How did Cinderella's stepmother and two stepsisters treat her?",
      correctAnswer: 'They mistreated her.',
      acceptableAnswers: [
        'They mistreated her',
        "Cinderella's stepmother and two stepsisters mistreated her.",
        "Cinderella's stepmother and two stepsisters mistreated her",
        'They treated her badly.',
      ],
      hint: 'Tìm câu thứ 4 trong đoạn 1 nói về cách mẹ kế và hai chị kế đối xử với Lọ Lem.',
      explanation:
        'Theo bài đọc: "Cinderella\'s stepmother and two stepsisters mistreated her." (Họ ngược đãi cô bé).',
    },
    {
      id: 'se15_q18',
      unit: 5,
      category: 'Đọc hiểu',
      type: 'FILL_BLANK',
      instruction: 'Read the passage and answer these questions below.',
      passageTitle: 'Cinderella',
      passageText: CINDERELLA_READING_PASSAGE,
      questionText: "Câu 18. Who turned Cinderella's old clothes into a beautiful gown?",
      correctAnswer: 'A good witch.',
      acceptableAnswers: [
        'A good witch',
        'A good witch did.',
        'A good witch did',
        "A good witch turned Cinderella's old dress into a beautiful gown.",
        "A good witch turned Cinderella's old clothes into a beautiful gown.",
      ],
      hint: 'Xem câu đầu tiên của đoạn 2.',
      explanation:
        'Theo bài đọc: "A good witch helped Cinderella. She turned Cinderella\'s old dress into a beautiful gown." (Một bà tiên/phù thủy tốt bụng).',
    },
    {
      id: 'se15_q19',
      unit: 5,
      category: 'Đọc hiểu',
      type: 'FILL_BLANK',
      instruction: 'Read the passage and answer these questions below.',
      passageTitle: 'Cinderella',
      passageText: CINDERELLA_READING_PASSAGE,
      questionText: 'Câu 19. What did the prince use to find Cinderella?',
      correctAnswer: 'He used a glass slipper.',
      acceptableAnswers: [
        'He used a glass slipper',
        'A glass slipper.',
        'A glass slipper',
        'He used a glass slipper to find her.',
        'The prince used a glass slipper.',
        'The prince used a glass slipper to find her.',
      ],
      hint: 'Tìm thông tin về món đồ Lọ Lem đánh rơi ở cuối đoạn 2.',
      explanation:
        'Theo bài đọc: "...but she left a glass slipper, and the prince used that to find her." (Hoàng tử dùng chiếc hài thủy tinh để tìm cô).',
    },
    {
      id: 'se15_q20',
      unit: 5,
      category: 'Đọc hiểu',
      type: 'FILL_BLANK',
      instruction: 'Read the passage and answer these questions below.',
      passageTitle: 'Cinderella',
      passageText: CINDERELLA_READING_PASSAGE,
      questionText: 'Câu 20. What happened in the end?',
      correctAnswer: 'They got married and lived happily ever after.',
      acceptableAnswers: [
        'They got married and lived happily ever after',
        'Cinderella and the prince got married and lived happily ever after.',
        'They got married.',
      ],
      hint: 'Đọc câu kết thúc của đoạn văn.',
      explanation:
        'Theo câu cuối bài đọc: "They got married and lived happily ever after." (Họ kết hôn và sống hạnh phúc mãi mãi về sau).',
    },

    // =========================================================================
    // SECTION IV. REORDER THE WORDS (Q21–25)
    // =========================================================================
    {
      id: 'se15_q21',
      unit: 5,
      category: 'Viết & Sắp xếp câu',
      type: 'REARRANGE',
      instruction: 'Reorder the words to make the completed sentences.',
      questionText: 'Câu 21. Sắp xếp các từ/cụm từ sau thành câu hoàn chỉnh:',
      segments: ['at this time last night.', 'They', 'a', 'football match', 'on', 'were', 'watching', 'TV'],
      correctAnswer: 'They were watching a football match on TV at this time last night.',
      explanation:
        'Cấu trúc Quá khứ tiếp diễn với trạng ngữ thời gian xác định: S + were + V-ing + O + on TV + at this time last night.',
    },
    {
      id: 'se15_q22',
      unit: 5,
      category: 'Viết & Sắp xếp câu',
      type: 'REARRANGE',
      instruction: 'Reorder the words to make the completed sentences.',
      questionText: 'Câu 22. Sắp xếp các từ/cụm từ sau thành câu hoàn chỉnh:',
      segments: ['with', 'Children', 'take', 'things', 'from', 'should', 'adults', 'both hands.'],
      correctAnswer: 'Children should take things from adults with both hands.',
      explanation:
        'Trật tự câu chuẩn: Children should + V (take) + O (things) + from adults + with both hands (Trẻ em nên nhận đồ từ người lớn bằng hai tay).',
    },
    {
      id: 'se15_q23',
      unit: 5,
      category: 'Viết & Sắp xếp câu',
      type: 'REARRANGE',
      instruction: 'Reorder the words to make the completed sentences.',
      questionText: 'Câu 23. Sắp xếp các từ/cụm từ sau thành câu hoàn chỉnh:',
      segments: ['Duong', 'to', 'recommends', 'the', 'his friend', 'see', 'Hue Festival.'],
      correctAnswer: 'Duong recommends his friend to see the Hue Festival.',
      acceptableAnswers: ['Duong recommends his friend to see the Hue Festival'],
      explanation:
        'Cấu trúc đề xuất: Duong recommends his friend to see the Hue Festival. (Dương giới thiệu cho bạn của cậu ấy xem Lễ hội Huế).',
    },
    {
      id: 'se15_q24',
      unit: 5,
      category: 'Viết & Sắp xếp câu',
      type: 'REARRANGE',
      instruction: 'Reorder the words to make the completed sentences.',
      questionText: 'Câu 24. Sắp xếp các từ/cụm từ sau thành câu hoàn chỉnh:',
      segments: ['Tet', 'is', 'time', 'us', 'to', 'a', 'worship', 'for', 'our ancestors.'],
      correctAnswer: 'Tet is a time for us to worship our ancestors.',
      explanation:
        'Cấu trúc: Tet is a time for sb to V (Tết là dịp để chúng ta thờ cúng tổ tiên).',
    },
    {
      id: 'se15_q25',
      unit: 4,
      category: 'Viết & Sắp xếp câu',
      type: 'REARRANGE',
      instruction: 'Reorder the words to make the completed sentences.',
      questionText: 'Câu 25. Sắp xếp các từ/cụm từ sau thành câu cảm thán hoàn chỉnh:',
      segments: ['What', 'hat', 'a colourful', 'is', 'wearing!', 'she'],
      correctAnswer: 'What a colourful hat she is wearing!',
      explanation:
        'Câu cảm thán với What: What + a/an + adj + N (đếm được số ít) + S + V! -> What a colourful hat she is wearing!',
    },

    // =========================================================================
    // SECTION V. SENTENCE TRANSFORMATION (Q26–30)
    // =========================================================================
    {
      id: 'se15_q26',
      unit: 1,
      category: 'Viết & Sắp xếp câu',
      type: 'FILL_BLANK',
      instruction: 'Rewrite the sentences so that their meaning stays the same.',
      questionText: 'Câu 26. He likes to listen to pop music very much.\n=> He enjoys ...',
      correctAnswer: 'He enjoys listening to pop music very much.',
      acceptableAnswers: [
        'He enjoys listening to pop music very much',
        'listening to pop music very much.',
        'listening to pop music very much',
        'He enjoys listening to pop music.',
      ],
      hint: 'Sau động từ "enjoy" dùng V-ing.',
      explanation:
        'Cấu trúc: like to V / V-ing = enjoy + V-ing -> He enjoys listening to pop music very much.',
    },
    {
      id: 'se15_q27',
      unit: 2,
      category: 'Viết & Sắp xếp câu',
      type: 'FILL_BLANK',
      instruction: 'Rewrite the sentences so that their meaning stays the same.',
      questionText: "Câu 27. The goat doesn't run as fast as the tiger.\n=> The tiger runs ...",
      correctAnswer: 'The tiger runs faster than the goat.',
      acceptableAnswers: [
        'The tiger runs faster than the goat',
        'faster than the goat.',
        'faster than the goat',
      ],
      hint: 'Chuyển từ so sánh không bằng sang so sánh hơn với trạng từ ngắn "fast".',
      explanation:
        'Trạng từ ngắn "fast" khi chuyển sang so sánh hơn là "faster than": The tiger runs faster than the goat.',
    },
    {
      id: 'se15_q28',
      unit: 2,
      category: 'Viết & Sắp xếp câu',
      type: 'FILL_BLANK',
      instruction: 'Rewrite the sentences so that their meaning stays the same.',
      questionText: 'Câu 28. I used to climb trees when I was small.\n=> I often ...',
      correctAnswer: 'I often climbed trees when I was small.',
      acceptableAnswers: [
        'I often climbed trees when I was small',
        'climbed trees when I was small.',
        'climbed trees when I was small',
      ],
      hint: '"used to V" = "often + V-ed" (thói quen trong quá khứ).',
      explanation:
        'Thói quen trong quá khứ "used to + V" tương đương "often + V (Quá khứ đơn)": I often climbed trees when I was small.',
    },
    {
      id: 'se15_q29',
      unit: 5,
      category: 'Viết & Sắp xếp câu',
      type: 'FILL_BLANK',
      instruction: 'Rewrite the sentences so that their meaning stays the same.',
      questionText: 'Câu 29. It is the custom for people in my area to make "chung cake" at Tet.\n=> People in my area have a ...',
      correctAnswer: 'People in my area have a custom of making "chung cake" at Tet.',
      acceptableAnswers: [
        'People in my area have a custom of making "chung cake" at Tet',
        'People in my area have a custom of making chung cake at Tet.',
        'People in my area have a custom of making chung cake at Tet',
        'custom of making "chung cake" at Tet.',
        'custom of making chung cake at Tet.',
        'custom of making "chung cake" at Tet',
        'custom of making chung cake at Tet',
      ],
      hint: 'Cấu trúc: have a custom of + V-ing.',
      explanation:
        'Cấu trúc tương đương: It is the custom for sb to V = S + have a custom of + V-ing -> People in my area have a custom of making "chung cake" at Tet.',
    },
    {
      id: 'se15_q30',
      unit: 5,
      category: 'Viết & Sắp xếp câu',
      type: 'FILL_BLANK',
      instruction: 'Rewrite the sentences so that their meaning stays the same.',
      questionText: "Câu 30. It is our school's rule for students to wear uniforms at school.\n=> (Viết lại dùng have to / must)",
      correctAnswer: 'Students have to wear uniforms at school.',
      acceptableAnswers: [
        'Students have to wear uniforms at school',
        'Students must wear uniforms at school.',
        'Students must wear uniforms at school',
        'Our students have to wear uniforms at school.',
      ],
      hint: 'Nội quy nhà trường (rule) diễn đạt bằng động từ khuyết thiếu "have to" (hoặc "must").',
      explanation:
        'Cấu trúc chỉ nội quy bắt buộc: It is the rule for sb to V = S + have to / must + V -> Students have to wear uniforms at school.',
    },
  ],
};
