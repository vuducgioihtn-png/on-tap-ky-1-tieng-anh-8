import { ExamPaper } from '../types';
import { ExamSectionRange } from './standaloneExam1Data';

export const STANDALONE_EXAM_11_PDF_HREF =
  '/assets/aistudio/___c__ng__n_t_p_cu_i_k__1_Ti_ng_Anh_8_Global_Success_c____p__n_-____thi_tham_kh_o_s__1_-_Tr_c_nghi_m___2048.vn_25b0335f.pdf';

const GONG_FESTIVAL_AUDIO_SCRIPT =
  'Welcome to the Central Highlands Gong Festival! This colourful cultural festival takes place every year on a rotating basis among the five provinces of the Central Highlands in Viet Nam. For ethnic minority groups here, gongs are sacred musical instruments used in many important ceremonies because people believe their sounds can help connect humans with the gods and the spiritual world. What makes this year\'s festival especially different is that for the first time, foreign gong artists from neighbouring countries will join and perform alongside Vietnamese artists. During the festival, visitors can enjoy exciting street parades, traditional dances, and attend a gong culture exhibition to learn about ancient gongs. Organisers hope that if this year\'s festival is a great success, gong artists from other countries will visit and participate more often in the future.';

const TIMES_SQUARE_PASSAGE = `When the fireworks light up the sky across the states in America, [u]they[/u] signalise the transition moment between the old year and the new year. At Times Square, New York City, this sacred moment is illuminated by the traditional dropping of a dazzling ball. It's fantastic to see the confetti rain down over the square and people cheer and take selfies to say a farewell to another departing year.

Before this annual great event, numerous flocks of New Year's Eve celebrants, beginning to head for the square at 2 p.m., join the big celebratory party and enthusiastically wait until the clock strikes midnight. A handful of festivities, like live music performances from famous artists, happen during this time. People can enjoy the bustling evening atmosphere among the enormous crowds in the avenues or observe the event on the rooftops of luxury high buildings. Although it's inconvenient to wait long hours in cold weather to see the ball drop and colourful fireworks displays, it's worth the wait.`;

const HILL_TRIBAL_MARKETS_PASSAGE = `Hill tribal markets are a distinctive feature in northern mountainous provinces in Viet Nam. Every year, these unique markets attract millions of holidaymakers who love finding out the culture of ethnic (1) ___________ groups like the Tay, the Hmong, etc. Most flea markets take place once a week, from early morning till noon due to the inconvenience of long (2) ___________ between neighbouring communities.

Hence, on the market days, these places are quite crowded (3) ___________ trade activities. Visitors can watch and buy a lot of local specialities including corn wine, soybean as well as five-colour sticky rice. It's also a special occasion for the ethnic people to (4) ___________ dressed in nice colourful clothes woven by skilled women, which motivates tourists to purchase brocatelle products for their own use. What's more, (5) ___________ exciting cultural events also happen at the fairs to serve the locals and tourists.`;

export const STANDALONE_EXAM_11_SECTIONS: ExamSectionRange[] = [
  { id: 'e11_s1', label: 'Part I', title: 'Nghe hiểu · Lễ hội Cồng chiêng Tây Nguyên (Câu 1–5)', startIdx: 0, endIdx: 4 },
  { id: 'e11_s2', label: 'Part II · Task 1', title: 'Đọc hiểu · Đêm Giao thừa Times Square (Câu 6–10)', startIdx: 5, endIdx: 9 },
  { id: 'e11_s3', label: 'Part II · Task 2', title: 'Đọc điền 1 từ · Chợ phiên vùng cao (Câu 11–15)', startIdx: 10, endIdx: 14 },
  { id: 'e11_s4', label: 'Part III · Task 1', title: 'Viết lại câu không quá 3 từ (Câu 16–20)', startIdx: 15, endIdx: 19 },
  { id: 'e11_s5', label: 'Part III · Task 2', title: 'Kỹ năng viết đoạn văn · Online Games (Câu 21)', startIdx: 20, endIdx: 20 },
  { id: 'e11_s6', label: 'Part IV · Task 1', title: 'Ngữ âm · Phát âm khác (Câu 22–25)', startIdx: 21, endIdx: 24 },
  { id: 'e11_s7', label: 'Part IV · Task 2', title: 'Trắc nghiệm Từ vựng & Ngữ pháp (Câu 26–31)', startIdx: 25, endIdx: 30 },
  { id: 'e11_s8', label: 'Part IV · Task 3', title: 'Chia dạng đúng của từ trong ngoặc (Câu 32–41)', startIdx: 31, endIdx: 40 },
];

