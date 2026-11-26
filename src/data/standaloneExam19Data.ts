import { ExamPaper } from '../types';
import { ExamSectionRange } from './standaloneExam1Data';

export const STANDALONE_EXAM_19_PDF_HREF =
  '/assets/aistudio/B__5____thi_cu_i_k__1_Ti_ng_Anh_8_Global_Success_c____p__n_____3__-_Tr_c_nghi_m___2048.vn_5e54d77b.pdf';

const WAYA_NATIVE_AMERICAN_AUDIO = `Waya is a thirteen-year-old boy in the United States. He is not a typical American teenager as he was born and raised in the Cherokee Nation, one of the largest native American tribes in the USA. There are many customs and traditions in his tribe, and he always tries to honour them. He is also learning the Cherokee language, his native tongue with only a few thousand speakers left. However, he wants to interact more with people outside his tribe. His plan for next fall is to attend a public school. Sharing his experience as a native teenager is important as he wants the outside world to understand more about his culture and way of life. In turn, he hopes to bring back new knowledge and improve life in his own community.`;

const WAYA_NOTE_TEXT = `Student's note — Waya – A NATIVE AMERICAN:
• A (1) ___________-year-old boy
• From one of the (2) ___________ native tribes in America
• Learning his native tongue, an endangered (3) ___________ with very few speakers
• Wants to (4) ___________ with people from the outside world
• Has plan to go to public school, with the intention of promoting his tribe's (5) ___________ and improve life within his community`;

const TET_HOLIDAY_READING_PASSAGE = `Tet holiday is celebrated on the first day of the Lunar New Year in Viet Nam. Some weeks before the New Year, the Vietnamese clean their houses and paint the walls. New clothes are bought for the occasion. One or two days before the festival, people make Banh Chung, which is the traditional cake, and kinds of jam.

On the New Year's Eve, the whole family get together for a reunion dinner. Every member of the family should be present during the dinner in which many different kinds of dishes are served. On the New Year morning, the young members of the family pay their respects to the elders. And the children receive lucky money wrapped in red tiny envelopes. Then people go to visit their neighbors, friends and relatives.`;

const MID_AUTUMN_CLOZE_PASSAGE = `There are hundreds of festivals in Vietnam each year. (1) _____ Tet holiday, the Mid-Autumn festival is one of the most famous festivals and it is a traditional celebration for Vietnamese (2) _______.

The Mid-Autumn festival is (3) ________ on the 15th day on the 8th lunar month (often in late September or early October) in the middle of (4) _______ and it is celebrated for a whole day. On this day, the adults and the parents prepare a special cake called moon cake along with many candies, jellies, grapefruit, bananas, apples, etc. The Mid-Autumn celebration is an opportunity for (5) ________ members to reunite. Young people express their gratitude to the elderly.`;

const SOCIAL_MEDIA_PARAGRAPH_SAMPLE = `Đề bài gốc (Câu 19): Write a paragraph (80–100 words) about what you like about social media.
Gợi ý: What types of social media do you often use? / Which one do you like the most? / Why do you like it? / What are the benefits of using it?

Bài viết mẫu tham khảo (~92 từ):
I often use several types of social media such as YouTube, Facebook, and Zalo, and YouTube is my favourite platform. I like it the most because it is both entertaining and educational. Whenever I have free time, I can watch music videos or funny vlogs to relax after stressful school days. More importantly, YouTube brings many benefits to my studies. I can find free English lessons, science experiments, and useful study tips from great teachers around the world. Used wisely, social media makes my life more connected and enjoyable.`;

