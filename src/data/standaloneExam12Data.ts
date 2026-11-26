import { ExamPaper } from '../types';
import { ExamSectionRange } from './standaloneExam1Data';

export const STANDALONE_EXAM_12_PDF_HREF =
  '/assets/aistudio/___c__ng__n_t_p_cu_i_k__1_Ti_ng_Anh_8_Global_Success_c____p__n_-_Tr_c_nghi_m___2048.vn_a725c345.pdf';

export const STANDALONE_EXAM_12_SECTIONS: ExamSectionRange[] = [
  { id: 'e12_s1', label: 'Part I · Ex 1', title: 'Ngữ âm · Phát âm khác (Câu 1–5)', startIdx: 0, endIdx: 4 },
  { id: 'e12_s2', label: 'Part I · Ex 2', title: 'Ngữ âm · Trọng âm khác (Câu 6–10)', startIdx: 5, endIdx: 9 },
  { id: 'e12_s3', label: 'Part II · Ex 1', title: 'Từ đồng nghĩa · CLOSEST (Câu 11–15)', startIdx: 10, endIdx: 14 },
  { id: 'e12_s4', label: 'Part II · Ex 2', title: 'Từ trái nghĩa · OPPOSITE (Câu 16–20)', startIdx: 15, endIdx: 19 },
  { id: 'e12_s5', label: 'Part II · Ex 3', title: 'Trắc nghiệm Từ vựng (Câu 21–25)', startIdx: 20, endIdx: 24 },
  { id: 'e12_s6', label: 'Part II · Ex 4', title: 'Mạo từ a / an / the / x (Câu 26–30)', startIdx: 25, endIdx: 29 },
  { id: 'e12_s7', label: 'Part II · Ex 5', title: 'Tương lai đơn & Điều kiện loại 1 (Câu 31–35)', startIdx: 30, endIdx: 34 },
  { id: 'e12_s8', label: 'Part II · Ex 6', title: 'Chọn từ đúng (Câu 36–40)', startIdx: 35, endIdx: 39 },
  { id: 'e12_s9', label: 'Part II · Ex 7', title: 'Trắc nghiệm Ngữ pháp tổng hợp (Câu 41–45)', startIdx: 40, endIdx: 44 },
  { id: 'e12_s10', label: 'Part II · Ex 8', title: 'Tìm và sửa lỗi sai (Câu 46–50)', startIdx: 45, endIdx: 49 },
];

