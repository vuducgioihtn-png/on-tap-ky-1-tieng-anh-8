import { ExamPaper } from '../types';
import { ExamSectionRange } from './standaloneExam1Data';

export const STANDALONE_EXAM_4_PDF_HREF =
  '/assets/aistudio/de-thi-hoc-ki-1-tieng-anh-8-global-success-de-so-4-1701937471_c50799d2.pdf';

const SPORTS_BAG_NOTE_PASSAGE = `Please look for: sports bag
• Name of child: Daisy (6) …………………………
• Colour of bag: (7) ………………………………
• The bag was: next to (8) ………………………
• Inside the bag was: a (9) ………………………
• Child's address: (10) ………………… Top Street`;

const CUSTOMS_CLOZE_PASSAGE = `Each country has its own special traditions and customs just as individuals have their own (26) _____ and daily routines. Many people find it difficult to get used to the customs of another country (27) ____ they go abroad. For example, in some Asian countries, people do not usually finish everything on their plates, because it is a (28) _____ that they have not had enough to eat. Visitors from the West find it difficult to (29) ______ used to this, because they usually eat everything up to show that they liked it. When an Asian host sees their (30) _____ plates, he usually assumes that they want more.`;

const VIET_MARKETS_PASSAGE = `In Viet Nam, a market is a trading place, but many markets are not only about buying and selling things. They reflect the life of the community. A traditional market is a social gathering point for people of all ages and it is a new and exciting experience for children, a trading place for local craftsmen, and a chance for young people to meet. People go to the traditional market not only to buy and sell things but also to eat, drink, play games, and socialize. For example, if you go to Sa Pa Market, which is the highlands in the north of Viet Nam, you can see people wearing their nicest clothes and spending all day long at the market. They buy things, play the flute, dance, and sing. This is also a time to meet, make friends or look for lovers. That is why this kind of gathering is also called "Love Market". Some other countryside markets in the Mekong Delta are held on boats. Most of the goods are sold at a floating market. The most exciting time is in the early morning when boats arrive loaded up with agricultural products.`;

export const STANDALONE_EXAM_4_SECTIONS: ExamSectionRange[] = [
  { id: 'e4_ex1', label: 'Ex 1', title: 'Nghe hiểu · Chọn tranh đúng (Câu 1–5)', startIdx: 0, endIdx: 4 },
  { id: 'e4_ex2', label: 'Ex 2', title: 'Nghe hiểu · Điền phiếu tìm túi thể thao (Câu 6–10)', startIdx: 5, endIdx: 9 },
  { id: 'e4_ex3', label: 'Ex 3', title: 'Ngữ âm · Phát âm khác (Câu 11–12)', startIdx: 10, endIdx: 11 },
  { id: 'e4_ex4', label: 'Ex 4', title: 'Trọng âm khác (Câu 13–14)', startIdx: 12, endIdx: 13 },
  { id: 'e4_ex5', label: 'Ex 5', title: 'Trắc nghiệm Từ vựng, Ngữ pháp & Giao tiếp (Câu 15–25)', startIdx: 14, endIdx: 24 },
  { id: 'e4_ex6', label: 'Ex 6', title: 'Đọc điền từ · Phong tục các nước (Câu 26–30)', startIdx: 25, endIdx: 29 },
  { id: 'e4_ex7', label: 'Ex 7', title: 'Đọc hiểu · Chợ truyền thống Việt Nam (Câu 31–35)', startIdx: 30, endIdx: 34 },
  { id: 'e4_ex8', label: 'Ex 8', title: 'Viết lại câu đồng nghĩa (Câu 36–40)', startIdx: 35, endIdx: 39 },
];