export const STANDALONE_EXAM_19_SECTIONS: ExamSectionRange[] = [
  { id: 'e19_s1', label: 'Phần I', title: 'Nghe hiểu ghi chú · Waya (Câu 1–5)', startIdx: 0, endIdx: 4 },
  { id: 'e19_s2', label: 'Phần II', title: 'Đọc hiểu trả lời câu hỏi · Ngày Tết (Câu 6–9)', startIdx: 5, endIdx: 8 },
  { id: 'e19_s3', label: 'Phần III', title: 'Đọc điền từ · Tết Trung Thu (Câu 10–14)', startIdx: 9, endIdx: 13 },
  { id: 'e19_s4', label: 'Phần IV', title: 'Viết lại câu đồng nghĩa (Câu 15–18)', startIdx: 14, endIdx: 17 },
  { id: 'e19_s5', label: 'Phần V', title: 'Viết đoạn văn mẫu · Mạng xã hội (Câu 19)', startIdx: 18, endIdx: 18 },
  { id: 'e19_s6', label: 'Phần VI', title: 'Ngữ âm · Trọng âm & Phát âm (Câu 20–23)', startIdx: 19, endIdx: 22 },
  { id: 'e19_s7', label: 'Phần VII', title: 'Trắc nghiệm Từ vựng & Ngữ pháp (Câu 24–30)', startIdx: 23, endIdx: 29 },
];

