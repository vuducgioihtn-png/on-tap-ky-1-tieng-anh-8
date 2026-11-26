import { ExamPaper } from '../types';

export const STANDALONE_EXAM_1_PDF_HREF =
  '/assets/aistudio/de-thi-hoc-ki-1-tieng-anh-8-global-success-de-so-1-1701506070_0ffac7fb.pdf';

const LISTENING_PART_2_SCRIPT = `Some important news now. If you play an instrument and enjoy competitions. If you're between 12 and 16, why not come along to our Radio 33 winter music competition? It's on the 7th. Sorry, I mean the 17th of December. So you've got some time to practise. The competition isn't here at the radio station. We're having it at the town hall this year. And the time. Let me check. Yes, it begins at 7:30. But if you want to play for us, violin, guitar or sing for us, if you like, you must be there with your instruments by 6:30 at the latest. If you're the best on the night, you'll win a ride over the town in a helicopter. Can you believe it? If you want to know more, call us here at Radio 33 and ask to speak to Maggie. That's Maggie Boyle. B-O-Y-L-E. It'll be a great night.`;

const RADIO_33_TABLE = `Radio 33 Competition
• For students younger than: 16
• Date of competition: (6) ________ December
• Place: Town (7) ________
• Starts at: (8) ________ pm
• First prize: (9) ________ ride
• For information phone: Maggie (10) ________`;

const ENGLISH_VILLAGES_PASSAGE = `The country is more beautiful than a town and (21) ________ to live in. Many people think so and go to the country for the summer holidays though they cannot live there all the year round. Some have a cottage (22) ________ in a village so that they can go there whenever they have time.

English villages are not all alike, but in some ways they are not different (23) ________ one another. Almost every village has a church, the round or square tower of which can be seen for many miles around. Surrounding the church is the churchyard, where people are buried.

The village green is a wide stretch of grass, and houses or cottages are built round it. Country life is now fairly (24) ________ and many villages have water brought through pipes into each house. Most villages are so (25) ________ some small towns that people can go there to buy what they can't find in the village shop.`;

const TAY_PEOPLE_PASSAGE = `The Tay live mainly in the Northeastern part of Viet Nam. They live in large and crowded villages with hundreds of houses. They live in houses built on stilts. They are mainly farmers, and they grow rice on terraced fields. They also raise cattles and poultry. Tay traditional dress is made from homegrown cotton. There is usually not much embroidery or other decorations. Women wear skirts or trousers, with short shirts inside and long one on the outside.

They have many festivals and holidays in a year. The Lunar New Year and the mid-July festivals are the most lavishly organized. During festivals, people in many places play con throwing, badminton, tug-of-war, dragon dancing, or chess.

The Tay eat mainly sticky rice. On festival occasions, they make many kinds of cakes, such as banh chung (sticky rice square cakes), banh day (sticky rice round cakes) or banh khao (cakes made of white rice flour).`;

export interface ExamSectionRange {
  id: string;
  label: string;
  title: string;
  startIdx: number; // 0-based inclusive
  endIdx: number;   // 0-based inclusive
}

export const STANDALONE_EXAM_1_SECTIONS: ExamSectionRange[] = [
  { id: 'ex1', label: 'Ex 1', title: 'Nghe hiểu · 5 hội thoại ngắn (Câu 1–5)', startIdx: 0, endIdx: 4 },
  { id: 'ex2', label: 'Ex 2', title: 'Nghe hiểu · Điền bảng Radio 33 (Câu 6–10)', startIdx: 5, endIdx: 9 },
  { id: 'ex3', label: 'Ex 3', title: 'Ngữ âm · Phát âm khác (Câu 11–12)', startIdx: 10, endIdx: 11 },
  { id: 'ex4', label: 'Ex 4', title: 'Trắc nghiệm Từ vựng, Ngữ pháp & Giao tiếp (Câu 13–20)', startIdx: 12, endIdx: 19 },
  { id: 'ex5', label: 'Ex 5', title: 'Đọc điền từ · English Villages (Câu 21–25)', startIdx: 20, endIdx: 24 },
  { id: 'ex6', label: 'Ex 6', title: 'Đọc hiểu · Người Tày ở Việt Nam (Câu 26–30)', startIdx: 25, endIdx: 29 },
  { id: 'ex7', label: 'Ex 7', title: 'Viết lại câu đồng nghĩa (Câu 31–35)', startIdx: 30, endIdx: 34 },
  { id: 'ex8', label: 'Ex 8', title: 'Chia dạng đúng của từ · Word Form (Câu 36–40)', startIdx: 35, endIdx: 39 },
];