export const STANDALONE_EXAM_4: ExamPaper = {
  id: 'standalone_exam_hk1_de4',
  code: 'Đề thi HK1 · Đề số 4',
  title: 'Đề thi Học kì 1 — Đề số 4 (Tiếng Anh 8 Global Success)',
  sourceLabel: 'Biên soạn: Ban Chuyên môn Loigiaihay.com · Bản thi tương tác độc lập (21 trang)',
  year: 'Global Success 8',
  durationMinutes: 45,
  difficulty: 'Chuẩn đề thi',
  description:
    'Trọn vẹn 40 câu theo đúng 8 phần bài tập chuẩn đề thi chính thức: Nghe hiểu Part 1 (chọn tranh) & Part 2 (phiếu tìm túi thể thao của Daisy có phát âm thanh), Phát âm, Trọng âm, Trắc nghiệm 11 câu, Đọc điền từ Phong tục thế giới, Đọc hiểu Chợ truyền thống Việt Nam & Viết lại câu đồng nghĩa.',
  questions: [
    // =========================================================================
    // EXERCISE 1: LISTENING PART 1 — CHOOSE THE CORRECT PICTURE (QUESTIONS 1–5)
    // =========================================================================
    {
      id: 'se4_q1',
      unit: 1,
      category: 'Nghe hiểu',
      type: 'LISTEN_CHOICE',
      instruction:
        'Exercise 1. Listen and choose the correct picture (mô tả tương ứng với 3 hình A, B, C trong đề gốc).',
      audioScript:
        "I'd like to go for a long walk this morning. But it's raining. I know. Yesterday was sunny, but I wanted to watch the football on the television. Well, I don't want to come with you. It's not windy. But it's too cold for me.",
      questionText: "1. What's the weather like this morning?",
      options: [
        'Windy (Hình A: Trời nhiều gió)',
        'Sunny (Hình B: Trời nắng)',
        'Raining (Hình C: Trời đang mưa)',
      ],
      correctAnswer: 'Raining (Hình C: Trời đang mưa)',
      explanation:
        'Thông tin bài nghe: "But it\'s raining." (Nhưng sáng nay trời đang mưa; hôm qua mới nắng và hôm nay không có gió) → Chọn C.',
    },
    {
      id: 'se4_q2',
      unit: 2,
      category: 'Nghe hiểu',
      type: 'LISTEN_CHOICE',
      instruction: 'Exercise 1. Listen and choose the correct picture.',
      audioScript:
        "Mum, I can't find my shoes. They were in my bedroom. Where are they now? Do you know? Yes, I put them in the garden, Nick. You need to clean them. They're very dirty. Okay. Where can I do it? In the hall.",
      questionText: "2. Where are Nick's shoes now?",
      options: [
        'In the hall (Hình A: Ở sảnh / hành lang)',
        'In the garden (Hình B: Ở ngoài vườn)',
        'In the bedroom (Hình C: Trong phòng ngủ)',
      ],
      correctAnswer: 'In the garden (Hình B: Ở ngoài vườn)',
      explanation:
        'Thông tin bài nghe: "Yes, I put them in the garden, Nick. You need to clean them." (Mẹ đã để đôi giày của Nick ở ngoài vườn) → Chọn B.',
    },
    {
      id: 'se4_q3',
      unit: 1,
      category: 'Nghe hiểu',
      type: 'LISTEN_CHOICE',
      instruction: 'Exercise 1. Listen and choose the correct picture.',
      audioScript:
        "Hello, Daisy. Where are you now? Hello, Dad. I'm going to the shops. Are you with Mum? No, with Grandpa. We have to get a present for my friend in my class at school. Which friend? Tom.",
      questionText: "3. Who's going to the shops with Daisy?",
      options: [
        'Grandpa (Hình A: Ông nội)',
        'Dad (Hình B: Bố)',
        'Mum (Hình C: Mẹ)',
      ],
      correctAnswer: 'Grandpa (Hình A: Ông nội)',
      explanation:
        'Thông tin bài nghe: "Are you with Mum? — No, with Grandpa." (Daisy đang đi mua sắm cùng ông nội) → Chọn A.',
    },
    {
      id: 'se4_q4',
      unit: 2,
      category: 'Nghe hiểu',
      type: 'LISTEN_CHOICE',
      instruction: 'Exercise 1. Listen and choose the correct picture.',
      audioScript:
        "Oh, look. What's that inside this cage? Is it a lizard? No, they don't look like that. Is it a kind of snake? No, it's not. Oh look, it's a bat. Wow, I never saw one of those before.",
      questionText: "4. What's inside the cage?",
      options: [
        'A lizard (Hình A: Con thằn lằn)',
        'A bat (Hình B: Con dơi)',
        'A snake (Hình C: Con rắn)',
      ],
      correctAnswer: 'A bat (Hình B: Con dơi)',
      explanation:
        'Thông tin bài nghe: "No, it\'s not. Oh look, it\'s a bat." (Bên trong chiếc lồng là một con dơi) → Chọn B.',
    },
    {
      id: 'se4_q5',
      unit: 5,
      category: 'Nghe hiểu',
      type: 'LISTEN_CHOICE',
      instruction: 'Exercise 1. Listen and choose the correct picture.',
      audioScript:
        "It was my grandmother's birthday last Monday. Was it, Sally? My grandfather's birthday was last week too. He was 64. Sorry, I mean 65. Well, my grandmother's younger than that. She's only 57. Does she live near you, Sally? Yes, she does.",
      questionText: "5. How old is Sally's grandmother?",
      options: [
        '57 (Hình A: Bánh sinh nhật số 57)',
        '65 (Hình B: Bánh sinh nhật số 65)',
        '64 (Hình C: Bánh sinh nhật số 64)',
      ],
      correctAnswer: '57 (Hình A: Bánh sinh nhật số 57)',
      explanation:
        'Thông tin bài nghe: "Well, my grandmother\'s younger than that. She\'s only 57." (Bà của Sally mới 57 tuổi) → Chọn A.',
    },

    // =========================================================================
    // EXERCISE 2: LISTENING PART 2 — LOST SPORTS BAG (QUESTIONS 6–10)
    // =========================================================================
    {
      id: 'se4_q6',
      unit: 1,
      category: 'Nghe hiểu',
      type: 'FILL_BLANK',
      instruction: 'Exercise 2. Listen and write the missing information.',
      audioScript:
        "What's your name? It's Daisy. Daisy Fry. Do you spell that F-R-Y, Daisy? Yes, that's right.",
      passageTitle: 'Please look for: sports bag',
      passageText: SPORTS_BAG_NOTE_PASSAGE,
      questionText: '6. Name of child: Daisy ______',
      correctAnswer: 'Fry',
      acceptableAnswers: ['Fry', 'fry', 'Daisy Fry'],
      explanation:
        'Thông tin bài nghe: "It\'s Daisy. Daisy Fry. Do you spell that F-R-Y, Daisy? — Yes, that\'s right." → Đáp án: Fry.',
    },
    {
      id: 'se4_q7',
      unit: 1,
      category: 'Nghe hiểu',
      type: 'FILL_BLANK',
      instruction: 'Exercise 2. Listen and write the missing information.',
      audioScript:
        "And what colour is your bag, Daisy? It's orange and it's got my name on it. Orange, you say? Yes. Because we've got a yellow one here. No, that one isn't mine.",
      passageTitle: 'Please look for: sports bag',
      passageText: SPORTS_BAG_NOTE_PASSAGE,
      questionText: '7. Colour of bag: ______',
      correctAnswer: 'orange',
      acceptableAnswers: ['orange', 'Orange'],
      explanation:
        'Thông tin bài nghe: "It\'s orange and it\'s got my name on it." (Chiếc túi có màu cam, không phải màu vàng) → Đáp án: orange.',
    },
    {
      id: 'se4_q8',
      unit: 1,
      category: 'Nghe hiểu',
      type: 'FILL_BLANK',
      instruction: 'Exercise 2. Listen and write the missing information.',
      audioScript:
        'Now, where did you last have your bag? It was on the grass outside. Next to the swimming pool or the cafe? The swimming pool.',
      passageTitle: 'Please look for: sports bag',
      passageText: SPORTS_BAG_NOTE_PASSAGE,
      questionText: '8. The bag was: next to ______',
      correctAnswer: 'the swimming pool',
      acceptableAnswers: ['the swimming pool', 'swimming pool'],
      explanation:
        'Thông tin bài nghe: "Next to the swimming pool or the cafe? — The swimming pool." (Ở cạnh hồ bơi) → Đáp án: the swimming pool.',
    },
    {
      id: 'se4_q9',
      unit: 1,
      category: 'Nghe hiểu',
      type: 'FILL_BLANK',
      instruction: 'Exercise 2. Listen and write the missing information.',
      audioScript:
        "And what's inside your bag, Daisy? A towel. My mother bought it for my swimming lessons. Is that the only thing in your bag? A towel? Yes.",
      passageTitle: 'Please look for: sports bag',
      passageText: SPORTS_BAG_NOTE_PASSAGE,
      questionText: '9. Inside the bag was: a ______',
      correctAnswer: 'towel',
      acceptableAnswers: ['towel', 'a towel'],
      explanation:
        'Thông tin bài nghe: "A towel. My mother bought it for my swimming lessons." (Bên trong túi có một chiếc khăn tắm) → Đáp án: towel.',
    },
    {
      id: 'se4_q10',
      unit: 1,
      category: 'Nghe hiểu',
      type: 'FILL_BLANK',
      instruction: 'Exercise 2. Listen and write the missing information.',
      audioScript:
        'Now, where do you live? My address is 42 Top Street. Number 42. I know Top Street. Do you? Yes. Now I must look for your bag, Daisy. And you must be more careful with your things.',
      passageTitle: 'Please look for: sports bag',
      passageText: SPORTS_BAG_NOTE_PASSAGE,
      questionText: "10. Child's address: ______ Top Street",
      correctAnswer: '42',
      acceptableAnswers: ['42', 'forty-two', '42 Top Street'],
      explanation:
        'Thông tin bài nghe: "My address is 42 Top Street." (Địa chỉ số 42 phố Top Street) → Đáp án: 42.',
    },

    // =========================================================================
    // EXERCISE 3: PHONETICS — DIFFERENT SOUND (QUESTIONS 11–12)
    // =========================================================================
    {
      id: 'se4_q11',
      unit: 1,
      category: 'Phát âm & Trọng âm',
      type: 'MCQ',
      instruction: 'Exercise 3. Find the word which has a different sound in the part underlined.',
      questionText: '11. Choose the word whose underlined part is pronounced differently:',
      options: ['w[u]oo[/u]d', 'm[u]oo[/u]n', 'c[u]oo[/u]l', 's[u]oo[/u]n'],
      correctAnswer: 'w[u]oo[/u]d',
      explanation:
        'A. wood /wʊd/ phát âm là /ʊ/; các từ B. moon /muːn/, C. cool /kuːl/, D. soon /suːn/ đều phát âm là /uː/ → Chọn A.',
    },
    {
      id: 'se4_q12',
      unit: 4,
      category: 'Phát âm & Trọng âm',
      type: 'MCQ',
      instruction: 'Exercise 3. Find the word which has a different sound in the part underlined.',
      questionText: '12. Choose the word whose underlined part is pronounced differently:',
      options: ['[u]g[/u]irl', '[u]g[/u]ame', 'villa[u]g[/u]e', '[u]g[/u]arden'],
      correctAnswer: 'villa[u]g[/u]e',
      explanation:
        'C. village /ˈvɪlɪdʒ/ có chữ "g" phát âm là /dʒ/; các từ A. girl /ɡɜːl/, B. game /ɡeɪm/, D. garden /ˈɡɑːdn/ đều phát âm là /ɡ/ → Chọn C.',
    },

    // =========================================================================
    // EXERCISE 4: PRIMARY STRESS (QUESTIONS 13–14)
    // =========================================================================
    {
      id: 'se4_q13',
      unit: 6,
      category: 'Phát âm & Trọng âm',
      type: 'MCQ',
      instruction:
        'Exercise 4. Mark the letter A, B, C or D that differs from the other three in the position of primary stress.',
      questionText: '13. Choose the word with a different primary stress position:',
      options: ['understand', 'experience', 'interact', 'afternoon'],
      correctAnswer: 'experience',
      explanation:
        'B. experience /ɪkˈspɪəriəns/ nhấn âm tiết thứ 2; các từ A. understand /ˌʌndəˈstænd/, C. interact /ˌɪntərˈækt/, D. afternoon /ˌɑːftəˈnuːn/ đều nhấn âm tiết thứ 3 → Chọn B.',
    },
    {
      id: 'se4_q14',
      unit: 6,
      category: 'Phát âm & Trọng âm',
      type: 'MCQ',
      instruction:
        'Exercise 4. Mark the letter A, B, C or D that differs from the other three in the position of primary stress.',
      questionText: '14. Choose the word with a different primary stress position:',
      options: ['staple', 'impact', 'revive', 'tribal'],
      correctAnswer: 'revive',
      explanation:
        'C. revive /rɪˈvaɪv/ (động từ 2 âm tiết) nhấn âm tiết thứ 2; các từ A. staple /ˈsteɪpl/, B. impact /ˈɪmpækt/, D. tribal /ˈtraɪbl/ đều nhấn âm tiết thứ 1 → Chọn C.',
    },

    // =========================================================================
    // EXERCISE 5: VOCABULARY, GRAMMAR & COMMUNICATION MCQ (QUESTIONS 15–25)
    // =========================================================================
    {
      id: 'se4_q15',
      unit: 1,
      category: 'Từ vựng & Giao tiếp',
      type: 'MCQ',
      instruction: 'Exercise 5. Choose the best answer to complete the sentences.',
      questionText: '15. In his free time, he is _______ about messaging friends.',
      options: ['fond', 'keen', 'crazy', 'interested'],
      correctAnswer: 'crazy',
      explanation:
        'Các cụm giới từ đi kèm Unit 1: be fond of, be keen on, be interested in, be crazy about (rất mê / hào hứng với). Trước chỗ trống có "about" → Chọn C (crazy).',
    },
    {
      id: 'se4_q16',
      unit: 2,
      category: 'Từ vựng & Giao tiếp',
      type: 'MCQ',
      instruction: 'Exercise 5. Choose the best answer to complete the sentences.',
      questionText:
        "16. It's ______ time, so the villagers are busy cutting and gathering their crops.",
      options: ['festival', 'harvest', 'growing', 'planting'],
      correctAnswer: 'harvest',
      explanation:
        'Từ vựng Unit 2: "harvest time" (mùa gặt / vụ thu hoạch) — phù hợp với ngữ cảnh "cutting and gathering their crops" (cắt và thu gom mùa màng) → Chọn B.',
    },
    {
      id: 'se4_q17',
      unit: 6,
      category: 'Từ vựng & Giao tiếp',
      type: 'MCQ',
      instruction: 'Exercise 5. Choose the best answer to complete the sentences.',
      questionText: '17. Going out for breakfast has become a common _________ in this city.',
      options: ['tradition', 'lifestyle', 'hobby', 'practice'],
      correctAnswer: 'practice',
      explanation:
        'Cụm từ cố định Unit 6: "common practice" (thông lệ phổ biến, thói quen phổ biến ở một nơi) → Chọn D.',
    },
    {
      id: 'se4_q18',
      unit: 4,
      category: 'Ngữ pháp',
      type: 'MCQ',
      instruction: 'Exercise 5. Choose the best answer to complete the sentences.',
      questionText: '18. _____ clothes do minority people wear to Bac Ha Sunday Fair?',
      options: ['When', 'What', 'How', 'Where'],
      correctAnswer: 'What',
      explanation:
        'Dùng "What + N" ("What clothes" — trang phục gì) để hỏi về loại trang phục đồng bào dân tộc mặc khi đi chợ phiên Bắc Hà → Chọn B.',
    },
    {
      id: 'se4_q19',
      unit: 5,
      category: 'Ngữ pháp',
      type: 'MCQ',
      instruction: 'Exercise 5. Choose the best answer to complete the sentences.',
      questionText: '19. It takes me more than ________ hour to drive from my house to the city centre.',
      options: ['a', 'an', 'the', 'x'],
      correctAnswer: 'an',
      explanation:
        'Danh từ "hour" /ˈaʊə(r)/ có chữ "h" câm, bắt đầu bằng âm nguyên âm /aʊ/ → dùng mạo từ "an" (more than an hour) → Chọn B.',
    },
    {
      id: 'se4_q20',
      unit: 6,
      category: 'Ngữ pháp',
      type: 'MCQ',
      instruction: 'Exercise 5. Choose the best answer to complete the sentences.',
      questionText: '20. If we eat more vegetables and fruit every day, we _______ healthy.',
      options: ['will be', 'are', 'be', 'will'],
      correctAnswer: 'will be',
      explanation:
        'Câu điều kiện loại 1: If + S + V(hiện tại đơn), S + will + V nguyên thể. Trước tính từ "healthy" cần động từ to be → "will be" → Chọn A.',
    },
    {
      id: 'se4_q21',
      unit: 5,
      category: 'Từ vựng & Giao tiếp',
      type: 'MCQ',
      instruction: 'Exercise 5. Choose the best answer to complete the sentences.',
      questionText: '21. Nhi: "What do you think about traditional games?" - Minh: "___________"',
      options: [
        "Yes, I don't like it.",
        'I think I can.',
        "I think it's very interesting.",
        "I don't think so.",
      ],
      correctAnswer: "I think it's very interesting.",
      explanation:
        'Nhi hỏi ý kiến: "Bạn nghĩ gì về các trò chơi truyền thống?" → Minh nêu nhận xét: "I think it\'s very interesting." (Mình thấy rất thú vị). (Lưu ý: bảng đáp án nhanh của PDF gõ nhầm ký tự D nhưng câu hoàn chỉnh trong phần giải chi tiết xác nhận đáp án đúng là C) → Chọn C.',
    },
    {
      id: 'se4_q22',
      unit: 1,
      category: 'Từ vựng & Giao tiếp',
      type: 'MCQ',
      instruction: 'Exercise 5. Choose the best answer to complete the sentences.',
      questionText: '22. Lam: "Do you fancy going out for a drink?" - Phong: "____________"',
      options: ['I usually drink tea.', 'Sure, thanks', 'Why are you asking?', 'No, I prefer coffee.'],
      correctAnswer: 'Sure, thanks',
      explanation:
        'Lam mời: "Cậu có thích ra ngoài uống nước không?" → Phong đồng ý lịch sự: "Sure, thanks" (Chắc chắn rồi, cảm ơn) → Chọn B.',
    },
    {
      id: 'se4_q23',
      unit: 6,
      category: 'Ngữ pháp',
      type: 'MCQ',
      instruction: 'Exercise 5. Choose the best answer to complete the sentences.',
      questionText: "23. Unless you ______ all of my questions, I can't do anything to help you.",
      options: ['answered', 'answer', 'would answer', 'are answering'],
      correctAnswer: 'answer',
      explanation:
        'Câu điều kiện loại 1 với Unless (= If... not): Unless + S + V(hiện tại đơn), S + will/can + V nguyên thể. Chủ ngữ "you" → chọn "answer" → Chọn B.',
    },
    {
      id: 'se4_q24',
      unit: 4,
      category: 'Từ vựng & Giao tiếp',
      type: 'MCQ',
      instruction: 'Exercise 5. Choose the best answer to complete the sentences.',
      questionText: '24. The tribal women know how to __________ these threads into nice hats.',
      options: ['weave', 'practice', 'celebrate', 'leisurely'],
      correctAnswer: 'weave',
      explanation:
        'Từ vựng Unit 4: weave (v): dệt ("weave these threads into nice hats" — dệt những sợi chỉ này thành những chiếc mũ đẹp) → Chọn A.',
    },
    {
      id: 'se4_q25',
      unit: 6,
      category: 'Ngữ pháp',
      type: 'MCQ',
      instruction: 'Exercise 5. Choose the best answer to complete the sentences.',
      questionText: '25. Mr Nam _________ to the countryside next month.',
      options: ['go', 'has gone', 'went', 'will go'],
      correctAnswer: 'will go',
      explanation:
        'Có trạng từ chỉ tương lai "next month" (tháng tới) → chia thì tương lai đơn: S + will + V nguyên thể (will go) → Chọn D.',
    },

    // =========================================================================
    // EXERCISE 6: CLOZE READING — CUSTOMS AROUND THE WORLD (QUESTIONS 26–30)
    // =========================================================================
    {
      id: 'se4_q26',
      unit: 5,
      category: 'Đọc hiểu',
      type: 'MCQ',
      instruction: 'Exercise 6. Choose the correct word for each of the gaps to complete the text.',
      passageTitle: 'Traditions & Table Customs Around the World',
      passageText: CUSTOMS_CLOZE_PASSAGE,
      questionText:
        '26. Blank (26): ... just as individuals have their own (26) _____ and daily routines.',
      options: ['habits', 'fashions', 'styles', 'practices'],
      correctAnswer: 'habits',
      explanation:
        '"habits and daily routines" (những thói quen và nếp sinh hoạt hằng ngày của mỗi cá nhân) → Chọn A.',
    },
    {
      id: 'se4_q27',
      unit: 5,
      category: 'Đọc hiểu',
      type: 'MCQ',
      instruction: 'Exercise 6. Choose the correct word for each of the gaps to complete the text.',
      passageTitle: 'Traditions & Table Customs Around the World',
      passageText: CUSTOMS_CLOZE_PASSAGE,
      questionText:
        '27. Blank (27): Many people find it difficult to get used to the customs of another country (27) ____ they go abroad.',
      options: ['where', 'after', 'when', 'why'],
      correctAnswer: 'when',
      explanation:
        'Liên từ chỉ thời gian "when" (khi): Nhiều người thấy khó quen với phong tục nước khác khi họ ra nước ngoài → Chọn C.',
    },
    {
      id: 'se4_q28',
      unit: 5,
      category: 'Đọc hiểu',
      type: 'MCQ',
      instruction: 'Exercise 6. Choose the correct word for each of the gaps to complete the text.',
      passageTitle: 'Traditions & Table Customs Around the World',
      passageText: CUSTOMS_CLOZE_PASSAGE,
      questionText:
        '28. Blank (28): ... because it is a (28) _____ that they have not had enough to eat.',
      options: ['symbol', 'icon', 'warning', 'sign'],
      correctAnswer: 'sign',
      explanation:
        'sign (n): dấu hiệu ("it is a sign that..." — đó là dấu hiệu cho thấy họ chưa ăn đủ no) → Chọn D.',
    },
    {
      id: 'se4_q29',
      unit: 5,
      category: 'Đọc hiểu',
      type: 'MCQ',
      instruction: 'Exercise 6. Choose the correct word for each of the gaps to complete the text.',
      passageTitle: 'Traditions & Table Customs Around the World',
      passageText: CUSTOMS_CLOZE_PASSAGE,
      questionText: '29. Blank (29): Visitors from the West find it difficult to (29) ______ used to this...',
      options: ['make', 'get', 'maintain', 'look'],
      correctAnswer: 'get',
      explanation:
        'Cấu trúc cố định: "get used to + N / V-ing" (làm quen với điều gì) → Chọn B.',
    },
    {
      id: 'se4_q30',
      unit: 5,
      category: 'Đọc hiểu',
      type: 'MCQ',
      instruction: 'Exercise 6. Choose the correct word for each of the gaps to complete the text.',
      passageTitle: 'Traditions & Table Customs Around the World',
      passageText: CUSTOMS_CLOZE_PASSAGE,
      questionText:
        '30. Blank (30): When an Asian host sees their (30) _____ plates, he usually assumes that they want more.',
      options: ['clear', 'empty', 'vacant', 'blank'],
      correctAnswer: 'empty',
      explanation:
        '"empty plates" (những chiếc đĩa trống không, đã ăn sạch thức ăn). Lưu ý: vacant (phòng/vị trí trống), blank (trang giấy/ô trống chưa điền) → Chọn B.',
    },

    // =========================================================================
    // EXERCISE 7: READING COMPREHENSION — VIETNAMESE MARKETS (QUESTIONS 31–35)
    // =========================================================================
    {
      id: 'se4_q31',
      unit: 4,
      category: 'Đọc hiểu',
      type: 'MCQ',
      instruction: 'Exercise 7. Read the text carefully and choose the best answer.',
      passageTitle: 'Traditional Markets in Viet Nam',
      passageText: VIET_MARKETS_PASSAGE,
      questionText: '31. In Viet Nam, all markets are ______________.',
      options: [
        'only trading places',
        'only about buying things',
        'only about selling things',
        'not only about buying and selling things',
      ],
      correctAnswer: 'not only about buying and selling things',
      explanation:
        'Dẫn chứng câu đầu tiên: "In Viet Nam, a market is a trading place, but many markets are not only about buying and selling things." → Chọn D.',
    },
    {
      id: 'se4_q32',
      unit: 4,
      category: 'Đọc hiểu',
      type: 'MCQ',
      instruction: 'Exercise 7. Read the text carefully and choose the best answer.',
      passageTitle: 'Traditional Markets in Viet Nam',
      passageText: VIET_MARKETS_PASSAGE,
      questionText: '32. A traditional market is a social gathering point for ______________.',
      options: ['young people', 'people of all ages', 'local craftsmen', 'children'],
      correctAnswer: 'people of all ages',
      explanation:
        'Dẫn chứng: "A traditional market is a social gathering point for people of all ages..." (điểm tụ tập xã hội cho mọi người ở mọi lứa tuổi) → Chọn B.',
    },
    {
      id: 'se4_q33',
      unit: 4,
      category: 'Đọc hiểu',
      type: 'MCQ',
      instruction: 'Exercise 7. Read the text carefully and choose the best answer.',
      passageTitle: 'Traditional Markets in Viet Nam',
      passageText: VIET_MARKETS_PASSAGE,
      questionText: '33. What can people do at the traditional market?',
      options: [
        'Sell and buy things only.',
        'Buy and sell things, eat, drink and play games.',
        'Buy things and eat.',
        'Buy and sell things, eat, drink, play games and socialize.',
      ],
      correctAnswer: 'Buy and sell things, eat, drink, play games and socialize.',
      explanation:
        'Dẫn chứng: "People go to the traditional market not only to buy and sell things but also to eat, drink, play games, and socialize." → Chọn D.',
    },
    {
      id: 'se4_q34',
      unit: 4,
      category: 'Đọc hiểu',
      type: 'MCQ',
      instruction: 'Exercise 7. Read the text carefully and choose the best answer.',
      passageTitle: 'Traditional Markets in Viet Nam',
      passageText: VIET_MARKETS_PASSAGE,
      questionText: '34. What do the ethnic people who go to Sa Pa Market do?',
      options: [
        'They wear their nicest clothes, buy things, play the flute, dance and sing.',
        'They ride on a horse and sing.',
        'They drink a lot of wine and dance.',
        'They buy the nicest clothes at the market and look for lovers.',
      ],
      correctAnswer: 'They wear their nicest clothes, buy things, play the flute, dance and sing.',
      explanation:
        'Dẫn chứng: "...you can see people wearing their nicest clothes and spending all day long at the market. They buy things, play the flute, dance, and sing." → Chọn A.',
    },
    {
      id: 'se4_q35',
      unit: 4,
      category: 'Đọc hiểu',
      type: 'MCQ',
      instruction: 'Exercise 7. Read the text carefully and choose the best answer.',
      passageTitle: 'Traditional Markets in Viet Nam',
      passageText: VIET_MARKETS_PASSAGE,
      questionText:
        '35. Some of the markets in the Mekong Delta are held ___ are called floating markets.',
      options: ['along the roads', 'on the paddy fields', 'on boats', 'in the morning'],
      correctAnswer: 'on boats',
      explanation:
        'Dẫn chứng: "Some other countryside markets in the Mekong Delta are held on boats. Most of the goods are sold at a floating market." → Chọn C.',
    },

    // =========================================================================
    // EXERCISE 8: REWRITE SENTENCES (QUESTIONS 36–40)
    // =========================================================================
    {
      id: 'se4_q36',
      unit: 1,
      category: 'Viết & Sắp xếp câu',
      type: 'FILL_BLANK',
      instruction: 'Exercise 8. Rewrite the following sentences without changing the meaning.',
      questionText:
        '36. My younger brother enjoys doing puzzles.\n=> My younger brother is ___________________________________________.',
      correctAnswer: 'My younger brother is interested in doing puzzles.',
      acceptableAnswers: [
        'My younger brother is interested in doing puzzles.',
        'My younger brother is interested in doing puzzles',
        'interested in doing puzzles',
        'interested in doing puzzles.',
        'My younger brother is fond of doing puzzles.',
        'My younger brother is fond of doing puzzles',
        'fond of doing puzzles',
        'My younger brother is keen on doing puzzles.',
        'My younger brother is keen on doing puzzles',
        'keen on doing puzzles',
        'My younger brother is into doing puzzles.',
        'My younger brother is into doing puzzles',
        'into doing puzzles',
      ],
      explanation:
        'Cấu trúc đồng nghĩa Unit 1: enjoy + V-ing = be interested in / fond of / keen on / into + V-ing → My younger brother is interested in doing puzzles.',
    },
    {
      id: 'se4_q37',
      unit: 2,
      category: 'Viết & Sắp xếp câu',
      type: 'FILL_BLANK',
      instruction: 'Exercise 8. Rewrite the following sentences without changing the meaning.',
      questionText:
        '37. Mr Smith is a more careful driver than his wife.\n=> Mr Smith drives ________________________________________________.',
      correctAnswer: 'Mr Smith drives more carefully than his wife.',
      acceptableAnswers: [
        'Mr Smith drives more carefully than his wife.',
        'Mr Smith drives more carefully than his wife',
        'Mr Smith drives more carefully than his wife does.',
        'Mr Smith drives more carefully than his wife does',
        'more carefully than his wife',
        'more carefully than his wife.',
        'more carefully than his wife does',
        'more carefully than his wife does.',
      ],
      explanation:
        'Chuyển từ so sánh tính từ + danh từ ("a more careful driver") sang động từ + so sánh trạng từ ("drives more carefully than...") → Mr Smith drives more carefully than his wife (does).',
    },
    {
      id: 'se4_q38',
      unit: 6,
      category: 'Viết & Sắp xếp câu',
      type: 'FILL_BLANK',
      instruction: 'Exercise 8. Rewrite the following sentences without changing the meaning.',
      questionText:
        "38. Unless we leave now, we will miss the first bus.\n=> If we don't ____________________________________________________.",
      correctAnswer: "If we don't leave now, we will miss the first bus.",
      acceptableAnswers: [
        "If we don't leave now, we will miss the first bus.",
        "If we don't leave now, we will miss the first bus",
        'If we do not leave now, we will miss the first bus.',
        'If we do not leave now, we will miss the first bus',
        'leave now, we will miss the first bus',
        'leave now, we will miss the first bus.',
        "If we don't leave now, we'll miss the first bus.",
        "leave now, we'll miss the first bus",
      ],
      explanation:
        'Cấu trúc điều kiện loại 1: Unless + mệnh đề khẳng định = If + mệnh đề phủ định → If we don\'t leave now, we will miss the first bus.',
    },
    {
      id: 'se4_q39',
      unit: 3,
      category: 'Viết & Sắp xếp câu',
      type: 'FILL_BLANK',
      instruction: 'Exercise 8. Rewrite the following sentences without changing the meaning.',
      questionText:
        '39. He wanted to prepare for the exam. He turned off his mobile phone.\n=> He wanted ___________________________________________________. (therefore)',
      correctAnswer:
        'He wanted to prepare for the exam; therefore, he turned off his mobile phone.',
      acceptableAnswers: [
        'He wanted to prepare for the exam; therefore, he turned off his mobile phone.',
        'He wanted to prepare for the exam; therefore, he turned off his mobile phone',
        'to prepare for the exam; therefore, he turned off his mobile phone',
        'to prepare for the exam; therefore, he turned off his mobile phone.',
        'He wanted to prepare for the exam. Therefore, he turned off his mobile phone.',
        'to prepare for the exam. Therefore, he turned off his mobile phone',
      ],
      explanation:
        'Câu ghép dùng trạng từ liên kết "therefore" (do đó, vì vậy) đứng sau dấu chấm phẩy và trước dấu phẩy: S + V; therefore, S + V → He wanted to prepare for the exam; therefore, he turned off his mobile phone.',
    },
    {
      id: 'se4_q40',
      unit: 1,
      category: 'Viết & Sắp xếp câu',
      type: 'FILL_BLANK',
      instruction: 'Exercise 8. Rewrite the following sentences without changing the meaning.',
      questionText:
        '40. I like playing sports better than surfing the net.\n=> I prefer ______________________________________________________.',
      correctAnswer: 'I prefer playing sports to surfing the net.',
      acceptableAnswers: [
        'I prefer playing sports to surfing the net.',
        'I prefer playing sports to surfing the net',
        'playing sports to surfing the net',
        'playing sports to surfing the net.',
      ],
      explanation:
        'Cấu trúc: like V-ing better than V-ing = prefer V-ing + to + V-ing (thích làm gì hơn làm gì) → I prefer playing sports to surfing the net.',
    },
  ],
};
