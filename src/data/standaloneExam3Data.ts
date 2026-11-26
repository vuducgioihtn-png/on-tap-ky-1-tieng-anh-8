import { ExamPaper } from '../types';
import { ExamSectionRange } from './standaloneExam1Data';

export const STANDALONE_EXAM_3_PDF_HREF =
  '/assets/aistudio/de-thi-hoc-ki-1-tieng-anh-8-global-success-de-so-3-1701926596_bdf99b44.pdf';

const PARK_FARM_AUDIO_SCRIPT =
  'This weekend, why not visit Park Farm? Come and see the farm animals. Go for a walk across the fields and take the children to the mini zoo. Afterwards, you can look around the gift shop or have a snack or a drink in the Black Cat Tea Room. Park Farm is open every day from 10:30 in the morning to 05:00 in the evening. You can save money with a family ticket which costs 17 pounds. Dogs are not allowed on the farm, so please leave your dog at home. To find Park Farm, follow the signs in the village. The farm is very near to the river. We look forward to seeing you soon at Park Farm.';

const PARK_FARM_NOTE_PASSAGE = `PARK FARM
• To see: Farm Animals
• Food in: (6) Black Cat Tea ______
• Opens at: (7) ____________________
• Closes at: 5 p.m.
• Family ticket costs: (8) £ __________
• Don't allow: (9) ____________
• Near: (10) ___________________`;

const BAHNAR_CLOZE_PASSAGE = `The Bahnar, one of 53 ethnic (21) _____ groups in Viet Nam, (22) _____ primarily in Dak Lak and Kon Tum Provinces situated in the Central Highlands of Viet Nam, sharing borders with Cambodia and Laos.
In the centre of each Bahnar village, there is a grand (23) _____ house called the Rong, which is also (24) _____ tallest building in the village, usually ranging from 15 to 20 metres. The Rong is the site of various events such as celebrations, religious ceremonies, and administrative meetings, and it serves as the main building of the village where visitors are welcomed. Men often (25) _____ in the Rong in their leisure time, and bachelors and widowers use it as a temporary stay. Villagers also use the Rong for spiritual and religious rituals, and it houses ceremonial items such as rice wine and metal gongs.`;

const COOBER_PEDY_PASSAGE = `In southern Australia, there is a town where chimneys rise from the sand and there are big red signs warning people of "unmarked holes". This town is Coober Pedy, often known as the "underground" town.
Coober Pedy is a small town over 1,000 miles from Canberra the country's capital. Today it has about 1,800 residents. Originally, residents of Coober Pedy were opal miners, and even today [u]it[/u] is still a mining town.
The Coober Pedy region is mostly a treeless desert. Very little plant life exists due to the region's low rainfall and [u]intense[/u] heat, so most of the residents live underground to escape the heat. They call their underground homes "dugouts". These dugouts remain at a constant temperature, while surface buildings need air conditioning. The average maximum temperature is 30-32°C, but it can get quite cool in the winter.
There are a number of underground hotels and tourist shops in the town. The town has become a popular stopover point and tourist destination.`;

export const STANDALONE_EXAM_3_SECTIONS: ExamSectionRange[] = [
  { id: 'e3_ex1', label: 'Ex 1', title: 'Nghe hiểu · Chọn tranh đúng (Câu 1–5)', startIdx: 0, endIdx: 4 },
  { id: 'e3_ex2', label: 'Ex 2', title: 'Nghe hiểu · Điền thông tin Park Farm (Câu 6–10)', startIdx: 5, endIdx: 9 },
  { id: 'e3_ex3', label: 'Ex 3', title: 'Trắc nghiệm Từ vựng, Ngữ pháp & Giao tiếp (Câu 11–20)', startIdx: 10, endIdx: 19 },
  { id: 'e3_ex4', label: 'Ex 4', title: 'Đọc điền từ · Người Bahnar & Nhà Rông (Câu 21–25)', startIdx: 20, endIdx: 24 },
  { id: 'e3_ex5', label: 'Ex 5', title: 'Đọc hiểu · Thị trấn ngầm Coober Pedy (Câu 26–30)', startIdx: 25, endIdx: 29 },
  { id: 'e3_ex6', label: 'Ex 6', title: 'Tìm lỗi sai trong câu (Câu 31–35)', startIdx: 30, endIdx: 34 },
  { id: 'e3_ex7', label: 'Ex 7', title: 'Viết câu hoàn chỉnh từ từ gợi ý (Câu 36–40)', startIdx: 35, endIdx: 39 },
];

