import { ExamPaper } from '../types';
import { ExamSectionRange } from './standaloneExam1Data';

export const STANDALONE_EXAM_2_PDF_HREF =
  '/assets/aistudio/de-thi-hoc-ki-1-tieng-anh-8-global-success-de-so-2-1701841442_1fedd14f.pdf';

const CHRISTMAS_CLOZE_PASSAGE = `Christmas is my favourite holiday. I enjoy (21) ________ Christmas cookies and planning parties. I send cards and hearing from old friends. I love seeing children open their (22) ________ on Christmas morning. Most of all, I love one special custom that we have in our family. On the night before Christmas we (23) ________ in warm clothing and go from house to house in our neighbourhood. At each house, we (24) ________ Christmas songs. Then we go to a hospital or a home for elderly people and we sing there. We want to let people know that we care about them. Afterward, we come home and drink hot chocolate by the (25) ________. I love this!`;

const BANGKOK_READING_PASSAGE = `The lifestyle in Bangkok is quite different. I think that living in Bangkok is very exciting. I haven't lived here all my life. My family came here when I was three. But now it is my home. Nearly all my friends live here. It is our capital city, and very big. From morning till night there are crowds of people on the [u]main[/u] streets. Some parts of the city are very noisy. I have a long journey to school every day, but I don't mind because it is so interesting. There's always something happening in the streets. There are all kinds of people selling things – fruits, flowers, cooked food, clothes, - everything you could imagine. I really enjoy the excitement of the crowded streets and large modern buildings. I love walking around the streets at the weekend with some other boys from my class.`;

export const STANDALONE_EXAM_2_SECTIONS: ExamSectionRange[] = [
  { id: 'e2_ex1', label: 'Ex 1', title: 'Nghe hiểu · 5 hội thoại ngắn (Câu 1–5)', startIdx: 0, endIdx: 4 },
  { id: 'e2_ex2', label: 'Ex 2', title: 'Nghe hiểu · Đúng / Sai True–False (Câu 6–10)', startIdx: 5, endIdx: 9 },
  { id: 'e2_ex3', label: 'Ex 3', title: 'Ngữ âm · Phát âm khác (Câu 11–12)', startIdx: 10, endIdx: 11 },
  { id: 'e2_ex4', label: 'Ex 4', title: 'Trắc nghiệm Từ vựng & Ngữ pháp (Câu 13–20)', startIdx: 12, endIdx: 19 },
  { id: 'e2_ex5', label: 'Ex 5', title: 'Đọc điền từ · Phong tục Giáng sinh (Câu 21–25)', startIdx: 20, endIdx: 24 },
  { id: 'e2_ex6', label: 'Ex 6', title: 'Đọc hiểu · Lối sống ở Bangkok (Câu 26–30)', startIdx: 25, endIdx: 29 },
  { id: 'e2_ex7', label: 'Ex 7', title: 'Tìm lỗi sai trong câu (Câu 31–35)', startIdx: 30, endIdx: 34 },
  { id: 'e2_ex8', label: 'Ex 8', title: 'Viết lại câu đồng nghĩa (Câu 36–38)', startIdx: 35, endIdx: 37 },
  { id: 'e2_ex9', label: 'Ex 9', title: 'Viết câu hoàn chỉnh từ từ gợi ý (Câu 39–40)', startIdx: 38, endIdx: 39 },
];

