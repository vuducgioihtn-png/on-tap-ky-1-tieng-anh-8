import { ExamPaper } from '../types';
import { ExamSectionRange } from './standaloneExam1Data';

export const STANDALONE_EXAM_5_PDF_HREF =
  '/assets/aistudio/de-thi-hoc-ki-1-tieng-anh-8-global-success-de-so-5-1701944792_8828f80b.pdf';

const GUITAR_LESSONS_AUDIO_SCRIPT =
  "Right, and where is it? Is it far from here? No, not really. It's next to the library in the town centre. Oh, okay. I'm not sure where that is. What's the address again? It's 102 London Street. Right. Is that opposite the bank? No, that's number 101. What day are the guitar lessons? Well, the guitar teacher only works on Saturdays, but the music school is open from Tuesday to Sunday. Oh, that's okay. I think the weekend is better than in the week after school. Yes, I agree. The children aren't tired at the weekend. And now, what's the name of the guitar teacher? He's called Mr. Bagley. That's spelt B-A-G-L-E-Y. He's a very nice man. Excellent. I'll phone the school this evening. Oh, you have to phone the guitar teacher, not the music school. Right. Do you have the teacher's phone number? Yes, I think so. Let me see. Oh yes, here it is. It's 314479. Thank you very much. That's okay. I hope your daughter enjoys her guitar lessons.";

const GUITAR_LESSONS_NOTE_PASSAGE = `GUITAR LESSONS
• Name of music school: The Stage Music School
• Where: (6) next to the _____________
• Address: (7) ____________ London Street
• Day of lesson: (8) _______________________
• Name of teacher: (9) Mr. ___________________
• Teacher's telephone number: (10) _______________________`;

const CUSTOMS_CLOZE_PASSAGE_E5 = `Each country has its own special traditions and customs just as individual have their own (23) ______________ and daily routines. Many people find it difficult to get used to the customs of another country (24) ______________ they go abroad. For example, in some Asian countries, people do not usually finish everything on their plates, because it is a (25) ______________ that they have not had enough to eat. Visitors from the West find it difficult to (26) ______________ used to this, because they usually eat everything up to show that they liked it. When an Asian host sees their (27) ______________ plates, he usually assumes that they want more.`;

const CUA_VAN_READING_PASSAGE = `There is an ethnic group living in Ha Long Bay which is a UNESCO World Heritage site in Quang Ninh province, in the northeast of Viet Nam. It has got over 1,600 islands and islets. Among the many ancient fishing villages in Ha Long Bay, only Cua Van floating village remains. All the houses and buildings in the village float on huge wooden rafts.
The villagers spend their days fishing and looking after the sea life. Then [u]they[/u] sail to the mainland to trade their fish for things like food, drinking water or clothes. Most children go to floating schools and then spend the rest of their time learning important skills like swimming and fishing. They also help out their parents as much as they can. Their lifestyle may seem strange to many people, but it's so wonderful to live among such natural beauty and know you are protecting it. The villagers are able to help preserve their beautiful bay because they live directly on the water.`;

export const STANDALONE_EXAM_5_SECTIONS: ExamSectionRange[] = [
  { id: 'e5_ex1', label: 'Ex 1', title: 'Nghe hiểu · 5 hội thoại về Richard (Câu 1–5)', startIdx: 0, endIdx: 4 },
  { id: 'e5_ex2', label: 'Ex 2', title: 'Nghe hiểu · Điền phiếu Guitar Lessons (Câu 6–10)', startIdx: 5, endIdx: 9 },
  { id: 'e5_ex3', label: 'Ex 3', title: 'Ngữ âm · Phát âm khác (Câu 11–12)', startIdx: 10, endIdx: 11 },
  { id: 'e5_ex4', label: 'Ex 4', title: 'Trọng âm khác (Câu 13–14)', startIdx: 12, endIdx: 13 },
  { id: 'e5_ex5', label: 'Ex 5', title: 'Trắc nghiệm Từ vựng, Ngữ pháp & Giao tiếp (Câu 15–22)', startIdx: 14, endIdx: 21 },
  { id: 'e5_ex6', label: 'Ex 6', title: 'Đọc điền từ · Phong tục các nước (Câu 23–27)', startIdx: 22, endIdx: 26 },
  { id: 'e5_ex7', label: 'Ex 7', title: 'Đọc hiểu · Làng chài nổi Cửa Vạn (Câu 28–32)', startIdx: 27, endIdx: 31 },
  { id: 'e5_ex8', label: 'Ex 8', title: 'Tìm lỗi sai trong câu (Câu 33–34)', startIdx: 32, endIdx: 33 },
  { id: 'e5_ex9', label: 'Ex 9', title: 'Viết lại câu đồng nghĩa (Câu 35–40)', startIdx: 34, endIdx: 39 },
];