export const STANDALONE_EXAM_19: ExamPaper = {
  id: 'standalone_exam_bo5_de3',
  code: 'Bộ 5 đề GS · Đề 3',
  title: 'Bộ 5 đề thi Cuối kì 1 Tiếng Anh 8 Global Success — Đề 3',
  sourceLabel: 'Nguồn: 2048.vn · Bản thi tương tác tạo mới độc lập (30 câu · 6 trang PDF · Có audio Nghe hiểu)',
  year: 'Global Success',
  durationMinutes: 45,
  difficulty: 'Chuẩn đề thi',
  description:
    'Trọn vẹn 30 câu hỏi thuộc Bộ 5 đề thi Cuối kì 1 Tiếng Anh 8 Global Success (Đề 3): Nghe hiểu ghi chú về cậu bé thổ dân Waya (có audio), Đọc hiểu Ngày Tết, Đọc điền từ Tết Trung Thu, Viết lại câu, Đoạn văn mẫu về Mạng xã hội, Ngữ âm và Trắc nghiệm Từ vựng – Ngữ pháp.',
  questions: [
    // =========================================================================
    // PART I. LISTENING NOTE COMPLETION — WAYA (Q1–5)
    // =========================================================================
    {
      id: 'se19_q1',
      unit: 4,
      category: 'Nghe hiểu',
      type: 'FILL_BLANK',
      instruction: "Listen to some information about a teenager. Complete a student's note. Write NO MORE THAN TWO WORDS AND/OR A NUMBER.",
      passageTitle: 'Waya – A NATIVE AMERICAN',
      passageText: WAYA_NOTE_TEXT,
      audioScript: WAYA_NATIVE_AMERICAN_AUDIO,
      questionText: 'Câu 1. A (1) ___________-year-old boy',
      correctAnswer: '13',
      acceptableAnswers: ['thirteen', 'Thirteen'],
      hint: 'Nghe tuổi của Waya ngay câu mở đầu.',
      explanation: 'Bài nghe mở đầu: "Waya is a thirteen-year-old boy in the United States." -> Đáp án: 13 (hoặc thirteen).',
    },
    {
      id: 'se19_q2',
      unit: 4,
      category: 'Nghe hiểu',
      type: 'FILL_BLANK',
      instruction: 'Listen and write NO MORE THAN TWO WORDS AND/OR A NUMBER.',
      passageTitle: 'Waya – A NATIVE AMERICAN',
      passageText: WAYA_NOTE_TEXT,
      audioScript: WAYA_NATIVE_AMERICAN_AUDIO,
      questionText: 'Câu 2. From one of the (2) ___________ native tribes in America',
      correctAnswer: 'largest',
      acceptableAnswers: ['Largest'],
      hint: 'Tính từ so sánh nhất mô tả quy mô của bộ tộc Cherokee.',
      explanation: 'Bài nghe nêu: "...one of the largest native American tribes in the USA." -> Đáp án: largest.',
    },
    {
      id: 'se19_q3',
      unit: 4,
      category: 'Nghe hiểu',
      type: 'FILL_BLANK',
      instruction: 'Listen and write NO MORE THAN TWO WORDS AND/OR A NUMBER.',
      passageTitle: 'Waya – A NATIVE AMERICAN',
      passageText: WAYA_NOTE_TEXT,
      audioScript: WAYA_NATIVE_AMERICAN_AUDIO,
      questionText: 'Câu 3. Learning his native tongue, an endangered (3) ___________ with very few speakers',
      correctAnswer: 'language',
      acceptableAnswers: ['Language'],
      hint: 'Danh từ chỉ tiếng nói đang có nguy cơ biến mất.',
      explanation: 'Bài nghe: "He is also learning the Cherokee language, his native tongue..." -> Đáp án: language.',
    },
    {
      id: 'se19_q4',
      unit: 4,
      category: 'Nghe hiểu',
      type: 'FILL_BLANK',
      instruction: 'Listen and write NO MORE THAN TWO WORDS AND/OR A NUMBER.',
      passageTitle: 'Waya – A NATIVE AMERICAN',
      passageText: WAYA_NOTE_TEXT,
      audioScript: WAYA_NATIVE_AMERICAN_AUDIO,
      questionText: 'Câu 4. Wants to (4) ___________ with people from the outside world',
      correctAnswer: 'interact',
      acceptableAnswers: ['Interact', 'communicate', 'Communicate'],
      hint: 'Động từ mang nghĩa "tương tác/giao lưu" với người ngoài bộ tộc.',
      explanation: 'Bài nghe: "However, he wants to interact more with people outside his tribe." -> Đáp án: interact.',
    },
    {
      id: 'se19_q5',
      unit: 4,
      category: 'Nghe hiểu',
      type: 'FILL_BLANK',
      instruction: 'Listen and write NO MORE THAN TWO WORDS AND/OR A NUMBER.',
      passageTitle: 'Waya – A NATIVE AMERICAN',
      passageText: WAYA_NOTE_TEXT,
      audioScript: WAYA_NATIVE_AMERICAN_AUDIO,
      questionText: "Câu 5. Has plan to go to public school, with the intention of promoting his tribe's (5) ___________ and improve life within his community",
      correctAnswer: 'culture',
      acceptableAnswers: ['Culture'],
      hint: 'Danh từ chỉ nét văn hóa mà Waya muốn thế giới bên ngoài hiểu hơn.',
      explanation: 'Bài nghe: "...he wants the outside world to understand more about his culture and way of life." -> Đáp án: culture.',
    },

    // =========================================================================
    // PART II. READING COMPREHENSION — TET HOLIDAY (Q6–9)
    // =========================================================================
    {
      id: 'se19_q6',
      unit: 5,
      category: 'Đọc hiểu',
      type: 'FILL_BLANK',
      instruction: 'Read the following passage and answer the questions.',
      passageTitle: 'Tet Holiday in Viet Nam',
      passageText: TET_HOLIDAY_READING_PASSAGE,
      questionText: 'Câu 6. Is Tet holiday celebrated on the second day of the Lunar New Year?',
      correctAnswer: "No, it isn't.",
      acceptableAnswers: ["No, it isn't", 'No.', 'No', 'No, it is celebrated on the first day of the Lunar New Year.'],
      hint: 'Kiểm tra câu đầu tiên: "first day" hay "second day"?',
      explanation: 'Theo câu 1: "Tet holiday is celebrated on the first day of the Lunar New Year..." -> Không phải ngày mùng 2 -> No, it isn\'t.',
    },
    {
      id: 'se19_q7',
      unit: 5,
      category: 'Đọc hiểu',
      type: 'FILL_BLANK',
      instruction: 'Read the following passage and answer the questions.',
      passageTitle: 'Tet Holiday in Viet Nam',
      passageText: TET_HOLIDAY_READING_PASSAGE,
      questionText: 'Câu 7. What do the Vietnamese often do some weeks before the New Year?',
      correctAnswer: 'They clean their houses and paint the walls.',
      acceptableAnswers: [
        'They clean their houses and paint the walls',
        'The Vietnamese clean their houses and paint the walls.',
        'Clean their houses and paint the walls.',
      ],
      hint: 'Xem câu thứ 2 trong đoạn 1.',
      explanation: 'Theo bài đọc: "Some weeks before the New Year, the Vietnamese clean their houses and paint the walls."',
    },
    {
      id: 'se19_q8',
      unit: 5,
      category: 'Đọc hiểu',
      type: 'FILL_BLANK',
      instruction: 'Read the following passage and answer the questions.',
      passageTitle: 'Tet Holiday in Viet Nam',
      passageText: TET_HOLIDAY_READING_PASSAGE,
      questionText: 'Câu 8. What do children receive on Tet?',
      correctAnswer: 'They receive lucky money wrapped in red tiny envelopes.',
      acceptableAnswers: [
        'They receive lucky money wrapped in red tiny envelopes',
        'They receive lucky money.',
        'They receive lucky money',
        'Lucky money.',
        'Lucky money',
      ],
      hint: 'Xem câu gần cuối đoạn 2.',
      explanation: 'Theo bài đọc: "And the children receive lucky money wrapped in red tiny envelopes."',
    },
    {
      id: 'se19_q9',
      unit: 5,
      category: 'Đọc hiểu',
      type: 'FILL_BLANK',
      instruction: 'Read the following passage and answer the questions.',
      passageTitle: 'Tet Holiday in Viet Nam',
      passageText: TET_HOLIDAY_READING_PASSAGE,
      questionText: 'Câu 9. Who do people often visit on Tet holiday?',
      correctAnswer: 'They often visit their neighbors, friends and relatives.',
      acceptableAnswers: [
        'They often visit their neighbors, friends and relatives',
        'They visit their neighbors, friends and relatives.',
        'Their neighbors, friends and relatives.',
        'Neighbors, friends and relatives.',
      ],
      hint: 'Đọc câu cuối cùng của đoạn văn.',
      explanation: 'Theo câu cuối: "Then people go to visit their neighbors, friends and relatives."',
    },

    // =========================================================================
    // PART III. READING CLOZE — MID-AUTUMN FESTIVAL (Q10–14)
    // =========================================================================
    {
      id: 'se19_q10',
      unit: 5,
      category: 'Đọc hiểu',
      type: 'MCQ',
      instruction: 'Choose the correct word A, B, C or D for each gap to complete the following passage.',
      passageTitle: 'Mid-Autumn Festival',
      passageText: MID_AUTUMN_CLOZE_PASSAGE,
      questionText: 'Câu 10. (1) _____ Tet holiday, the Mid-Autumn festival is one of the most famous festivals...',
      options: ['The', 'Therefore', 'Besides', 'So'],
      correctAnswer: 'Besides',
      explanation: '"Besides + N" (Bên cạnh ngày Tết, Tết Trung Thu là một trong những lễ hội nổi tiếng nhất).',
    },
    {
      id: 'se19_q11',
      unit: 5,
      category: 'Đọc hiểu',
      type: 'MCQ',
      instruction: 'Choose the correct word A, B, C or D for each gap.',
      passageTitle: 'Mid-Autumn Festival',
      passageText: MID_AUTUMN_CLOZE_PASSAGE,
      questionText: 'Câu 11. ... and it is a traditional celebration for Vietnamese (2) _______.',
      options: ['children', 'child', 'girls', 'boys'],
      correctAnswer: 'children',
      explanation: 'Tết Trung Thu là lễ hội truyền thống dành cho trẻ em Việt Nam nói chung (số nhiều: "children").',
    },
    {
      id: 'se19_q12',
      unit: 5,
      category: 'Đọc hiểu',
      type: 'MCQ',
      instruction: 'Choose the correct word A, B, C or D for each gap.',
      passageTitle: 'Mid-Autumn Festival',
      passageText: MID_AUTUMN_CLOZE_PASSAGE,
      questionText: 'Câu 12. The Mid-Autumn festival is (3) ________ on the 15th day on the 8th lunar month...',
      options: ['held', 'remember', 'hold', 'celebrate'],
      correctAnswer: 'held',
      explanation: 'Cấu trúc bị động Hiện tại đơn (is + V3/ed): "is held" (được tổ chức).',
    },
    {
      id: 'se19_q13',
      unit: 5,
      category: 'Đọc hiểu',
      type: 'MCQ',
      instruction: 'Choose the correct word A, B, C or D for each gap.',
      passageTitle: 'Mid-Autumn Festival',
      passageText: MID_AUTUMN_CLOZE_PASSAGE,
      questionText: 'Câu 13. ... in the middle of (4) _______ and it is celebrated for a whole day.',
      options: ['spring', 'autumn', 'summer', 'winter'],
      correctAnswer: 'autumn',
      explanation: 'Mid-Autumn festival diễn ra vào giữa mùa thu ("in the middle of autumn").',
    },
    {
      id: 'se19_q14',
      unit: 5,
      category: 'Đọc hiểu',
      type: 'MCQ',
      instruction: 'Choose the correct word A, B, C or D for each gap.',
      passageTitle: 'Mid-Autumn Festival',
      passageText: MID_AUTUMN_CLOZE_PASSAGE,
      questionText: 'Câu 14. The Mid-Autumn celebration is an opportunity for (5) ________ members to reunite.',
      options: ['royal', 'club', 'school', 'family'],
      correctAnswer: 'family',
      explanation: 'Cụm từ cố định "family members" (các thành viên trong gia đình sum họp).',
    },

    // =========================================================================
    // PART IV. SENTENCE TRANSFORMATION (Q15–18)
    // =========================================================================
    {
      id: 'se19_q15',
      unit: 2,
      category: 'Viết & Sắp xếp câu',
      type: 'FILL_BLANK',
      instruction: 'Complete the second sentence so that it means the same as the sentence before.',
      questionText: 'Câu 15. No one in my family can speak English more fluently than my father.\nMy father can ...',
      correctAnswer: 'My father can speak English the most fluently in my family.',
      acceptableAnswers: [
        'My father can speak English the most fluently in my family',
        'speak English the most fluently in my family.',
        'speak English the most fluently in my family',
        'My father can speak English most fluently in my family.',
        'speak English most fluently in my family.',
      ],
      hint: 'Chuyển sang so sánh nhất với trạng từ dài "fluently": (the) most fluently.',
      explanation: 'Không ai trong gia đình nói tiếng Anh trôi chảy hơn bố tôi = Bố tôi nói tiếng Anh trôi chảy nhất trong gia đình.',
    },
    {
      id: 'se19_q16',
      unit: 1,
      category: 'Viết & Sắp xếp câu',
      type: 'FILL_BLANK',
      instruction: 'Complete the second sentence so that it means the same as the sentence before.',
      questionText: 'Câu 16. He is interested in getting up early on cold days.\nHe enjoys ...',
      correctAnswer: 'He enjoys getting up early on cold days.',
      acceptableAnswers: [
        'He enjoys getting up early on cold days',
        'getting up early on cold days.',
        'getting up early on cold days',
      ],
      hint: 'be interested in + V-ing = enjoy + V-ing.',
      explanation: 'Cấu trúc đồng nghĩa: be interested in + V-ing = enjoy + V-ing -> He enjoys getting up early on cold days.',
    },
    {
      id: 'se19_q17',
      unit: 2,
      category: 'Viết & Sắp xếp câu',
      type: 'FILL_BLANK',
      instruction: 'Complete the second sentence so that it means the same as the sentence before.',
      questionText: 'Câu 17. We moved to Hanoi five years ago.\nWe have ...',
      correctAnswer: 'We have lived in Hanoi for five years.',
      acceptableAnswers: [
        'We have lived in Hanoi for five years',
        'lived in Hanoi for five years.',
        'lived in Hanoi for five years',
        'We have been in Hanoi for five years.',
      ],
      hint: 'Chuyển từ Quá khứ đơn (ago) sang Hiện tại hoàn thành (have lived ... for ...).',
      explanation: 'moved to ... five years ago = have lived in ... for five years.',
    },
    {
      id: 'se19_q18',
      unit: 2,
      category: 'Viết & Sắp xếp câu',
      type: 'FILL_BLANK',
      instruction: 'Complete the second sentence so that it means the same as the sentence before.',
      questionText: 'Câu 18. I usually went fishing when I lived in the countryside.\nI used ...',
      correctAnswer: 'I used to go fishing when I lived in the countryside.',
      acceptableAnswers: [
        'I used to go fishing when I lived in the countryside',
        'to go fishing when I lived in the countryside.',
        'to go fishing when I lived in the countryside',
      ],
      hint: 'Thói quen trong quá khứ dùng "used to + V (nguyên mẫu)".',
      explanation: 'usually + V-ed = used to + V -> I used to go fishing when I lived in the countryside.',
    },

    // =========================================================================
    // PART V. WRITING PARAGRAPH — SOCIAL MEDIA (Q19)
    // =========================================================================
    {
      id: 'se19_q19',
      unit: 3,
      category: 'Viết & Sắp xếp câu',
      type: 'MCQ',
      instruction: 'Đọc đề bài viết đoạn văn Câu 19 và đoạn văn mẫu tham khảo, sau đó chọn dàn ý đầy đủ nhất bám sát 4 câu hỏi gợi ý.',
      passageTitle: 'Đề viết Đoạn văn & Bài mẫu (Câu 19)',
      passageText: SOCIAL_MEDIA_PARAGRAPH_SAMPLE,
      questionText: 'Câu 19. Để viết đoạn văn (80–100 từ) về điều em thích ở mạng xã hội đúng đủ 4 gợi ý của đề bài, nội dung cần bao gồm những ý nào?',
      options: [
        'Kể tên các mạng xã hội thường dùng, chọn nền tảng yêu thích nhất, nêu lý do yêu thích và trình bày các lợi ích thiết thực (giải trí, học tập, kết nối).',
        'Chỉ kể tên các trò chơi dân gian ngoài trời không liên quan đến Internet.',
        'Chỉ viết các tác hại của việc thức khuya mà không nhắc tới nền tảng mình thích.',
        'Liệt kê danh sách các món ăn truyền thống trong dịp Tết.',
      ],
      correctAnswer:
        'Kể tên các mạng xã hội thường dùng, chọn nền tảng yêu thích nhất, nêu lý do yêu thích và trình bày các lợi ích thiết thực (giải trí, học tập, kết nối).',
      explanation:
        'Đề bài yêu cầu trả lời đủ 4 gợi ý: (1) loại mạng xã hội hay dùng, (2) nền tảng thích nhất, (3) lý do thích và (4) các lợi ích khi sử dụng.',
    },

    // =========================================================================
    // PART VI. STRESS & PRONUNCIATION (Q20–23)
    // =========================================================================
    {
      id: 'se19_q20',
      unit: 5,
      category: 'Phát âm & Trọng âm',
      type: 'MCQ',
      instruction: 'Choose the word that has a different STRESS PATTERN from that of the others.',
      questionText: 'Câu 20. Chọn từ có trọng âm chính khác với các từ còn lại:',
      options: ['damage', 'revive', 'promise', 'bandage'],
      correctAnswer: 'revive',
      explanation: '"damage" (1), "promise" (1), "bandage" (1); riêng động từ "revive" (/rɪˈvaɪv/) nhấn âm tiết thứ 2.',
    },
    {
      id: 'se19_q21',
      unit: 3,
      category: 'Phát âm & Trọng âm',
      type: 'MCQ',
      instruction: 'Choose the word that has a different STRESS PATTERN from that of the others.',
      questionText: 'Câu 21. Chọn từ có trọng âm chính khác với các từ còn lại:',
      options: ['plastic', 'reduce', 'metal', 'glassware'],
      correctAnswer: 'reduce',
      explanation: '"plastic" (1), "metal" (1), "glassware" (1); riêng động từ "reduce" (/rɪˈdjuːs/) nhấn âm tiết thứ 2.',
    },
    {
      id: 'se19_q22',
      unit: 3,
      category: 'Phát âm & Trọng âm',
      type: 'MCQ',
      instruction: 'Pick out the word whose underlined part is pronounced differently from the others.',
      questionText: 'Câu 22. Chọn từ có phần chữ cái (a) phát âm khác với các từ còn lại:',
      options: ['glassware', 'shade', 'paper', 'waste'],
      correctAnswer: 'glassware',
      explanation: '"shade" (/ʃeɪd/), "paper" (/ˈpeɪpə/), "waste" (/weɪst/) có chữ "a" phát âm là /eɪ/; riêng "glassware" phát âm là /ɑː/ (hoặc /eə/ ở "ware").',
    },
    {
      id: 'se19_q23',
      unit: 6,
      category: 'Phát âm & Trọng âm',
      type: 'MCQ',
      instruction: 'Pick out the word whose underlined part is pronounced differently from the others.',
      questionText: 'Câu 23. Chọn từ có chữ cái (e) đầu tiên phát âm khác với các từ còn lại:',
      options: ['departure', 'deposit', 'emergency', 'elevate'],
      correctAnswer: 'elevate',
      explanation: '"elevate" (/ˈelɪveɪt/) có chữ "e" đầu tiên phát âm là /e/, còn "departure", "deposit", "emergency" phát âm là /ɪ/.',
    },

    // =========================================================================
    // PART VII. VOCABULARY & GRAMMAR MCQ (Q24–30)
    // =========================================================================
    {
      id: 'se19_q24',
      unit: 5,
      category: 'Từ vựng & Giao tiếp',
      type: 'MCQ',
      instruction: 'Choose the best answer A, B, C or D to complete the sentences.',
      questionText: 'Câu 24. In 2010, Hanoi __________ its 1,000th anniversary.',
      options: ['celebrated', 'commemorated', 'worshipped', 'remembered'],
      correctAnswer: 'celebrated',
      explanation: 'Cụm từ cố định "celebrate an anniversary" = tổ chức lễ kỷ niệm (1000 năm Thăng Long – Hà Nội).',
    },
    {
      id: 'se19_q25',
      unit: 5,
      category: 'Từ vựng & Giao tiếp',
      type: 'MCQ',
      instruction: 'Choose the best answer A, B, C or D to complete the sentences.',
      questionText: 'Câu 25. The __________ of quan ho singing has been recognised as a world heritage.',
      options: ['preservation', 'procession', 'performance', 'song'],
      correctAnswer: 'preservation',
      explanation: '"preservation" (sự bảo tồn): Việc bảo tồn dân ca quan họ đã được công nhận là di sản thế giới.',
    },
    {
      id: 'se19_q26',
      unit: 5,
      category: 'Từ vựng & Giao tiếp',
      type: 'MCQ',
      instruction: 'Choose the best answer A, B, C or D to complete the sentences.',
      questionText: 'Câu 26. Tet is an occasion for family __________ in Viet Nam.',
      options: ['visitings', 'meetings', 'reunions', 'seeings'],
      correctAnswer: 'reunions',
      explanation: 'Cụm từ chuẩn "family reunions" (đoàn tụ gia đình).',
    },
    {
      id: 'se19_q27',
      unit: 5,
      category: 'Từ vựng & Giao tiếp',
      type: 'MCQ',
      instruction: 'Choose the best answer A, B, C or D to complete the sentences.',
      questionText: 'Câu 27. People burn incense to show respect to their __________ during Tet.',
      options: ['relatives', 'ancestors', 'friends', 'neighbours'],
      correctAnswer: 'ancestors',
      explanation: '"burn incense to show respect to their ancestors" = thắp hương bày tỏ lòng thành kính với tổ tiên.',
    },
    {
      id: 'se19_q28',
      unit: 2,
      category: 'Ngữ pháp',
      type: 'MCQ',
      instruction: 'Choose the best answer A, B, C or D to complete the sentences.',
      questionText: 'Câu 28. City drivers have to drive ___________ than country ones.',
      options: ['more careful', 'more careless', 'more carefully', 'more carelessly'],
      correctAnswer: 'more carefully',
      explanation: 'Sau động từ thường "drive" cần trạng từ. Giao thông thành phố đông đúc nên tài xế phải lái cẩn thận hơn: "more carefully".',
    },
    {
      id: 'se19_q29',
      unit: 4,
      category: 'Từ vựng & Giao tiếp',
      type: 'MCQ',
      instruction: 'Choose the best answer A, B, C or D to complete the sentences.',
      questionText: 'Câu 29. Most ethnic minorities live in ____________ areas.',
      options: ['mountainous', 'rural', 'urban', 'modern'],
      correctAnswer: 'mountainous',
      explanation: 'Đa số các dân tộc thiểu số sinh sống ở vùng miền núi ("mountainous areas").',
    },
    {
      id: 'se19_q30',
      unit: 3,
      category: 'Ngữ pháp',
      type: 'MCQ',
      instruction: 'Choose the best answer A, B, C or D to complete the sentences.',
      questionText: 'Câu 30. ___________ the weather is bad, farmers still work on their fields.',
      options: ['In spite of', 'Although', 'Because of', 'However'],
      correctAnswer: 'Although',
      explanation: 'Theo sau là một mệnh đề đầy đủ ("the weather is bad") mang nghĩa tương phản nên dùng liên từ "Although".',
    },
  ],
};