export const STANDALONE_EXAM_11: ExamPaper = {
  id: 'standalone_exam_hk1_ref_1',
  code: 'Đề tham khảo số 1',
  title: 'Đề cương Ôn tập Cuối kì 1 Tiếng Anh 8 Global Success — Đề thi tham khảo số 1',
  sourceLabel: 'Nguồn: 2048.vn · Bản thi tương tác tạo mới độc lập (41 câu · 7 trang PDF)',
  year: 'Global Success 8',
  durationMinutes: 45,
  difficulty: 'Chuẩn đề thi',
  description:
    'Trọn vẹn 41 câu hỏi theo 4 phần (8 mục bài tập) của Đề thi tham khảo số 1: Nghe hiểu Lễ hội Cồng chiêng Tây Nguyên có phát âm thanh, Đọc hiểu Times Square & Chợ phiên vùng cao, Viết lại câu ≤ 3 từ, Kỹ năng viết đoạn văn (kèm bài mẫu 95 từ), Ngữ âm, Trắc nghiệm và 10 câu chia dạng từ.',
  questions: [
    // =========================================================================
    // PART I. LISTENING — GONG FESTIVAL (QUESTIONS 1–5)
    // =========================================================================
    {
      id: 'se11_q1',
      unit: 5,
      category: 'Nghe hiểu',
      type: 'LISTEN_CHOICE',
      instruction:
        'I. LISTENING — Listen to some information about a festival. Circle the best answer A, B, or C. You will listen TWICE.',
      audioScript: GONG_FESTIVAL_AUDIO_SCRIPT,
      questionText: '1. How often does the Gong Festival take place?',
      options: ['Every year.', 'Every five years.', 'Twice a year.'],
      correctAnswer: 'Every year.',
      explanation:
        'Thông tin trong bài nghe: "This colourful cultural festival takes place every year on a rotating basis among the five provinces of the Central Highlands in Viet Nam." → Lễ hội diễn ra hằng năm (Every year) → Chọn A.',
    },
    {
      id: 'se11_q2',
      unit: 5,
      category: 'Nghe hiểu',
      type: 'LISTEN_CHOICE',
      instruction:
        'I. LISTENING — Listen to some information about a festival. Circle the best answer A, B, or C. You will listen TWICE.',
      audioScript: GONG_FESTIVAL_AUDIO_SCRIPT,
      questionText: '2. Why are gongs used in many ceremonies?',
      options: [
        'Because people believe they can help connect with gods.',
        'Because they can produce heavy rhythm.',
        'Because people can dance to them.',
      ],
      correctAnswer: 'Because people believe they can help connect with gods.',
      explanation:
        'Thông tin trong bài nghe: "gongs are sacred musical instruments used in many important ceremonies because people believe their sounds can help connect humans with the gods..." → Chọn A.',
    },
    {
      id: 'se11_q3',
      unit: 5,
      category: 'Nghe hiểu',
      type: 'LISTEN_CHOICE',
      instruction:
        'I. LISTENING — Listen to some information about a festival. Circle the best answer A, B, or C. You will listen TWICE.',
      audioScript: GONG_FESTIVAL_AUDIO_SCRIPT,
      questionText: "3. What is different about this year's festival?",
      options: [
        'It has been the first festival since the culture of gongs was recognised by UNESCO.',
        'Foreigners will perform at the festival.',
        'People can take photos at the festival.',
      ],
      correctAnswer: 'Foreigners will perform at the festival.',
      explanation:
        'Thông tin trong bài nghe: "What makes this year\'s festival especially different is that for the first time, foreign gong artists from neighbouring countries will join and perform alongside Vietnamese artists." → Chọn B.',
    },
    {
      id: 'se11_q4',
      unit: 5,
      category: 'Nghe hiểu',
      type: 'LISTEN_CHOICE',
      instruction:
        'I. LISTENING — Listen to some information about a festival. Circle the best answer A, B, or C. You will listen TWICE.',
      audioScript: GONG_FESTIVAL_AUDIO_SCRIPT,
      questionText: '4. What can people do at the festival?',
      options: [
        'They have a chance to win a prize.',
        'They can buy gongs from different ethnic groups.',
        'They can attend a gong culture exhibition.',
      ],
      correctAnswer: 'They can attend a gong culture exhibition.',
      explanation:
        'Thông tin trong bài nghe: "During the festival, visitors can enjoy exciting street parades, traditional dances, and attend a gong culture exhibition to learn about ancient gongs." → Chọn C.',
    },
    {
      id: 'se11_q5',
      unit: 5,
      category: 'Nghe hiểu',
      type: 'LISTEN_CHOICE',
      instruction:
        'I. LISTENING — Listen to some information about a festival. Circle the best answer A, B, or C. You will listen TWICE.',
      audioScript: GONG_FESTIVAL_AUDIO_SCRIPT,
      questionText: '5. What will happen if the festival is a success?',
      options: [
        'The festival will happen more regularly.',
        'Gong artists from other countries will visit more often.',
        'The festival will be held in other countries.',
      ],
      correctAnswer: 'Gong artists from other countries will visit more often.',
      explanation:
        'Thông tin cuối bài nghe: "if this year\'s festival is a great success, gong artists from other countries will visit and participate more often in the future." → Chọn B.',
    },

    // =========================================================================
    // PART II · TASK 1. READING COMPREHENSION — TIMES SQUARE (QUESTIONS 6–10)
    // =========================================================================
    {
      id: 'se11_q6',
      unit: 5,
      category: 'Đọc hiểu',
      type: 'MCQ',
      instruction:
        'II. READING — TASK 1. Read the passage. Circle the best answer A, B, or C to each of the questions.',
      passageTitle: "New Year's Eve at Times Square",
      passageText: TIMES_SQUARE_PASSAGE,
      questionText: '6. What is the passage mainly about?',
      options: [
        'A way to enjoy the ball drop at Times Square.',
        'A farewell party to celebrate New Year in the USA.',
        "A special New Year's Eve event in New York City.",
      ],
      correctAnswer: "A special New Year's Eve event in New York City.",
      explanation:
        'Toàn bài miêu tả sự kiện thả quả cầu ánh sáng đêm Giao thừa (New Year\'s Eve ball drop) đặc biệt tại Quảng trường Thời đại, Thành phố New York → Chọn C.',
    },
    {
      id: 'se11_q7',
      unit: 5,
      category: 'Đọc hiểu',
      type: 'MCQ',
      instruction:
        'II. READING — TASK 1. Read the passage. Circle the best answer A, B, or C to each of the questions.',
      passageTitle: "New Year's Eve at Times Square",
      passageText: TIMES_SQUARE_PASSAGE,
      questionText: '7. What does the word "they" in line 1 mean?',
      options: ['The fireworks.', 'The sacred moments.', 'The states.'],
      correctAnswer: 'The fireworks.',
      explanation:
        'Câu 1: "When the fireworks light up the sky across the states in America, they signalise the transition moment..." → Đại từ "they" thay cho chủ ngữ "the fireworks" (pháo hoa) → Chọn A.',
    },
    {
      id: 'se11_q8',
      unit: 5,
      category: 'Đọc hiểu',
      type: 'MCQ',
      instruction:
        'II. READING — TASK 1. Read the passage. Circle the best answer A, B, or C to each of the questions.',
      passageTitle: "New Year's Eve at Times Square",
      passageText: TIMES_SQUARE_PASSAGE,
      questionText: '8. What does the ball drop create?',
      options: [
        'The flocks of cheerful people.',
        'The cold rain at midnight.',
        'The shower of pieces of coloured paper.',
      ],
      correctAnswer: 'The shower of pieces of coloured paper.',
      explanation:
        'Thông tin đoạn 1: "It\'s fantastic to see the confetti rain down over the square..." Trong đó "confetti" = mưa giấy màu ("the shower of pieces of coloured paper") → Chọn C.',
    },
    {
      id: 'se11_q9',
      unit: 5,
      category: 'Đọc hiểu',
      type: 'MCQ',
      instruction:
        'II. READING — TASK 1. Read the passage. Circle the best answer A, B, or C to each of the questions.',
      passageTitle: "New Year's Eve at Times Square",
      passageText: TIMES_SQUARE_PASSAGE,
      questionText: '9. When do people start to arrive at Times Square?',
      options: ['At 2 p.m.', 'At midnight.', 'In the evening.'],
      correctAnswer: 'At 2 p.m.',
      explanation:
        'Thông tin đoạn 2: "numerous flocks of New Year\'s Eve celebrants, beginning to head for the square at 2 p.m., join the big celebratory party..." → Mọi người bắt đầu đến lúc 2 giờ chiều → Chọn A.',
    },
    {
      id: 'se11_q10',
      unit: 5,
      category: 'Đọc hiểu',
      type: 'MCQ',
      instruction:
        'II. READING — TASK 1. Read the passage. Circle the best answer A, B, or C to each of the questions.',
      passageTitle: "New Year's Eve at Times Square",
      passageText: TIMES_SQUARE_PASSAGE,
      questionText: '10. Which of the following is TRUE about the ball drop event?',
      options: [
        'There is no live music performance before the event.',
        'People can sit on the rooftop of a building to watch the event.',
        "It's comfortable for revellers to wait for the event on a cold night.",
      ],
      correctAnswer: 'People can sit on the rooftop of a building to watch the event.',
      explanation:
        'Thông tin đoạn 2: "observe the event on the rooftops of luxury high buildings." (Câu A sai vì có live music performances; Câu C sai vì "it\'s inconvenient to wait long hours in cold weather") → Chọn B.',
    },

    // =========================================================================
    // PART II · TASK 2. OPEN CLOZE — HILL TRIBAL MARKETS (QUESTIONS 11–15)
    // =========================================================================
    {
      id: 'se11_q11',
      unit: 4,
      category: 'Đọc hiểu',
      type: 'FILL_BLANK',
      instruction: 'TASK 2. Complete the reading passage. Write ONE suitable word in each blank.',
      passageTitle: 'Hill Tribal Markets in Northern Viet Nam',
      passageText: HILL_TRIBAL_MARKETS_PASSAGE,
      questionText:
        '11. Every year, these unique markets attract millions of holidaymakers who love finding out the culture of ethnic (1) ___________ groups like the Tay, the Hmong, etc.',
      correctAnswer: 'minority',
      hint: 'Cụm từ Unit 4 chỉ "các nhóm dân tộc thiểu số": ethnic _______ groups.',
      explanation:
        'Cụm danh từ chuẩn Unit 4: "ethnic minority groups" (các nhóm dân tộc thiểu số) → Điền "minority".',
    },
    {
      id: 'se11_q12',
      unit: 4,
      category: 'Đọc hiểu',
      type: 'FILL_BLANK',
      instruction: 'TASK 2. Complete the reading passage. Write ONE suitable word in each blank.',
      passageTitle: 'Hill Tribal Markets in Northern Viet Nam',
      passageText: HILL_TRIBAL_MARKETS_PASSAGE,
      questionText:
        '12. Most flea markets take place once a week, from early morning till noon due to the inconvenience of long (2) ___________ between neighbouring communities.',
      correctAnswer: 'distances',
      acceptableAnswers: ['distance'],
      hint: 'Danh từ chỉ "khoảng cách địa lý" xa xôi giữa các cộng đồng lân cận.',
      explanation:
        'Chợ phiên chỉ họp một lần mỗi tuần do sự bất tiện của khoảng cách xa xôi giữa các bản làng → "long distances" (hoặc "distance") → Điền "distances".',
    },
    {
      id: 'se11_q13',
      unit: 4,
      category: 'Đọc hiểu',
      type: 'FILL_BLANK',
      instruction: 'TASK 2. Complete the reading passage. Write ONE suitable word in each blank.',
      passageTitle: 'Hill Tribal Markets in Northern Viet Nam',
      passageText: HILL_TRIBAL_MARKETS_PASSAGE,
      questionText:
        '13. Hence, on the market days, these places are quite crowded (3) ___________ trade activities.',
      correctAnswer: 'with',
      hint: 'Giới từ luôn đi sau tính từ "crowded" (đông đúc, nhộn nhịp với...).',
      explanation:
        'Cấu trúc tính từ + giới từ: "be crowded with + N" (đông đúc, tấp nập với...) → Điền "with".',
    },
    {
      id: 'se11_q14',
      unit: 4,
      category: 'Đọc hiểu',
      type: 'FILL_BLANK',
      instruction: 'TASK 2. Complete the reading passage. Write ONE suitable word in each blank.',
      passageTitle: 'Hill Tribal Markets in Northern Viet Nam',
      passageText: HILL_TRIBAL_MARKETS_PASSAGE,
      questionText:
        "14. It's also a special occasion for the ethnic people to (4) ___________ dressed in nice colourful clothes woven by skilled women, which motivates tourists to purchase brocatelle products for their own use.",
      correctAnswer: 'get',
      acceptableAnswers: ['be'],
      hint: 'Cụm động từ mang nghĩa "mặc quần áo / diện trang phục": ____ dressed in...',
      explanation:
        'Cụm động từ cố định: "get dressed in + trang phục" (mặc, diện trang phục gì) → Điền "get".',
    },
    {
      id: 'se11_q15',
      unit: 4,
      category: 'Đọc hiểu',
      type: 'FILL_BLANK',
      instruction: 'TASK 2. Complete the reading passage. Write ONE suitable word in each blank.',
      passageTitle: 'Hill Tribal Markets in Northern Viet Nam',
      passageText: HILL_TRIBAL_MARKETS_PASSAGE,
      questionText:
        "15. What's more, (5) ___________ exciting cultural events also happen at the fairs to serve the locals and tourists.",
      correctAnswer: 'many',
      acceptableAnswers: ['some', 'several', 'other', 'various'],
      hint: 'Lượng từ đứng trước danh từ đếm được số nhiều "exciting cultural events" (nhiều sự kiện văn hóa).',
      explanation:
        'Trước danh từ đếm được số nhiều "exciting cultural events" dùng lượng từ "many" (hoặc "some / several / various") mang nghĩa nhiều sự kiện văn hóa thú vị → Điền "many".',
    },

    // =========================================================================
    // PART III · TASK 1. REWRITE ≤ 3 WORDS (QUESTIONS 16–20)
    // =========================================================================
    {
      id: 'se11_q16',
      unit: 1,
      category: 'Viết & Sắp xếp câu',
      type: 'FILL_BLANK',
      instruction:
        'III. WRITING — TASK 1. Complete the second sentence so that it means the same as the first. Use the word in brackets and do not change it. Write NO MORE THAN THREE WORDS.',
      questionText:
        '16. Some students love riding bicycles around the lake in their free time.\n=> Some students __________ riding bicycles around the lake in their free time. (KEEN)',
      correctAnswer: 'are keen on',
      hint: 'Cấu trúc Unit 1: love + V-ing = be keen on + V-ing (chủ ngữ số nhiều "Some students").',
      explanation:
        'Cấu trúc đồng nghĩa Unit 1: "love + V-ing" = "be keen on + V-ing". Chủ ngữ số nhiều "Some students" → "are keen on".',
    },
    {
      id: 'se11_q17',
      unit: 4,
      category: 'Viết & Sắp xếp câu',
      type: 'FILL_BLANK',
      instruction:
        'III. WRITING — TASK 1. Complete the second sentence so that it means the same as the first. Use the word in brackets and do not change it. Write NO MORE THAN THREE WORDS.',
      questionText:
        '17. The ancient pagoda in this area is a very popular tourist destination.\n=> This area __________ its ancient pagoda. (FAMOUS)',
      correctAnswer: 'is famous for',
      hint: 'Cụm tính từ mang nghĩa "nổi tiếng về điều gì" (3 từ, chủ ngữ số ít "This area").',
      explanation:
        'Cấu trúc: "be famous for + N" (nổi tiếng vì cái gì). Chủ ngữ số ít "This area" → "is famous for".',
    },
    {
      id: 'se11_q18',
      unit: 3,
      category: 'Viết & Sắp xếp câu',
      type: 'FILL_BLANK',
      instruction:
        'III. WRITING — TASK 1. Complete the second sentence so that it means the same as the first. Use the word in brackets and do not change it. Write NO MORE THAN THREE WORDS.',
      questionText:
        '18. This website can give us a variety of ways to deal with stress.\n=> This website can __________ a variety of ways to deal with stress. (PROVIDE)',
      correctAnswer: 'provide us with',
      hint: 'Cấu trúc: give sb sth = provide sb with sth (cung cấp cho ai cái gì).',
      explanation:
        'Cấu trúc đồng nghĩa: "give + O (us) + sth" = "provide + O (us) + with + sth" → "provide us with".',
    },
    {
      id: 'se11_q19',
      unit: 4,
      category: 'Viết & Sắp xếp câu',
      type: 'FILL_BLANK',
      instruction:
        'III. WRITING — TASK 1. Complete the second sentence so that it means the same as the first. Use the word in brackets and do not change it. Write NO MORE THAN THREE WORDS.',
      questionText:
        '19. How much does the wooden statue cost?\n=> What __________ of the wooden statue? (PRICE)',
      correctAnswer: 'is the price',
      hint: 'Hỏi giá tiền bằng danh từ "price": What is the price of...?',
      explanation:
        'Cấu trúc hỏi giá tiền tương đương: "How much does X cost?" = "What is the price of X?" → "is the price".',
    },
    {
      id: 'se11_q20',
      unit: 2,
      category: 'Viết & Sắp xếp câu',
      type: 'FILL_BLANK',
      instruction:
        'III. WRITING — TASK 1. Complete the second sentence so that it means the same as the first. Use the word in brackets and do not change it. Write NO MORE THAN THREE WORDS.',
      questionText:
        '20. The young farmer works faster than the old one.\n=> The old farmer __________ than the young one. (SLOWLY)',
      correctAnswer: 'works more slowly',
      hint: 'So sánh hơn của trạng từ dài "slowly" đi với động từ chia số ít "works".',
      explanation:
        'Người nông dân trẻ làm việc nhanh hơn người nông dân già = Người nông dân già làm việc chậm hơn người trẻ → "works more slowly".',
    },

    // =========================================================================
    // PART III · TASK 2. PARAGRAPH WRITING SKILLS (QUESTION 21)
    // =========================================================================
    {
      id: 'se11_q21',
      unit: 1,
      category: 'Viết & Sắp xếp câu',
      type: 'MCQ',
      instruction:
        'TASK 2. Đề tự luận gốc: Write a paragraph (80–100 words) about the advantages and disadvantages of playing online games in leisure time (Cues: Advantages · Disadvantages · What gamers should/should not do). Chọn phương án dàn ý đầy đủ và chặt chẽ nhất cho bài viết:',
      questionText:
        '21. Which outline best covers ALL THREE required cues for the 80–100 word paragraph about playing online games?',
      options: [
        'Only list 5 popular online games and explain how to download them on a smartphone.',
        'State benefits (relaxing, improving reflexes/teamwork), drawbacks (eye strain, addiction, neglecting study), and balanced advice (set time limits, do outdoor activities).',
        'Argue that online games have zero advantages and students should never use the Internet.',
        'Describe a traditional folk game in the countryside and invite friends to play it.',
      ],
      correctAnswer:
        'State benefits (relaxing, improving reflexes/teamwork), drawbacks (eye strain, addiction, neglecting study), and balanced advice (set time limits, do outdoor activities).',
      explanation:
        'Đoạn văn mẫu chuẩn (95 từ) đủ cả 3 ý gợi ý để bạn tham khảo: "Playing online games in leisure time has both advantages and disadvantages. On the one hand, games help students relax after stressful school hours, improve quick thinking, and make friends through teamwork. On the other hand, spending too much time gaming can cause eye strain, sleep problems, and make teenagers neglect their studies or become addicted. Therefore, gamers should set a strict daily time limit, take regular breaks, and balance gaming with outdoor sports and family activities. They should not play late at night or choose violent games." → Chọn B.',
    },

    // =========================================================================
    // PART IV · TASK 1. PRONUNCIATION (QUESTIONS 22–25)
    // =========================================================================
    {
      id: 'se11_q22',
      unit: 1,
      category: 'Phát âm & Trọng âm',
      type: 'MCQ',
      instruction:
        'IV. LANGUAGE FOCUS — TASK 1. Choose the word with a different way of pronunciation in the underlined part.',
      questionText: '22. Choose the word with a different underlined sound:',
      options: ['g[u]oo[/u]d', 'b[u]oo[/u]k', 'c[u]oo[/u]k', 'c[u]oo[/u]l'],
      correctAnswer: 'c[u]oo[/u]l',
      explanation:
        'Cặp âm Unit 1 (/ʊ/ và /uː/): D. cool /kuːl/ phát âm là /uː/ dài; các từ A. good /ɡʊd/, B. book /bʊk/, C. cook /kʊk/ đều phát âm là /ʊ/ ngắn → Chọn D.',
    },
    {
      id: 'se11_q23',
      unit: 1,
      category: 'Phát âm & Trọng âm',
      type: 'MCQ',
      instruction:
        'IV. LANGUAGE FOCUS — TASK 1. Choose the word with a different way of pronunciation in the underlined part.',
      questionText: '23. Choose the word with a different underlined sound:',
      options: ['det[u]e[/u]st', 'pref[u]e[/u]r', 'conn[u]e[/u]ct', 'd[u]e[/u]corate'],
      correctAnswer: 'pref[u]e[/u]r',
      explanation:
        'B. prefer /prɪˈfɜːr/ có phần gạch chân phát âm là /ɜː/; các từ A. detest /dɪˈtest/, C. connect /kəˈnekt/, D. decorate /ˈdekəreɪt/ đều phát âm là /e/ → Chọn B.',
    },
    {
      id: 'se11_q24',
      unit: 2,
      category: 'Phát âm & Trọng âm',
      type: 'MCQ',
      instruction:
        'IV. LANGUAGE FOCUS — TASK 1. Choose the word with a different way of pronunciation in the underlined part.',
      questionText: '24. Choose the word with a different underlined sound:',
      options: ['[u]e[/u]njoy', 'harv[u]e[/u]st', 'r[u]e[/u]vive', 'c[u]e[/u]lebrate'],
      correctAnswer: 'c[u]e[/u]lebrate',
      explanation:
        'D. celebrate /ˈselɪbreɪt/ có chữ "e" đầu tiên phát âm là /e/; các từ A. enjoy /ɪnˈdʒɔɪ/, B. harvest /ˈhɑːvɪst/, C. revive /rɪˈvaɪv/ đều phát âm là /ɪ/ → Chọn D.',
    },
    {
      id: 'se11_q25',
      unit: 4,
      category: 'Phát âm & Trọng âm',
      type: 'MCQ',
      instruction:
        'IV. LANGUAGE FOCUS — TASK 1. Choose the word with a different way of pronunciation in the underlined part.',
      questionText: '25. Choose the word with a different underlined sound:',
      options: ['ar[u]ea[/u]', 'w[u]ea[/u]ve', 'f[u]ea[/u]ture', 'rel[u]ea[/u]se'],
      correctAnswer: 'ar[u]ea[/u]',
      explanation:
        'A. area /ˈeəriə/ có "ea" phát âm là /iə/; các từ B. weave /wiːv/, C. feature /ˈfiːtʃər/, D. release /rɪˈliːs/ đều có "ea" phát âm là /iː/ → Chọn A.',
    },

    // =========================================================================
    // PART IV · TASK 2. MULTIPLE CHOICE (QUESTIONS 26–31)
    // =========================================================================
    {
      id: 'se11_q26',
      unit: 6,
      category: 'Từ vựng & Giao tiếp',
      type: 'MCQ',
      instruction: 'TASK 2. Choose the best option to complete each sentence. Circle A, B, C, or D.',
      questionText:
        '26. Just like in Alaska, ___________ used to be the most popular means of transport in this cold and snowy area.',
      options: ['trains', 'ships', 'dogsleds', 'horse carts'],
      correctAnswer: 'dogsleds',
      explanation:
        'Từ vựng Unit 6: ở vùng băng tuyết lạnh giá như Alaska ("cold and snowy area"), phương tiện truyền thống đặc trưng là xe trượt tuyết chó kéo → "dogsleds" → Chọn C.',
    },
    {
      id: 'se11_q27',
      unit: 6,
      category: 'Từ vựng & Giao tiếp',
      type: 'MCQ',
      instruction: 'TASK 2. Choose the best option to complete each sentence. Circle A, B, C, or D.',
      questionText:
        '27. Teachers hope young learners will not make a bad ___________ of using mobile phones too much!',
      options: ['practice', 'tradition', 'custom', 'habit'],
      correctAnswer: 'habit',
      explanation:
        'Cụm từ cố định (collocation): "make a (bad) habit of + V-ing" (tạo thành thói quen xấu là làm gì) → Chọn D.',
    },
    {
      id: 'se11_q28',
      unit: 5,
      category: 'Từ vựng & Giao tiếp',
      type: 'MCQ',
      instruction: 'TASK 2. Choose the best option to complete each sentence. Circle A, B, C, or D.',
      questionText: '28. ___________, Vietnamese children receive lucky money on Tet holiday.',
      options: ['Tradition', 'Traditional', 'Traditionally', 'Traditionalism'],
      correctAnswer: 'Traditionally',
      explanation:
        'Đứng đầu câu, ngăn cách với mệnh đề chính bằng dấu phẩy để bổ nghĩa cho cả câu → cần trạng từ "Traditionally" (Theo truyền thống) → Chọn C.',
    },
    {
      id: 'se11_q29',
      unit: 4,
      category: 'Từ vựng & Giao tiếp',
      type: 'MCQ',
      instruction: 'TASK 2. Choose the best option to complete each sentence. Circle A, B, C, or D.',
      questionText:
        '29. These villagers often gather in this ___________ in special cultural events.',
      options: ['flat', 'villa', 'resort', 'communal house'],
      correctAnswer: 'communal house',
      explanation:
        'Từ vựng Unit 4: dân làng thường tụ họp trong các sự kiện văn hóa đặc biệt tại nhà rông / đình làng → "communal house" → Chọn D.',
    },
    {
      id: 'se11_q30',
      unit: 4,
      category: 'Từ vựng & Giao tiếp',
      type: 'MCQ',
      instruction: 'TASK 2. Choose the best option to complete each sentence. Circle A, B, C, or D.',
      questionText:
        "30. What a beautiful bamboo house! I've heard a lot ___________ it but I can't imagine how beautiful it is!",
      options: ['from', 'about', 'on', 'that'],
      correctAnswer: 'about',
      explanation:
        'Cụm động từ: "hear a lot about + sth" (nghe nói nhiều về điều gì). (Lưu ý: "hear from sb" là nhận tin từ ai) → Chọn B.',
    },
    {
      id: 'se11_q31',
      unit: 3,
      category: 'Ngữ pháp',
      type: 'MCQ',
      instruction: 'TASK 2. Choose the best option to complete each sentence. Circle A, B, C, or D.',
      questionText:
        '31. Students prefer modern technology ___________ it can help them learn in a more convenient and comfortable way.',
      options: ['as', 'because of', 'due to', 'such as'],
      correctAnswer: 'as',
      explanation:
        'Phía sau chỗ trống là một mệnh đề đầy đủ ("it can help them...") chỉ nguyên nhân → dùng liên từ "as" (= because). "because of" và "due to" chỉ đi với danh từ/cụm danh từ → Chọn A.',
    },

    // =========================================================================
    // PART IV · TASK 3. CORRECT WORD / VERB FORM (QUESTIONS 32–41)
    // =========================================================================
    {
      id: 'se11_q32',
      unit: 1,
      category: 'Ngữ pháp',
      type: 'FILL_BLANK',
      instruction: 'TASK 3. Fill each blank with the correct form of the word in brackets.',
      questionText: '32. Young students are fond of ______ (use) tablets when studying online.',
      correctAnswer: 'using',
      hint: 'Sau giới từ "of" trong "be fond of" động từ luôn chia dạng V-ing.',
      explanation:
        'Cấu trúc Unit 1: "be fond of + V-ing" (yêu thích làm gì) → "using".',
    },
    {
      id: 'se11_q33',
      unit: 2,
      category: 'Ngữ pháp',
      type: 'FILL_BLANK',
      instruction: 'TASK 3. Fill each blank with the correct form of the word in brackets.',
      questionText: '33. Combine harvesters are used to help farmers _____ (work) faster.',
      correctAnswer: 'work',
      acceptableAnswers: ['to work'],
      hint: 'Cấu trúc: help + sb + V-nguyên mẫu (hoặc to V).',
      explanation:
        'Cấu trúc: "help + O (farmers) + V-bare / to V" → "work" (hoặc "to work").',
    },
    {
      id: 'se11_q34',
      unit: 2,
      category: 'Ngữ pháp',
      type: 'FILL_BLANK',
      instruction: 'TASK 3. Fill each blank with the correct form of the word in brackets.',
      questionText:
        '34. People now prefer living in the country to living in the city because the air there is much ________ (fresh).',
      correctAnswer: 'fresher',
      hint: 'Trước chỗ trống có từ nhấn mạnh so sánh hơn "much" + tính từ ngắn "fresh".',
      explanation:
        'Trạng từ "much" đứng trước so sánh hơn để nhấn mạnh (trong lành hơn nhiều). Tính từ ngắn "fresh" → "fresher".',
    },
    {
      id: 'se11_q35',
      unit: 2,
      category: 'Ngữ pháp',
      type: 'FILL_BLANK',
      instruction: 'TASK 3. Fill each blank with the correct form of the word in brackets.',
      questionText: '35. When I reached the farm, my aunt was busy ________ (milk) cows.',
      correctAnswer: 'milking',
      hint: 'Cấu trúc cố định: be busy + V-ing (bận rộn làm gì).',
      explanation:
        'Cấu trúc: "be busy + V-ing" (bận làm việc gì) → "was busy milking cows" (đang bận vắt sữa bò).',
    },
    {
      id: 'se11_q36',
      unit: 6,
      category: 'Ngữ pháp',
      type: 'FILL_BLANK',
      instruction: 'TASK 3. Fill each blank with the correct form of the word in brackets.',
      questionText:
        '36. When Mai was young, she often _______ (buy) pasta and cheese at this supermarket.',
      correctAnswer: 'bought',
      hint: 'Thói quen trong quá khứ ("When Mai was young") → chia Quá khứ đơn của động từ bất quy tắc "buy".',
      explanation:
        'Mệnh đề "When Mai was young" xác định thời điểm quá khứ → chia thì Quá khứ đơn. Động từ bất quy tắc: buy → "bought".',
    },
    {
      id: 'se11_q37',
      unit: 3,
      category: 'Ngữ pháp',
      type: 'FILL_BLANK',
      instruction: 'TASK 3. Fill each blank with the correct form of the word in brackets.',
      questionText:
        "37. Minh thinks that it's great _______ (use) social media for class discussion and group work.",
      correctAnswer: 'to use',
      hint: 'Cấu trúc chủ ngữ giả: It + be + adj + to V.',
      explanation:
        'Cấu trúc: "It is + adj (great) + to V" (thật tuyệt khi làm gì) → "to use".',
    },
    {
      id: 'se11_q38',
      unit: 3,
      category: 'Ngữ pháp',
      type: 'FILL_BLANK',
      instruction: 'TASK 3. Fill each blank with the correct form of the word in brackets.',
      questionText: '38. Whenever you are bullied, you should _____ (talk) to your teachers.',
      correctAnswer: 'talk',
      hint: 'Sau động từ khuyết thiếu "should" luôn dùng động từ nguyên mẫu không to.',
      explanation:
        'Sau động từ khuyết thiếu "should" (nên) động từ giữ nguyên mẫu không "to" → "talk".',
    },
    {
      id: 'se11_q39',
      unit: 3,
      category: 'Ngữ pháp',
      type: 'FILL_BLANK',
      instruction: 'TASK 3. Fill each blank with the correct form of the word in brackets.',
      questionText:
        '39. ________ (walk) around areas with green trees and fresh air can help stressed people feel better.',
      correctAnswer: 'Walking',
      hint: 'Động từ làm chủ ngữ đầu câu chia ở dạng danh động từ (V-ing).',
      explanation:
        'Vị trí chủ ngữ đứng đầu câu trước cụm động từ "can help" dùng danh động từ V-ing (Gerund) → "Walking" (Việc đi bộ quanh những nơi có cây xanh...).',
    },
    {
      id: 'se11_q40',
      unit: 5,
      category: 'Ngữ pháp',
      type: 'FILL_BLANK',
      instruction: 'TASK 3. Fill each blank with the correct form of the word in brackets.',
      questionText:
        '40. During Tet holiday, many Vietnamese families visit pagodas __________ (frequently) than on other occasions.',
      correctAnswer: 'more frequently',
      hint: 'Có "than" → so sánh hơn của trạng từ dài "frequently".',
      explanation:
        'Có từ "than" chỉ so sánh hơn; "frequently" là trạng từ dài (3 âm tiết, đuôi -ly) → "more frequently" (thường xuyên hơn).',
    },
    {
      id: 'se11_q41',
      unit: 6,
      category: 'Ngữ pháp',
      type: 'FILL_BLANK',
      instruction: 'TASK 3. Fill each blank with the correct form of the word in brackets.',
      questionText:
        '41. Unless you stop using your tablets before bedtime, you __________ (not be) able to sleep better.',
      correctAnswer: 'will not be',
      acceptableAnswers: ["won't be"],
      hint: 'Câu điều kiện loại 1 với "Unless": vế điều kiện ở hiện tại đơn → vế chính chia tương lai đơn phủ định.',
      explanation:
        'Câu điều kiện loại 1 (Unit 6): Unless + S + V(hiện tại đơn), S + will/won\'t + V-nguyên mẫu → "will not be" (hoặc "won\'t be").',
    },
  ],
};