export const STANDALONE_EXAM_5: ExamPaper = {
  id: 'standalone_exam_hk1_de5',
  code: 'Đề thi HK1 · Đề số 5',
  title: 'Đề thi Học kì 1 — Đề số 5 (Tiếng Anh 8 Global Success)',
  sourceLabel: 'Biên soạn: Ban Chuyên môn Loigiaihay.com · Bản thi tương tác độc lập (21 trang)',
  year: 'Global Success 8',
  durationMinutes: 45,
  difficulty: 'Chuẩn đề thi',
  description:
    'Trọn vẹn 40 câu theo đúng 9 phần bài tập chuẩn đề thi chính thức: Nghe hiểu Part 1 (chuyện của Richard) & Part 2 (phiếu Guitar Lessons có phát âm thanh), Phát âm, Trọng âm, Trắc nghiệm, Đọc điền từ Phong tục, Đọc hiểu Làng nổi Cửa Vạn, Tìm lỗi sai & Viết lại câu đồng nghĩa.',
  questions: [
    // =========================================================================
    // EXERCISE 1: LISTENING PART 1 — RICHARD CONVERSATIONS (QUESTIONS 1–5)
    // =========================================================================
    {
      id: 'se5_q1',
      unit: 1,
      category: 'Nghe hiểu',
      type: 'LISTEN_CHOICE',
      instruction:
        'Exercise 1. Listen to five short conversations and choose the correct answer (mô tả tương ứng với 3 hình A, B, C trong đề gốc).',
      audioScript:
        "Oh, no, I don't want to do that. Anyway, the doctor said I didn't have to go to bed. I could just sit quietly and read a book. Okay, why don't you do that, then? And he said I didn't have to take any horrible medicine, so I'm not having any more. Okay.",
      questionText: '1. What did the doctor tell Richard to do?',
      options: [
        'Sit quietly and read a book (Hình A: Ngồi đọc sách)',
        'Go to bed and sleep (Hình B: Nằm nghỉ trên giường)',
        'Take medicine (Hình C: Uống thuốc)',
      ],
      correctAnswer: 'Sit quietly and read a book (Hình A: Ngồi đọc sách)',
      explanation:
        'Thông tin bài nghe: "Anyway, the doctor said I didn\'t have to go to bed. I could just sit quietly and read a book." (Bác sĩ bảo Richard chỉ cần ngồi yên đọc sách, không phải đi ngủ hay uống thuốc nữa) → Chọn A.',
    },
    {
      id: 'se5_q2',
      unit: 3,
      category: 'Nghe hiểu',
      type: 'LISTEN_CHOICE',
      instruction: 'Exercise 1. Listen to the conversation and choose the correct answer.',
      audioScript:
        "So, how are you feeling now? Still not very well. My stomach's better, but I've still got a bad headache. Oh, dear. But the cough's gone now. Yes. That's good.",
      questionText: "2. What's the matter with Richard now?",
      options: [
        'A stomach ache (Hình A: Đau bụng)',
        'A cough (Hình B: Ho)',
        'A bad headache (Hình C: Đau đầu dữ dội)',
      ],
      correctAnswer: 'A bad headache (Hình C: Đau đầu dữ dội)',
      explanation:
        'Thông tin bài nghe: "My stomach\'s better, but I\'ve still got a bad headache. — But the cough\'s gone now." (Bụng đã đỡ và đã hết ho, nhưng Richard vẫn bị đau đầu dữ dội) → Chọn C.',
    },
    {
      id: 'se5_q3',
      unit: 1,
      category: 'Nghe hiểu',
      type: 'LISTEN_CHOICE',
      instruction: 'Exercise 1. Listen to the conversation and choose the correct answer.',
      audioScript:
        "Are you comfortable? Can I get you anything? Would you like some biscuits? Not now, thanks, but I'm a bit cold. Could I have a blanket? Yes, and how about a nice cup of hot chocolate? No, thanks. Okay, then.",
      questionText: '3. What does Richard ask his mother for?',
      options: [
        'A cup of hot chocolate (Hình A: Cốc sô-cô-la nóng)',
        'A blanket (Hình B: Chiếc chăn)',
        'Some biscuits (Hình C: Bánh quy)',
      ],
      correctAnswer: 'A blanket (Hình B: Chiếc chăn)',
      explanation:
        'Thông tin bài nghe: "Not now, thanks, but I\'m a bit cold. Could I have a blanket?" (Richard từ chối bánh quy và sô-cô-la nóng, chỉ xin mẹ một chiếc chăn) → Chọn B.',
    },
    {
      id: 'se5_q4',
      unit: 3,
      category: 'Nghe hiểu',
      type: 'LISTEN_CHOICE',
      instruction: 'Exercise 1. Listen to the conversation and choose the correct answer.',
      audioScript:
        "Have you got any homework? You could do that if you're feeling better. Oh, but I haven't got much homework. I've done my history and I've just got some maths. Nothing else? Oh, I've got to write a story for English. Well, you could try to do that, then. When I watch this film mum, it's so exciting.",
      questionText: '4. What homework has Richard got to do?',
      options: ['History/ Maths', 'Maths/ English', 'English/ History'],
      correctAnswer: 'Maths/ English',
      explanation:
        'Thông tin bài nghe: "I\'ve done my history and I\'ve just got some maths... Oh, I\'ve got to write a story for English." (Richard đã làm xong Lịch sử, còn bài tập Toán và viết chuyện môn Tiếng Anh) → Chọn B.',
    },
    {
      id: 'se5_q5',
      unit: 3,
      category: 'Nghe hiểu',
      type: 'LISTEN_CHOICE',
      instruction: 'Exercise 1. Listen to the conversation and choose the correct answer.',
      audioScript:
        "Mum, I'm bored. Can I go back to school tomorrow? We have good lessons on Thursdays. No, the doctor said not tomorrow. Okay, Friday then. I'm feeling much better now. Well, I think we'll wait until after the weekend. Let's say Monday, shall we? But I'm so bored, Mum.",
      questionText: '5. When is Richard going to go back to school?',
      options: [
        'Monday (Hình A: Thứ Hai)',
        'Thursday (Hình B: Thứ Năm)',
        'Friday (Hình C: Thứ Sáu)',
      ],
      correctAnswer: 'Monday (Hình A: Thứ Hai)',
      explanation:
        'Thông tin bài nghe: "Well, I think we\'ll wait until after the weekend. Let\'s say Monday, shall we?" (Mẹ quyết định đợi hết cuối tuần, thứ Hai Richard mới đi học lại) → Chọn A.',
    },

    // =========================================================================
    // EXERCISE 2: LISTENING PART 2 — GUITAR LESSONS (QUESTIONS 6–10)
    // =========================================================================
    {
      id: 'se5_q6',
      unit: 1,
      category: 'Nghe hiểu',
      type: 'FILL_BLANK',
      instruction: 'Exercise 2. Listen and complete the following information about GUITAR LESSONS.',
      audioScript: GUITAR_LESSONS_AUDIO_SCRIPT,
      passageTitle: 'GUITAR LESSONS — The Stage Music School',
      passageText: GUITAR_LESSONS_NOTE_PASSAGE,
      questionText: '6. Where: next to the _____________',
      correctAnswer: 'library',
      acceptableAnswers: ['library', 'the library'],
      explanation:
        'Thông tin bài nghe: "It\'s next to the library in the town centre." (Nằm cạnh thư viện ở trung tâm thị trấn) → Đáp án: library.',
    },
    {
      id: 'se5_q7',
      unit: 1,
      category: 'Nghe hiểu',
      type: 'FILL_BLANK',
      instruction: 'Exercise 2. Listen and complete the following information about GUITAR LESSONS.',
      audioScript: GUITAR_LESSONS_AUDIO_SCRIPT,
      passageTitle: 'GUITAR LESSONS — The Stage Music School',
      passageText: GUITAR_LESSONS_NOTE_PASSAGE,
      questionText: '7. Address: ____________ London Street',
      correctAnswer: '102',
      acceptableAnswers: ['102', '102 London Street'],
      explanation:
        'Thông tin bài nghe: "It\'s 102 London Street." (Địa chỉ số 102 phố London; số 101 là đối diện ngân hàng) → Đáp án: 102.',
    },
    {
      id: 'se5_q8',
      unit: 1,
      category: 'Nghe hiểu',
      type: 'FILL_BLANK',
      instruction: 'Exercise 2. Listen and complete the following information about GUITAR LESSONS.',
      audioScript: GUITAR_LESSONS_AUDIO_SCRIPT,
      passageTitle: 'GUITAR LESSONS — The Stage Music School',
      passageText: GUITAR_LESSONS_NOTE_PASSAGE,
      questionText: '8. Day of lesson: _______________________',
      correctAnswer: 'Saturdays',
      acceptableAnswers: ['Saturdays', 'Saturday', 'on Saturdays', 'on Saturday'],
      explanation:
        'Thông tin bài nghe: "Well, the guitar teacher only works on Saturdays..." (Giáo viên dạy guitar chỉ làm việc vào các ngày thứ Bảy) → Đáp án: Saturdays.',
    },
    {
      id: 'se5_q9',
      unit: 1,
      category: 'Nghe hiểu',
      type: 'FILL_BLANK',
      instruction: 'Exercise 2. Listen and complete the following information about GUITAR LESSONS.',
      audioScript: GUITAR_LESSONS_AUDIO_SCRIPT,
      passageTitle: 'GUITAR LESSONS — The Stage Music School',
      passageText: GUITAR_LESSONS_NOTE_PASSAGE,
      questionText: '9. Name of teacher: Mr. ___________________',
      correctAnswer: 'Bagley',
      acceptableAnswers: ['Bagley', 'Mr. Bagley', 'Mr Bagley'],
      explanation:
        'Thông tin bài nghe: "He\'s called Mr. Bagley. That\'s spelt B-A-G-L-E-Y." → Đáp án: Bagley.',
    },
    {
      id: 'se5_q10',
      unit: 1,
      category: 'Nghe hiểu',
      type: 'FILL_BLANK',
      instruction: 'Exercise 2. Listen and complete the following information about GUITAR LESSONS.',
      audioScript: GUITAR_LESSONS_AUDIO_SCRIPT,
      passageTitle: 'GUITAR LESSONS — The Stage Music School',
      passageText: GUITAR_LESSONS_NOTE_PASSAGE,
      questionText: "10. Teacher's telephone number: _______________________",
      correctAnswer: '314479',
      acceptableAnswers: ['314479', '314 479', '314-479'],
      explanation:
        'Thông tin bài nghe: "Oh yes, here it is. It\'s 314479." → Đáp án: 314479.',
    },

    // =========================================================================
    // EXERCISE 3: PRONUNCIATION (QUESTIONS 11–12)
    // =========================================================================
    {
      id: 'se5_q11',
      unit: 4,
      category: 'Phát âm & Trọng âm',
      type: 'MCQ',
      instruction:
        'Exercise 3. Mark the letter A, B, C or D to indicate the word whose underlined part differs from the other three in pronunciation.',
      questionText: '11. Choose the word whose underlined part is pronounced differently:',
      options: ['[u]k[/u]eep', '[u]k[/u]now', '[u]k[/u]itchen', '[u]k[/u]een'],
      correctAnswer: '[u]k[/u]now',
      explanation:
        'B. know /nəʊ/ có chữ "k" câm (không phát âm); các từ A. keep /kiːp/, C. kitchen /ˈkɪtʃɪn/, D. keen /kiːn/ đều phát âm là /k/ → Chọn B.',
    },
    {
      id: 'se5_q12',
      unit: 5,
      category: 'Phát âm & Trọng âm',
      type: 'MCQ',
      instruction:
        'Exercise 3. Mark the letter A, B, C or D to indicate the word whose underlined part differs from the other three in pronunciation.',
      questionText: '12. Choose the word whose underlined part is pronounced differently:',
      options: ['re[u]turn[/u]', 'fu[u]ture[/u]', 'pic[u]ture[/u]', 'cul[u]ture[/u]'],
      correctAnswer: 're[u]turn[/u]',
      explanation:
        'A. return /rɪˈtɜːn/ phát âm là /tɜːn/; các từ B. future /ˈfjuːtʃə(r)/, C. picture /ˈpɪktʃə(r)/, D. culture /ˈkʌltʃə(r)/ đều phát âm đuôi "-ture" là /tʃə(r)/ → Chọn A.',
    },

    // =========================================================================
    // EXERCISE 4: STRESS PATTERN (QUESTIONS 13–14)
    // =========================================================================
    {
      id: 'se5_q13',
      unit: 4,
      category: 'Phát âm & Trọng âm',
      type: 'MCQ',
      instruction: 'Exercise 4. Choose the word which has a different stress pattern from the other three.',
      questionText: '13. Choose the word with a different primary stress position:',
      options: ['accept', 'costume', 'follow', 'mention'],
      correctAnswer: 'accept',
      explanation:
        'A. accept /əkˈsept/ nhấn âm tiết thứ 2; các từ B. costume /ˈkɒstjuːm/, C. follow /ˈfɒləʊ/, D. mention /ˈmenʃn/ đều nhấn âm tiết thứ 1 → Chọn A.',
    },
    {
      id: 'se5_q14',
      unit: 5,
      category: 'Phát âm & Trọng âm',
      type: 'MCQ',
      instruction: 'Exercise 4. Choose the word which has a different stress pattern from the other three.',
      questionText: '14. Choose the word with a different primary stress position:',
      options: ['diversity', 'intelligent', 'generation', 'apparently'],
      correctAnswer: 'generation',
      explanation:
        'C. generation /ˌdʒenəˈreɪʃn/ nhấn âm tiết thứ 3 (trước đuôi -tion); các từ A. diversity /daɪˈvɜːsəti/, B. intelligent /ɪnˈtelɪdʒənt/, D. apparently /əˈpærəntli/ đều nhấn âm tiết thứ 2 → Chọn C.',
    },

    // =========================================================================
    // EXERCISE 5: MULTIPLE CHOICE (QUESTIONS 15–22)
    // =========================================================================
    {
      id: 'se5_q15',
      unit: 3,
      category: 'Ngữ pháp',
      type: 'MCQ',
      instruction: 'Exercise 5. Mark the letter A, B, C or D to indicate the correct answer.',
      questionText: '15. She worked hard, _______ she passed the exam easily.',
      options: ['so', 'because', 'if', 'although'],
      correctAnswer: 'so',
      explanation:
        'Liên từ chỉ kết quả "so" (vì vậy, nên): Cô ấy học tập chăm chỉ, vì vậy cô ấy vượt qua kỳ thi dễ dàng → Chọn A.',
    },
    {
      id: 'se5_q16',
      unit: 3,
      category: 'Từ vựng & Giao tiếp',
      type: 'MCQ',
      instruction: 'Exercise 5. Mark the letter A, B, C or D to indicate the correct answer.',
      questionText: '16. We often post many questions to discuss on a/an _______ after school.',
      options: ['forum', 'market', 'club', 'office'],
      correctAnswer: 'forum',
      explanation:
        'Từ vựng Unit 3: forum (n): diễn đàn ("post questions to discuss on a forum" — đăng câu hỏi để thảo luận trên diễn đàn) → Chọn A.',
    },
    {
      id: 'se5_q17',
      unit: 6,
      category: 'Ngữ pháp',
      type: 'MCQ',
      instruction: 'Exercise 5. Mark the letter A, B, C or D to indicate the correct answer.',
      questionText: "17. If you ________ the letter today, it'll arrive tomorrow.",
      options: ['send', 'to send', 'sending', 'sends'],
      correctAnswer: 'send',
      explanation:
        'Câu điều kiện loại 1: If + S + V(hiện tại đơn), S + will + V. Chủ ngữ "you" → chia động từ nguyên thể "send" → Chọn A.',
    },
    {
      id: 'se5_q18',
      unit: 4,
      category: 'Từ vựng & Giao tiếp',
      type: 'MCQ',
      instruction: 'Exercise 5. Mark the letter A, B, C or D to indicate the correct answer.',
      questionText: '18. The xoe dance is a ______ dance of the Thai in Viet Nam.',
      options: ['folk', 'national', 'special', 'international'],
      correctAnswer: 'folk',
      explanation:
        'Từ vựng Unit 4: "folk dance" (điệu múa dân gian). Múa xòe là điệu múa dân gian của người Thái ở Việt Nam → Chọn A.',
    },
    {
      id: 'se5_q19',
      unit: 5,
      category: 'Ngữ pháp',
      type: 'MCQ',
      instruction: 'Exercise 5. Mark the letter A, B, C or D to indicate the correct answer.',
      questionText: '19. Mr. Buong is ________ old customer and ________ honest man.',
      options: ['an – the', 'the – an', 'an – an', 'the – the'],
      correctAnswer: 'an – an',
      explanation:
        '"old customer" bắt đầu bằng nguyên âm /əʊ/ → "an"; "honest man" có chữ "h" câm (bắt đầu bằng nguyên âm /ɒ/) → "an" → Chọn C (an – an).',
    },
    {
      id: 'se5_q20',
      unit: 5,
      category: 'Từ vựng & Giao tiếp',
      type: 'MCQ',
      instruction: 'Exercise 5. Mark the letter A, B, C or D to indicate the correct answer.',
      questionText: '20. ______, we hold the winter festival on the 15 of December in lunar calendar.',
      options: ['Custom', 'Traditionally', 'In the past', 'In the future'],
      correctAnswer: 'Traditionally',
      explanation:
        'Đứng đầu câu trước dấu phẩy để bổ nghĩa cho cả câu ở thì hiện tại đơn → dùng trạng từ "Traditionally" (Theo truyền thống) → Chọn B.',
    },
    {
      id: 'se5_q21',
      unit: 6,
      category: 'Từ vựng & Giao tiếp',
      type: 'MCQ',
      instruction: 'Exercise 5. Mark the letter A, B, C or D to indicate the correct answer.',
      questionText: '21. "We\'re going on a trip to Ha Long Bay next week." — "Really? _______!"',
      options: ['Good luck', 'Have a nice time', "It's your pleasure", 'Take your time'],
      correctAnswer: 'Have a nice time',
      explanation:
        'Khi nghe ai đó sắp đi du lịch, ta chúc họ có chuyến đi vui vẻ: "Have a nice time!" (Chúc bạn có thời gian vui vẻ!) → Chọn B.',
    },
    {
      id: 'se5_q22',
      unit: 1,
      category: 'Từ vựng & Giao tiếp',
      type: 'MCQ',
      instruction: 'Exercise 5. Mark the letter A, B, C or D to indicate the correct answer.',
      questionText: '22. "How about fixing the dripping faucet." - "__________"',
      options: ['We will.', 'Good idea!', 'Yes, please.', "I'm afraid not."],
      correctAnswer: 'Good idea!',
      explanation:
        'Đáp lại lời đề nghị "How about + V-ing?" (Còn việc sửa vòi nước bị rỉ thì sao?) → đồng tình bằng "Good idea!" (Ý tưởng hay đấy!) → Chọn B.',
    },

    // =========================================================================
    // EXERCISE 6: CLOZE READING — TRADITIONS & CUSTOMS (QUESTIONS 23–27)
    // =========================================================================
    {
      id: 'se5_q23',
      unit: 5,
      category: 'Đọc hiểu',
      type: 'MCQ',
      instruction: 'Exercise 6. Read the passage and mark A, B, C, or D that best fits each blank.',
      passageTitle: 'Traditions & Table Customs Around the World',
      passageText: CUSTOMS_CLOZE_PASSAGE_E5,
      questionText: '23. Blank (23): ... have their own (23) ______________ and daily routines.',
      options: ['habits', 'fashions', 'styles', 'practices'],
      correctAnswer: 'habits',
      explanation:
        '"habits and daily routines" (thói quen và lịch trình sinh hoạt hằng ngày) → Chọn A.',
    },
    {
      id: 'se5_q24',
      unit: 5,
      category: 'Đọc hiểu',
      type: 'MCQ',
      instruction: 'Exercise 6. Read the passage and mark A, B, C, or D that best fits each blank.',
      passageTitle: 'Traditions & Table Customs Around the World',
      passageText: CUSTOMS_CLOZE_PASSAGE_E5,
      questionText:
        '24. Blank (24): Many people find it difficult to get used to the customs of another country (24) ______________ they go abroad.',
      options: ['where', 'after', 'when', 'why'],
      correctAnswer: 'when',
      explanation:
        'Liên từ chỉ thời gian "when" (khi họ ra nước ngoài) → Chọn C.',
    },
    {
      id: 'se5_q25',
      unit: 5,
      category: 'Đọc hiểu',
      type: 'MCQ',
      instruction: 'Exercise 6. Read the passage and mark A, B, C, or D that best fits each blank.',
      passageTitle: 'Traditions & Table Customs Around the World',
      passageText: CUSTOMS_CLOZE_PASSAGE_E5,
      questionText:
        '25. Blank (25): ... because it is a (25) ______________ that they have not had enough to eat.',
      options: ['symbol', 'icon', 'warning', 'sign'],
      correctAnswer: 'sign',
      explanation:
        'sign (n): dấu hiệu ("a sign that they have not had enough to eat") → Chọn D.',
    },
    {
      id: 'se5_q26',
      unit: 5,
      category: 'Đọc hiểu',
      type: 'MCQ',
      instruction: 'Exercise 6. Read the passage and mark A, B, C, or D that best fits each blank.',
      passageTitle: 'Traditions & Table Customs Around the World',
      passageText: CUSTOMS_CLOZE_PASSAGE_E5,
      questionText:
        '26. Blank (26): Visitors from the West find it difficult to (26) ______________ used to this...',
      options: ['make', 'get', 'maintain', 'look'],
      correctAnswer: 'get',
      explanation:
        'Cấu trúc cố định: "get used to + N / V-ing" (làm quen với điều gì) → Chọn B.',
    },
    {
      id: 'se5_q27',
      unit: 5,
      category: 'Đọc hiểu',
      type: 'MCQ',
      instruction: 'Exercise 6. Read the passage and mark A, B, C, or D that best fits each blank.',
      passageTitle: 'Traditions & Table Customs Around the World',
      passageText: CUSTOMS_CLOZE_PASSAGE_E5,
      questionText:
        '27. Blank (27): When an Asian host sees their (27) ______________ plates, he usually assumes that they want more.',
      options: ['clear', 'empty', 'vacant', 'blank'],
      correctAnswer: 'empty',
      explanation:
        '"empty plates" (những chiếc đĩa rỗng/trống thức ăn) → Chọn B.',
    },

    // =========================================================================
    // EXERCISE 7: READING COMPREHENSION — CUA VAN VILLAGE (QUESTIONS 28–32)
    // =========================================================================
    {
      id: 'se5_q28',
      unit: 4,
      category: 'Đọc hiểu',
      type: 'MCQ',
      instruction: 'Exercise 7. Read the following passage and mark A, B, C, or D for each question.',
      passageTitle: 'Cua Van Floating Village — Ha Long Bay',
      passageText: CUA_VAN_READING_PASSAGE,
      questionText: '28. The passage is mainly about ___________',
      options: [
        'How Ha Long Bay became a UNESCO World Heritage.',
        'The beauty of nature in Ha Long Bay.',
        'The life of people in Cua Van ancient village.',
        'The geographical features of Ha Long Bay.',
      ],
      correctAnswer: 'The life of people in Cua Van ancient village.',
      explanation:
        'Toàn bộ bài đọc miêu tả nhà nổi trên bè gỗ, công việc đánh cá, việc học ở trường nổi và lối sống bảo tồn vịnh của cư dân làng cổ Cửa Vạn → Chọn C.',
    },
    {
      id: 'se5_q29',
      unit: 4,
      category: 'Đọc hiểu',
      type: 'MCQ',
      instruction: 'Exercise 7. Read the following passage and mark A, B, C, or D for each question.',
      passageTitle: 'Cua Van Floating Village — Ha Long Bay',
      passageText: CUA_VAN_READING_PASSAGE,
      questionText: '29. The word "they" in paragraph 2 is closest in meaning to ____________.',
      options: ['the houses', 'the villagers', 'the builders', 'the schools'],
      correctAnswer: 'the villagers',
      explanation:
        'Câu liền trước: "The villagers spend their days fishing and looking after the sea life. Then they sail to the mainland..." → "they" thay thế cho "the villagers" (dân làng) → Chọn B.',
    },
    {
      id: 'se5_q30',
      unit: 4,
      category: 'Đọc hiểu',
      type: 'MCQ',
      instruction: 'Exercise 7. Read the following passage and mark A, B, C, or D for each question.',
      passageTitle: 'Cua Van Floating Village — Ha Long Bay',
      passageText: CUA_VAN_READING_PASSAGE,
      questionText:
        "30. According to the passage, the villagers' lifestyle may seem ___________ to many people.",
      options: ['strange', 'dangerous', 'tiring', 'boring'],
      correctAnswer: 'strange',
      explanation:
        'Dẫn chứng đoạn 2: "Their lifestyle may seem strange to many people..." (Lối sống của họ có vẻ kỳ lạ đối với nhiều người) → Chọn A.',
    },
    {
      id: 'se5_q31',
      unit: 4,
      category: 'Đọc hiểu',
      type: 'MCQ',
      instruction: 'Exercise 7. Read the following passage and mark A, B, C, or D for each question.',
      passageTitle: 'Cua Van Floating Village — Ha Long Bay',
      passageText: CUA_VAN_READING_PASSAGE,
      questionText: '31. The villagers not only fish but also _________ the sea life.',
      options: ['damage', 'pollute', 'look at', 'look after'],
      correctAnswer: 'look after',
      explanation:
        'Dẫn chứng đoạn 2: "The villagers spend their days fishing and looking after the sea life." (đánh cá và chăm sóc sinh vật biển) → Chọn D.',
    },
    {
      id: 'se5_q32',
      unit: 4,
      category: 'Đọc hiểu',
      type: 'MCQ',
      instruction: 'Exercise 7. Read the following passage and mark A, B, C, or D for each question.',
      passageTitle: 'Cua Van Floating Village — Ha Long Bay',
      passageText: CUA_VAN_READING_PASSAGE,
      questionText: '32. According to the passage, which statements is NOT true?',
      options: [
        'Ha Long Bay has above 1,600 islands and islets.',
        "Because of floating life, children in Cua Van floating village don't go to school.",
        'The children try to help their parents.',
        'The villagers have preserved their beautiful bay.',
      ],
      correctAnswer:
        "Because of floating life, children in Cua Van floating village don't go to school.",
      explanation:
        'Bài đọc ghi rõ: "Most children go to floating schools" (Hầu hết trẻ em đi học ở các trường học nổi) → Phương án B nói trẻ em không được đến trường là SAI → Chọn B.',
    },

    // =========================================================================
    // EXERCISE 8: FIND THE MISTAKE (QUESTIONS 33–34)
    // =========================================================================
    {
      id: 'se5_q33',
      unit: 6,
      category: 'Ngữ pháp',
      type: 'MCQ',
      instruction: 'Exercise 8. Find out the mistake in each following sentence.',
      questionText:
        '33. Lan often [u]goes[/u] (A) to school [u]by[/u] (B) bus, [u]but[/u] (C) today she [u]goes[/u] (D) on foot.',
      options: ['goes (often goes)', 'by', 'but', 'goes (today she goes)'],
      correctAnswer: 'goes (today she goes)',
      explanation:
        'Vế sau có "today" diễn tả hành động khác thường lệ diễn ra hôm nay → chia thì hiện tại tiếp diễn: sửa "goes" thành "is going" (today she is going on foot) → Chọn D.',
    },
    {
      id: 'se5_q34',
      unit: 3,
      category: 'Ngữ pháp',
      type: 'MCQ',
      instruction: 'Exercise 8. Find out the mistake in each following sentence.',
      questionText:
        '34. His family was [u]very[/u] poor, [u]because[/u] he [u]had to work[/u] for [u]a[/u] company.',
      options: ['very', 'because', 'had to work', 'a'],
      correctAnswer: 'because',
      explanation:
        'Vế sau ("anh ấy phải đi làm cho công ty") là KẾT QUẢ của vế trước ("gia đình rất nghèo") → sửa liên từ "because" (bởi vì) thành "so" (vì vậy) → Chọn B.',
    },

    // =========================================================================
    // EXERCISE 9: REWRITE SENTENCES (QUESTIONS 35–40)
    // =========================================================================
    {
      id: 'se5_q35',
      unit: 3,
      category: 'Viết & Sắp xếp câu',
      type: 'FILL_BLANK',
      instruction:
        'Exercise 9. Rewrite the following sentences as directed (using the suggested words) so that the meanings stay the same.',
      questionText:
        '35. Jack has a new laptop; however, he never logs on his account on the Facebook.\nAlthough __________________________________.',
      correctAnswer:
        'Although Jack has a new laptop, he never logs on his account on the Facebook.',
      acceptableAnswers: [
        'Although Jack has a new laptop, he never logs on his account on the Facebook.',
        'Although Jack has a new laptop, he never logs on his account on the Facebook',
        'Although Jack has a new laptop, he never logs on his account on Facebook.',
        'Although Jack has a new laptop, he never logs on his account on Facebook',
        'Jack has a new laptop, he never logs on his account on the Facebook',
        'Jack has a new laptop, he never logs on his account on the Facebook.',
        'Jack has a new laptop, he never logs on his account on Facebook',
      ],
      explanation:
        'Chuyển từ "S + V; however, S + V" sang mệnh đề nhượng bộ "Although + S + V, S + V" (bỏ "however" và không dùng "but") → Although Jack has a new laptop, he never logs on his account on the Facebook.',
    },
    {
      id: 'se5_q36',
      unit: 2,
      category: 'Viết & Sắp xếp câu',
      type: 'FILL_BLANK',
      instruction:
        'Exercise 9. Rewrite the following sentences as directed (using the suggested words) so that the meanings stay the same.',
      questionText:
        '36. The white car is cheaper than the black car.\nThe black car is _____________________________.',
      correctAnswer: 'The black car is more expensive than the white car.',
      acceptableAnswers: [
        'The black car is more expensive than the white car.',
        'The black car is more expensive than the white car',
        'more expensive than the white car',
        'more expensive than the white car.',
      ],
      explanation:
        'Viết lại câu so sánh hơn bằng tính từ trái nghĩa: cheaper (rẻ hơn) ↔ more expensive (đắt hơn) → The black car is more expensive than the white car.',
    },
    {
      id: 'se5_q37',
      unit: 6,
      category: 'Viết & Sắp xếp câu',
      type: 'FILL_BLANK',
      instruction:
        'Exercise 9. Rewrite the following sentences as directed (using the suggested words) so that the meanings stay the same.',
      questionText:
        '37. Plant more trees and we will have fresh air.\nIf we _____________________________________.',
      correctAnswer: 'If we plant more trees, we will have fresh air.',
      acceptableAnswers: [
        'If we plant more trees, we will have fresh air.',
        'If we plant more trees, we will have fresh air',
        'plant more trees, we will have fresh air',
        'plant more trees, we will have fresh air.',
      ],
      explanation:
        'Chuyển câu mệnh lệnh + "and" sang câu điều kiện loại 1: If + S + V(hiện tại đơn), S + will + V → If we plant more trees, we will have fresh air.',
    },
    {
      id: 'se5_q38',
      unit: 1,
      category: 'Viết & Sắp xếp câu',
      type: 'FILL_BLANK',
      instruction:
        'Exercise 9. Rewrite the following sentences as directed (using the suggested words) so that the meanings stay the same.',
      questionText:
        '38. Mono is fond of admiring the flowers in my garden.\nMono likes __________________________________.',
      correctAnswer: 'Mono likes admiring the flowers in my garden.',
      acceptableAnswers: [
        'Mono likes admiring the flowers in my garden.',
        'Mono likes admiring the flowers in my garden',
        'admiring the flowers in my garden',
        'admiring the flowers in my garden.',
        'Mono likes to admire the flowers in my garden.',
        'Mono likes to admire the flowers in my garden',
        'to admire the flowers in my garden',
      ],
      explanation:
        'Cấu trúc đồng nghĩa Unit 1: be fond of + V-ing = like + V-ing (hoặc to V) → Mono likes admiring the flowers in my garden.',
    },
    {
      id: 'se5_q39',
      unit: 1,
      category: 'Viết & Sắp xếp câu',
      type: 'FILL_BLANK',
      instruction:
        'Exercise 9. Rewrite the following sentences as directed (using the suggested words) so that the meanings stay the same.',
      questionText:
        '39. They want to chase away bad luck and pray for a lucky new year.\nThey enjoy __________________________________.',
      correctAnswer: 'They enjoy chasing away bad luck and praying for a lucky new year.',
      acceptableAnswers: [
        'They enjoy chasing away bad luck and praying for a lucky new year.',
        'They enjoy chasing away bad luck and praying for a lucky new year',
        'chasing away bad luck and praying for a lucky new year',
        'chasing away bad luck and praying for a lucky new year.',
      ],
      explanation:
        'Sau động từ "enjoy" dùng V-ing ở cả hai động từ song song nối bằng "and" (chase → chasing, pray → praying) → They enjoy chasing away bad luck and praying for a lucky new year.',
    },
    {
      id: 'se5_q40',
      unit: 5,
      category: 'Viết & Sắp xếp câu',
      type: 'FILL_BLANK',
      instruction:
        'Exercise 9. Rewrite the following sentences as directed (using the suggested words) so that the meanings stay the same.',
      questionText:
        '40. The Vietnamese decorate their houses with plants and trees.\nThe Vietnamese use plants and __________________.',
      correctAnswer: 'The Vietnamese use plants and trees to decorate their houses.',
      acceptableAnswers: [
        'The Vietnamese use plants and trees to decorate their houses.',
        'The Vietnamese use plants and trees to decorate their houses',
        'trees to decorate their houses',
        'trees to decorate their houses.',
      ],
      explanation:
        'Cấu trúc chỉ mục đích: use + something + to V (sử dụng cái gì để làm gì) → The Vietnamese use plants and trees to decorate their houses.',
    },
  ],
};