export const STANDALONE_EXAM_1: ExamPaper = {
  id: 'standalone_exam_hk1_de1',
  code: 'Đề thi HK1 · Đề số 1',
  title: 'Đề thi Học kì 1 — Đề số 1 (Tiếng Anh 8 Global Success)',
  sourceLabel: 'Biên soạn: Ban Chuyên môn Loigiaihay.com · Bản thi tương tác độc lập (19 trang)',
  year: 'Global Success 8',
  durationMinutes: 45,
  difficulty: 'Chuẩn đề thi',
  description:
    'Trọn vẹn 40 câu theo đúng 8 phần bài tập chuẩn đề thi chính thức: Nghe hiểu Part 1 & Part 2 (có phát âm thanh), Phát âm, Trắc nghiệm ngôn ngữ, Đọc điền từ, Đọc hiểu, Viết lại câu và Word Form kèm lời giải chi tiết.',
  questions: [
    // =========================================================================
    // EXERCISE 1: LISTENING PART 1 (QUESTIONS 1–5)
    // =========================================================================
    {
      id: 'se1_q1',
      unit: 6,
      category: 'Nghe hiểu',
      type: 'LISTEN_CHOICE',
      instruction: 'Exercise 1. You will hear five short conversations. Listen and choose the right answer (A, B, or C).',
      audioScript:
        "Tommy's taxi company. Hello. I need a taxi to go to the city airport tomorrow. My plane leaves at 07:30. So you'll need to be there at 06:30. I'll send a car at 05:30. It usually takes about 45 minutes. Okay, my address is...",
      questionText: "1. What time will the taxi arrive at the woman's house?",
      options: ['05:30 (5 giờ 30)', '06:30 (6 giờ 30)', '07:30 (7 giờ 30)'],
      correctAnswer: '05:30 (5 giờ 30)',
      explanation:
        'Thông tin bài nghe: "I\'ll send a car at 05:30." (Tôi sẽ gửi xe đến lúc 05:30). 07:30 là giờ máy bay cất cánh, 06:30 là giờ cần có mặt ở sân bay → Chọn A (05:30).',
    },
    {
      id: 'se1_q2',
      unit: 1,
      category: 'Nghe hiểu',
      type: 'LISTEN_CHOICE',
      instruction: 'Exercise 1. Listen to the conversation and choose the right answer (A, B, or C).',
      audioScript:
        "George wants a bicycle for his birthday. But they're so expensive. What about some videos or a guitar? He loves music. I know, but he's wanted one for a long time. Well, let's get him what he wants then.",
      questionText: '2. What will they give George?',
      options: [
        'Some videos (Đĩa / băng video)',
        'A guitar (Đàn ghi-ta)',
        'A bicycle (Chiếc xe đạp)',
      ],
      correctAnswer: 'A bicycle (Chiếc xe đạp)',
      explanation:
        'Thông tin bài nghe: "George wants a bicycle for his birthday... Well, let\'s get him what he wants then." (Vậy thì hãy mua tặng thằng bé thứ nó muốn — chiếc xe đạp) → Chọn C.',
    },
    {
      id: 'se1_q3',
      unit: 2,
      category: 'Nghe hiểu',
      type: 'LISTEN_CHOICE',
      instruction: 'Exercise 1. Listen to the conversation and choose the right answer (A, B, or C).',
      audioScript:
        "Do you want to sit under that tree, Granny? It won't be so hot there. I'd prefer to sit in the sun. It looks nice there by the river. Shall I put the chairs there then? Yes, they're in the car. Why don't you go and get them? I'll get the food ready.",
      questionText: '3. Where will they sit?',
      options: [
        'By the river in the sun (Bên bờ sông, ngoài nắng)',
        'Next to the car (Cạnh chiếc ô tô)',
        'Under the tree (Dưới gốc cây)',
      ],
      correctAnswer: 'By the river in the sun (Bên bờ sông, ngoài nắng)',
      explanation:
        'Thông tin bài nghe: "I\'d prefer to sit in the sun. It looks nice there by the river." (Bà thích ngồi dưới ánh nắng hơn, ở đó trông rất đẹp bên bờ sông) → Chọn A.',
    },
    {
      id: 'se1_q4',
      unit: 6,
      category: 'Nghe hiểu',
      type: 'LISTEN_CHOICE',
      instruction: 'Exercise 1. Listen to the conversation and choose the right answer (A, B, or C).',
      audioScript:
        "Do you have another one of these pink T-shirts? There's this one. But that's a size 42. I need a smaller one. Here's a 40. The size 38 will be too small for you. Okay, thanks.",
      questionText: '4. What size does the woman buy?',
      options: ['Size 38', 'Size 40', 'Size 42'],
      correctAnswer: 'Size 40',
      explanation:
        'Thông tin bài nghe: "Here\'s a 40. The size 38 will be too small for you. — Okay, thanks." (Cỡ 42 bị rộng, cỡ 38 quá nhỏ → chọn cỡ 40) → Chọn B.',
    },
    {
      id: 'se1_q5',
      unit: 6,
      category: 'Nghe hiểu',
      type: 'LISTEN_CHOICE',
      instruction: 'Exercise 1. Listen to the conversation and choose the right answer (A, B, or C).',
      audioScript:
        "That was a good meal. You are a good cook. Are you full, or would you like some ice cream before your coffee? That will be nice. Is it chocolate? That's my favourite. Actually, it's banana, made with eggs and cream. Oh, lovely.",
      questionText: '5. Which ice cream will they have?',
      options: [
        'Banana ice cream (Kem chuối)',
        'Chocolate ice cream (Kem sô-cô-la)',
        'Coffee ice cream (Kem cà phê)',
      ],
      correctAnswer: 'Banana ice cream (Kem chuối)',
      explanation:
        'Thông tin bài nghe: "Actually, it\'s banana, made with eggs and cream. — Oh, lovely." (Thật ra đó là kem chuối làm từ trứng và kem) → Chọn A.',
    },

    // =========================================================================
    // EXERCISE 2: LISTENING PART 2 — TABLE COMPLETION (QUESTIONS 6–10)
    // =========================================================================
    {
      id: 'se1_q6',
      unit: 3,
      category: 'Nghe hiểu',
      type: 'FILL_BLANK',
      instruction: 'Exercise 2. Listen to the announcement and complete the table (Radio 33 Competition).',
      passageTitle: 'Radio 33 Competition — Bảng thông tin cần điền',
      passageText: RADIO_33_TABLE,
      audioScript: LISTENING_PART_2_SCRIPT,
      questionText: '6. Date of competition: (6) ________ December',
      correctAnswer: '17th',
      acceptableAnswers: ['17th', 'seventeenth', '17'],
      hint: 'Người nói ban đầu nói nhầm ngày 7 rồi sửa lại ngay sau đó ("Sorry, I mean...").',
      explanation:
        'Thông tin bài nghe: "It\'s on the 7th. Sorry, I mean the 17th of December." (Ngày diễn ra cuộc thi là 17 tháng 12) → Đáp án: 17th (hoặc seventeenth).',
    },
    {
      id: 'se1_q7',
      unit: 3,
      category: 'Nghe hiểu',
      type: 'FILL_BLANK',
      instruction: 'Exercise 2. Listen to the announcement and complete the table (Radio 33 Competition).',
      passageTitle: 'Radio 33 Competition — Bảng thông tin cần điền',
      passageText: RADIO_33_TABLE,
      audioScript: LISTENING_PART_2_SCRIPT,
      questionText: '7. Place: Town (7) ________',
      correctAnswer: 'Hall',
      acceptableAnswers: ['Hall', 'hall'],
      hint: 'Địa điểm tổ chức năm nay là Tòa thị chính ("at the town _____").',
      explanation:
        'Thông tin bài nghe: "We\'re having it at the town hall this year." (Tổ chức tại Tòa thị chính) → Đáp án: Hall.',
    },
    {
      id: 'se1_q8',
      unit: 3,
      category: 'Nghe hiểu',
      type: 'FILL_BLANK',
      instruction: 'Exercise 2. Listen to the announcement and complete the table (Radio 33 Competition).',
      passageTitle: 'Radio 33 Competition — Bảng thông tin cần điền',
      passageText: RADIO_33_TABLE,
      audioScript: LISTENING_PART_2_SCRIPT,
      questionText: '8. Starts at: (8) ________ pm',
      correctAnswer: '7:30',
      acceptableAnswers: ['7:30', '7.30', '07:30', 'seven thirty', 'half past seven'],
      hint: 'Cẩn thận bẫy giờ có mặt 6:30 — câu hỏi hỏi giờ BẮT ĐẦU (begins at...).',
      explanation:
        'Thông tin bài nghe: "Yes, it begins at 7:30." (6:30 là hạn chót thí sinh mang nhạc cụ tới, còn chương trình bắt đầu lúc 7:30) → Đáp án: 7:30.',
    },
    {
      id: 'se1_q9',
      unit: 3,
      category: 'Nghe hiểu',
      type: 'FILL_BLANK',
      instruction: 'Exercise 2. Listen to the announcement and complete the table (Radio 33 Competition).',
      passageTitle: 'Radio 33 Competition — Bảng thông tin cần điền',
      passageText: RADIO_33_TABLE,
      audioScript: LISTENING_PART_2_SCRIPT,
      questionText: '9. First prize: (9) ________ ride',
      correctAnswer: 'helicopter',
      acceptableAnswers: ['helicopter'],
      hint: 'Một chuyến đi ngắm thị trấn bằng máy bay trực thăng.',
      explanation:
        'Thông tin bài nghe: "you\'ll win a ride over the town in a helicopter." (Giải nhất là chuyến đi bằng trực thăng) → Đáp án: helicopter.',
    },
    {
      id: 'se1_q10',
      unit: 3,
      category: 'Nghe hiểu',
      type: 'FILL_BLANK',
      instruction: 'Exercise 2. Listen to the announcement and complete the table (Radio 33 Competition).',
      passageTitle: 'Radio 33 Competition — Bảng thông tin cần điền',
      passageText: RADIO_33_TABLE,
      audioScript: LISTENING_PART_2_SCRIPT,
      questionText: '10. For information phone: Maggie (10) ________',
      correctAnswer: 'Boyle',
      acceptableAnswers: ['Boyle', 'boyle'],
      hint: 'Chú ý nghe phần đánh vần từng chữ cái: B-O-Y-L-E.',
      explanation:
        'Thông tin bài nghe: "That\'s Maggie Boyle. B-O-Y-L-E." → Đáp án: Boyle.',
    },

    // =========================================================================
    // EXERCISE 3: PHONETICS (QUESTIONS 11–12)
    // =========================================================================
    {
      id: 'se1_q11',
      unit: 2,
      category: 'Phát âm & Trọng âm',
      type: 'MCQ',
      instruction: 'Exercise 3. Find the word which has a different sound in the underlined part.',
      questionText: '11. Choose the word whose underlined part is pronounced differently.',
      options: ['p[u]e[/u]t', 'lett[u]e[/u]r', 'l[u]e[/u]t', 's[u]e[/u]t'],
      correctAnswer: 'lett[u]e[/u]r',
      explanation:
        'letter /ˈletə(r)/ có chữ "e" thứ hai phát âm là /ə/; pet /pet/, let /let/, set /set/ đều phát âm là /e/ → Chọn B.',
    },
    {
      id: 'se1_q12',
      unit: 1,
      category: 'Phát âm & Trọng âm',
      type: 'MCQ',
      instruction: 'Exercise 3. Find the word which has a different sound in the underlined part.',
      questionText: '12. Choose the word whose underlined part is pronounced differently.',
      options: ['f[u]oo[/u]d', 't[u]oo[/u]th', 'g[u]oo[/u]d', 'sm[u]oo[/u]th'],
      correctAnswer: 'g[u]oo[/u]d',
      explanation:
        'good /ɡʊd/ có "oo" phát âm ngắn /ʊ/; food /fuːd/, tooth /tuːθ/, smooth /smuːð/ đều phát âm dài /uː/ → Chọn C.',
    },

    // =========================================================================
    // EXERCISE 4: VOCABULARY, GRAMMAR & COMMUNICATION (QUESTIONS 13–20)
    // =========================================================================
    {
      id: 'se1_q13',
      unit: 1,
      category: 'Ngữ pháp',
      type: 'MCQ',
      instruction: 'Exercise 4. Choose the best answer A, B, C or D for each gap.',
      questionText: '13. I always enjoy ________ to my grandfather. He always tells me great stories.',
      options: ['to talk', 'to talking', 'talking', 'talk'],
      correctAnswer: 'talking',
      explanation:
        'Cấu trúc: enjoy + V-ing (thích làm việc gì) → "I always enjoy talking to my grandfather." → Chọn C.',
    },
    {
      id: 'se1_q14',
      unit: 3,
      category: 'Từ vựng & Giao tiếp',
      type: 'MCQ',
      instruction: 'Exercise 4. Choose the best answer A, B, C or D for each gap.',
      questionText: '14. The Internet allows us to communicate ________ friends from different parts of the world.',
      options: ['to', 'with', 'for', 'of'],
      correctAnswer: 'with',
      explanation:
        'Cụm động từ cố định: communicate with somebody (giao tiếp với ai) → Chọn B.',
    },
    {
      id: 'se1_q15',
      unit: 5,
      category: 'Từ vựng & Giao tiếp',
      type: 'MCQ',
      instruction: 'Exercise 4. Choose the best answer A, B, C or D for each gap.',
      questionText: "15. 'I was wondering if you'd like to go to Da Lat Flower Festival' — '________ When does it take place?'",
      options: ['Not bad!', 'Are you sure?', 'For what?', "Sure, I'd love to!"],
      correctAnswer: "Sure, I'd love to!",
      explanation:
        'Đáp lại lời mời lịch sự một cách hào hứng và hỏi thêm thời gian diễn ra → "Sure, I\'d love to!" (Chắc chắn rồi, tôi rất muốn!) → Chọn D.',
    },
    {
      id: 'se1_q16',
      unit: 5,
      category: 'Từ vựng & Giao tiếp',
      type: 'MCQ',
      instruction: 'Exercise 4. Choose the best answer A, B, C or D for each gap.',
      questionText: '16. Red envelopes are believed to bring good ________ on Tet holiday.',
      options: ['luck', 'love', 'wish', 'hope'],
      correctAnswer: 'luck',
      explanation:
        'Cụm từ cố định: bring good luck = mang lại may mắn (phong bao lì xì đỏ mang lại may mắn dịp Tết) → Chọn A.',
    },
    {
      id: 'se1_q17',
      unit: 3,
      category: 'Ngữ pháp',
      type: 'MCQ',
      instruction: 'Exercise 4. Choose the best answer A, B, C or D for each gap.',
      questionText: "17. Linh wanted to make some pies but didn't have apples; ________, she decided to bake a cake.",
      options: ['therefore', 'in contrast', 'namely', 'so'],
      correctAnswer: 'therefore',
      explanation:
        'Đứng giữa dấu chấm phẩy và dấu phẩy ( ; ______, ) để chỉ kết quả → dùng trạng từ liên kết "therefore" (do đó). ("so" không đứng sau dấu chấm phẩy và trước dấu phẩy) → Chọn A.',
    },
    {
      id: 'se1_q18',
      unit: 5,
      category: 'Từ vựng & Giao tiếp',
      type: 'MCQ',
      instruction: 'Exercise 4. Choose the best answer A, B, C or D for each gap.',
      questionText: "18. There's a ________ of having parties at Christmas.",
      options: ['habit', 'rule', 'tradition', 'practice'],
      correctAnswer: 'tradition',
      explanation:
        'Cụm từ: a tradition of + V-ing = có truyền thống làm gì (tổ chức tiệc vào dịp Giáng sinh) → Chọn C.',
    },
    {
      id: 'se1_q19',
      unit: 2,
      category: 'Từ vựng & Giao tiếp',
      type: 'MCQ',
      instruction: 'Exercise 4. Choose the best answer A, B, C or D for each gap.',
      questionText: '19. Mr. Ba: "Children in my village often fly their kites in dry rice fields." — Mrs. Black: "________"',
      options: [
        "It's right up my street!",
        "That's awesome.",
        'Exactly what I want.',
        'How interesting!',
      ],
      correctAnswer: 'How interesting!',
      explanation:
        'Đáp lại lời chia sẻ về nét sinh hoạt thú vị ở làng quê → "How interesting!" (Thật thú vị!) → Chọn D.',
    },
    {
      id: 'se1_q20',
      unit: 4,
      category: 'Ngữ pháp',
      type: 'MCQ',
      instruction: 'Exercise 4. Choose the best answer A, B, C or D for each gap.',
      questionText: '20. ________ ethnic Khmer live in ________ Mekong Delta of Vietnam.',
      options: ['The / -', 'The / a', 'A / the', 'The / the'],
      correctAnswer: 'The / the',
      explanation:
        'Dùng "The" trước tên nhóm dân tộc (The ethnic Khmer) và trước tên đồng bằng/sông ngòi xác định (the Mekong Delta) → Chọn D.',
    },

    // =========================================================================
    // EXERCISE 5: CLOZE READING — ENGLISH VILLAGES (QUESTIONS 21–25)
    // =========================================================================
    {
      id: 'se1_q21',
      unit: 2,
      category: 'Đọc hiểu',
      type: 'MCQ',
      instruction: 'Exercise 5. Read the passage and choose the best answer to fill in each blank (21–25).',
      passageTitle: 'English Villages and Country Life',
      passageText: ENGLISH_VILLAGES_PASSAGE,
      questionText: '21. The country is more beautiful than a town and (21) ________ to live in.',
      options: ['please', 'pleased', 'pleasure', 'pleasant'],
      correctAnswer: 'pleasant',
      explanation:
        'Song song với tính từ "beautiful" sau "be" để mô tả đặc điểm nơi chốn → dùng tính từ "pleasant" (dễ chịu, đáng sống) → Chọn D.',
    },
    {
      id: 'se1_q22',
      unit: 2,
      category: 'Đọc hiểu',
      type: 'MCQ',
      passageTitle: 'English Villages and Country Life',
      passageText: ENGLISH_VILLAGES_PASSAGE,
      questionText: '22. Some have a cottage (22) ________ in a village so that they can go there whenever they have time.',
      options: ['build', 'building', 'built', 'is built'],
      correctAnswer: 'built',
      explanation:
        'Rút gọn mệnh đề quan hệ bị động ("which is built in a village" → "built") hoặc cấu trúc "have sth done" → Chọn C.',
    },
    {
      id: 'se1_q23',
      unit: 2,
      category: 'Đọc hiểu',
      type: 'MCQ',
      passageTitle: 'English Villages and Country Life',
      passageText: ENGLISH_VILLAGES_PASSAGE,
      questionText: '23. English villages are not all alike, but in some ways they are not different (23) ________ one another.',
      options: ['from', 'with', 'on', 'for'],
      correctAnswer: 'from',
      explanation:
        'Cụm tính từ cố định: be different from = khác với cái gì → Chọn A.',
    },
    {
      id: 'se1_q24',
      unit: 2,
      category: 'Đọc hiểu',
      type: 'MCQ',
      passageTitle: 'English Villages and Country Life',
      passageText: ENGLISH_VILLAGES_PASSAGE,
      questionText: '24. Country life is now fairly (24) ________ and many villages have water brought through pipes into each house.',
      options: ['difficult', 'comfortable', 'enjoyable', 'improved'],
      correctAnswer: 'comfortable',
      explanation:
        'Cuộc sống ở nông thôn ngày nay khá tiện nghi, thoải mái (fairly comfortable) với hệ thống ống nước dẫn vào tận từng nhà → Chọn B.',
    },
    {
      id: 'se1_q25',
      unit: 2,
      category: 'Đọc hiểu',
      type: 'MCQ',
      passageTitle: 'English Villages and Country Life',
      passageText: ENGLISH_VILLAGES_PASSAGE,
      questionText: '25. Most villages are so (25) ________ some small towns that people can go there to buy what they can\'t find in the village shop.',
      options: ['far away', 'out of', 'beyond', 'close to'],
      correctAnswer: 'close to',
      explanation:
        'Cụm tính từ: close to = gần với (hầu hết các ngôi làng rất gần thị trấn nhỏ nên người dân dễ sang mua sắm) → Chọn D.',
    },

    // =========================================================================
    // EXERCISE 6: READING COMPREHENSION — THE TAY (QUESTIONS 26–30)
    // =========================================================================
    {
      id: 'se1_q26',
      unit: 4,
      category: 'Đọc hiểu',
      type: 'MCQ',
      instruction: 'Exercise 6. Read the passage about the Tay ethnic group and choose the best answer A, B, C or D.',
      passageTitle: 'The Tay Ethnic Group in Viet Nam',
      passageText: TAY_PEOPLE_PASSAGE,
      questionText: '26. Which of the following best describes the main idea of the passage?',
      options: [
        'The Tay live in the Northeastern part of Viet Nam.',
        'The life of the Tay in Viet Nam.',
        'The Tay have many festivals and holidays in a year.',
        'How the Tay earn their living.',
      ],
      correctAnswer: 'The life of the Tay in Viet Nam.',
      explanation:
        'Bài đọc đề cập toàn diện nơi ở, nhà cửa, nghề nghiệp, trang phục, lễ hội và ẩm thực → ý chính bao quát nhất là "The life of the Tay in Viet Nam" → Chọn B.',
    },
    {
      id: 'se1_q27',
      unit: 4,
      category: 'Đọc hiểu',
      type: 'MCQ',
      passageTitle: 'The Tay Ethnic Group in Viet Nam',
      passageText: TAY_PEOPLE_PASSAGE,
      questionText: '27. What do the Tay mainly eat?',
      options: [
        'sticky rice',
        'sticky rice and round cakes',
        'sticky rice and square cakes',
        'square cakes',
      ],
      correctAnswer: 'sticky rice',
      explanation:
        'Đoạn 3 nêu rõ: "The Tay eat mainly sticky rice." (Người Tày chủ yếu ăn xôi; các loại bánh chỉ làm vào dịp lễ hội) → Chọn A.',
    },
    {
      id: 'se1_q28',
      unit: 4,
      category: 'Đọc hiểu',
      type: 'MCQ',
      passageTitle: 'The Tay Ethnic Group in Viet Nam',
      passageText: TAY_PEOPLE_PASSAGE,
      questionText: '28. Which is NOT true of the Tay?',
      options: [
        'They live in stilt houses.',
        'They grow rice on terraced fields.',
        'They wear clothes with much embroidery.',
        'They raise cattles and poultry.',
      ],
      correctAnswer: 'They wear clothes with much embroidery.',
      explanation:
        'Đoạn 1 nói: "There is usually not much embroidery or other decorations." (Thường không có nhiều đồ thêu) → phương án C nói mặc quần áo nhiều hình thêu là KHÔNG đúng → Chọn C.',
    },
    {
      id: 'se1_q29',
      unit: 4,
      category: 'Đọc hiểu',
      type: 'MCQ',
      passageTitle: 'The Tay Ethnic Group in Viet Nam',
      passageText: TAY_PEOPLE_PASSAGE,
      questionText: "29. Which is TRUE of the Tay's life?",
      options: [
        'They mainly work in agriculture.',
        'They work in industry.',
        'They have one very important festival a year.',
        "They don't eat sticky rice.",
      ],
      correctAnswer: 'They mainly work in agriculture.',
      explanation:
        'Đoạn 1: "They are mainly farmers, and they grow rice on terraced fields. They also raise cattles and poultry." → họ chủ yếu làm nông nghiệp (agriculture) → Chọn A.',
    },
    {
      id: 'se1_q30',
      unit: 4,
      category: 'Đọc hiểu',
      type: 'MCQ',
      passageTitle: 'The Tay Ethnic Group in Viet Nam',
      passageText: TAY_PEOPLE_PASSAGE,
      questionText: '30. The word "lavishly" is closest in meaning to ________.',
      options: ['seriously', 'carefully', 'luxuriously', 'happily'],
      correctAnswer: 'luxuriously',
      explanation:
        'lavishly (adv) = một cách linh đình, xa hoa, lộng lẫy → đồng nghĩa gần nhất là "luxuriously" → Chọn C.',
    },

    // =========================================================================
    // EXERCISE 7: SENTENCE REWRITE (QUESTIONS 31–35)
    // =========================================================================
    {
      id: 'se1_q31',
      unit: 6,
      category: 'Viết & Sắp xếp câu',
      type: 'FILL_BLANK',
      instruction: 'Exercise 7. Rewrite the second sentence with the same meaning. Viết đầy đủ cả câu bắt đầu bằng từ gợi ý.',
      questionText: '31. Study hard and you will pass your exam.\n→ Viết lại bắt đầu bằng "If ...":',
      correctAnswer: 'If you study hard, you will pass your exam.',
      acceptableAnswers: [
        'If you study hard, you will pass your exam.',
        'If you study hard, you will pass your exam',
        'you study hard, you will pass your exam.',
        'you study hard, you will pass your exam',
      ],
      hint: 'Câu điều kiện loại 1: If + you + study hard, you will pass your exam.',
      explanation:
        'Chuyển câu mệnh lệnh + and thành Câu điều kiện loại 1: "If you study hard, you will pass your exam." (Nếu bạn học chăm chỉ, bạn sẽ vượt qua kỳ thi).',
    },
    {
      id: 'se1_q32',
      unit: 1,
      category: 'Viết & Sắp xếp câu',
      type: 'FILL_BLANK',
      instruction: 'Exercise 7. Rewrite the second sentence with the same meaning. Viết đầy đủ cả câu bắt đầu bằng từ gợi ý.',
      questionText: '32. Duong is fond of travelling and has been everywhere.\n→ Viết lại bắt đầu bằng "Duong is keen ...":',
      correctAnswer: 'Duong is keen on travelling and has been everywhere.',
      acceptableAnswers: [
        'Duong is keen on travelling and has been everywhere.',
        'Duong is keen on travelling and has been everywhere',
        'Duong is keen on traveling and has been everywhere.',
        'Duong is keen on traveling and has been everywhere',
        'on travelling and has been everywhere.',
        'on travelling and has been everywhere',
      ],
      hint: 'be fond of + V-ing = be keen on + V-ing.',
      explanation:
        'Cấu trúc đồng nghĩa: S + be fond of + V-ing = S + be keen on + V-ing → "Duong is keen on travelling and has been everywhere."',
    },
    {
      id: 'se1_q33',
      unit: 2,
      category: 'Viết & Sắp xếp câu',
      type: 'FILL_BLANK',
      instruction: 'Exercise 7. Rewrite the second sentence with the same meaning. Viết đầy đủ cả câu bắt đầu bằng từ gợi ý.',
      questionText: '33. My mother cannot cook as well as me.\n→ Viết lại bắt đầu bằng "I can ...":',
      correctAnswer: 'I can cook better than my mother.',
      acceptableAnswers: [
        'I can cook better than my mother.',
        'I can cook better than my mother',
        'I can cook better than my mother can.',
        'I can cook better than my mother can',
        'I can cook better than my mother does.',
        'I can cook better than my mother does',
        'cook better than my mother.',
        'cook better than my mother',
      ],
      hint: 'Đổi so sánh không bằng (cannot cook as well as) thành so sánh hơn của trạng từ "well" → "better".',
      explanation:
        'Mẹ tôi không thể nấu ngon bằng tôi = Tôi có thể nấu ngon hơn mẹ tôi → "I can cook better than my mother."',
    },
    {
      id: 'se1_q34',
      unit: 3,
      category: 'Viết & Sắp xếp câu',
      type: 'FILL_BLANK',
      instruction: 'Exercise 7. Rewrite the second sentence with the same meaning. Viết đầy đủ cả câu bắt đầu bằng từ gợi ý.',
      questionText: '34. Despite being tired, he did the test very well.\n→ Viết lại bắt đầu bằng "Although ...":',
      correctAnswer: 'Although he was tired, he did the test very well.',
      acceptableAnswers: [
        'Although he was tired, he did the test very well.',
        'Although he was tired, he did the test very well',
        'he was tired, he did the test very well.',
        'he was tired, he did the test very well',
      ],
      hint: 'Sau "Although" cần mệnh đề đầy đủ (S + V) chia quá khứ đơn theo vế sau ("did").',
      explanation:
        'Despite + V-ing = Although + S + V (chia quá khứ đơn "was" theo động từ "did") → "Although he was tired, he did the test very well."',
    },
    {
      id: 'se1_q35',
      unit: 2,
      category: 'Viết & Sắp xếp câu',
      type: 'FILL_BLANK',
      instruction: 'Exercise 7. Rewrite the second sentence with the same meaning. Viết đầy đủ cả câu bắt đầu bằng từ gợi ý.',
      questionText: '35. A sports car goes faster than an ordinary one.\n→ Viết lại bắt đầu bằng "An ordinary car goes ...":',
      correctAnswer: 'An ordinary car goes more slowly than a sports car.',
      acceptableAnswers: [
        'An ordinary car goes more slowly than a sports car.',
        'An ordinary car goes more slowly than a sports car',
        'An ordinary car goes slower than a sports car.',
        'An ordinary car goes slower than a sports car',
        'more slowly than a sports car.',
        'more slowly than a sports car',
      ],
      hint: 'Trái nghĩa với "faster" là "more slowly".',
      explanation:
        'Xe thể thao chạy nhanh hơn xe thường = Xe thường chạy chậm hơn xe thể thao → "An ordinary car goes more slowly than a sports car."',
    },

    // =========================================================================
    // EXERCISE 8: WORD FORM (QUESTIONS 36–40)
    // =========================================================================
    {
      id: 'se1_q36',
      unit: 6,
      category: 'Từ vựng & Giao tiếp',
      type: 'FILL_BLANK',
      instruction: 'Exercise 8. Give the correct form of the word in brackets.',
      questionText: '36. Nga eats more ________ than Tung does because she likes fast food. (HEALTHY)',
      correctAnswer: 'unhealthily',
      acceptableAnswers: ['unhealthily'],
      hint: 'Bổ nghĩa cho động từ "eats" cần trạng từ; vì thích đồ ăn nhanh nên mang nghĩa phủ định (un-).',
      explanation:
        'Sau động từ thường "eat" + "more ... than" cần trạng từ; ngữ cảnh thích đồ ăn nhanh (fast food) → "unhealthily" (một cách thiếu lành mạnh).',
    },
    {
      id: 'se1_q37',
      unit: 4,
      category: 'Từ vựng & Giao tiếp',
      type: 'FILL_BLANK',
      instruction: 'Exercise 8. Give the correct form of the word in brackets.',
      questionText: '37. The ________ houses of many ethnic groups are used to worship the ancestors. (COMMUNE)',
      correctAnswer: 'communal',
      acceptableAnswers: ['communal'],
      hint: 'Cụm từ Unit 4: nhà rông / nhà sinh hoạt cộng đồng.',
      explanation:
        'Trước danh từ "houses" cần tính từ: communal house = nhà rông, nhà sinh hoạt cộng đồng → "communal".',
    },
    {
      id: 'se1_q38',
      unit: 4,
      category: 'Từ vựng & Giao tiếp',
      type: 'FILL_BLANK',
      instruction: 'Exercise 8. Give the correct form of the word in brackets.',
      questionText: '38. Most of the Central Highlands is ________. (MOUNTAIN)',
      correctAnswer: 'mountainous',
      acceptableAnswers: ['mountainous'],
      hint: 'Sau "is" cần tính từ nghĩa là "thuộc vùng đồi núi".',
      explanation:
        'Sau động từ "to be" (is) cần tính từ: mountain (n) → "mountainous" (adj: có nhiều đồi núi).',
    },
    {
      id: 'se1_q39',
      unit: 5,
      category: 'Từ vựng & Giao tiếp',
      type: 'FILL_BLANK',
      instruction: 'Exercise 8. Give the correct form of the word in brackets.',
      questionText: '39. Do villagers today dress ________ as in the past? (TRADITION)',
      correctAnswer: 'traditionally',
      acceptableAnswers: ['traditionally'],
      hint: 'Bổ nghĩa cho động từ thường "dress" (ăn mặc) cần trạng từ.',
      explanation:
        'Sau động từ thường "dress" (ăn mặc) cần trạng từ chỉ cách thức: tradition (n) → "traditionally" (adv: theo lối truyền thống).',
    },
    {
      id: 'se1_q40',
      unit: 1,
      category: 'Từ vựng & Giao tiếp',
      type: 'FILL_BLANK',
      instruction: 'Exercise 8. Give the correct form of the word in brackets.',
      questionText: '40. I am ________ in her hometown with a lot of paddy fields. (INTEREST)',
      correctAnswer: 'interested',
      acceptableAnswers: ['interested'],
      hint: 'Cấu trúc chỉ cảm xúc của người: be + ______ + in.',
      explanation:
        'Cấu trúc cố định: be interested in sth (hứng thú, quan tâm đến điều gì) → "interested".',
    },
  ],
};
