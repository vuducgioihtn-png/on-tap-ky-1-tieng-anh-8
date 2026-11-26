import { ExamPaper } from '../types';
import { ExamSectionRange } from './standaloneExam1Data';

export const STANDALONE_EXAM_6_PDF_HREF =
  '/assets/aistudio/de-thi-hoc-ki-1-tieng-anh-8-global-success-de-so-6-1734494784_7b6c045c.pdf';

const FAMILY_LEISURE_CLOZE_PASSAGE = `Some teenagers enjoy spending free time with their friends. Others prefer doing leisure activities with their family members. I love spending time with my family (21) ______ it's a great way to connect with them.
At the weekend, we usually go for a bike ride. We (22) ______ to some nearby villages to enjoy the fresh air. We take photos and look at them later. My big brother and I are also (23) ______ cooking. My brother looks for easy recipes. After that, we prepare the ingredients and cook. Sometimes the food is good, but sometimes it isn't; nevertheless, we love (24) ______ we cook. The leisure activity I like the most is doing DIY projects with my mum. She teaches me (25) ______ my own dresses and doll clothes. On special occasions, we make special dresses together. Once I won the first prize in a costume contest at my school.`;

const PEACEFUL_VILLAGE_PASSAGE = `I feel fortunate that I am living in a peaceful village in southern Viet Nam. The scenery here is beautiful and picturesque with vast fields stretching long distances. The houses are surrounded by green trees. There are lakes, ponds, and canals here and there. The air is fresh and cool. Life here seems to move more slowly than in cities. The people work very hard. They grow vegetables, cultivate rice, and raise cattle. At harvest time, they use combine harvesters to harvest their crops. Many families live by growing fruit trees in the orchards. Others live by fishing in lakes, ponds, and canals. Life in the village is very comfortable for children. They play traditional games. Sometimes they help their parents pick fruit and herd cattle.
People in my village know each other well. They are friendly and hospitable. They often meet each other in the evening, eating fruit, playing chess, singing folk songs, and chatting about everyday activities.`;

const WATER_POLLUTION_AUDIO_SCRIPT =
  'All living things need water but water pollution has become a serious problem. Polluted water is unsafe for drinking and for other uses. Water pollution happens when wastes and toxic substances make the water unsafe. There are two sources of water pollution: man-made and natural. Man-made substances pollute water when they flow into the water from factories and homes. Natural pollution occurs when rainwater with toxic chemicals flows into rivers or lakes. These rivers and lakes are a source of drinking water for humans. Water pollution has a harmful effect on our lives. But there are ways we can reduce water pollution. The first thing we can do is to treat water from factories and households. We should stop littering, especially dumping waste into rivers and lakes. Finally, we can reduce water pollution by using green products and avoiding single-use products like plastic bags.';

export const STANDALONE_EXAM_6_SECTIONS: ExamSectionRange[] = [
  { id: 'e6_s1', label: 'Part 1A', title: 'Ngữ âm · Phát âm khác (Câu 1–2)', startIdx: 0, endIdx: 1 },
  { id: 'e6_s2', label: 'Part 1B', title: 'Ngữ âm · Trọng âm khác (Câu 3–4)', startIdx: 2, endIdx: 3 },
  { id: 'e6_s3', label: 'Part 1C', title: 'Trắc nghiệm Từ vựng, Ngữ pháp & Giao tiếp (Câu 5–16)', startIdx: 4, endIdx: 15 },
  { id: 'e6_s4', label: 'Part 1D', title: 'Chia dạng đúng của từ · Word Form (Câu 17–20)', startIdx: 16, endIdx: 19 },
  { id: 'e6_s5', label: 'Part 2A', title: 'Đọc điền từ · Hoạt động giải trí cùng gia đình (Câu 21–25)', startIdx: 20, endIdx: 24 },
  { id: 'e6_s6', label: 'Part 2B', title: 'Đọc hiểu Đúng / Sai · Làng quê miền Nam (Câu 26–30)', startIdx: 25, endIdx: 29 },
  { id: 'e6_s7', label: 'Part 3', title: 'Viết lại câu đồng nghĩa (Câu 31–35)', startIdx: 30, endIdx: 34 },
  { id: 'e6_s8', label: 'Part 4', title: 'Nghe hiểu · Trả lời ngắn ≤ 3 từ · Water Pollution (Câu 36–40)', startIdx: 35, endIdx: 39 },
];