export const STANDALONE_EXAM_3: ExamPaper = {
  id: 'standalone_exam_hk1_de3',
  code: 'Đề thi HK1 · Đề số 3',
  title: 'Đề thi Học kì 1 — Đề số 3 (Tiếng Anh 8 Global Success)',
  sourceLabel: 'Biên soạn: Ban Chuyên môn Loigiaihay.com · Bản thi tương tác độc lập (19 trang)',
  year: 'Global Success 8',
  durationMinutes: 45,
  difficulty: 'Chuẩn đề thi',
  description:
    'Trọn vẹn 40 câu theo đúng 7 phần bài tập chuẩn đề thi chính thức: Nghe hiểu Part 1 (chọn phương án theo tranh) & Part 2 (điền bảng Park Farm có phát âm thanh), Trắc nghiệm tổng hợp, Đọc điền từ Người Bahnar, Đọc hiểu Coober Pedy, Tìm lỗi sai & Dựng câu từ từ gợi ý.',
  questions: [
    // =========================================================================
    // EXERCISE 1: LISTENING PART 1 — CHOOSE THE RIGHT PICTURE (QUESTIONS 1–5)
    // =========================================================================
    {
      id: 'se3_q1',
      unit: 2,
      category: 'Nghe hiểu',
      type: 'LISTEN_CHOICE',
      instruction: 'Exercise 1. Listen and choose the right picture (mô tả tương ứng với 3 hình A, B, C trong đề gốc).',
      audioScript:
        "Excuse me, I'd like to go to Liverpool on Friday. Well, you can go by bus or train. Is the train expensive? Yes, the bus is much cheaper. It's only 20 pounds. Right. That's better for me.",
      questionText: '1. How does the man travel to Liverpool?',
      options: [
        'By train (Hình A: Tàu hỏa)',
        'By car (Hình B: Ô tô con)',
        'By bus (Hình C: Xe buýt)',
      ],
      correctAnswer: 'By bus (Hình C: Xe buýt)',
      explanation:
        'Thông tin bài nghe: "Yes, the bus is much cheaper. It\'s only 20 pounds." — "Right. That\'s better for me." (Xe buýt rẻ hơn nhiều, chỉ 20 bảng → Người đàn ông chọn đi xe buýt) → Chọn C.',
    },
    {
      id: 'se3_q2',
      unit: 6,
      category: 'Nghe hiểu',
      type: 'LISTEN_CHOICE',
      instruction: 'Exercise 1. Listen and choose the right picture.',
      audioScript:
        "Is that the electricity bill? No, it's the water bill. Is it very big? Not as bad as last time. Oh good.",
      questionText: '2. Which bill has just arrived?',
      options: [
        'Gas bill (Hình A: Hóa đơn tiền gas)',
        'Water bill (Hình B: Hóa đơn tiền nước)',
        'Electricity bill (Hình C: Hóa đơn tiền điện)',
      ],
      correctAnswer: 'Water bill (Hình B: Hóa đơn tiền nước)',
      explanation:
        'Thông tin bài nghe: "No, it\'s the water bill." (Không, đó là hóa đơn tiền nước) → Chọn B.',
    },
    {
      id: 'se3_q3',
      unit: 1,
      category: 'Nghe hiểu',
      type: 'LISTEN_CHOICE',
      instruction: 'Exercise 1. Listen and choose the right picture.',
      audioScript:
        "This is a beautiful beach. Shall we come again tomorrow? Okay. And let's bring Joe and Linda with us.",
      questionText: '3. What will they do tomorrow afternoon?',
      options: [
        'Visit a museum / gallery (Hình A: Tham quan bảo tàng)',
        'Go to the beach with friends (Hình B: Đi biển cùng bạn bè)',
        'Go sailing on a boat (Hình C: Đi chèo thuyền buồm)',
      ],
      correctAnswer: 'Go to the beach with friends (Hình B: Đi biển cùng bạn bè)',
      explanation:
        'Thông tin bài nghe: "This is a beautiful beach. Shall we come again tomorrow?" — "Okay. And let\'s bring Joe and Linda with us." (Ngày mai họ sẽ quay lại bãi biển và rủ thêm Joe và Linda đi cùng) → Chọn B.',
    },
    {
      id: 'se3_q4',
      unit: 3,
      category: 'Nghe hiểu',
      type: 'LISTEN_CHOICE',
      instruction: 'Exercise 1. Listen and choose the right picture.',
      audioScript:
        "How did you hear about the fire? It wasn't on the television news. No, Sandra phoned and told me about it. Oh, I see.",
      questionText: '4. How did the man hear about the fire?',
      options: [
        'From a newspaper (Hình A: Báo giấy Daily Times)',
        'On television news (Hình B: Bản tin truyền hình)',
        'By telephone (Hình C: Điện thoại)',
      ],
      correctAnswer: 'By telephone (Hình C: Điện thoại)',
      explanation:
        'Thông tin bài nghe: "No, Sandra phoned and told me about it." (Sandra đã gọi điện và kể cho ông ấy nghe về vụ cháy) → Chọn C.',
    },
    {
      id: 'se3_q5',
      unit: 3,
      category: 'Nghe hiểu',
      type: 'LISTEN_CHOICE',
      instruction: 'Exercise 1. Listen and choose the right picture.',
      audioScript:
        'Have there been any calls for me this morning? Yes, Mr. Thompson rang about the computer. Oh. What time was that? About 9:30.',
      questionText: '5. What time did Mr. Thompson ring?',
      options: [
        '9:30 a.m. (Hình A: Đồng hồ 9:30 sáng)',
        '11:00 p.m. (Hình B: Đồng hồ 11:00 tối)',
        '9:30 p.m. (Hình C: Đồng hồ 9:30 tối)',
      ],
      correctAnswer: '9:30 a.m. (Hình A: Đồng hồ 9:30 sáng)',
      explanation:
        'Thông tin bài nghe: "Have there been any calls for me this morning? — Yes, Mr. Thompson rang... About 9:30." (Cuộc gọi vào buổi sáng lúc khoảng 9h30 → 9:30 a.m.) → Chọn A.',
    },

    // =========================================================================
    // EXERCISE 2: LISTENING PART 2 — PARK FARM FORM COMPLETION (QUESTIONS 6–10)
    // =========================================================================
    {
      id: 'se3_q6',
      unit: 2,
      category: 'Nghe hiểu',
      type: 'FILL_BLANK',
      instruction: 'Exercise 2. Listen and complete the missing information about PARK FARM.',
      audioScript: PARK_FARM_AUDIO_SCRIPT,
      passageTitle: 'PARK FARM — Phiếu thông tin nghe điền từ',
      passageText: PARK_FARM_NOTE_PASSAGE,
      questionText: '6. Food in: Black Cat Tea ______',
      correctAnswer: 'Room',
      acceptableAnswers: ['Room', 'room'],
      explanation:
        'Thông tin bài nghe: "Afterwards, you can look around the gift shop or have a snack or a drink in the Black Cat Tea Room." (Phòng trà Black Cat) → Đáp án: Room.',
    },
    {
      id: 'se3_q7',
      unit: 2,
      category: 'Nghe hiểu',
      type: 'FILL_BLANK',
      instruction: 'Exercise 2. Listen and complete the missing information about PARK FARM.',
      audioScript: PARK_FARM_AUDIO_SCRIPT,
      passageTitle: 'PARK FARM — Phiếu thông tin nghe điền từ',
      passageText: PARK_FARM_NOTE_PASSAGE,
      questionText: '7. Opens at: ____________________',
      correctAnswer: '10:30 a.m.',
      acceptableAnswers: ['10:30 a.m.', '10:30 a.m', '10:30 am', '10:30', '10.30 a.m.', '10.30 am', '10.30'],
      explanation:
        'Thông tin bài nghe: "Park Farm is open every day from 10:30 in the morning to 05:00 in the evening." (Mở cửa lúc 10:30 sáng) → Đáp án: 10:30 a.m.',
    },
    {
      id: 'se3_q8',
      unit: 2,
      category: 'Nghe hiểu',
      type: 'FILL_BLANK',
      instruction: 'Exercise 2. Listen and complete the missing information about PARK FARM.',
      audioScript: PARK_FARM_AUDIO_SCRIPT,
      passageTitle: 'PARK FARM — Phiếu thông tin nghe điền từ',
      passageText: PARK_FARM_NOTE_PASSAGE,
      questionText: '8. Family ticket costs: £ __________',
      correctAnswer: '17',
      acceptableAnswers: ['17', '17 pounds', '£17', 'seventeen'],
      explanation:
        'Thông tin bài nghe: "You can save money with a family ticket which costs 17 pounds." (Vé gia đình giá 17 bảng Anh) → Đáp án: 17.',
    },
    {
      id: 'se3_q9',
      unit: 2,
      category: 'Nghe hiểu',
      type: 'FILL_BLANK',
      instruction: 'Exercise 2. Listen and complete the missing information about PARK FARM.',
      audioScript: PARK_FARM_AUDIO_SCRIPT,
      passageTitle: 'PARK FARM — Phiếu thông tin nghe điền từ',
      passageText: PARK_FARM_NOTE_PASSAGE,
      questionText: "9. Don't allow: ____________",
      correctAnswer: 'dogs',
      acceptableAnswers: ['dogs', 'dog'],
      explanation:
        'Thông tin bài nghe: "Dogs are not allowed on the farm, so please leave your dog at home." (Không cho phép mang chó vào trang trại) → Đáp án: dogs.',
    },
    {
      id: 'se3_q10',
      unit: 2,
      category: 'Nghe hiểu',
      type: 'FILL_BLANK',
      instruction: 'Exercise 2. Listen and complete the missing information about PARK FARM.',
      audioScript: PARK_FARM_AUDIO_SCRIPT,
      passageTitle: 'PARK FARM — Phiếu thông tin nghe điền từ',
      passageText: PARK_FARM_NOTE_PASSAGE,
      questionText: '10. Near: ___________________',
      correctAnswer: 'the river',
      acceptableAnswers: ['the river', 'river'],
      explanation:
        'Thông tin bài nghe: "The farm is very near to the river." (Trang trại nằm rất gần con sông) → Đáp án: the river.',
    },

    // =========================================================================
    // EXERCISE 3: MULTIPLE CHOICE (QUESTIONS 11–20)
    // =========================================================================
    {
      id: 'se3_q11',
      unit: 4,
      category: 'Ngữ pháp',
      type: 'MCQ',
      instruction: 'Exercise 3. Choose the best option to complete the sentences below.',
      questionText: '11. Viet Nam is ______ multicultural country with 54 ethnic groups.',
      options: ['a', 'an', 'the', 'x'],
      correctAnswer: 'a',
      explanation:
        'Mạo từ: dùng mạo từ bất định "a" trước cụm danh từ đếm được số ít bắt đầu bằng phụ âm ("multicultural country" — một đất nước đa văn hóa) → Chọn A.',
    },
    {
      id: 'se3_q12',
      unit: 6,
      category: 'Ngữ pháp',
      type: 'MCQ',
      instruction: 'Exercise 3. Choose the best option to complete the sentences below.',
      questionText: '12. I ________ camping with my friends tomorrow if the weather ________ fine.',
      options: ['am / will be', 'went / was', 'will go / is', 'go / is'],
      correctAnswer: 'will go / is',
      explanation:
        'Câu điều kiện loại 1 (diễn tả điều có thể xảy ra ở tương lai): Mệnh đề chính chia "will + V" (will go), mệnh đề If chia hiện tại đơn (is) → Chọn C.',
    },
    {
      id: 'se3_q13',
      unit: 4,
      category: 'Ngữ pháp',
      type: 'MCQ',
      instruction: 'Exercise 3. Choose the best option to complete the sentences below.',
      questionText: '13. _________ does this laptop belong to? - It belongs to Jim.',
      options: ['Who', 'Whose', 'Which', 'What'],
      correctAnswer: 'Who',
      explanation:
        'Câu trả lời "It belongs to Jim" chỉ người sở hữu → Dùng từ để hỏi "Who" (Chiếc laptop này thuộc về ai?). Lưu ý "Whose" phải có danh từ theo sau → Chọn A.',
    },
    {
      id: 'se3_q14',
      unit: 4,
      category: 'Từ vựng & Giao tiếp',
      type: 'MCQ',
      instruction: 'Exercise 3. Choose the best option to complete the sentences below.',
      questionText: '14. The typical house type of the ethnic minority peoples is the _________.',
      options: ['stilt house', 'igloo', 'apartment', 'lighthouse'],
      correctAnswer: 'stilt house',
      explanation:
        'Từ vựng Unit 4: stilt house (nhà sàn), igloo (lều tuyết), apartment (căn hộ), lighthouse (ngọn hải đăng). Kiểu nhà đặc trưng của các dân tộc thiểu số là nhà sàn → Chọn A.',
    },
    {
      id: 'se3_q15',
      unit: 4,
      category: 'Ngữ pháp',
      type: 'MCQ',
      instruction: 'Exercise 3. Choose the best option to complete the sentences below.',
      questionText: "15. Jim doesn't want to borrow _________ money from anyone.",
      options: ['a', 'an', 'many', 'much'],
      correctAnswer: 'much',
      explanation:
        'Danh từ "money" (tiền) là danh từ không đếm được → dùng "much" (nhiều) trong câu phủ định; không dùng a/an hay many → Chọn D.',
    },
    {
      id: 'se3_q16',
      unit: 6,
      category: 'Ngữ pháp',
      type: 'MCQ',
      instruction: 'Exercise 3. Choose the best option to complete the sentences below.',
      questionText: '16. Do you think we _______ a test tomorrow?',
      options: ['write', 'wrote', 'will write', 'writes'],
      correctAnswer: 'will write',
      explanation:
        'Có "Do you think..." và trạng từ chỉ tương lai "tomorrow" → chia thì tương lai đơn: will + V nguyên thể (will write) → Chọn C.',
    },
    {
      id: 'se3_q17',
      unit: 4,
      category: 'Từ vựng & Giao tiếp',
      type: 'MCQ',
      instruction: 'Exercise 3. Choose the best option to complete the sentences below.',
      questionText:
        '17. The Viet people have many traditional _________: weaving, carpentry, embroidery, ... and their products are famous everywhere.',
      options: ['festivals', 'crafts', 'languages', 'costumes'],
      correctAnswer: 'crafts',
      explanation:
        'Dệt vải (weaving), nghề mộc (carpentry), thêu thùa (embroidery) là các nghề thủ công truyền thống → traditional crafts (nghề thủ công). (Lưu ý: bảng đáp án nhanh của PDF gõ nhầm ký tự A nhưng phần giải chi tiết khẳng định đáp án đúng là crafts) → Chọn B.',
    },
    {
      id: 'se3_q18',
      unit: 6,
      category: 'Từ vựng & Giao tiếp',
      type: 'MCQ',
      instruction: 'Exercise 3. Choose the best option to complete the sentences below.',
      questionText:
        '18. Lan: Thanks to online learning, we could continue our studying during Covid-19 pandemic. - Mai: _________.',
      options: ["Yes, I'd love to.", 'Good idea!', 'Do you think so?', 'Yes, certainly.'],
      correctAnswer: 'Yes, certainly.',
      explanation:
        'Lan nêu nhận định đồng tình về lợi ích của học trực tuyến → Mai đáp lại bày tỏ sự đồng tình chắc chắn: "Yes, certainly." (Ừ, chắc chắn rồi.) → Chọn D.',
    },
    {
      id: 'se3_q19',
      unit: 1,
      category: 'Từ vựng & Giao tiếp',
      type: 'MCQ',
      instruction: 'Exercise 3. Choose the best option to complete the sentences below.',
      questionText: '19. Nam: Shall we visit a recycling factory in Ha Noi? - Ba: _________.',
      options: [
        'Thanks for your idea.',
        'Right! What to say?',
        'Great! When should we go?',
        "Don't tell me about it.",
      ],
      correctAnswer: 'Great! When should we go?',
      explanation:
        'Nam đưa ra lời đề nghị "Shall we...?" (Chúng ta đi thăm... nhé?) → Ba hào hứng đồng ý: "Great! When should we go?" (Tuyệt vời! Khi nào chúng ta nên đi?) → Chọn C.',
    },
    {
      id: 'se3_q20',
      unit: 5,
      category: 'Từ vựng & Giao tiếp',
      type: 'MCQ',
      instruction: 'Exercise 3. Choose the best option to complete the sentences below.',
      questionText: '20. Tet is an occasion for family _________ in Viet Nam.',
      options: ['visiting', 'meeting', 'reunions', 'celebration'],
      correctAnswer: 'reunions',
      explanation:
        'Cụm từ cố định Unit 5: "family reunions" (sự đoàn tụ gia đình). Tết là dịp để gia đình sum họp, đoàn tụ ở Việt Nam → Chọn C.',
    },

    // =========================================================================
    // EXERCISE 4: CLOZE READING — THE BAHNAR & RONG HOUSE (QUESTIONS 21–25)
    // =========================================================================
    {
      id: 'se3_q21',
      unit: 4,
      category: 'Đọc hiểu',
      type: 'MCQ',
      instruction: 'Exercise 4. Read and choose the best answer A, B, C or D for each blank.',
      passageTitle: 'The Bahnar & The Rong Communal House',
      passageText: BAHNAR_CLOZE_PASSAGE,
      questionText: '21. Blank (21): The Bahnar, one of 53 ethnic (21) _____ groups in Viet Nam...',
      options: ['popular', 'minority', 'majority', 'common'],
      correctAnswer: 'minority',
      explanation:
        'Cụm danh từ cố định: "ethnic minority groups" (các nhóm dân tộc thiểu số). Việt Nam có 53 dân tộc thiểu số và dân tộc Kinh chiếm đa số → Chọn B.',
    },
    {
      id: 'se3_q22',
      unit: 4,
      category: 'Đọc hiểu',
      type: 'MCQ',
      instruction: 'Exercise 4. Read and choose the best answer A, B, C or D for each blank.',
      passageTitle: 'The Bahnar & The Rong Communal House',
      passageText: BAHNAR_CLOZE_PASSAGE,
      questionText: '22. Blank (22): ... (22) _____ primarily in Dak Lak and Kon Tum Provinces...',
      options: ['hold', 'stay', 'live', 'die'],
      correctAnswer: 'live',
      explanation:
        'Động từ diễn tả nơi sinh sống lâu dài của một dân tộc: "live primarily in..." (sinh sống chủ yếu ở các tỉnh Đắk Lắk và Kon Tum) → Chọn C.',
    },
    {
      id: 'se3_q23',
      unit: 4,
      category: 'Đọc hiểu',
      type: 'MCQ',
      instruction: 'Exercise 4. Read and choose the best answer A, B, C or D for each blank.',
      passageTitle: 'The Bahnar & The Rong Communal House',
      passageText: BAHNAR_CLOZE_PASSAGE,
      questionText: '23. Blank (23): ... there is a grand (23) _____ house called the Rong...',
      options: ['communal', 'private', 'brick', 'flat'],
      correctAnswer: 'communal',
      explanation:
        'Từ vựng Unit 4: "communal house" (nhà rông / nhà sinh hoạt cộng đồng) — ngôi nhà cộng đồng lớn ở trung tâm mỗi buôn làng người Bahnar → Chọn A.',
    },
    {
      id: 'se3_q24',
      unit: 4,
      category: 'Đọc hiểu',
      type: 'MCQ',
      instruction: 'Exercise 4. Read and choose the best answer A, B, C or D for each blank.',
      passageTitle: 'The Bahnar & The Rong Communal House',
      passageText: BAHNAR_CLOZE_PASSAGE,
      questionText: '24. Blank (24): ... which is also (24) _____ tallest building in the village...',
      options: ['a', 'an', 'x', 'the'],
      correctAnswer: 'the',
      explanation:
        'So sánh nhất với tính từ ngắn: "the + adj-est" → "the tallest building" (tòa nhà cao nhất trong làng) → Chọn D.',
    },
    {
      id: 'se3_q25',
      unit: 4,
      category: 'Đọc hiểu',
      type: 'MCQ',
      instruction: 'Exercise 4. Read and choose the best answer A, B, C or D for each blank.',
      passageTitle: 'The Bahnar & The Rong Communal House',
      passageText: BAHNAR_CLOZE_PASSAGE,
      questionText: '25. Blank (25): Men often (25) _____ in the Rong in their leisure time...',
      options: ['take part', 'join', 'gather', 'do'],
      correctAnswer: 'gather',
      explanation:
        'gather (v): tụ họp, quây quần ("Men often gather in the Rong" — Đàn ông thường tụ họp ở nhà Rông lúc rảnh rỗi). "take part" phải đi với "in + hoạt động" → Chọn C.',
    },

    // =========================================================================
    // EXERCISE 5: READING COMPREHENSION — COOBER PEDY (QUESTIONS 26–30)
    // =========================================================================
    {
      id: 'se3_q26',
      unit: 6,
      category: 'Đọc hiểu',
      type: 'MCQ',
      instruction: 'Exercise 5. Read the text and choose the correct answer A, B, C or D to each question.',
      passageTitle: 'Coober Pedy — The "Underground" Town',
      passageText: COOBER_PEDY_PASSAGE,
      questionText: '26. What is special about people in Coober Pedy?',
      options: [
        'They are coal miners.',
        'They live underground.',
        'They need air conditioning.',
        'They receive many tourists.',
      ],
      correctAnswer: 'They live underground.',
      explanation:
        'Dẫn chứng đoạn 1 & 3: Coober Pedy được gọi là thị trấn ngầm và "most of the residents live underground to escape the heat" (hầu hết cư dân sống dưới lòng đất) → Chọn B.',
    },
    {
      id: 'se3_q27',
      unit: 6,
      category: 'Đọc hiểu',
      type: 'MCQ',
      instruction: 'Exercise 5. Read the text and choose the correct answer A, B, C or D to each question.',
      passageTitle: 'Coober Pedy — The "Underground" Town',
      passageText: COOBER_PEDY_PASSAGE,
      questionText: '27. People in Coober Pedy live in "dugouts" because _____.',
      options: [
        'very little plant life exists',
        'they can do the mining there',
        'it is much cooler there',
        'there are many hotels there',
      ],
      correctAnswer: 'it is much cooler there',
      explanation:
        'Dẫn chứng đoạn 3: "...most of the residents live underground to escape the heat. These dugouts remain at a constant temperature, while surface buildings need air conditioning." (ở dưới lòng đất mát hơn nhiều) → Chọn C.',
    },
    {
      id: 'se3_q28',
      unit: 6,
      category: 'Đọc hiểu',
      type: 'MCQ',
      instruction: 'Exercise 5. Read the text and choose the correct answer A, B, C or D to each question.',
      passageTitle: 'Coober Pedy — The "Underground" Town',
      passageText: COOBER_PEDY_PASSAGE,
      questionText: '28. The underlined word "it" in the passage refers to _____.',
      options: ['Canberra', 'capital city', 'opal', 'Coober Pedy'],
      correctAnswer: 'Coober Pedy',
      explanation:
        'Câu gốc: "Originally, residents of Coober Pedy were opal miners, and even today it is still a mining town." → Đại từ "it" thay thế cho thị trấn Coober Pedy → Chọn D.',
    },
    {
      id: 'se3_q29',
      unit: 6,
      category: 'Đọc hiểu',
      type: 'MCQ',
      instruction: 'Exercise 5. Read the text and choose the correct answer A, B, C or D to each question.',
      passageTitle: 'Coober Pedy — The "Underground" Town',
      passageText: COOBER_PEDY_PASSAGE,
      questionText: '29. The underlined word "intense" in the passage probably means _____.',
      options: ['strong', 'quiet', 'weak', 'interesting'],
      correctAnswer: 'strong',
      explanation:
        '"intense heat" (cái nóng gay gắt, dữ dội) → intense (mãnh liệt, mạnh) đồng nghĩa gần nhất với "strong" → Chọn A.',
    },
    {
      id: 'se3_q30',
      unit: 6,
      category: 'Đọc hiểu',
      type: 'MCQ',
      instruction: 'Exercise 5. Read the text and choose the correct answer A, B, C or D to each question.',
      passageTitle: 'Coober Pedy — The "Underground" Town',
      passageText: COOBER_PEDY_PASSAGE,
      questionText: '30. Which of the following is NOT true, according to the passage?',
      options: [
        'There are big red warning signs in Coober Pedy.',
        'Houses underground in Coober Pedy are called "dugouts".',
        'The average temperature in Coober Pedy region is 30-32°C.',
        'There are a lot of tourist shops in the town.',
      ],
      correctAnswer: 'The average temperature in Coober Pedy region is 30-32°C.',
      explanation:
        'Bài đọc ghi "The average maximum temperature is 30-32°C, but it can get quite cool in the winter" (nhiệt độ tối đa trung bình là 30-32°C, không phải nhiệt độ trung bình cả năm) → Câu C sai → Chọn C.',
    },

    // =========================================================================
    // EXERCISE 6: FIND THE MISTAKE (QUESTIONS 31–35)
    // =========================================================================
    {
      id: 'se3_q31',
      unit: 4,
      category: 'Ngữ pháp',
      type: 'MCQ',
      instruction: 'Exercise 6. Find out the mistake in each following sentence.',
      questionText: '31. [u]Much[/u] people in remote [u]areas[/u] [u]travel[/u] [u]on[/u] foot.',
      options: ['Much', 'areas', 'travel', 'on'],
      correctAnswer: 'Much',
      explanation:
        'Danh từ "people" là danh từ đếm được số nhiều → không dùng "Much", phải sửa thành "Many" (Many people in remote areas travel on foot) → Chọn A.',
    },
    {
      id: 'se3_q32',
      unit: 5,
      category: 'Ngữ pháp',
      type: 'MCQ',
      instruction: 'Exercise 6. Find out the mistake in each following sentence.',
      questionText:
        '32. [u]Most[/u] families in [u]the[/u] Viet Nam [u]prepare[/u] offerings [u]for[/u] the Kitchen Gods.',
      options: ['Most', 'the', 'prepare', 'for'],
      correctAnswer: 'the',
      explanation:
        'Trước tên quốc gia "Viet Nam" không dùng mạo từ "the" → Sửa: bỏ "the" (Most families in Viet Nam...) → Chọn B.',
    },
    {
      id: 'se3_q33',
      unit: 2,
      category: 'Ngữ pháp',
      type: 'MCQ',
      instruction: 'Exercise 6. Find out the mistake in each following sentence.',
      questionText:
        '33. Jane used to [u]living[/u] [u]with[/u] her [u]grandparents[/u] when she [u]was[/u] a child.',
      options: ['living', 'with', 'grandparents', 'was'],
      correctAnswer: 'living',
      explanation:
        'Cấu trúc diễn tả thói quen trong quá khứ: "S + used to + V nguyên thể" → Sửa "living" thành "live" (Jane used to live...) → Chọn A.',
    },
    {
      id: 'se3_q34',
      unit: 1,
      category: 'Ngữ pháp',
      type: 'MCQ',
      instruction: 'Exercise 6. Find out the mistake in each following sentence.',
      questionText:
        "34. You [u]usually[/u] spend [u]your[/u] free time [u]to play[/u] games, don't [u]you[/u]?",
      options: ['usually', 'your', 'to play', 'you'],
      correctAnswer: 'to play',
      explanation:
        'Cấu trúc: "spend + time + V-ing" (dành thời gian làm gì) → Sửa "to play" thành "playing" → Chọn C.',
    },
    {
      id: 'se3_q35',
      unit: 6,
      category: 'Ngữ pháp',
      type: 'MCQ',
      instruction: 'Exercise 6. Find out the mistake in each following sentence.',
      questionText:
        "35. If it [u]will rain[/u] [u]heavily[/u] tomorrow, we [u]won't[/u] go [u]swimming[/u].",
      options: ['will rain', 'heavily', "won't", 'swimming'],
      correctAnswer: 'will rain',
      explanation:
        'Câu điều kiện loại 1: Mệnh đề "If" chia thì hiện tại đơn, không dùng "will". Chủ ngữ "it" số ít → Sửa "will rain" thành "rains" → Chọn A.',
    },

    // =========================================================================
    // EXERCISE 7: WRITE MEANINGFUL SENTENCES FROM PROMPTS (QUESTIONS 36–40)
    // =========================================================================
    {
      id: 'se3_q36',
      unit: 6,
      category: 'Viết & Sắp xếp câu',
      type: 'FILL_BLANK',
      instruction:
        'Exercise 7. Write meaningful sentences, using the words or phrases given. Change the word form or add some words if necessary.',
      questionText: '36. Many people/ be/ unemployed/ if/ robots/ popular/ future.',
      correctAnswer: 'Many people will be unemployed if robots are popular in the future.',
      acceptableAnswers: [
        'Many people will be unemployed if robots are popular in the future.',
        'Many people will be unemployed if robots are popular in the future',
      ],
      explanation:
        'Câu điều kiện loại 1: S + will + V nguyên thể + if + S + V(hiện tại đơn). Cụm trạng ngữ "in the future" → Many people will be unemployed if robots are popular in the future.',
    },
    {
      id: 'se3_q37',
      unit: 5,
      category: 'Viết & Sắp xếp câu',
      type: 'FILL_BLANK',
      instruction:
        'Exercise 7. Write meaningful sentences, using the words or phrases given. Change the word form or add some words if necessary.',
      questionText: '37. They/ have/ graduation ceremony/ city hall/ this July.',
      correctAnswer: 'They are going to have a graduation ceremony at the city hall this July.',
      acceptableAnswers: [
        'They are going to have a graduation ceremony at the city hall this July.',
        'They are going to have a graduation ceremony at the city hall this July',
        'They are going to have a graduation ceremony in the city hall this July.',
        'They will have a graduation ceremony at the city hall this July.',
        'They are having a graduation ceremony at the city hall this July.',
      ],
      explanation:
        'Dự định có kế hoạch trong tương lai gần ("this July"): S + be going to + V nguyên thể + a graduation ceremony + at the city hall → They are going to have a graduation ceremony at the city hall this July.',
    },
    {
      id: 'se3_q38',
      unit: 5,
      category: 'Viết & Sắp xếp câu',
      type: 'FILL_BLANK',
      instruction:
        'Exercise 7. Write meaningful sentences, using the words or phrases given. Change the word form or add some words if necessary.',
      questionText: '38. Why/ people/ the Central Highlands/ organise/ the Elephant Racing Festival?',
      correctAnswer: 'Why do people in the Central Highlands organise the Elephant Racing Festival?',
      acceptableAnswers: [
        'Why do people in the Central Highlands organise the Elephant Racing Festival?',
        'Why do people in the Central Highlands organise the Elephant Racing Festival',
        'Why do people in the Central Highlands organize the Elephant Racing Festival?',
        'Why do people in the Central Highlands organize the Elephant Racing Festival',
      ],
      explanation:
        'Câu hỏi Wh- ở thì hiện tại đơn với chủ ngữ số nhiều "people in the Central Highlands" → dùng trợ động từ "do": Why do people in the Central Highlands organise the Elephant Racing Festival?',
    },
    {
      id: 'se3_q39',
      unit: 3,
      category: 'Viết & Sắp xếp câu',
      type: 'FILL_BLANK',
      instruction:
        'Exercise 7. Write meaningful sentences, using the words or phrases given. Change the word form or add some words if necessary.',
      questionText: '39. Nowadays/ teenagers/ rely/ technology/ than/ past.',
      correctAnswer: 'Nowadays, teenagers rely more on technology than in the past.',
      acceptableAnswers: [
        'Nowadays, teenagers rely more on technology than in the past.',
        'Nowadays, teenagers rely more on technology than in the past',
        'Nowadays teenagers rely more on technology than in the past.',
        'Nowadays, teenagers rely on technology more than in the past.',
        'Nowadays teenagers rely on technology more than in the past.',
      ],
      explanation:
        'Cấu trúc: "rely on + N" (phụ thuộc vào...) kết hợp so sánh hơn "more ... than in the past" → Nowadays, teenagers rely more on technology than in the past.',
    },
    {
      id: 'se3_q40',
      unit: 1,
      category: 'Viết & Sắp xếp câu',
      type: 'FILL_BLANK',
      instruction:
        'Exercise 7. Write meaningful sentences, using the words or phrases given. Change the word form or add some words if necessary.',
      questionText: '40. He/ adore/ play/ monopoly/ when/ he/ leisure time.',
      correctAnswer: 'He adores playing Monopoly when he has leisure time.',
      acceptableAnswers: [
        'He adores playing Monopoly when he has leisure time.',
        'He adores playing Monopoly when he has leisure time',
        'He adores playing monopoly when he has leisure time.',
        'He adores playing monopoly when he has leisure time',
      ],
      explanation:
        'Cấu trúc Unit 1: "adore + V-ing" (rất thích làm gì). Chủ ngữ "He" số ít → chia "adores" và "has" → He adores playing Monopoly when he has leisure time.',
    },
  ],
};