export const STANDALONE_EXAM_12: ExamPaper = {
  id: 'standalone_outline_ck1_2048',
  code: 'Đề cương CK1 · 2048',
  title: 'Đề cương Ôn tập Cuối kì 1 Tiếng Anh 8 Global Success (50 câu)',
  sourceLabel: 'Nguồn: 2048.vn · Bộ luyện tập tạo mới độc lập (50 câu · 7 trang PDF)',
  year: 'Global Success 8',
  durationMinutes: 45,
  difficulty: 'Chuẩn đề thi',
  description:
    'Trọn vẹn 50 câu ôn tập Cuối kì 1 gồm 10 dạng bài trọng tâm: Phát âm, Trọng âm, Từ đồng nghĩa (CLOSEST), Từ trái nghĩa (OPPOSITE), Từ vựng, Mạo từ a/an/the/zero article, Tương lai đơn & Điều kiện loại 1, Chọn từ đúng, Trắc nghiệm Ngữ pháp và Tìm lỗi sai.',
  questions: [
    // =========================================================================
    // PART I · EXERCISE 1. PRONUNCIATION (QUESTIONS 1–5)
    // =========================================================================
    {
      id: 'se12_q1',
      unit: 5,
      category: 'Phát âm & Trọng âm',
      type: 'MCQ',
      instruction:
        'I. PRONUNCIATION — Exercise 1. Choose the word whose underlined part is pronounced differently from that of the others.',
      questionText: '1. Choose the word with a different underlined sound:',
      options: ['cousi[u]n[/u]', 'interesti[u]ng[/u]', 'li[u]n[/u]k', 'stro[u]ng[/u]'],
      correctAnswer: 'cousi[u]n[/u]',
      explanation:
        'Cặp phụ âm mũi Unit 5 (/n/ và /ŋ/): A. cousin /ˈkʌzn/ phát âm là /n/; các từ B. interesting /ˈɪntrəstɪŋ/, C. link /lɪŋk/ ("n" trước "k"), D. strong /strɒŋ/ đều phát âm là /ŋ/ → Chọn A.',
    },
    {
      id: 'se12_q2',
      unit: 4,
      category: 'Phát âm & Trọng âm',
      type: 'MCQ',
      instruction:
        'I. PRONUNCIATION — Exercise 1. Choose the word whose underlined part is pronounced differently from that of the others.',
      questionText: '2. Choose the word with a different underlined sound:',
      options: ['[u]c[/u]attle', '[u]c[/u]ollect', '[u]c[/u]ountry', '[u]c[/u]ircular'],
      correctAnswer: '[u]c[/u]ircular',
      explanation:
        'D. circular /ˈsɜːkjələr/ có "c" đứng trước "i" nên phát âm là /s/; các từ A. cattle /ˈkætl/, B. collect /kəˈlekt/, C. country /ˈkʌntri/ đều phát âm là /k/ → Chọn D.',
    },
    {
      id: 'se12_q3',
      unit: 4,
      category: 'Phát âm & Trọng âm',
      type: 'MCQ',
      instruction:
        'I. PRONUNCIATION — Exercise 1. Choose the word whose underlined part is pronounced differently from that of the others.',
      questionText: '3. Choose the word with a different underlined sound:',
      options: ['on[u]i[/u]on', 'd[u]i[/u]sh', 'm[u]i[/u]neral', 'equ[u]i[/u]pment'],
      correctAnswer: 'on[u]i[/u]on',
      explanation:
        'A. onion /ˈʌnjən/ có chữ "i" phát âm là bán nguyên âm /j/; các từ B. dish /dɪʃ/, C. mineral /ˈmɪnərəl/, D. equipment /ɪˈkwɪpmənt/ đều phát âm là /ɪ/ → Chọn A.',
    },
    {
      id: 'se12_q4',
      unit: 4,
      category: 'Phát âm & Trọng âm',
      type: 'MCQ',
      instruction:
        'I. PRONUNCIATION — Exercise 1. Choose the word whose underlined part is pronounced differently from that of the others.',
      questionText: '4. Choose the word with a different underlined sound:',
      options: ['l[u]e[/u]monade', 's[u]e[/u]t', 'p[u]e[/u]pper', 'r[u]e[/u]source'],
      correctAnswer: 'r[u]e[/u]source',
      explanation:
        'D. resource /rɪˈsɔːs/ có "e" phát âm là /ɪ/; các từ A. lemonade /ˌleməˈneɪd/, B. set /set/, C. pepper /ˈpepər/ đều phát âm là /e/ → Chọn D.',
    },
    {
      id: 'se12_q5',
      unit: 4,
      category: 'Phát âm & Trọng âm',
      type: 'MCQ',
      instruction:
        'I. PRONUNCIATION — Exercise 1. Choose the word whose underlined part is pronounced differently from that of the others.',
      questionText: '5. Choose the word with a different underlined sound:',
      options: ['ph[u]o[/u]tography', 'c[u]o[/u]mmunity', 'c[u]o[/u]medy', 'lem[u]o[/u]n'],
      correctAnswer: 'c[u]o[/u]medy',
      explanation:
        'C. comedy /ˈkɒmədi/ có "o" phát âm là /ɒ/; các từ A. photography /fəˈtɒɡrəfi/, B. community /kəˈmjuːnəti/, D. lemon /ˈlemən/ đều có "o" không nhấn trọng âm phát âm là /ə/ → Chọn C.',
    },

    // =========================================================================
    // PART I · EXERCISE 2. WORD STRESS (QUESTIONS 6–10)
    // =========================================================================
    {
      id: 'se12_q6',
      unit: 4,
      category: 'Phát âm & Trọng âm',
      type: 'MCQ',
      instruction: 'Exercise 2. Choose the word whose stress is placed differently from that of the others.',
      questionText: '6. Choose the word with a different primary stress position:',
      options: ['village', 'bamboo', 'away', 'obey'],
      correctAnswer: 'village',
      explanation:
        'A. village /ˈvɪlɪdʒ/ nhấn trọng âm âm tiết thứ 1; các từ B. bamboo /ˌbæmˈbuː/, C. away /əˈweɪ/, D. obey /əˈbeɪ/ đều nhấn âm tiết thứ 2 → Chọn A.',
    },
    {
      id: 'se12_q7',
      unit: 4,
      category: 'Phát âm & Trọng âm',
      type: 'MCQ',
      instruction: 'Exercise 2. Choose the word whose stress is placed differently from that of the others.',
      questionText: '7. Choose the word with a different primary stress position:',
      options: ['southern', 'highland', 'clothing', 'experience'],
      correctAnswer: 'experience',
      explanation:
        'D. experience /ɪkˈspɪəriəns/ nhấn trọng âm âm tiết thứ 2; các từ A. southern /ˈsʌðən/, B. highland /ˈhaɪlənd/, C. clothing /ˈkləʊðɪŋ/ đều nhấn âm tiết thứ 1 → Chọn D.',
    },
    {
      id: 'se12_q8',
      unit: 6,
      category: 'Phát âm & Trọng âm',
      type: 'MCQ',
      instruction: 'Exercise 2. Choose the word whose stress is placed differently from that of the others.',
      questionText: '8. Choose the word with a different primary stress position:',
      options: ['harmful', 'maintain', 'lifestyle', 'freedom'],
      correctAnswer: 'maintain',
      explanation:
        'B. maintain /meɪnˈteɪn/ (động từ 2 âm tiết) nhấn trọng âm âm tiết thứ 2; các từ A. harmful /ˈhɑːmfl/, C. lifestyle /ˈlaɪfstaɪl/, D. freedom /ˈfriːdəm/ đều nhấn âm tiết thứ 1 → Chọn B.',
    },
    {
      id: 'se12_q9',
      unit: 5,
      category: 'Phát âm & Trọng âm',
      type: 'MCQ',
      instruction: 'Exercise 2. Choose the word whose stress is placed differently from that of the others.',
      questionText: '9. Choose the word with a different primary stress position:',
      options: ['laughter', 'prepare', 'chopstick', 'heaven'],
      correctAnswer: 'prepare',
      explanation:
        'B. prepare /prɪˈpeər/ nhấn trọng âm âm tiết thứ 2; các từ A. laughter /ˈlɑːftər/, C. chopstick /ˈtʃɒpstɪk/, D. heaven /ˈhevn/ đều nhấn âm tiết thứ 1 → Chọn B.',
    },
    {
      id: 'se12_q10',
      unit: 5,
      category: 'Phát âm & Trọng âm',
      type: 'MCQ',
      instruction: 'Exercise 2. Choose the word whose stress is placed differently from that of the others.',
      questionText: '10. Choose the word with a different primary stress position:',
      options: ['following', 'poultry', 'including', 'worship'],
      correctAnswer: 'including',
      explanation:
        'C. including /ɪnˈkluːdɪŋ/ nhấn trọng âm âm tiết thứ 2; các từ A. following /ˈfɒləʊɪŋ/, B. poultry /ˈpəʊltri/, D. worship /ˈwɜːʃɪp/ đều nhấn âm tiết thứ 1 → Chọn C.',
    },

    // =========================================================================
    // PART II · EXERCISE 1. CLOSEST IN MEANING (QUESTIONS 11–15)
    // =========================================================================
    {
      id: 'se12_q11',
      unit: 6,
      category: 'Từ vựng & Giao tiếp',
      type: 'MCQ',
      instruction:
        'II. VOCABULARY, STRUCTURE AND GRAMMAR — Exercise 1. Choose the word(s) CLOSEST in meaning to the underlined word(s).',
      questionText: '11. Our actions can have a significant [u]impact[/u] on the environment.',
      options: ['effect', 'ignore', 'weakness', 'donation'],
      correctAnswer: 'effect',
      explanation:
        '"impact" (tác động, ảnh hưởng) đồng nghĩa với "effect" (ảnh hưởng, kết quả). Các từ khác: ignore (phớt lờ), weakness (điểm yếu), donation (sự quyên góp) → Chọn A.',
    },
    {
      id: 'se12_q12',
      unit: 5,
      category: 'Từ vựng & Giao tiếp',
      type: 'MCQ',
      instruction:
        'II. VOCABULARY, STRUCTURE AND GRAMMAR — Exercise 1. Choose the word(s) CLOSEST in meaning to the underlined word(s).',
      questionText: '12. Many young people do not [u]follow[/u] the tradition of living with their parents.',
      options: ['break', 'pursue', 'shatter', 'sever'],
      correctAnswer: 'pursue',
      explanation:
        '"follow the tradition" (theo đuổi, duy trì truyền thống) gần nghĩa nhất với "pursue" (theo đuổi). Các từ break, shatter, sever đều mang nghĩa phá vỡ/cắt đứt → Chọn B.',
    },
    {
      id: 'se12_q13',
      unit: 6,
      category: 'Từ vựng & Giao tiếp',
      type: 'MCQ',
      instruction:
        'II. VOCABULARY, STRUCTURE AND GRAMMAR — Exercise 1. Choose the word(s) CLOSEST in meaning to the underlined word(s).',
      questionText: "13. Please [u]turn on[/u] the lights so that I can see what I'm doing.",
      options: ['put on', 'take on', 'switch on', 'carry on'],
      correctAnswer: 'switch on',
      explanation:
        '"turn on" (bật đèn/thiết bị) đồng nghĩa với "switch on". (put on: mặc vào, take on: đảm nhận, carry on: tiếp tục) → Chọn C.',
    },
    {
      id: 'se12_q14',
      unit: 3,
      category: 'Từ vựng & Giao tiếp',
      type: 'MCQ',
      instruction:
        'II. VOCABULARY, STRUCTURE AND GRAMMAR — Exercise 1. Choose the word(s) CLOSEST in meaning to the underlined word(s).',
      questionText:
        '14. She has a habit of [u]posting[/u] pictures of herself on Facebook every day, which annoys everyone.',
      options: ['checking', 'uploading', 'updating', 'browsing'],
      correctAnswer: 'uploading',
      explanation:
        '"posting pictures" (đăng ảnh lên mạng) đồng nghĩa với "uploading" (tải ảnh lên) → Chọn B.',
    },
    {
      id: 'se12_q15',
      unit: 1,
      category: 'Từ vựng & Giao tiếp',
      type: 'MCQ',
      instruction:
        'II. VOCABULARY, STRUCTURE AND GRAMMAR — Exercise 1. Choose the word(s) CLOSEST in meaning to the underlined word(s).',
      questionText: '15. I am [u]certain[/u] that he will be satisfied with my DIY project.',
      options: ['uncertain', 'unsure', 'unreliable', 'sure'],
      correctAnswer: 'sure',
      explanation:
        '"certain" (chắc chắn) đồng nghĩa với "sure". Ba phương án còn lại đều mang nghĩa phủ định → Chọn D.',
    },

    // =========================================================================
    // PART II · EXERCISE 2. OPPOSITE IN MEANING (QUESTIONS 16–20)
    // =========================================================================
    {
      id: 'se12_q16',
      unit: 5,
      category: 'Từ vựng & Giao tiếp',
      type: 'MCQ',
      instruction:
        'Exercise 2. Choose the word(s) OPPOSITE in meaning to the underlined word(s).',
      questionText: '16. Saint Giong is [u]different[/u] from other heroes in Viet Nam.',
      options: ['strong', 'same', 'great', 'giant'],
      correctAnswer: 'same',
      explanation:
        'Trái nghĩa với "different" (khác biệt) là "same" (giống nhau) → Chọn B.',
    },
    {
      id: 'se12_q17',
      unit: 5,
      category: 'Từ vựng & Giao tiếp',
      type: 'MCQ',
      instruction:
        'Exercise 2. Choose the word(s) OPPOSITE in meaning to the underlined word(s).',
      questionText:
        '17. Anna [u]broke with[/u] the family tradition and chose to be a singer instead of being a teacher.',
      options: ['united', 'followed', 'connected', 'joined'],
      correctAnswer: 'followed',
      explanation:
        'Cụm Unit 5: "break with tradition" (phá vỡ truyền thống) trái nghĩa với "follow tradition" (tuân theo truyền thống) → Chọn B.',
    },
    {
      id: 'se12_q18',
      unit: 6,
      category: 'Từ vựng & Giao tiếp',
      type: 'MCQ',
      instruction:
        'Exercise 2. Choose the word(s) OPPOSITE in meaning to the underlined word(s).',
      questionText:
        '18. I prefer to have a [u]light[/u] breakfast in the morning, like a bowl of cereal or a piece of toast.',
      options: ['small', 'dark', 'normal', 'big'],
      correctAnswer: 'big',
      explanation:
        'Trong ngữ cảnh bữa ăn, "a light breakfast" (bữa sáng nhẹ, ít đồ ăn) trái nghĩa với "big" (bữa sáng thịnh soạn, nhiều đồ ăn) → Chọn D.',
    },
    {
      id: 'se12_q19',
      unit: 1,
      category: 'Từ vựng & Giao tiếp',
      type: 'MCQ',
      instruction:
        'Exercise 2. Choose the word(s) OPPOSITE in meaning to the underlined word(s).',
      questionText: '19. Playing soccer is [u]good[/u] for your health.',
      options: ['excellent', 'beneficial', 'bad', 'nice'],
      correctAnswer: 'bad',
      explanation:
        'Trái nghĩa với "good" (tốt) là "bad" (có hại, xấu) → Chọn C.',
    },
    {
      id: 'se12_q20',
      unit: 6,
      category: 'Từ vựng & Giao tiếp',
      type: 'MCQ',
      instruction:
        'Exercise 2. Choose the word(s) OPPOSITE in meaning to the underlined word(s).',
      questionText:
        '20. I usually prefer to go [u]offline[/u] during the weekend to spend more time with my family.',
      options: ['online', 'face-to-face', 'by', 'after'],
      correctAnswer: 'online',
      explanation:
        'Trái nghĩa với "offline" (ngoại tuyến, không dùng mạng) là "online" (trực tuyến) → Chọn A.',
    },

    // =========================================================================
    // PART II · EXERCISE 3. VOCABULARY MCQ (QUESTIONS 21–25)
    // =========================================================================
    {
      id: 'se12_q21',
      unit: 4,
      category: 'Từ vựng & Giao tiếp',
      type: 'MCQ',
      instruction: 'Exercise 3. Choose the correct answers.',
      questionText: '21. The ________ house is a place where villagers gather for festivals and rituals.',
      options: ['terraced', 'splendid', 'communal', 'thatched'],
      correctAnswer: 'communal',
      explanation:
        'Từ vựng Unit 4: "communal house" (nhà rông / đình làng) là nơi dân làng tụ họp dịp lễ hội, nghi lễ → Chọn C.',
    },
    {
      id: 'se12_q22',
      unit: 3,
      category: 'Từ vựng & Giao tiếp',
      type: 'MCQ',
      instruction: 'Exercise 3. Choose the correct answers.',
      questionText: '22. Alex _________ the school website and found pictures of school activities.',
      options: ['uploaded', 'browsed', 'connected', 'posted'],
      correctAnswer: 'browsed',
      explanation:
        'Từ vựng Unit 3: "browse a website" (lướt/duyệt trang web để tìm thông tin, hình ảnh) → Chọn B.',
    },
    {
      id: 'se12_q23',
      unit: 5,
      category: 'Từ vựng & Giao tiếp',
      type: 'MCQ',
      instruction: 'Exercise 3. Choose the correct answers.',
      questionText: '23. When visiting the temple, it is important to be ____________.',
      options: ['respect', 'respecting', 'respected', 'respectful'],
      correctAnswer: 'respectful',
      explanation:
        'Sau "to be" cần tính từ mang nghĩa "tỏ thái độ kính trọng, lễ phép" → "respectful" → Chọn D.',
    },
    {
      id: 'se12_q24',
      unit: 4,
      category: 'Từ vựng & Giao tiếp',
      type: 'MCQ',
      instruction: 'Exercise 3. Choose the correct answers.',
      questionText: '24. Sa Pa is famous for the _______ located in the mountainous area.',
      options: ['stilt houses', 'heritage site', 'terraced fields', 'wooden statue'],
      correctAnswer: 'terraced fields',
      explanation:
        'Từ vựng Unit 4: Sa Pa nổi tiếng với những thửa ruộng bậc thang ở vùng núi → "terraced fields" → Chọn C.',
    },
    {
      id: 'se12_q25',
      unit: 5,
      category: 'Từ vựng & Giao tiếp',
      type: 'MCQ',
      instruction: 'Exercise 3. Choose the correct answers.',
      questionText: '25. We visit pagodas to bow to Buddha and ______ for a lucky new year.',
      options: ['pray', 'build', 'place', 'dance'],
      correctAnswer: 'pray',
      explanation:
        'Cụm động từ Unit 5: "pray for sth" (cầu nguyện cho điều gì — cầu một năm mới may mắn) → Chọn A.',
    },

    // =========================================================================
    // PART II · EXERCISE 4. ARTICLES (QUESTIONS 26–30)
    // =========================================================================
    {
      id: 'se12_q26',
      unit: 5,
      category: 'Ngữ pháp',
      type: 'FILL_BLANK',
      instruction: 'Exercise 4. Write a / an / the or x (no article) in the blanks.',
      questionText: '26. It is ___ exciting trip.',
      correctAnswer: 'an',
      hint: 'Tính từ "exciting" bắt đầu bằng nguyên âm /ɪ/ trước danh từ đếm được số ít.',
      explanation:
        '"exciting" bắt đầu bằng nguyên âm /ɪ/ trước danh từ đếm được số ít "trip" → dùng mạo từ "an".',
    },
    {
      id: 'se12_q27',
      unit: 5,
      category: 'Ngữ pháp',
      type: 'FILL_BLANK',
      instruction: 'Exercise 4. Write a / an / the or x (no article) in the blanks.',
      questionText: '27. Fansipan is ____ highest mountain in Viet Nam.',
      correctAnswer: 'the',
      hint: 'Trước dạng so sánh hơn nhất ("highest") luôn dùng mạo từ xác định.',
      explanation:
        'Trước tính từ so sánh hơn nhất ("highest") luôn dùng mạo từ "the" → the highest mountain.',
    },
    {
      id: 'se12_q28',
      unit: 5,
      category: 'Ngữ pháp',
      type: 'FILL_BLANK',
      instruction: 'Exercise 4. Write a / an / the or x (no article) in the blanks.',
      questionText: '28. Mike and Thomas come from __ Canada.',
      correctAnswer: 'x',
      acceptableAnswers: ['no article', 'zero article', '-'],
      hint: 'Trước tên quốc gia số ít (Canada, Viet Nam, Japan...) có dùng mạo từ không?',
      explanation:
        'Không dùng mạo từ trước tên quốc gia đơn như Canada, Viet Nam, France... → Điền "x" (zero article).',
    },
    {
      id: 'se12_q29',
      unit: 5,
      category: 'Ngữ pháp',
      type: 'FILL_BLANK',
      instruction: 'Exercise 4. Write a / an / the or x (no article) in the blanks.',
      questionText: '29. My aunt has ___ interesting novel.',
      correctAnswer: 'an',
      hint: '"interesting" bắt đầu bằng nguyên âm /ɪ/.',
      explanation:
        '"interesting" bắt đầu bằng âm nguyên âm /ɪ/ trước danh từ đếm được số ít "novel" → dùng "an".',
    },
    {
      id: 'se12_q30',
      unit: 5,
      category: 'Ngữ pháp',
      type: 'FILL_BLANK',
      instruction:
        'Exercise 4. Write a / an / the or x (no article) in the blanks (nhập 2 đáp án cách nhau bằng dấu /).',
      questionText: "30. Today is __ fine day. Let's go to ____ park.",
      correctAnswer: 'a / the',
      acceptableAnswers: ['a - the', 'a, the', 'a the'],
      hint: 'Chỗ 1: "fine day" nhắc lần đầu → a; Chỗ 2: công viên quen thuộc hai người cùng biết → the.',
      explanation:
        '"a fine day" (một ngày đẹp trời, chưa xác định) và "go to the park" (công viên quen thuộc người nói và người nghe đều biết) → "a / the".',
    },

    // =========================================================================
    // PART II · EXERCISE 5. FUTURE SIMPLE & FIRST CONDITIONAL (QUESTIONS 31–35)
    // =========================================================================
    {
      id: 'se12_q31',
      unit: 6,
      category: 'Ngữ pháp',
      type: 'FILL_BLANK',
      instruction:
        'Exercise 5. Put the verbs in brackets in the correct form of the future simple tense or the first conditional.',
      questionText: '31. We __________ an online talk tomorrow. (have)',
      correctAnswer: 'will have',
      hint: 'Có trạng từ chỉ tương lai "tomorrow" → will + V-nguyên mẫu.',
      explanation:
        'Dấu hiệu "tomorrow" → thì Tương lai đơn: will + V → "will have".',
    },
    {
      id: 'se12_q32',
      unit: 6,
      category: 'Ngữ pháp',
      type: 'FILL_BLANK',
      instruction:
        'Exercise 5. Put the verbs in brackets in the correct form (nhập 2 chỗ trống cách nhau bằng dấu /).',
      questionText: '32. If he _______ iced water, he __________ a cough. (drink, have)',
      correctAnswer: 'drinks / will have',
      acceptableAnswers: ['drinks - will have', 'drinks, will have'],
      hint: 'Câu điều kiện loại 1: If + S + V(hiện tại đơn), S + will + V.',
      explanation:
        'Điều kiện loại 1: mệnh đề If chia hiện tại đơn với chủ ngữ số ít "he" → "drinks"; mệnh đề chính chia tương lai đơn → "will have".',
    },
    {
      id: 'se12_q33',
      unit: 6,
      category: 'Ngữ pháp',
      type: 'FILL_BLANK',
      instruction:
        'Exercise 5. Put the verbs in brackets in the correct form of the future simple tense or the first conditional.',
      questionText: '33. I think people __________ on the Moon in five years. (not, live)',
      correctAnswer: "won't live",
      acceptableAnswers: ['will not live'],
      hint: 'Dự đoán với "I think... in five years" ở thể phủ định tương lai đơn.',
      explanation:
        'Dự đoán tương lai với "I think" và "in five years" ở dạng phủ định → "won\'t live" (hoặc "will not live").',
    },
    {
      id: 'se12_q34',
      unit: 6,
      category: 'Ngữ pháp',
      type: 'FILL_BLANK',
      instruction:
        'Exercise 5. Put the verbs in brackets in the correct form (nhập 2 chỗ trống cách nhau bằng dấu /).',
      questionText: '34. If Tom ____ time, he __________ his aunt in District 9. (have, visit)',
      correctAnswer: 'has / will visit',
      acceptableAnswers: ['has - will visit', 'has, will visit'],
      hint: 'Điều kiện loại 1: Tom (số ít) + has, mệnh đề chính + will visit.',
      explanation:
        'Mệnh đề If chia hiện tại đơn (Tom → "has"), mệnh đề chính chia tương lai đơn ("will visit") → "has / will visit".',
    },
    {
      id: 'se12_q35',
      unit: 6,
      category: 'Ngữ pháp',
      type: 'FILL_BLANK',
      instruction:
        'Exercise 5. Put the verbs in brackets in the correct form of the future simple tense or the first conditional.',
      questionText: '35. My family ________ to Phu Quoc Island next week. (go)',
      correctAnswer: 'will go',
      hint: 'Có "next week" → thì Tương lai đơn.',
      explanation:
        'Dấu hiệu tương lai "next week" → thì Tương lai đơn: "will go".',
    },

    // =========================================================================
    // PART II · EXERCISE 6. CIRCLE THE CORRECT WORD (QUESTIONS 36–40)
    // =========================================================================
    {
      id: 'se12_q36',
      unit: 6,
      category: 'Ngữ pháp',
      type: 'MCQ',
      instruction: 'Exercise 6. Circle the correct word to complete the sentences.',
      questionText: '36. You [u]see / will see[/u] more clearly if you use a flashlight.',
      options: ['see', 'will see'],
      correctAnswer: 'will see',
      explanation:
        'Câu điều kiện loại 1: mệnh đề If ở hiện tại đơn ("if you use"), mệnh đề chính chia tương lai đơn → "will see".',
    },
    {
      id: 'se12_q37',
      unit: 2,
      category: 'Ngữ pháp',
      type: 'MCQ',
      instruction: 'Exercise 6. Circle the correct word to complete the sentences.',
      questionText: '37. Nick can jump [u]higher / more high[/u] than Mike.',
      options: ['higher', 'more high'],
      correctAnswer: 'higher',
      explanation:
        '"high" là trạng từ ngắn (1 âm tiết) → so sánh hơn thêm đuôi "-er": "higher" (không dùng "more high").',
    },
    {
      id: 'se12_q38',
      unit: 4,
      category: 'Ngữ pháp',
      type: 'MCQ',
      instruction: 'Exercise 6. Circle the correct word to complete the sentences.',
      questionText: '38. [u]When / Who[/u] usually gets up the earliest in your family?',
      options: ['When', 'Who'],
      correctAnswer: 'Who',
      explanation:
        'Sau từ để hỏi là động từ chia số ít "usually gets up" (thiếu chủ ngữ chỉ người) → dùng "Who" (Ai thường dậy sớm nhất trong gia đình bạn?).',
    },
    {
      id: 'se12_q39',
      unit: 1,
      category: 'Ngữ pháp',
      type: 'MCQ',
      instruction: 'Exercise 6. Circle the correct word to complete the sentences.',
      questionText: '39. Linda prefers [u]visit / visiting[/u] the beautiful beaches in Vietnam.',
      options: ['visit', 'visiting'],
      correctAnswer: 'visiting',
      explanation:
        'Cấu trúc Unit 1: "prefer + V-ing / to V" (không đi với V-nguyên mẫu không to) → chọn "visiting".',
    },
    {
      id: 'se12_q40',
      unit: 6,
      category: 'Ngữ pháp',
      type: 'MCQ',
      instruction: 'Exercise 6. Circle the correct word to complete the sentences.',
      questionText: '40. My sister [u]be / will be[/u] a doctor in the future.',
      options: ['be', 'will be'],
      correctAnswer: 'will be',
      explanation:
        'Có cụm thời gian tương lai "in the future" → dùng thì Tương lai đơn "will be".',
    },

    // =========================================================================
    // PART II · EXERCISE 7. GRAMMAR MCQ (QUESTIONS 41–45)
    // =========================================================================
    {
      id: 'se12_q41',
      unit: 6,
      category: 'Ngữ pháp',
      type: 'MCQ',
      instruction: 'Exercise 7. Choose the correct answers.',
      questionText: '41. If you tell me your secret, I promise I _____________ anyone!',
      options: ['am not telling', "doesn't tell", "won't tell", 'am telling'],
      correctAnswer: "won't tell",
      explanation:
        'Lời hứa dùng thì Tương lai đơn ("promise + S + will/won\'t + V") và phù hợp câu điều kiện loại 1 → "won\'t tell" → Chọn C.',
    },
    {
      id: 'se12_q42',
      unit: 6,
      category: 'Ngữ pháp',
      type: 'MCQ',
      instruction: 'Exercise 7. Choose the correct answers.',
      questionText: '42. Will online learning ___________ our IT skills? — Yes, it will.',
      options: ['improve', 'improves', 'improving', 'improved'],
      correctAnswer: 'improve',
      explanation:
        'Trong câu hỏi với "Will", động từ chính luôn ở dạng nguyên mẫu không to: "Will + S + V-inf...?" → "improve" → Chọn A.',
    },
    {
      id: 'se12_q43',
      unit: 1,
      category: 'Ngữ pháp',
      type: 'MCQ',
      instruction: 'Exercise 7. Choose the correct answers.',
      questionText: "43. I don't like ______ up early in the winter days. I love ______ in bed late.",
      options: ['getting / stay', 'get / stay', 'getting / staying', 'get / staying'],
      correctAnswer: 'getting / staying',
      explanation:
        'Cấu trúc Unit 1: "like + V-ing" và "love + V-ing" → "getting / staying" → Chọn C.',
    },
    {
      id: 'se12_q44',
      unit: 2,
      category: 'Ngữ pháp',
      type: 'MCQ',
      instruction: 'Exercise 7. Choose the correct answers.',
      questionText: '44. The streets in cities are _______ than those in the countryside.',
      options: ['crowded', 'more crowded', 'crowdeder', 'less crowded'],
      correctAnswer: 'more crowded',
      explanation:
        'Có "than" → so sánh hơn của tính từ dài "crowded" là "more crowded" (đường phố ở thành phố đông đúc hơn ở nông thôn) → Chọn B.',
    },
    {
      id: 'se12_q45',
      unit: 3,
      category: 'Ngữ pháp',
      type: 'MCQ',
      instruction: 'Exercise 7. Choose the correct answers.',
      questionText: '45. I have never joined in a carnival, _______ I am very curious about it.',
      options: ['and', 'or', 'but', 'so'],
      correctAnswer: 'but',
      explanation:
        'Hai vế mang nghĩa tương phản (chưa từng tham gia lễ hội hóa trang, NHƯNG rất tò mò về nó) → dùng liên từ "but" → Chọn C.',
    },

    // =========================================================================
    // PART II · EXERCISE 8. ERROR CORRECTION (QUESTIONS 46–50)
    // =========================================================================
    {
      id: 'se12_q46',
      unit: 4,
      category: 'Ngữ pháp',
      type: 'FILL_BLANK',
      instruction:
        'Exercise 8. There is ONE mistake in each sentence. Write the correction (ví dụ: child -> children hoặc gõ từ đúng).',
      questionText: '46. Mr. John has three child, two boys and one girl.',
      correctAnswer: 'child -> children',
      acceptableAnswers: [
        'children',
        'child → children',
        'child - children',
        'Mr. John has three children, two boys and one girl.',
      ],
      hint: 'Sau số đếm "three" danh từ "child" phải đổi sang dạng số nhiều bất quy tắc.',
      explanation:
        'Danh từ bất quy tắc số nhiều của "child" (1 đứa trẻ) là "children" (những đứa trẻ) → Sửa: child -> children.',
    },
    {
      id: 'se12_q47',
      unit: 5,
      category: 'Ngữ pháp',
      type: 'FILL_BLANK',
      instruction:
        'Exercise 8. There is ONE mistake in each sentence. Write the correction (ví dụ: a -> an hoặc gõ từ đúng).',
      questionText: '47. It is a important meeting to elect our manager.',
      correctAnswer: 'a -> an',
      acceptableAnswers: [
        'an',
        'a → an',
        'a - an',
        'It is an important meeting to elect our manager.',
      ],
      hint: 'Kiểm tra mạo từ đứng trước tính từ "important" bắt đầu bằng nguyên âm /ɪ/.',
      explanation:
        '"important" bắt đầu bằng nguyên âm /ɪ/ nên phải dùng mạo từ "an" thay vì "a" → Sửa: a -> an.',
    },
    {
      id: 'se12_q48',
      unit: 6,
      category: 'Ngữ pháp',
      type: 'FILL_BLANK',
      instruction:
        'Exercise 8. There is ONE mistake in each sentence. Write the correction.',
      questionText:
        "48. I will come to meet Mr. Pike and tell him about your problems if you didn't solve them.",
      correctAnswer: "didn't -> don't",
      acceptableAnswers: [
        "don't",
        'do not',
        "didn't → don't",
        "didn't - don't",
        "didn't solve -> don't solve",
        "don't solve",
        "I will come to meet Mr. Pike and tell him about your problems if you don't solve them.",
      ],
      hint: 'Mệnh đề chính dùng "will come" (điều kiện loại 1) → mệnh đề If phải chia Hiện tại đơn, không dùng Quá khứ đơn.',
      explanation:
        'Câu điều kiện loại 1: mệnh đề chính là "will come", nên mệnh đề "if" phải chia thì Hiện tại đơn → Sửa: didn\'t -> don\'t.',
    },
    {
      id: 'se12_q49',
      unit: 2,
      category: 'Ngữ pháp',
      type: 'FILL_BLANK',
      instruction:
        'Exercise 8. There is ONE mistake in each sentence. Write the correction.',
      questionText: '49. City people seem to react quickly to changes than in the countryside.',
      correctAnswer: 'quickly -> more quickly',
      acceptableAnswers: [
        'more quickly',
        'quickly → more quickly',
        'quickly - more quickly',
        'City people seem to react more quickly to changes than in the countryside.',
      ],
      hint: 'Câu có từ "than" → trạng từ dài "quickly" phải chia dạng so sánh hơn.',
      explanation:
        'Câu có "than" nên trạng từ dài "quickly" cần thêm "more" ở dạng so sánh hơn → Sửa: quickly -> more quickly.',
    },
    {
      id: 'se12_q50',
      unit: 6,
      category: 'Ngữ pháp',
      type: 'FILL_BLANK',
      instruction:
        'Exercise 8. There is ONE mistake in each sentence. Write the correction.',
      questionText: '50. Unless she is wearing warm clothes, she will have a cold.',
      correctAnswer: 'is wearing -> wears',
      acceptableAnswers: [
        'wears',
        'is wearing → wears',
        'is wearing - wears',
        'Unless she wears warm clothes, she will have a cold.',
      ],
      hint: 'Mệnh đề điều kiện với "Unless" trong câu điều kiện loại 1 chia thì Hiện tại đơn.',
      explanation:
        'Câu điều kiện loại 1 (Unit 6): "Unless + S + V(hiện tại đơn), S + will + V" → chia "wears" thay cho "is wearing" → Sửa: is wearing -> wears.',
    },
  ],
};