export const STANDALONE_EXAM_6: ExamPaper = {
  id: 'standalone_exam_hk1_de6',
  code: 'Đề thi HK1 · Đề số 6',
  title: 'Đề thi Học kì 1 — Đề số 6 (Tiếng Anh 8 Global Success)',
  sourceLabel: 'Biên soạn: Ban Chuyên môn Loigiaihay.com · Bản thi tương tác độc lập (18 trang)',
  year: 'Global Success 8',
  durationMinutes: 45,
  difficulty: 'Chuẩn đề thi',
  description:
    'Trọn vẹn 40 câu theo cấu trúc 4 phần lớn chuẩn đề thi chính thức: Part 1 Language (Phát âm, Trọng âm, 12 câu Trắc nghiệm, 4 câu Word Form), Part 2 Reading (Đọc điền từ & Đọc True/False), Part 3 Writing (Viết lại câu) và Part 4 Listening (5 câu nghe trả lời ngắn ≤ 3 từ về Ô nhiễm nước có phát âm thanh).',
  questions: [
    // =========================================================================
    // PART 1A: PRONUNCIATION (QUESTIONS 1–2)
    // =========================================================================
    {
      id: 'se6_q1',
      unit: 1,
      category: 'Phát âm & Trọng âm',
      type: 'MCQ',
      instruction:
        'PART 1. LANGUAGE — Choose the word whose underlined part is pronounced differently from that of the others.',
      questionText: '1. Choose the word with a different underlined sound:',
      options: ['street[u]s[/u]', 'phone[u]s[/u]', 'book[u]s[/u]', 'make[u]s[/u]'],
      correctAnswer: 'phone[u]s[/u]',
      explanation:
        'Quy tắc phát âm đuôi -s: tận cùng là âm vô thanh /t/, /k/ → đọc /s/ (streets /striːts/, books /bʊks/, makes /meɪks/). Riêng B. phones /fəʊnz/ tận cùng là âm hữu thanh /n/ → đọc /z/ → Chọn B.',
    },
    {
      id: 'se6_q2',
      unit: 4,
      category: 'Phát âm & Trọng âm',
      type: 'MCQ',
      instruction:
        'PART 1. LANGUAGE — Choose the word whose underlined part is pronounced differently from that of the others.',
      questionText: '2. Choose the word with a different underlined sound:',
      options: ['[u]ch[/u]orus', 's[u]ch[/u]eme', 'wat[u]ch[/u]ing', '[u]ch[/u]aos'],
      correctAnswer: 'wat[u]ch[/u]ing',
      explanation:
        'C. watching /ˈwɒtʃɪŋ/ có "ch" phát âm là /tʃ/; các từ A. chorus /ˈkɔːrəs/, B. scheme /skiːm/, D. chaos /ˈkeɪɒs/ đều phát âm là /k/ → Chọn C.',
    },

    // =========================================================================
    // PART 1B: STRESS PATTERN (QUESTIONS 3–4)
    // =========================================================================
    {
      id: 'se6_q3',
      unit: 3,
      category: 'Phát âm & Trọng âm',
      type: 'MCQ',
      instruction: 'Choose the word whose stress pattern is different from that of the others.',
      questionText: '3. Choose the word with a different primary stress position:',
      options: ['question', 'believe', 'concern', 'request'],
      correctAnswer: 'question',
      explanation:
        'A. question /ˈkwestʃən/ nhấn âm tiết thứ 1; các từ B. believe /bɪˈliːv/, C. concern /kənˈsɜːn/, D. request /rɪˈkwest/ đều nhấn âm tiết thứ 2 → Chọn A.',
    },
    {
      id: 'se6_q4',
      unit: 6,
      category: 'Phát âm & Trọng âm',
      type: 'MCQ',
      instruction: 'Choose the word whose stress pattern is different from that of the others.',
      questionText: '4. Choose the word with a different primary stress position:',
      options: ['disaster', 'avalanche', 'tsunami', 'announcement'],
      correctAnswer: 'avalanche',
      explanation:
        'B. avalanche /ˈævəlɑːntʃ/ nhấn âm tiết thứ 1; các từ A. disaster /dɪˈzɑːstər/, C. tsunami /tsuːˈnɑːmi/, D. announcement /əˈnaʊnsmənt/ đều nhấn âm tiết thứ 2 → Chọn B.',
    },

    // =========================================================================
    // PART 1C: VOCABULARY, GRAMMAR & COMMUNICATION MCQ (QUESTIONS 5–16)
    // =========================================================================
    {
      id: 'se6_q5',
      unit: 3,
      category: 'Từ vựng & Giao tiếp',
      type: 'MCQ',
      instruction: 'Choose the option that best completes each of the following sentences.',
      questionText: "5. Be quiet, please! I'm trying to ______ on my homework.",
      options: ['concentrate', 'log', 'advise', 'bully'],
      correctAnswer: 'concentrate',
      explanation:
        'Cụm động từ Unit 3: "concentrate on + something" (tập trung vào việc gì) → Làm ơn giữ im lặng! Tôi đang cố tập trung làm bài tập về nhà → Chọn A.',
    },
    {
      id: 'se6_q6',
      unit: 1,
      category: 'Ngữ pháp',
      type: 'MCQ',
      instruction: 'Choose the option that best completes each of the following sentences.',
      questionText:
        '6. Does your brother dislike ________ his friends? - Yes, he prefers ________ them.',
      options: [
        'call / message',
        'calling / messaging',
        'to call / to message',
        'to call / message',
      ],
      correctAnswer: 'calling / messaging',
      explanation:
        'Ngữ pháp Unit 1: "dislike + V-ing" (bắt buộc V-ing, không dùng to V) và "prefer + V-ing" → calling / messaging → Chọn B.',
    },
    {
      id: 'se6_q7',
      unit: 2,
      category: 'Từ vựng & Giao tiếp',
      type: 'MCQ',
      instruction: 'Choose the option that best completes each of the following sentences.',
      questionText:
        '7. From the hilltop, we can see row after row of orange trees _____ to the horizon.',
      options: ['running', 'expanding', 'enlarging', 'stretching'],
      correctAnswer: 'stretching',
      explanation:
        'Từ vựng Unit 2: "stretch to the horizon" (trải dài tới tận chân trời) → Từ đỉnh đồi ta thấy từng hàng cây cam trải dài đến chân trời → Chọn D.',
    },
    {
      id: 'se6_q8',
      unit: 6,
      category: 'Từ vựng & Giao tiếp',
      type: 'MCQ',
      instruction: 'Choose the option that best completes each of the following sentences.',
      questionText: "8. The environment won't help us if we ____ it.",
      options: ['annoy', 'worry', 'alarm', 'disturb'],
      correctAnswer: 'disturb',
      explanation:
        'disturb (v): làm xáo trộn, quấy nhiễu, phá vỡ cân bằng ("if we disturb the environment") → Chọn D.',
    },
    {
      id: 'se6_q9',
      unit: 6,
      category: 'Từ vựng & Giao tiếp',
      type: 'MCQ',
      instruction: 'Choose the option that best completes each of the following sentences.',
      questionText: '9. A _____ is a violent storm with very strong winds that move in a circle.',
      options: ['tornado', 'flood', 'volcano', 'landslide'],
      correctAnswer: 'tornado',
      explanation:
        'tornado (n): lốc xoáy — cơn bão dữ dội có gió cực mạnh xoay theo vòng tròn (flood: lũ lụt, volcano: núi lửa, landslide: sạt lở đất) → Chọn A.',
    },
    {
      id: 'se6_q10',
      unit: 3,
      category: 'Ngữ pháp',
      type: 'MCQ',
      instruction: 'Choose the option that best completes each of the following sentences.',
      questionText:
        '10. They spend a lot of time surfing the net; ______, they have little time to read books.',
      options: ['however', 'therefore', 'although', 'otherwise'],
      correctAnswer: 'therefore',
      explanation:
        'Mối quan hệ nguyên nhân – kết quả, đứng sau dấu chấm phẩy và trước dấu phẩy → dùng trạng từ liên kết "therefore" (do đó, vì vậy) → Chọn B.',
    },
    {
      id: 'se6_q11',
      unit: 1,
      category: 'Ngữ pháp',
      type: 'MCQ',
      instruction: 'Choose the option that best completes each of the following sentences.',
      questionText: "11. I'm free ________ 3 p.m. on Thursday, but I have band practice after that.",
      options: ['at', 'until', 'in', 'from'],
      correctAnswer: 'until',
      explanation:
        'Giới từ chỉ thời gian: "until" (cho tới khi). Tôi rảnh cho tới 3 giờ chiều thứ Năm, nhưng sau đó tôi có buổi tập ban nhạc → Chọn B.',
    },
    {
      id: 'se6_q12',
      unit: 3,
      category: 'Ngữ pháp',
      type: 'MCQ',
      instruction: 'Choose the option that best completes each of the following sentences.',
      questionText: "12. We should walk to school, _______ we shouldn't throw trash on the ground.",
      options: ['so', 'and', 'but', 'or'],
      correctAnswer: 'but',
      explanation:
        'Theo đáp án chuẩn đề thi: liên từ "but" nối hai vế đối lập giữa hành động nên làm (should walk to school) và không nên làm (shouldn\'t throw trash) → Chọn C.',
    },
    {
      id: 'se6_q13',
      unit: 4,
      category: 'Ngữ pháp',
      type: 'MCQ',
      instruction: 'Choose the option that best completes each of the following sentences.',
      questionText:
        "13. Minh: _________ is the weather girl on VTV3 at 8 o'clock tonight? - Bao: She is Hoai Anh.",
      options: ['Who', 'What', 'When', 'Why'],
      correctAnswer: 'Who',
      explanation:
        'Câu trả lời "She is Hoai Anh" chỉ người → dùng từ để hỏi "Who" (Ai là nữ phát thanh viên dự báo thời tiết...) → Chọn A.',
    },
    {
      id: 'se6_q14',
      unit: 4,
      category: 'Ngữ pháp',
      type: 'MCQ',
      instruction: 'Choose the option that best completes each of the following sentences.',
      questionText: '14. Gary is very busy with his job. He has ________ time for other things.',
      options: ['little', 'a little', 'few', 'a few'],
      correctAnswer: 'little',
      explanation:
        '"time" là danh từ không đếm được (loại few / a few). Ngữ cảnh "very busy" mang nghĩa tiêu cực (rất ít, hầu như không có thời gian) → dùng "little" → Chọn A.',
    },
    {
      id: 'se6_q15',
      unit: 5,
      category: 'Từ vựng & Giao tiếp',
      type: 'MCQ',
      instruction: 'Choose the option that best completes each of the following sentences.',
      questionText: '15. Tom: What an attractive hair style you have got, Mary! - Mary: ___________.',
      options: [
        'Thank you very much. I am afraid',
        'You are telling a lie',
        'Thank you for your compliment',
        "I don't like your sayings",
      ],
      correctAnswer: 'Thank you for your compliment',
      explanation:
        'Đáp lại lời khen ("What an attractive hair style you have got!") một cách lịch sự → "Thank you for your compliment" (Cảm ơn lời khen của bạn) → Chọn C.',
    },
    {
      id: 'se6_q16',
      unit: 5,
      category: 'Từ vựng & Giao tiếp',
      type: 'MCQ',
      instruction: 'Choose the option that best completes each of the following sentences.',
      questionText: '16. Jason: Would you like a drink? - Daisy: ___________.',
      options: ["I don't like coffee", 'I prefer tea', 'Coffee, please', "I'm very thirsty"],
      correctAnswer: 'Coffee, please',
      explanation:
        'Đáp lại lời mời đồ uống "Would you like a drink?" lịch sự và tự nhiên nhất là "Coffee, please" (Cho tôi cà phê nhé) → Chọn C.',
    },

    // =========================================================================
    // PART 1D: WORD FORM (QUESTIONS 17–20)
    // =========================================================================
    {
      id: 'se6_q17',
      unit: 6,
      category: 'Từ vựng & Giao tiếp',
      type: 'FILL_BLANK',
      instruction: 'Supply the correct form of the given word.',
      questionText:
        '17. Finding a balance between what humans and animals need will help prevent habitat _____. (DESTROY)',
      correctAnswer: 'destruction',
      acceptableAnswers: ['destruction'],
      explanation:
        'Sau danh từ "habitat" cần danh từ tạo thành cụm danh từ ghép "habitat destruction" (sự tàn phá môi trường sống). destroy (v) → destruction (n).',
    },
    {
      id: 'se6_q18',
      unit: 6,
      category: 'Từ vựng & Giao tiếp',
      type: 'FILL_BLANK',
      instruction: 'Supply the correct form of the given word.',
      questionText:
        '18. It is _____ to imagine the changes that robots are bringing to our world. (BELIEVE)',
      correctAnswer: 'unbelievable',
      acceptableAnswers: ['unbelievable'],
      explanation:
        'Cấu trúc "It is + adj + to V": cần tính từ mang nghĩa "thật khó tin / không thể tin nổi" → believe (v) → unbelievable (adj).',
    },
    {
      id: 'se6_q19',
      unit: 1,
      category: 'Ngữ pháp',
      type: 'FILL_BLANK',
      instruction: 'Supply the correct form of the given word.',
      questionText:
        '19. My sister is keen on ________. She wants to become a chef in the future. (COOK)',
      correctAnswer: 'cooking',
      acceptableAnswers: ['cooking'],
      explanation:
        'Cấu trúc Unit 1: "be keen on + V-ing" (rất thích làm gì) → cook → cooking.',
    },
    {
      id: 'se6_q20',
      unit: 2,
      category: 'Từ vựng & Giao tiếp',
      type: 'FILL_BLANK',
      instruction: 'Supply the correct form of the given word.',
      questionText:
        '20. At harvest time _________ are busy cutting and collecting crops. (FARM)',
      correctAnswer: 'farmers',
      acceptableAnswers: ['farmers'],
      explanation:
        'Động từ to be theo sau là "are" (số nhiều) → cần danh từ chỉ người ở dạng số nhiều: farm → farmers (những người nông dân).',
    },

    // =========================================================================
    // PART 2A: CLOZE READING — FAMILY LEISURE ACTIVITIES (QUESTIONS 21–25)
    // =========================================================================
    {
      id: 'se6_q21',
      unit: 1,
      category: 'Đọc hiểu',
      type: 'MCQ',
      instruction: 'PART 2. READING — Choose the option that best completes each blank in the passage.',
      passageTitle: 'Leisure Activities with Family',
      passageText: FAMILY_LEISURE_CLOZE_PASSAGE,
      questionText:
        "21. Blank (21): I love spending time with my family (21) ______ it's a great way to connect with them.",
      options: ['so', 'and', 'because', 'but'],
      correctAnswer: 'because',
      explanation:
        'Vế sau giải thích lý do yêu thích dành thời gian bên gia đình → dùng liên từ "because" (bởi vì) → Chọn C.',
    },
    {
      id: 'se6_q22',
      unit: 1,
      category: 'Đọc hiểu',
      type: 'MCQ',
      instruction: 'Choose the option that best completes each blank in the passage.',
      passageTitle: 'Leisure Activities with Family',
      passageText: FAMILY_LEISURE_CLOZE_PASSAGE,
      questionText:
        '22. Blank (22): At the weekend, we usually go for a bike ride. We (22) ______ to some nearby villages to enjoy the fresh air.',
      options: ['run', 'walk', 'drive', 'cycle'],
      correctAnswer: 'cycle',
      explanation:
        'Câu trước nhắc "go for a bike ride" (đi đạp xe) → động từ phù hợp nhất là "cycle" (đạp xe) → Chọn D.',
    },
    {
      id: 'se6_q23',
      unit: 1,
      category: 'Đọc hiểu',
      type: 'MCQ',
      instruction: 'Choose the option that best completes each blank in the passage.',
      passageTitle: 'Leisure Activities with Family',
      passageText: FAMILY_LEISURE_CLOZE_PASSAGE,
      questionText: '23. Blank (23): My big brother and I are also (23) ______ cooking.',
      options: ['at', 'into', 'on', 'with'],
      correctAnswer: 'into',
      explanation:
        'Cụm từ Unit 1: "be into + N / V-ing" (rất thích / say mê việc gì) → are also into cooking → Chọn B.',
    },
    {
      id: 'se6_q24',
      unit: 1,
      category: 'Đọc hiểu',
      type: 'MCQ',
      instruction: 'Choose the option that best completes each blank in the passage.',
      passageTitle: 'Leisure Activities with Family',
      passageText: FAMILY_LEISURE_CLOZE_PASSAGE,
      questionText:
        "24. Blank (24): Sometimes the food is good, but sometimes it isn't; nevertheless, we love (24) ______ we cook.",
      options: ['whatever', 'whenever', 'wherever', 'however'],
      correctAnswer: 'whatever',
      explanation:
        'whatever (bất cứ thứ gì): "we love whatever we cook" (chúng tôi yêu thích bất cứ món gì mình nấu ra) → Chọn A.',
    },
    {
      id: 'se6_q25',
      unit: 1,
      category: 'Đọc hiểu',
      type: 'MCQ',
      instruction: 'Choose the option that best completes each blank in the passage.',
      passageTitle: 'Leisure Activities with Family',
      passageText: FAMILY_LEISURE_CLOZE_PASSAGE,
      questionText:
        '25. Blank (25): She teaches me (25) ______ my own dresses and doll clothes.',
      options: ['make', 'making', 'to make', 'made'],
      correctAnswer: 'to make',
      explanation:
        'Cấu trúc: "teach somebody to V" (dạy ai cách làm gì) → teaches me to make → Chọn C.',
    },

    // =========================================================================
    // PART 2B: READING TRUE / FALSE — PEACEFUL VILLAGE (QUESTIONS 26–30)
    // =========================================================================
    {
      id: 'se6_q26',
      unit: 2,
      category: 'Đọc hiểu',
      type: 'MCQ',
      instruction: 'Read the following passage. Choose TRUE if the statement is true, FALSE if the statement is false.',
      passageTitle: 'A Peaceful Village in Southern Viet Nam',
      passageText: PEACEFUL_VILLAGE_PASSAGE,
      questionText: "26. Life in the author's village is very peaceful.",
      options: ['True (T)', 'False (F)'],
      correctAnswer: 'True (T)',
      explanation:
        'Dẫn chứng câu đầu tiên: "I feel fortunate that I am living in a peaceful village in southern Viet Nam." → Đúng (TRUE).',
    },
    {
      id: 'se6_q27',
      unit: 2,
      category: 'Đọc hiểu',
      type: 'MCQ',
      instruction: 'Read the following passage. Choose TRUE or FALSE.',
      passageTitle: 'A Peaceful Village in Southern Viet Nam',
      passageText: PEACEFUL_VILLAGE_PASSAGE,
      questionText: '27. The people in the village work very hard.',
      options: ['True (T)', 'False (F)'],
      correctAnswer: 'True (T)',
      explanation:
        'Dẫn chứng trong đoạn 1: "The people work very hard." → Đúng (TRUE).',
    },
    {
      id: 'se6_q28',
      unit: 2,
      category: 'Đọc hiểu',
      type: 'MCQ',
      instruction: 'Read the following passage. Choose TRUE or FALSE.',
      passageTitle: 'A Peaceful Village in Southern Viet Nam',
      passageText: PEACEFUL_VILLAGE_PASSAGE,
      questionText: '28. Villagers live only by catching fish in lakes, ponds, and canals.',
      options: ['True (T)', 'False (F)'],
      correctAnswer: 'False (F)',
      explanation:
        'Dân làng không CHỈ sống bằng nghề đánh cá; họ còn trồng rau, trồng lúa, chăn nuôi gia súc và trồng cây ăn quả trong vườn (orchards) → Sai (FALSE).',
    },
    {
      id: 'se6_q29',
      unit: 2,
      category: 'Đọc hiểu',
      type: 'MCQ',
      instruction: 'Read the following passage. Choose TRUE or FALSE.',
      passageTitle: 'A Peaceful Village in Southern Viet Nam',
      passageText: PEACEFUL_VILLAGE_PASSAGE,
      questionText: '29. The children are always busy helping their parents.',
      options: ['True (T)', 'False (F)'],
      correctAnswer: 'False (F)',
      explanation:
        'Bài đọc ghi: "Life in the village is very comfortable for children. They play traditional games. Sometimes they help their parents..." (chỉ thỉnh thoảng giúp bố mẹ, không phải "always busy") → Sai (FALSE).',
    },
    {
      id: 'se6_q30',
      unit: 2,
      category: 'Đọc hiểu',
      type: 'MCQ',
      instruction: 'Read the following passage. Choose TRUE or FALSE.',
      passageTitle: 'A Peaceful Village in Southern Viet Nam',
      passageText: PEACEFUL_VILLAGE_PASSAGE,
      questionText: '30. The villagers get along well.',
      options: ['True (T)', 'False (F)'],
      correctAnswer: 'True (T)',
      explanation:
        'Dẫn chứng đoạn 2: "People in my village know each other well. They are friendly and hospitable." (Mọi người biết rõ nhau, thân thiện và hiếu khách → sống chan hòa) → Đúng (TRUE).',
    },

    // =========================================================================
    // PART 3: WRITING — REWRITE SENTENCES (QUESTIONS 31–35)
    // =========================================================================
    {
      id: 'se6_q31',
      unit: 3,
      category: 'Viết & Sắp xếp câu',
      type: 'FILL_BLANK',
      instruction:
        'PART 3. WRITING — Rewrite the above sentence with the given word so that the meaning stays unchanged.',
      questionText:
        '31. My sister makes a mess. My mum makes her weed the garden. (Whenever)\n=> __________________________________________.',
      correctAnswer: 'Whenever my sister makes a mess, my mum makes her weed the garden.',
      acceptableAnswers: [
        'Whenever my sister makes a mess, my mum makes her weed the garden.',
        'Whenever my sister makes a mess, my mum makes her weed the garden',
      ],
      explanation:
        'Cấu trúc: Whenever + S1 + V1, S2 + V2 (Bất cứ khi nào... thì...) → Whenever my sister makes a mess, my mum makes her weed the garden.',
    },
    {
      id: 'se6_q32',
      unit: 6,
      category: 'Viết & Sắp xếp câu',
      type: 'FILL_BLANK',
      instruction:
        'Rewrite the above sentence with the given word so that the meaning stays unchanged.',
      questionText:
        '32. Rita might fail her driving test. But she can take it again. (If)\n=> __________________________________________.',
      correctAnswer: 'If Rita fails her driving test, she can take it again.',
      acceptableAnswers: [
        'If Rita fails her driving test, she can take it again.',
        'If Rita fails her driving test, she can take it again',
      ],
      explanation:
        'Câu điều kiện loại 1: If + S + V(s/es), S + can/will + V nguyên thể. Chủ ngữ "Rita" số ít → "fails" → If Rita fails her driving test, she can take it again.',
    },
    {
      id: 'se6_q33',
      unit: 1,
      category: 'Viết & Sắp xếp câu',
      type: 'FILL_BLANK',
      instruction:
        'Rewrite the above sentence with the given word so that the meaning stays unchanged.',
      questionText:
        '33. We usually visit museums when we have leisure time. (enjoy)\n=> __________________________________________.',
      correctAnswer: 'We enjoy visiting museums when we have leisure time.',
      acceptableAnswers: [
        'We enjoy visiting museums when we have leisure time.',
        'We enjoy visiting museums when we have leisure time',
      ],
      explanation:
        'Cấu trúc Unit 1: enjoy + V-ing → We enjoy visiting museums when we have leisure time.',
    },
    {
      id: 'se6_q34',
      unit: 3,
      category: 'Viết & Sắp xếp câu',
      type: 'FILL_BLANK',
      instruction:
        'Rewrite the above sentence with the given word so that the meaning stays unchanged.',
      questionText:
        '34. It was cold. However, Tom still went swimming. (Although)\n=> __________________________________________.',
      correctAnswer: 'Although it was cold, Tom still went swimming.',
      acceptableAnswers: [
        'Although it was cold, Tom still went swimming.',
        'Although it was cold, Tom still went swimming',
        'Although it was cold, Tom went swimming.',
        'Although it was cold, Tom went swimming',
      ],
      explanation:
        'Mệnh đề nhượng bộ: Although + S1 + V1, S2 + V2 (bỏ "However") → Although it was cold, Tom still went swimming.',
    },
    {
      id: 'se6_q35',
      unit: 2,
      category: 'Viết & Sắp xếp câu',
      type: 'FILL_BLANK',
      instruction:
        'Rewrite the above sentence with the given beginning so that the meaning stays unchanged.',
      questionText:
        '35. My sister walks to school everyday.\n=> My sister goes ______________________________.',
      correctAnswer: 'My sister goes to school on foot every day.',
      acceptableAnswers: [
        'My sister goes to school on foot every day.',
        'My sister goes to school on foot every day',
        'My sister goes to school on foot everyday.',
        'My sister goes to school on foot everyday',
        'to school on foot every day',
        'to school on foot every day.',
        'to school on foot everyday',
        'to school on foot everyday.',
      ],
      explanation:
        'Cấu trúc đồng nghĩa: walk to school = go to school on foot (đi bộ tới trường) → My sister goes to school on foot every day.',
    },

    // =========================================================================
    // PART 4: LISTENING — SHORT ANSWERS ≤ 3 WORDS (QUESTIONS 36–40)
    // =========================================================================
    {
      id: 'se6_q36',
      unit: 6,
      category: 'Nghe hiểu',
      type: 'FILL_BLANK',
      instruction:
        'PART 4. LISTENING — Listen and give short answers to the following questions. Use NO MORE THAN THREE WORDS.',
      audioScript: WATER_POLLUTION_AUDIO_SCRIPT,
      questionText: '36. What is the listening text about?',
      correctAnswer: 'water pollution',
      acceptableAnswers: ['water pollution'],
      explanation:
        'Thông tin bài nghe: "All living things need water but water pollution has become a serious problem." (Bài nghe nói về ô nhiễm nước) → Đáp án: water pollution.',
    },
    {
      id: 'se6_q37',
      unit: 6,
      category: 'Nghe hiểu',
      type: 'FILL_BLANK',
      instruction:
        'PART 4. LISTENING — Listen and give short answers. Use NO MORE THAN THREE WORDS.',
      audioScript: WATER_POLLUTION_AUDIO_SCRIPT,
      questionText: '37. How many sources of water pollution are there?',
      correctAnswer: 'two sources',
      acceptableAnswers: ['two sources', 'two', '2', '2 sources'],
      explanation:
        'Thông tin bài nghe: "There are two sources of water pollution: man-made and natural." (Có 2 nguồn gây ô nhiễm nước: nhân tạo và tự nhiên) → Đáp án: two sources.',
    },
    {
      id: 'se6_q38',
      unit: 6,
      category: 'Nghe hiểu',
      type: 'FILL_BLANK',
      instruction:
        'PART 4. LISTENING — Listen and give short answers. Use NO MORE THAN THREE WORDS.',
      audioScript: WATER_POLLUTION_AUDIO_SCRIPT,
      questionText: '38. What are two common sources of drinking water?',
      correctAnswer: 'rivers and lakes',
      acceptableAnswers: ['rivers and lakes', 'lakes and rivers', 'rivers, lakes'],
      explanation:
        'Thông tin bài nghe: "These rivers and lakes are a source of drinking water for humans." (Sông và hồ là nguồn cung cấp nước uống cho con người) → Đáp án: rivers and lakes.',
    },
    {
      id: 'se6_q39',
      unit: 6,
      category: 'Nghe hiểu',
      type: 'FILL_BLANK',
      instruction:
        'PART 4. LISTENING — Listen and give short answers. Use NO MORE THAN THREE WORDS.',
      audioScript: WATER_POLLUTION_AUDIO_SCRIPT,
      questionText: '39. What type of effect does water pollution have on our life?',
      correctAnswer: 'harmful effect',
      acceptableAnswers: ['harmful effect', 'a harmful effect', 'harmful'],
      explanation:
        'Thông tin bài nghe: "Water pollution has a harmful effect on our lives." (Ô nhiễm nước có ảnh hưởng có hại lên cuộc sống của chúng ta) → Đáp án: harmful effect.',
    },
    {
      id: 'se6_q40',
      unit: 6,
      category: 'Nghe hiểu',
      type: 'FILL_BLANK',
      instruction:
        'PART 4. LISTENING — Listen and give short answers. Use NO MORE THAN THREE WORDS.',
      audioScript: WATER_POLLUTION_AUDIO_SCRIPT,
      questionText: '40. What products can we use to reduce water pollution?',
      correctAnswer: 'green products',
      acceptableAnswers: ['green products'],
      explanation:
        'Thông tin bài nghe: "Finally, we can reduce water pollution by using green products and avoiding single-use products like plastic bags." (Sử dụng sản phẩm xanh) → Đáp án: green products.',
    },
  ],
};