export const STANDALONE_EXAM_2: ExamPaper = {
  id: 'standalone_exam_hk1_de2',
  code: 'Đề thi HK1 · Đề số 2',
  title: 'Đề thi Học kì 1 — Đề số 2 (Tiếng Anh 8 Global Success)',
  sourceLabel: 'Biên soạn: Ban Chuyên môn Loigiaihay.com · Bản thi tương tác độc lập (19 trang)',
  year: 'Global Success 8',
  durationMinutes: 45,
  difficulty: 'Chuẩn đề thi',
  description:
    'Trọn vẹn 40 câu theo đúng 9 phần bài tập chuẩn đề thi chính thức: Nghe hiểu Part 1 & Part 2 True/False (có phát âm thanh), Phát âm, Trắc nghiệm, Đọc điền từ Giáng sinh, Đọc hiểu Bangkok, Tìm lỗi sai, Viết lại câu & Dựng câu từ từ gợi ý.',
  questions: [
    // =========================================================================
    // EXERCISE 1: LISTENING PART 1 (QUESTIONS 1–5)
    // =========================================================================
    {
      id: 'se2_q1',
      unit: 6,
      category: 'Nghe hiểu',
      type: 'LISTEN_CHOICE',
      instruction: 'Exercise 1. Listen to 5 short conversations TWICE then choose the correct answers.',
      audioScript:
        "What's in that bowl, Mary? Is it chicken? No, dad. It's some vegetable soup. It's great. Would you like some? No, thanks. I had some salad. I'm not hungry. Okay.",
      questionText: "1. What's in Mary's bowl?",
      options: ['fish', 'vegetable soup', 'chicken'],
      correctAnswer: 'vegetable soup',
      explanation:
        'Thông tin bài nghe: "No, dad. It\'s some vegetable soup." (Trong bát của Mary là súp rau củ) → Chọn B.',
    },
    {
      id: 'se2_q2',
      unit: 1,
      category: 'Nghe hiểu',
      type: 'LISTEN_CHOICE',
      instruction: 'Exercise 1. Listen to the conversation and choose the correct answer.',
      audioScript:
        "Did you take my book, Mum? It's not on the table. Yes, John, I put it on the stairs. Take it upstairs to your bedroom, please. But I want to read it now. Well, all right.",
      questionText: "2. Where's John's book now?",
      options: ['on the stairs', 'on the table', 'on the floor'],
      correctAnswer: 'on the stairs',
      explanation:
        'Thông tin bài nghe: "Yes, John, I put it on the stairs." (Mẹ đặt cuốn sách trên cầu thang) → Chọn A.',
    },
    {
      id: 'se2_q3',
      unit: 1,
      category: 'Nghe hiểu',
      type: 'LISTEN_CHOICE',
      instruction: 'Exercise 1. Listen to the conversation and choose the correct answer.',
      audioScript:
        "My friend, Jane, loves animals. Does she? Has she got a kitten? No, she's got a rabbit. It's great. When I was a girl, I had a parrot.",
      questionText: '3. What pet has Jane got?',
      options: ['kitten', 'parrot', 'rabbit'],
      correctAnswer: 'rabbit',
      explanation:
        'Thông tin bài nghe: "No, she\'s got a rabbit. It\'s great." (Jane nuôi một con thỏ) → Chọn C.',
    },
    {
      id: 'se2_q4',
      unit: 1,
      category: 'Nghe hiểu',
      type: 'LISTEN_CHOICE',
      instruction: 'Exercise 1. Listen to the conversation and choose the correct answer.',
      audioScript:
        "Are you reading a good story in your comic, Lucy? Yes, dad. Is it the one about the farmer? No, I'm reading about a clown. Oh, I liked the one last week about the pirate. Oh, that one was boring.",
      questionText: "4. What's Lucy's story about?",
      options: ['farmer', 'captain', 'clown'],
      correctAnswer: 'clown',
      explanation:
        'Thông tin bài nghe: "No, I\'m reading about a clown." (Lucy đang đọc câu chuyện về một chú hề) → Chọn C.',
    },
    {
      id: 'se2_q5',
      unit: 6,
      category: 'Nghe hiểu',
      type: 'LISTEN_CHOICE',
      instruction: 'Exercise 1. Listen to the conversation and choose the correct answer.',
      audioScript:
        "There's a woman in the playground with a white coat on, Anna. Do you know her? Yes, Mr. Kite. It's my aunt. That one. Who's wearing jeans? No, that's my cousin. My aunt's got a dress on.",
      questionText: "5. Which woman is Anna's aunt?",
      options: ["she's wearing shorts", "she's getting a dress", "she's wearing jeans."],
      correctAnswer: "she's getting a dress",
      explanation:
        'Thông tin bài nghe: "No, that\'s my cousin. My aunt\'s got a dress on." (Người mặc quần jeans là chị họ; dì của Anna đang mặc một chiếc váy) → Chọn B.',
    },

    // =========================================================================
    // EXERCISE 2: LISTENING PART 2 — TRUE / FALSE (QUESTIONS 6–10)
    // =========================================================================
    {
      id: 'se2_q6',
      unit: 3,
      category: 'Nghe hiểu',
      type: 'LISTEN_CHOICE',
      instruction: 'Exercise 2. Listen to the conversation between Pat and her dad, then decide if the statement is True (T) or False (F).',
      audioScript:
        "What's the piano teacher's name, Dad? Mr Race. Do you spell that? R-A-C-E. That's right. Do you know Mr Race, Pat? No.",
      questionText: '6. Her piano teacher is Mr Race.',
      options: ['True (T)', 'False (F)'],
      correctAnswer: 'True (T)',
      explanation:
        'Thông tin bài nghe: "What\'s the piano teacher\'s name, Dad? — Mr Race. R-A-C-E." → Đúng (True).',
    },
    {
      id: 'se2_q7',
      unit: 3,
      category: 'Nghe hiểu',
      type: 'LISTEN_CHOICE',
      instruction: 'Exercise 2. Listen to the conversation between Pat and her dad, then decide True (T) or False (F).',
      audioScript:
        "Where do I have to go for the lessons? The lessons are in the room next to the lift. Let's look again. Yes, next to the lift. Oh, okay. I know it's in a nice room. It's got big windows. Has it? Yes.",
      questionText: '7. The room for music lessons is next to the lift.',
      options: ['True (T)', 'False (F)'],
      correctAnswer: 'True (T)',
      explanation:
        'Thông tin bài nghe: "The lessons are in the room next to the lift." (Phòng học nằm ngay cạnh thang máy) → Đúng (True).',
    },
    {
      id: 'se2_q8',
      unit: 3,
      category: 'Nghe hiểu',
      type: 'LISTEN_CHOICE',
      instruction: 'Exercise 2. Listen to the conversation between Pat and her dad, then decide True (T) or False (F).',
      audioScript:
        "When are the lessons? Are they on Friday afternoon? We have English then. No, they're on Friday morning, Pat. Every Friday morning? Yes, that's right. You can start next week. Wow, great.",
      questionText: '8. She has lessons on Monday morning.',
      options: ['True (T)', 'False (F)'],
      correctAnswer: 'False (F)',
      explanation:
        'Thông tin bài nghe: "No, they\'re on Friday morning, Pat." (Tiết học vào sáng thứ Sáu, KHÔNG phải sáng thứ Hai) → Sai (False).',
    },
    {
      id: 'se2_q9',
      unit: 3,
      category: 'Nghe hiểu',
      type: 'LISTEN_CHOICE',
      instruction: 'Exercise 2. Listen to the conversation between Pat and her dad, then decide True (T) or False (F).',
      audioScript:
        "What do I have to take to the first lesson? A pen? No. Only your favourite CD. Have you got one? Well, I've got lots of CDs now, but I can choose a favourite one, Dad. That's easy. Good.",
      questionText: '9. She has to bring her favorite CD for the first lesson.',
      options: ['True (T)', 'False (F)'],
      correctAnswer: 'True (T)',
      explanation:
        'Thông tin bài nghe: "Only your favourite CD." (Chỉ cần mang theo đĩa CD yêu thích cho buổi học đầu tiên) → Đúng (True).',
    },
    {
      id: 'se2_q10',
      unit: 3,
      category: 'Nghe hiểu',
      type: 'LISTEN_CHOICE',
      instruction: 'Exercise 2. Listen to the conversation between Pat and her dad, then decide True (T) or False (F).',
      audioScript:
        "They said in the email. Please tell Pat to read page 26 of her book for her homework. Page 26? Yes, that's right. Can you do that this evening? Can you help me? Okay.",
      questionText: '10. She has to read page 28 of her book.',
      options: ['True (T)', 'False (F)'],
      correctAnswer: 'False (F)',
      explanation:
        'Thông tin bài nghe: "Please tell Pat to read page 26 of her book for her homework." (Đọc trang 26, KHÔNG phải trang 28) → Sai (False).',
    },

    // =========================================================================
    // EXERCISE 3: PHONETICS (QUESTIONS 11–12)
    // =========================================================================
    {
      id: 'se2_q11',
      unit: 1,
      category: 'Phát âm & Trọng âm',
      type: 'MCQ',
      instruction: 'Exercise 3. Choose the word whose underlined part is pronounced differently from that of the others.',
      questionText: '11. Choose the word whose underlined part is pronounced differently.',
      options: ['p[u]oo[/u]l', 'w[u]oo[/u]d', 'c[u]oo[/u]k', 'f[u]oo[/u]tball'],
      correctAnswer: 'p[u]oo[/u]l',
      explanation:
        'pool /puːl/ đọc nguyên âm dài /uː/; wood /wʊd/, cook /kʊk/, football /ˈfʊtbɔːl/ đều đọc nguyên âm ngắn /ʊ/ → Chọn A.',
    },
    {
      id: 'se2_q12',
      unit: 3,
      category: 'Phát âm & Trọng âm',
      type: 'MCQ',
      instruction: 'Exercise 3. Choose the word whose underlined part is pronounced differently from that of the others.',
      questionText: '12. Choose the word whose underlined part is pronounced differently.',
      options: ['av[u]oi[/u]d', 't[u]oi[/u]ng', 'ch[u]oi[/u]ce', 'j[u]oi[/u]n'],
      correctAnswer: 't[u]oi[/u]ng',
      explanation:
        'toing /ˈtuːɪŋ/ tách thành 2 âm tiết /uː/ + /ɪ/; avoid /əˈvɔɪd/, choice /tʃɔɪs/, join /dʒɔɪn/ đều đọc nguyên âm đôi /ɔɪ/ → Chọn B.',
    },

    // =========================================================================
    // EXERCISE 4: VOCABULARY & GRAMMAR MCQ (QUESTIONS 13–20)
    // =========================================================================
    {
      id: 'se2_q13',
      unit: 1,
      category: 'Từ vựng & Giao tiếp',
      type: 'MCQ',
      instruction: 'Exercise 4. Choose the word CLOSEST in meaning to the underlined phrase.',
      questionText: '13. I am [u]crazy about[/u] my children.',
      options: ['keen on', 'worried', 'happy', 'sad'],
      correctAnswer: 'keen on',
      explanation:
        'be crazy about sb/sth (rất yêu thích, mê mẩn) đồng nghĩa với "be keen on" → Chọn A.',
    },
    {
      id: 'se2_q14',
      unit: 2,
      category: 'Từ vựng & Giao tiếp',
      type: 'MCQ',
      instruction: 'Exercise 4. Choose the best option to complete each sentence.',
      questionText: '14. Children in the countryside enjoy ________ cattle in the field.',
      options: ['walking', 'herding', 'following', 'raising'],
      correctAnswer: 'herding',
      explanation:
        'Cụm động từ Unit 2: herd cattle = chăn thả gia súc ngoài đồng → Chọn B.',
    },
    {
      id: 'se2_q15',
      unit: 3,
      category: 'Ngữ pháp',
      type: 'MCQ',
      instruction: 'Exercise 4. Choose the best option to complete each sentence.',
      questionText: '15. She wanted to prepare for the exam; ________, she turned off her mobile phone.',
      options: ['so', 'but', 'however', 'therefore'],
      correctAnswer: 'therefore',
      explanation:
        'Đứng giữa dấu chấm phẩy và dấu phẩy ( ; ______, ) chỉ kết quả → dùng trạng từ liên kết "therefore" (do đó) → Chọn D.',
    },
    {
      id: 'se2_q16',
      unit: 5,
      category: 'Từ vựng & Giao tiếp',
      type: 'MCQ',
      instruction: 'Exercise 4. Choose the best option to complete each sentence.',
      questionText: '16. My family often have a tradition of holding a family ________ at Christmas.',
      options: ['reunion', 'work', 'meal', 'party'],
      correctAnswer: 'reunion',
      explanation:
        'Cụm từ Unit 5: family reunion = buổi họp mặt, sum họp gia đình → Chọn A.',
    },
    {
      id: 'se2_q17',
      unit: 6,
      category: 'Ngữ pháp',
      type: 'MCQ',
      instruction: 'Exercise 4. Choose the best option to complete each sentence.',
      questionText: '17. She ________ sore eyes if she spends too much time on the computer.',
      options: ['have', 'has', 'will have', 'had'],
      correctAnswer: 'will have',
      explanation:
        'Câu điều kiện loại 1: S + will + V + if + S + V(s/es) (spends → Hiện tại đơn nên vế chính dùng will have) → Chọn C.',
    },
    {
      id: 'se2_q18',
      unit: 4,
      category: 'Ngữ pháp',
      type: 'MCQ',
      instruction: 'Exercise 4. Choose the best option to complete each sentence.',
      questionText: '18. ________ does Hung Temple Festival take place? – In Phu Tho.',
      options: ['What', 'Where', 'When', 'Why'],
      correctAnswer: 'Where',
      explanation:
        'Câu trả lời "In Phu Tho" chỉ địa điểm → từ để hỏi là "Where" (Ở đâu) → Chọn B.',
    },
    {
      id: 'se2_q19',
      unit: 5,
      category: 'Ngữ pháp',
      type: 'MCQ',
      instruction: 'Exercise 4. Choose the best option to complete each sentence.',
      questionText: '19. ________ youngest boy has just started going to ________ school.',
      options: ['A – Ø', 'Ø – the', 'an – Ø', 'The – Ø'],
      correctAnswer: 'The – Ø',
      explanation:
        'Trước so sánh nhất "youngest" luôn dùng "The"; cụm "go to school" (đi học) không dùng mạo từ (Ø) → Chọn D.',
    },
    {
      id: 'se2_q20',
      unit: 2,
      category: 'Ngữ pháp',
      type: 'MCQ',
      instruction: 'Exercise 4. Choose the best option to complete each sentence.',
      questionText: '20. Mono danced ________ than Mr Buong, my teacher.',
      options: ['beautiful', 'more beautiful', 'as beautiful', 'more beautifully'],
      correctAnswer: 'more beautifully',
      explanation:
        'Bổ nghĩa cho động từ thường "danced" + có "than" → dùng trạng từ so sánh hơn "more beautifully" → Chọn D.',
    },

    // =========================================================================
    // EXERCISE 5: CLOZE READING — CHRISTMAS CUSTOM (QUESTIONS 21–25)
    // =========================================================================
    {
      id: 'se2_q21',
      unit: 5,
      category: 'Đọc hiểu',
      type: 'MCQ',
      instruction: 'Exercise 5. Choose the word A, B, C or D that best fits each blank (21–25).',
      passageTitle: 'My Favourite Holiday — Christmas',
      passageText: CHRISTMAS_CLOZE_PASSAGE,
      questionText: '21. I enjoy (21) ________ Christmas cookies and planning parties.',
      options: ['bake', 'baking', 'to bake', 'baked'],
      correctAnswer: 'baking',
      explanation:
        'Sau động từ "enjoy" luôn dùng V-ing (và song song với "planning") → "baking" → Chọn B.',
    },
    {
      id: 'se2_q22',
      unit: 5,
      category: 'Đọc hiểu',
      type: 'MCQ',
      passageTitle: 'My Favourite Holiday — Christmas',
      passageText: CHRISTMAS_CLOZE_PASSAGE,
      questionText: '22. I love seeing children open their (22) ________ on Christmas morning.',
      options: ['presents', 'dreams', 'offers', 'wishes'],
      correctAnswer: 'presents',
      explanation:
        'open their presents = mở những món quà Giáng sinh của chúng → Chọn A.',
    },
    {
      id: 'se2_q23',
      unit: 5,
      category: 'Đọc hiểu',
      type: 'MCQ',
      passageTitle: 'My Favourite Holiday — Christmas',
      passageText: CHRISTMAS_CLOZE_PASSAGE,
      questionText: '23. On the night before Christmas we (23) ________ in warm clothing and go from house to house...',
      options: ['wear', 'put off', 'dress up', 'get'],
      correctAnswer: 'dress up',
      explanation:
        'Cụm động từ: dress up in + trang phục = ăn mặc, diện quần áo ấm áp ("wear" đi trực tiếp với tân ngữ, không đi với "in") → Chọn C.',
    },
    {
      id: 'se2_q24',
      unit: 5,
      category: 'Đọc hiểu',
      type: 'MCQ',
      passageTitle: 'My Favourite Holiday — Christmas',
      passageText: CHRISTMAS_CLOZE_PASSAGE,
      questionText: '24. At each house, we (24) ________ Christmas songs.',
      options: ['sing', 'shout', 'cry', 'speak'],
      correctAnswer: 'sing',
      explanation:
        'sing Christmas songs = hát những bài hát Giáng sinh → Chọn A.',
    },
    {
      id: 'se2_q25',
      unit: 5,
      category: 'Đọc hiểu',
      type: 'MCQ',
      passageTitle: 'My Favourite Holiday — Christmas',
      passageText: CHRISTMAS_CLOZE_PASSAGE,
      questionText: '25. Afterward, we come home and drink hot chocolate by the (25) ________.',
      options: ['fireworks', 'fireplace', 'light', 'firecrackers'],
      correctAnswer: 'fireplace',
      explanation:
        'drink hot chocolate by the fireplace = uống sô-cô-la nóng bên lò sưởi → Chọn B.',
    },

    // =========================================================================
    // EXERCISE 6: READING COMPREHENSION — BANGKOK LIFESTYLE (QUESTIONS 26–30)
    // =========================================================================
    {
      id: 'se2_q26',
      unit: 6,
      category: 'Đọc hiểu',
      type: 'MCQ',
      instruction: 'Exercise 6. Read the passage carefully and choose the best answer A, B, C or D.',
      passageTitle: 'The Lifestyle in Bangkok',
      passageText: BANGKOK_READING_PASSAGE,
      questionText: '26. When did the writer move to Bangkok?',
      options: [
        'When he was three months years old',
        'At the age of three',
        'When he was in grade three',
        'At the age of thirteen',
      ],
      correctAnswer: 'At the age of three',
      explanation:
        'Thông tin trong bài: "My family came here when I was three." (Gia đình tôi chuyển đến đây lúc tôi 3 tuổi) → Chọn B.',
    },
    {
      id: 'se2_q27',
      unit: 6,
      category: 'Đọc hiểu',
      type: 'MCQ',
      passageTitle: 'The Lifestyle in Bangkok',
      passageText: BANGKOK_READING_PASSAGE,
      questionText: '27. What does the word "main" in paragraph mean?',
      options: ['quiet', 'minor', 'major', 'clean'],
      correctAnswer: 'major',
      explanation:
        'main (chính, lớn) đồng nghĩa với "major" (lớn, trọng yếu) → Chọn C.',
    },
    {
      id: 'se2_q28',
      unit: 6,
      category: 'Đọc hiểu',
      type: 'MCQ',
      passageTitle: 'The Lifestyle in Bangkok',
      passageText: BANGKOK_READING_PASSAGE,
      questionText: "28. Why doesn't the writer mind the long journey to his school?",
      options: [
        'Because he travels by bus',
        'Because he can see many interesting things in the streets',
        'Because he selling fruits',
        'Because he can enjoy cooked food',
      ],
      correctAnswer: 'Because he can see many interesting things in the streets',
      explanation:
        'Thông tin trong bài: "I don\'t mind because it is so interesting. There\'s always something happening in the streets." → Chọn B.',
    },
    {
      id: 'se2_q29',
      unit: 6,
      category: 'Đọc hiểu',
      type: 'MCQ',
      passageTitle: 'The Lifestyle in Bangkok',
      passageText: BANGKOK_READING_PASSAGE,
      questionText: '29. Which of the following sentence is NOT true?',
      options: [
        'The writer was born in Bangkok',
        'Bangkok is the capital city of Thailand',
        "The writer's house is very far from his school",
        'Almost streets in Bangkok are crowded and busy',
      ],
      correctAnswer: 'The writer was born in Bangkok',
      explanation:
        'Bài đọc nêu: "I haven\'t lived here all my life. My family came here when I was three." → tác giả KHÔNG sinh ra ở Bangkok → Chọn A.',
    },
    {
      id: 'se2_q30',
      unit: 6,
      category: 'Đọc hiểu',
      type: 'MCQ',
      passageTitle: 'The Lifestyle in Bangkok',
      passageText: BANGKOK_READING_PASSAGE,
      questionText: '30. Who does the writer walk around the streets at weekends with?',
      options: ['His sister', 'His brother', 'His cousin', 'His classmates'],
      correctAnswer: 'His classmates',
      explanation:
        'Câu cuối bài: "I love walking around the streets at the weekend with some other boys from my class." (với các bạn cùng lớp) → Chọn D.',
    },

    // =========================================================================
    // EXERCISE 7: FIND THE MISTAKE (QUESTIONS 31–35)
    // =========================================================================
    {
      id: 'se2_q31',
      unit: 1,
      category: 'Ngữ pháp',
      type: 'MCQ',
      instruction: 'Exercise 7. Find out the mistake (A, B, C or D) in each following sentence.',
      questionText: '31. My sister [u]enjoys[/u] [u]read[/u] about [u]wild animals[/u] and [u]natural[/u] mysteries.',
      options: ['enjoys', 'read', 'wild animals', 'natural'],
      correctAnswer: 'read',
      explanation:
        'Sau động từ "enjoy" phải dùng V-ing → sửa "read" thành "reading" → Chọn B.',
    },
    {
      id: 'se2_q32',
      unit: 5,
      category: 'Ngữ pháp',
      type: 'MCQ',
      instruction: 'Exercise 7. Find out the mistake (A, B, C or D) in each following sentence.',
      questionText: '32. [u]The[/u] Vietnamese people believe [u]that[/u] [u]the[/u] Kitchen Gods go to Heaven on [u]carps[/u].',
      options: ['The', 'that', 'the', 'carps'],
      correctAnswer: 'The',
      explanation:
        'Danh từ số nhiều nói chung chung ("Vietnamese people") không dùng mạo từ "The" ở đầu → bỏ "The" → Chọn A.',
    },
    {
      id: 'se2_q33',
      unit: 6,
      category: 'Ngữ pháp',
      type: 'MCQ',
      instruction: 'Exercise 7. Find out the mistake (A, B, C or D) in each following sentence.',
      questionText: '33. Lan often goes to school [u]by[/u] bus, [u]but[/u] today she [u]goes[/u] [u]on[/u] foot.',
      options: ['by', 'but', 'goes', 'on'],
      correctAnswer: 'goes',
      explanation:
        'Diễn tả sự thay đổi tạm thời xảy ra vào "today" (hôm nay) dùng Hiện tại tiếp diễn → sửa "goes" thành "is going" → Chọn C.',
    },
    {
      id: 'se2_q34',
      unit: 3,
      category: 'Ngữ pháp',
      type: 'MCQ',
      instruction: 'Exercise 7. Find out the mistake (A, B, C or D) in each following sentence.',
      questionText: "34. I [u]looked[/u] everywhere [u]for[/u] my keys, [u]but[/u] I couldn't only find [u]your[/u].",
      options: ['looked', 'for', 'but', 'your'],
      correctAnswer: 'your',
      explanation:
        '"your" là tính từ sở hữu phải đi kèm danh từ; ở cuối câu thay cho "your keys" phải dùng đại từ sở hữu "yours" → Chọn D.',
    },
    {
      id: 'se2_q35',
      unit: 6,
      category: 'Từ vựng & Giao tiếp',
      type: 'MCQ',
      instruction: 'Exercise 7. Find out the mistake (A, B, C or D) in each following sentence.',
      questionText: "35. I'm [u]becoming[/u] increasingly [u]forgettable[/u]. Last week I locked [u]myself[/u] out of [u]the[/u] house twice.",
      options: ['becoming', 'forgettable', 'myself', 'the'],
      correctAnswer: 'forgettable',
      explanation:
        '"forgettable" nghĩa là "dễ bị quên / đáng quên"; chỉ người hay quên, đãng trí phải sửa thành "forgetful" → Chọn B.',
    },

    // =========================================================================
    // EXERCISE 8: SENTENCE REWRITE (QUESTIONS 36–38)
    // =========================================================================
    {
      id: 'se2_q36',
      unit: 1,
      category: 'Viết & Sắp xếp câu',
      type: 'FILL_BLANK',
      instruction: 'Exercise 8. Finish the second sentence so that it means the same as the first one.',
      questionText: '36. I would like to use Facebook in my free time.\n=> Viết lại bắt đầu bằng "I am fond ...":',
      correctAnswer: 'I am fond of using Facebook in my free time.',
      acceptableAnswers: [
        'I am fond of using Facebook in my free time.',
        'I am fond of using Facebook in my free time',
        'of using Facebook in my free time.',
        'of using Facebook in my free time',
      ],
      hint: 'Cấu trúc: be fond of + V-ing.',
      explanation:
        'would like to V ≈ be fond of + V-ing → "I am fond of using Facebook in my free time."',
    },
    {
      id: 'se2_q37',
      unit: 2,
      category: 'Viết & Sắp xếp câu',
      type: 'FILL_BLANK',
      instruction: 'Exercise 8. Finish the second sentence so that it means the same as the first one.',
      questionText: '37. Mr Hung is a more careful taxi driver than Mr Nam.\n=> Viết lại bắt đầu bằng "Mr Hung drives ...":',
      correctAnswer: 'Mr Hung drives the taxi more carefully than Mr Nam.',
      acceptableAnswers: [
        'Mr Hung drives the taxi more carefully than Mr Nam.',
        'Mr Hung drives the taxi more carefully than Mr Nam',
        'Mr Hung drives the taxi more carefully than Mr Nam does.',
        'Mr Hung drives the taxi more carefully than Mr Nam does',
        'Mr Hung drives a taxi more carefully than Mr Nam.',
        'Mr Hung drives a taxi more carefully than Mr Nam',
        'Mr Hung drives more carefully than Mr Nam.',
        'Mr Hung drives more carefully than Mr Nam',
        'the taxi more carefully than Mr Nam',
        'the taxi more carefully than Mr Nam does',
      ],
      hint: 'Chuyển tính từ "more careful" sang trạng từ "more carefully" để bổ nghĩa cho động từ "drives".',
      explanation:
        'Chuyển từ danh từ "a more careful taxi driver" sang động từ + trạng từ so sánh hơn → "Mr Hung drives the taxi more carefully than Mr Nam (does)."',
    },
    {
      id: 'se2_q38',
      unit: 3,
      category: 'Viết & Sắp xếp câu',
      type: 'FILL_BLANK',
      instruction: 'Exercise 8. Finish the second sentence so that it means the same as the first one.',
      questionText: '38. He had a good salary, but he was unhappy in his job.\n=> Viết lại bắt đầu bằng "Although ...":',
      correctAnswer: 'Although he had a good salary, he was unhappy in his job.',
      acceptableAnswers: [
        'Although he had a good salary, he was unhappy in his job.',
        'Although he had a good salary, he was unhappy in his job',
        'he had a good salary, he was unhappy in his job.',
        'he had a good salary, he was unhappy in his job',
      ],
      hint: 'Bỏ từ "but" khi đã dùng "Although" ở đầu câu!',
      explanation:
        'Cấu trúc mệnh đề nhượng bộ: Although + S + V, S + V (KHÔNG dùng "but" cùng "Although") → "Although he had a good salary, he was unhappy in his job."',
    },

    // =========================================================================
    // EXERCISE 9: WRITE MEANINGFUL SENTENCES FROM PROMPTS (QUESTIONS 39–40)
    // =========================================================================
    {
      id: 'se2_q39',
      unit: 1,
      category: 'Viết & Sắp xếp câu',
      type: 'FILL_BLANK',
      instruction: 'Exercise 9. Use the words given to write meaningful sentences.',
      questionText: '39. He / fancy / play / Monopoly / when / he / have / leisure time.',
      correctAnswer: 'He fancies playing Monopoly when he has leisure time.',
      acceptableAnswers: [
        'He fancies playing Monopoly when he has leisure time.',
        'He fancies playing Monopoly when he has leisure time',
      ],
      hint: 'Chủ ngữ "He" → fancies + playing; "have" → has.',
      explanation:
        'fancy + V-ing (thích làm gì); chia Hiện tại đơn ngôi thứ 3 số ít (fancies / has) → "He fancies playing Monopoly when he has leisure time."',
    },
    {
      id: 'se2_q40',
      unit: 3,
      category: 'Viết & Sắp xếp câu',
      type: 'FILL_BLANK',
      instruction: 'Exercise 9. Use the words given to write meaningful sentences.',
      questionText: '40. I / visit / my neighbours / yesterday / no one / be / home.',
      correctAnswer: 'I visited my neighbours yesterday, but no one was home.',
      acceptableAnswers: [
        'I visited my neighbours yesterday, but no one was home.',
        'I visited my neighbours yesterday, but no one was home',
        'I visited my neighbors yesterday, but no one was home.',
        'I visited my neighbors yesterday, but no one was home',
        'I visited my neighbours yesterday, but no one was at home.',
        'I visited my neighbours yesterday, but no one was at home',
        'I visited my neighbors yesterday, but no one was at home.',
        'I visited my neighbors yesterday, but no one was at home',
      ],
      hint: 'Có "yesterday" → chia Quá khứ đơn (visited / was) và nối hai vế trái ngược bằng ", but".',
      explanation:
        'Dấu hiệu "yesterday" chia Quá khứ đơn (visited, was), nối hai mệnh đề đối lập bằng liên từ ", but" → "I visited my neighbours yesterday, but no one was home."',
    },
  ],
};
