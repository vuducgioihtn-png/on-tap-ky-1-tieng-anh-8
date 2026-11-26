import { ExamPaper } from '../types';
import { ExamSectionRange } from './standaloneExam1Data';

export const STANDALONE_EXAM_14_PDF_HREF =
  '/assets/aistudio/___c__ng__n_t_p_gi_a_k__1_Ti_ng_Anh_8_Global_Success_c____p__n_-_Tr_c_nghi_m___2048.vn_28be749d.pdf';

export const STANDALONE_EXAM_14_SECTIONS: ExamSectionRange[] = [
  { id: 'e14_s1', label: 'Part I · Ex 1', title: 'Ngữ âm · Phát âm khác (Câu 1–5)', startIdx: 0, endIdx: 4 },
  { id: 'e14_s2', label: 'Part I · Ex 2', title: 'Ngữ âm · Trọng âm khác (Câu 6–10)', startIdx: 5, endIdx: 9 },
  { id: 'e14_s3', label: 'Part II · Ex 1', title: 'Từ đồng nghĩa · CLOSEST (Câu 11–15)', startIdx: 10, endIdx: 14 },
  { id: 'e14_s4', label: 'Part II · Ex 2', title: 'Từ trái nghĩa · OPPOSITE (Câu 16–20)', startIdx: 15, endIdx: 19 },
  { id: 'e14_s5', label: 'Part II · Ex 3', title: 'Trắc nghiệm Từ vựng (Câu 21–25)', startIdx: 20, endIdx: 24 },
  { id: 'e14_s6', label: 'Part II · Ex 4', title: 'Chia động từ trong hộp (Câu 26–30)', startIdx: 25, endIdx: 29 },
  { id: 'e14_s7', label: 'Part II · Ex 5', title: 'Liên từ câu ghép · Compound Sentences (Câu 31–35)', startIdx: 30, endIdx: 34 },
  { id: 'e14_s8', label: 'Part II · Ex 6', title: 'Chọn từ đúng (Câu 36–40)', startIdx: 35, endIdx: 39 },
  { id: 'e14_s9', label: 'Part II · Ex 7', title: 'Trắc nghiệm Ngữ pháp tổng hợp (Câu 41–45)', startIdx: 40, endIdx: 44 },
  { id: 'e14_s10', label: 'Part II · Ex 8', title: 'Tìm và sửa lỗi sai (Câu 46–50)', startIdx: 45, endIdx: 49 },
];

export const STANDALONE_EXAM_14: ExamPaper = {
  id: 'standalone_outline_gk1_2048',
  code: 'Đề cương GK1 · 2048',
  title: 'Đề cương Ôn tập Giữa kì 1 Tiếng Anh 8 Global Success (50 câu)',
  sourceLabel: 'Nguồn: 2048.vn · Bộ luyện tập tạo mới độc lập (50 câu · 7 trang PDF)',
  year: 'Global Success 8',
  durationMinutes: 45,
  difficulty: 'Chuẩn đề thi',
  description:
    'Trọn vẹn 50 câu ôn tập Giữa kì 1 (Unit 1–3) gồm 10 bài tập trọng tâm: Phát âm, Trọng âm, Từ đồng nghĩa (CLOSEST), Từ trái nghĩa (OPPOSITE), Từ vựng, Chia động từ cho sẵn (V-ing / to V), Liên từ câu ghép, Chọn từ đúng, Trắc nghiệm Ngữ pháp và Tìm lỗi sai.',
  questions: [
    // =========================================================================
    // PART I · EXERCISE 1. PRONUNCIATION (QUESTIONS 1–5)
    // =========================================================================
    {
      id: 'se14_q1',
      unit: 1,
      category: 'Phát âm & Trọng âm',
      type: 'MCQ',
      instruction:
        'I. PRONUNCIATION — Exercise 1. Choose the word whose underlined part is pronounced differently from that of the others.',
      questionText: '1. Choose the word with a different underlined sound:',
      options: ['m[u]ou[/u]se', 'h[u]ou[/u]se', 'w[u]ou[/u]ld', '[u]ou[/u]tdoors'],
      correctAnswer: 'w[u]ou[/u]ld',
      explanation:
        'C. would /wʊd/ có "ou" phát âm là /ʊ/; các từ A. mouse /maʊs/, B. house /haʊs/, D. outdoors /ˌaʊtˈdɔːz/ đều phát âm là /aʊ/ → Chọn C.',
    },
    {
      id: 'se14_q2',
      unit: 2,
      category: 'Phát âm & Trọng âm',
      type: 'MCQ',
      instruction:
        'I. PRONUNCIATION — Exercise 1. Choose the word whose underlined part is pronounced differently from that of the others.',
      questionText: '2. Choose the word with a different underlined sound:',
      options: ['apartm[u]e[/u]nt', 'off[u]er[/u]', 'pref[u]er[/u]', 'anoth[u]er[/u]'],
      correctAnswer: 'pref[u]er[/u]',
      explanation:
        'C. prefer /prɪˈfɜːr/ có phần gạch chân phát âm là /ɜː/; các từ A. apartment /əˈpɑːtmənt/, B. offer /ˈɒfər/, D. another /əˈnʌðər/ đều phát âm là /ə/ → Chọn C.',
    },
    {
      id: 'se14_q3',
      unit: 3,
      category: 'Phát âm & Trọng âm',
      type: 'MCQ',
      instruction:
        'I. PRONUNCIATION — Exercise 1. Choose the word whose underlined part is pronounced differently from that of the others.',
      questionText: '3. Choose the word with a different underlined sound:',
      options: ['m[u]e[/u]dia', 'str[u]e[/u]ssful', 'pr[u]e[/u]ssure', 'w[u]e[/u]bsite'],
      correctAnswer: 'm[u]e[/u]dia',
      explanation:
        'A. media /ˈmiːdiə/ có "e" phát âm là /iː/; các từ B. stressful /ˈstresfl/, C. pressure /ˈpreʃər/, D. website /ˈwebsaɪt/ đều phát âm là /e/ → Chọn A.',
    },
    {
      id: 'se14_q4',
      unit: 3,
      category: 'Phát âm & Trọng âm',
      type: 'MCQ',
      instruction:
        'I. PRONUNCIATION — Exercise 1. Choose the word whose underlined part is pronounced differently from that of the others.',
      questionText: '4. Choose the word with a different underlined sound:',
      options: ['cl[u]u[/u]b', '[u]u[/u]pload', 'disc[u]u[/u]ss', 'foc[u]u[/u]s'],
      correctAnswer: 'foc[u]u[/u]s',
      explanation:
        'D. focus /ˈfəʊkəs/ có "u" không nhấn trọng âm phát âm là /ə/; các từ A. club /klʌb/, B. upload /ˌʌpˈləʊd/, C. discuss /dɪˈskʌs/ đều phát âm là /ʌ/ → Chọn D.',
    },
    {
      id: 'se14_q5',
      unit: 2,
      category: 'Phát âm & Trọng âm',
      type: 'MCQ',
      instruction:
        'I. PRONUNCIATION — Exercise 1. Choose the word whose underlined part is pronounced differently from that of the others.',
      questionText: '5. Choose the word with a different underlined sound:',
      options: ['cl[u]ou[/u]d', 'c[u]ou[/u]ntry', 'l[u]ou[/u]dly', 'm[u]ou[/u]se'],
      correctAnswer: 'c[u]ou[/u]ntry',
      explanation:
        'B. country /ˈkʌntri/ có "ou" phát âm là /ʌ/; các từ A. cloud /klaʊd/, C. loudly /ˈlaʊdli/, D. mouse /maʊs/ đều phát âm là /aʊ/ → Chọn B.',
    },

    // =========================================================================
    // PART I · EXERCISE 2. WORD STRESS (QUESTIONS 6–10)
    // =========================================================================
    {
      id: 'se14_q6',
      unit: 1,
      category: 'Phát âm & Trọng âm',
      type: 'MCQ',
      instruction: 'Exercise 2. Choose the word whose stress is placed differently from that of the others.',
      questionText: '6. Choose the word with a different primary stress position:',
      options: ['relaxing', 'traveling', 'visiting', 'listening'],
      correctAnswer: 'relaxing',
      explanation:
        'A. relaxing /rɪˈlæksɪŋ/ nhấn trọng âm âm tiết thứ 2; các từ B. traveling /ˈtrævəlɪŋ/, C. visiting /ˈvɪzɪtɪŋ/, D. listening /ˈlɪsənɪŋ/ đều nhấn âm tiết thứ 1 → Chọn A.',
    },
    {
      id: 'se14_q7',
      unit: 2,
      category: 'Phát âm & Trọng âm',
      type: 'MCQ',
      instruction: 'Exercise 2. Choose the word whose stress is placed differently from that of the others.',
      questionText: '7. Choose the word with a different primary stress position:',
      options: ['charade', 'transport', 'expect', 'update'],
      correctAnswer: 'transport',
      explanation:
        'B. transport /ˈtrænspɔːt/ (danh từ) nhấn trọng âm âm tiết thứ 1; các từ A. charade /ʃəˈrɑːd/, C. expect /ɪkˈspekt/, D. update /ˌʌpˈdeɪt/ đều nhấn âm tiết thứ 2 → Chọn B.',
    },
    {
      id: 'se14_q8',
      unit: 3,
      category: 'Phát âm & Trọng âm',
      type: 'MCQ',
      instruction: 'Exercise 2. Choose the word whose stress is placed differently from that of the others.',
      questionText: '8. Choose the word with a different primary stress position:',
      options: ['teenager', 'enjoyment', 'concentrate', 'countryside'],
      correctAnswer: 'enjoyment',
      explanation:
        'B. enjoyment /ɪnˈdʒɔɪmənt/ nhấn trọng âm âm tiết thứ 2; các từ A. teenager /ˈtiːneɪdʒər/, C. concentrate /ˈkɒnsntreɪt/, D. countryside /ˈkʌntrisaɪd/ đều nhấn âm tiết thứ 1 → Chọn B.',
    },
    {
      id: 'se14_q9',
      unit: 3,
      category: 'Phát âm & Trọng âm',
      type: 'MCQ',
      instruction: 'Exercise 2. Choose the word whose stress is placed differently from that of the others.',
      questionText: '9. Choose the word with a different primary stress position:',
      options: ['connect', 'advise', 'focus', 'discuss'],
      correctAnswer: 'focus',
      explanation:
        'C. focus /ˈfəʊkəs/ nhấn trọng âm âm tiết thứ 1; các động từ A. connect /kəˈnekt/, B. advise /ədˈvaɪz/, D. discuss /dɪˈskʌs/ đều nhấn âm tiết thứ 2 → Chọn C.',
    },
    {
      id: 'se14_q10',
      unit: 2,
      category: 'Phát âm & Trọng âm',
      type: 'MCQ',
      instruction: 'Exercise 2. Choose the word whose stress is placed differently from that of the others.',
      questionText: '10. Choose the word with a different primary stress position:',
      options: ['amazing', 'expensive', 'exciting', 'dangerous'],
      correctAnswer: 'dangerous',
      explanation:
        'D. dangerous /ˈdeɪndʒərəs/ nhấn trọng âm âm tiết thứ 1; các tính từ A. amazing /əˈmeɪzɪŋ/, B. expensive /ɪkˈspensɪv/, C. exciting /ɪkˈsaɪtɪŋ/ đều nhấn âm tiết thứ 2 → Chọn D.',
    },

    // =========================================================================
    // PART II · EXERCISE 1. CLOSEST IN MEANING (QUESTIONS 11–15)
    // =========================================================================
    {
      id: 'se14_q11',
      unit: 2,
      category: 'Từ vựng & Giao tiếp',
      type: 'MCQ',
      instruction:
        'II. VOCABULARY, STRUCTURE AND GRAMMAR — Exercise 1. Choose the word(s) CLOSEST in meaning to the underlined word(s).',
      questionText: '11. That village is very [u]peaceful[/u], so we like to live there.',
      options: ['noisy', 'quiet', 'boring', 'skillful'],
      correctAnswer: 'quiet',
      explanation:
        '"peaceful" (yên bình, thanh bình) gần nghĩa nhất với "quiet" (yên tĩnh) → Chọn B.',
    },
    {
      id: 'se14_q12',
      unit: 3,
      category: 'Từ vựng & Giao tiếp',
      type: 'MCQ',
      instruction:
        'II. VOCABULARY, STRUCTURE AND GRAMMAR — Exercise 1. Choose the word(s) CLOSEST in meaning to the underlined word(s).',
      questionText:
        '12. When someone tries to log into some of your TikTok accounts, the system will send you a [u]notification[/u].',
      options: ['notice', 'media', 'midterm test', 'stress'],
      correctAnswer: 'notice',
      explanation:
        '"notification" (thông báo hệ thống) đồng nghĩa với "notice" (thông báo) → Chọn A.',
    },
    {
      id: 'se14_q13',
      unit: 1,
      category: 'Từ vựng & Giao tiếp',
      type: 'MCQ',
      instruction:
        'II. VOCABULARY, STRUCTURE AND GRAMMAR — Exercise 1. Choose the word(s) CLOSEST in meaning to the underlined word(s).',
      questionText: '13. She [u]hates[/u] talking with him about what he likes.',
      options: ['likes', 'detests', 'enjoys', 'love'],
      correctAnswer: 'detests',
      explanation:
        'Từ vựng Unit 1: "hate" (ghét) đồng nghĩa với "detest" (căm ghét, rất ghét) → Chọn B.',
    },
    {
      id: 'se14_q14',
      unit: 1,
      category: 'Từ vựng & Giao tiếp',
      type: 'MCQ',
      instruction:
        'II. VOCABULARY, STRUCTURE AND GRAMMAR — Exercise 1. Choose the word(s) CLOSEST in meaning to the underlined word(s).',
      questionText: '14. You do leisure activities in your free time and they make you feel [u]satisfied[/u].',
      options: ['bored', 'dissatisfied', 'tired', 'pleased'],
      correctAnswer: 'pleased',
      explanation:
        '"satisfied" (hài lòng, thỏa mãn) đồng nghĩa với "pleased" (hài lòng, vui vẻ) → Chọn D.',
    },
    {
      id: 'se14_q15',
      unit: 1,
      category: 'Từ vựng & Giao tiếp',
      type: 'MCQ',
      instruction:
        'II. VOCABULARY, STRUCTURE AND GRAMMAR — Exercise 1. Choose the word(s) CLOSEST in meaning to the underlined word(s).',
      questionText: "15. I [u]don't like[/u] living in the country.",
      options: ['dislike', 'hate', 'enjoy', 'A and B are correct'],
      correctAnswer: 'A and B are correct',
      explanation:
        'Cả "dislike" (không thích) và "hate" (ghét) đều đồng nghĩa với "don\'t like" → Chọn D (A and B are correct).',
    },

    // =========================================================================
    // PART II · EXERCISE 2. OPPOSITE IN MEANING (QUESTIONS 16–20)
    // =========================================================================
    {
      id: 'se14_q16',
      unit: 2,
      category: 'Từ vựng & Giao tiếp',
      type: 'MCQ',
      instruction: 'Exercise 2. Choose the word(s) OPPOSITE in meaning to the underlined word(s).',
      questionText: '16. The life in the countryside is very [u]quiet[/u] and relaxing.',
      options: ['noisy', 'exciting', 'modern', 'hard'],
      correctAnswer: 'noisy',
      explanation:
        'Trái nghĩa với "quiet" (yên tĩnh) là "noisy" (ồn ào) → Chọn A.',
    },
    {
      id: 'se14_q17',
      unit: 3,
      category: 'Từ vựng & Giao tiếp',
      type: 'MCQ',
      instruction: 'Exercise 2. Choose the word(s) OPPOSITE in meaning to the underlined word(s).',
      questionText:
        '17. When I [u]log on[/u] to my computer, the first thing I do is open my Facebook account to catch up on the latest updates from my friends and family.',
      options: ['log out', 'cross over', 'focus on', 'keep up with'],
      correctAnswer: 'log out',
      explanation:
        'Từ vựng Unit 3: "log on" (đăng nhập) trái nghĩa với "log out" (đăng xuất) → Chọn A.',
    },
    {
      id: 'se14_q18',
      unit: 1,
      category: 'Từ vựng & Giao tiếp',
      type: 'MCQ',
      instruction: 'Exercise 2. Choose the word(s) OPPOSITE in meaning to the underlined word(s).',
      questionText:
        '18. Instagram is [u]enjoyable[/u]. I feel very happy when someone likes my photos that I uploaded.',
      options: ['peaceful', 'happy', 'bored', 'quiet'],
      correctAnswer: 'bored',
      explanation:
        '"enjoyable" (thú vị, mang lại niềm vui) trái nghĩa với "bored" (nhàm chán) trong 4 đáp án → Chọn C.',
    },
    {
      id: 'se14_q19',
      unit: 1,
      category: 'Từ vựng & Giao tiếp',
      type: 'MCQ',
      instruction: 'Exercise 2. Choose the word(s) OPPOSITE in meaning to the underlined word(s).',
      questionText: '19. My DIY project is to make some [u]new[/u] bookshelves this summer.',
      options: ['big', 'old', 'small', 'giant'],
      correctAnswer: 'old',
      explanation:
        'Trái nghĩa với "new" (mới) là "old" (cũ) → Chọn B.',
    },
    {
      id: 'se14_q20',
      unit: 3,
      category: 'Từ vựng & Giao tiếp',
      type: 'MCQ',
      instruction: 'Exercise 2. Choose the word(s) OPPOSITE in meaning to the underlined word(s).',
      questionText: '20. Too much texting can be [u]harmful[/u] to our health.',
      options: ['poisonous', 'dangerous', 'unsafe', 'harmless'],
      correctAnswer: 'harmless',
      explanation:
        '"harmful" (có hại) trái nghĩa với "harmless" (vô hại). Ba từ còn lại đều mang nghĩa nguy hiểm/độc hại → Chọn D.',
    },

    // =========================================================================
    // PART II · EXERCISE 3. VOCABULARY MCQ (QUESTIONS 21–25)
    // =========================================================================
    {
      id: 'se14_q21',
      unit: 3,
      category: 'Từ vựng & Giao tiếp',
      type: 'MCQ',
      instruction: 'Exercise 3. Choose the correct answers.',
      questionText:
        '21. The teacher asks the whole class to _______ on studying to prepare well for the midterm exam.',
      options: ['advise', 'focus', 'connect', 'coach'],
      correctAnswer: 'focus',
      explanation:
        'Cụm động từ Unit 3: "focus on + V-ing/N" (= concentrate on: tập trung vào việc gì) → Chọn B.',
    },
    {
      id: 'se14_q22',
      unit: 2,
      category: 'Từ vựng & Giao tiếp',
      type: 'MCQ',
      instruction: 'Exercise 3. Choose the correct answers.',
      questionText: '22. Russia is a _______ country with a lot of natural resources.',
      options: ['vast', 'envious', 'cultivable', 'far'],
      correctAnswer: 'vast',
      explanation:
        'Từ vựng Unit 2: "vast" (rộng lớn, mênh mông) → Nước Nga là một đất nước rộng lớn với nhiều tài nguyên thiên nhiên → Chọn A.',
    },
    {
      id: 'se14_q23',
      unit: 1,
      category: 'Từ vựng & Giao tiếp',
      type: 'MCQ',
      instruction: 'Exercise 3. Choose the correct answers.',
      questionText: '23. I like to _______ TikTok to watch short clips whenever I have free time.',
      options: ['knit', 'surf', 'message', 'relax'],
      correctAnswer: 'surf',
      explanation:
        'Cụm động từ: "surf TikTok / surf the net" (lướt TikTok / lướt mạng) → Chọn B.',
    },
    {
      id: 'se14_q24',
      unit: 2,
      category: 'Từ vựng & Giao tiếp',
      type: 'MCQ',
      instruction: 'Exercise 3. Choose the correct answers.',
      questionText: '24. Farmers often leave the rice in the sun to _______.',
      options: ['damp', 'wet', 'warm', 'dry'],
      correctAnswer: 'dry',
      explanation:
        'Từ vựng Unit 2: "dry rice" (phơi khô lúa) → Nông dân thường phơi lúa dưới nắng để làm khô → Chọn D.',
    },
    {
      id: 'se14_q25',
      unit: 1,
      category: 'Từ vựng & Giao tiếp',
      type: 'MCQ',
      instruction: 'Exercise 3. Choose the correct answers.',
      questionText:
        '25. Nick spends a lot of time _______ his own; he always exercises regularly and does what he enjoys.',
      options: ['about', 'in', 'on', 'for'],
      correctAnswer: 'on',
      explanation:
        'Cụm giới từ cố định: "on one\'s own" (= alone: một mình, tự mình) → "on his own" → Chọn C.',
    },

    // =========================================================================
    // PART II · EXERCISE 4. VERBS FROM THE BOX (QUESTIONS 26–30)
    // =========================================================================
    {
      id: 'se14_q26',
      unit: 1,
      category: 'Ngữ pháp',
      type: 'FILL_BLANK',
      instruction:
        'Exercise 4. Put the verbs in the box into the correct forms: [ prepare · tell · hang out · go · watch ]',
      questionText: '26. Do you fancy _______ football matches?',
      correctAnswer: 'watching',
      hint: 'Chọn động từ đi với "football matches" và chia V-ing sau "fancy".',
      explanation:
        'Cấu trúc Unit 1: "fancy + V-ing" (thích làm gì) + "watch football matches" (xem các trận bóng đá) → "watching".',
    },
    {
      id: 'se14_q27',
      unit: 1,
      category: 'Ngữ pháp',
      type: 'FILL_BLANK',
      instruction:
        'Exercise 4. Put the verbs in the box into the correct forms: [ prepare · tell · hang out · go · watch ]',
      questionText: '27. My parents enjoy _______ meals together on weekends.',
      correctAnswer: 'preparing',
      hint: 'Chọn động từ đi với "meals" và chia V-ing sau "enjoy".',
      explanation:
        'Cấu trúc Unit 1: "enjoy + V-ing" + "prepare meals" (chuẩn bị bữa ăn) → "preparing".',
    },
    {
      id: 'se14_q28',
      unit: 1,
      category: 'Ngữ pháp',
      type: 'FILL_BLANK',
      instruction:
        'Exercise 4. Put the verbs in the box into the correct forms: [ prepare · tell · hang out · go · watch ]',
      questionText: '28. Mary wants _______ abroad, so she saves money from now.',
      correctAnswer: 'to go',
      hint: 'Sau "want" dùng "to V" + cụm "go abroad" (đi nước ngoài).',
      explanation:
        'Cấu trúc: "want + to V" + "go abroad" (đi nước ngoài) → "to go".',
    },
    {
      id: 'se14_q29',
      unit: 1,
      category: 'Ngữ pháp',
      type: 'FILL_BLANK',
      instruction:
        'Exercise 4. Put the verbs in the box into the correct forms: [ prepare · tell · hang out · go · watch ]',
      questionText: '29. I used to prefer _______ with my friends at the weekend.',
      correctAnswer: 'hanging out',
      acceptableAnswers: ['to hang out'],
      hint: 'Cụm "hang out with friends" (đi chơi với bạn bè) sau "prefer" dùng V-ing hoặc to V.',
      explanation:
        'Cấu trúc Unit 1: "prefer + V-ing / to V" + "hang out with friends" → "hanging out" (hoặc "to hang out").',
    },
    {
      id: 'se14_q30',
      unit: 1,
      category: 'Ngữ pháp',
      type: 'FILL_BLANK',
      instruction:
        'Exercise 4. Put the verbs in the box into the correct forms: [ prepare · tell · hang out · go · watch ]',
      questionText: "30. She didn't want _______ him about her plan.",
      correctAnswer: 'to tell',
      hint: 'Sau "want" dùng "to V" + "tell sb about sth".',
      explanation:
        'Cấu trúc: "want + to V" + "tell someone about something" (kể cho ai nghe về điều gì) → "to tell".',
    },

    // =========================================================================
    // PART II · EXERCISE 5. CONJUNCTIONS (QUESTIONS 31–35)
    // =========================================================================
    {
      id: 'se14_q31',
      unit: 3,
      category: 'Ngữ pháp',
      type: 'MCQ',
      instruction: 'Exercise 5. Choose the best conjunction to complete the compound sentences.',
      questionText: '31. The police have sold the car in auction, ________ no one came to take it.',
      options: ['but', 'so', 'for'],
      correctAnswer: 'for',
      explanation:
        'Liên từ "for" (= because: bởi vì) nối hai mệnh đề độc lập giải thích lý do cảnh sát đem bán đấu giá chiếc xe (vì không ai đến nhận) → Chọn "for".',
    },
    {
      id: 'se14_q32',
      unit: 3,
      category: 'Ngữ pháp',
      type: 'MCQ',
      instruction: 'Exercise 5. Choose the best conjunction to complete the compound sentences.',
      questionText: '32. Whale Festival is the biggest festival of the fishermen, ________ it is common.',
      options: ['and', 'but', 'or'],
      correctAnswer: 'and',
      explanation:
        'Hai mệnh đề bổ sung thông tin song song tích cực cho nhau (lễ hội lớn nhất và phổ biến) → dùng liên từ "and".',
    },
    {
      id: 'se14_q33',
      unit: 3,
      category: 'Ngữ pháp',
      type: 'MCQ',
      instruction: 'Exercise 5. Choose the best conjunction to complete the compound sentences.',
      questionText: '33. The discussion was not exciting, ________ was it informative.',
      options: ['or', 'so', 'nor'],
      correctAnswer: 'nor',
      explanation:
        'Vế 1 phủ định ("was not exciting") và vế 2 đảo ngữ ("was it informative") → dùng liên từ "nor" (cũng không) → Chọn "nor".',
    },
    {
      id: 'se14_q34',
      unit: 3,
      category: 'Ngữ pháp',
      type: 'MCQ',
      instruction: 'Exercise 5. Choose the best conjunction to complete the compound sentences.',
      questionText: '34. It may rain tomorrow, ________ we are going home in any case.',
      options: ['but', 'nor', 'and'],
      correctAnswer: 'but',
      explanation:
        'Hai mệnh đề đối lập nhau (ngày mai trời có thể mưa, NHƯNG dù thế nào chúng tôi vẫn sẽ về nhà) → dùng "but".',
    },
    {
      id: 'se14_q35',
      unit: 3,
      category: 'Ngữ pháp',
      type: 'MCQ',
      instruction: 'Exercise 5. Choose the best conjunction to complete the compound sentences.',
      questionText: '35. The staff in our company can dine out, ________ they can order in.',
      options: ['so', 'or', 'for'],
      correctAnswer: 'or',
      explanation:
        'Hai lựa chọn thay thế cho nhau (ăn ở ngoài HOẶC gọi đồ ăn giao tận nơi) → dùng liên từ "or".',
    },

    // =========================================================================
    // PART II · EXERCISE 6. CIRCLE THE CORRECT WORD (QUESTIONS 36–40)
    // =========================================================================
    {
      id: 'se14_q36',
      unit: 1,
      category: 'Ngữ pháp',
      type: 'MCQ',
      instruction: 'Exercise 6. Circle the correct word to complete the sentences.',
      questionText: '36. Mary enjoys [u]to listen / listening[/u] to classical music.',
      options: ['to listen', 'listening'],
      correctAnswer: 'listening',
      explanation:
        'Sau "enjoy" chỉ dùng V-ing (không dùng to V) → "listening".',
    },
    {
      id: 'se14_q37',
      unit: 2,
      category: 'Ngữ pháp',
      type: 'MCQ',
      instruction: 'Exercise 6. Circle the correct word to complete the sentences.',
      questionText:
        '37. City people seem to react [u]quicklier / more quickly[/u] to changes than countryside people.',
      options: ['quicklier', 'more quickly'],
      correctAnswer: 'more quickly',
      explanation:
        'Trạng từ đuôi "-ly" ("quickly") tạo so sánh hơn bằng "more + adv" → "more quickly" (không có từ "quicklier").',
    },
    {
      id: 'se14_q38',
      unit: 2,
      category: 'Ngữ pháp',
      type: 'MCQ',
      instruction: 'Exercise 6. Circle the correct word to complete the sentences.',
      questionText: '38. She came to the party [u]later / more lately[/u] than her friends.',
      options: ['later', 'more lately'],
      correctAnswer: 'later',
      explanation:
        '"late" vừa là tính từ vừa là trạng từ ngắn → so sánh hơn là "later" (muộn hơn). Lưu ý: "lately" có nghĩa là "gần đây" → Chọn "later".',
    },
    {
      id: 'se14_q39',
      unit: 3,
      category: 'Ngữ pháp',
      type: 'MCQ',
      instruction: 'Exercise 6. Circle the correct word to complete the sentences.',
      questionText: '39. Tommy found the folk game interesting, [u]so / but[/u] he decided to join it.',
      options: ['so', 'but'],
      correctAnswer: 'so',
      explanation:
        'Quan hệ nguyên nhân – kết quả (thấy trò chơi dân gian thú vị, VÌ VẬY quyết định tham gia) → Chọn "so".',
    },
    {
      id: 'se14_q40',
      unit: 1,
      category: 'Ngữ pháp',
      type: 'MCQ',
      instruction: 'Exercise 6. Circle the correct word to complete the sentences.',
      questionText: '40. My sister adores [u]to make / making[/u] paper flowers.',
      options: ['to make', 'making'],
      correctAnswer: 'making',
      explanation:
        'Cấu trúc Unit 1: "adore + V-ing" (rất yêu thích làm gì — chỉ đi với V-ing) → "making".',
    },

    // =========================================================================
    // PART II · EXERCISE 7. GRAMMAR MCQ (QUESTIONS 41–45)
    // =========================================================================
    {
      id: 'se14_q41',
      unit: 1,
      category: 'Từ vựng & Giao tiếp',
      type: 'MCQ',
      instruction: 'Exercise 7. Choose the correct answers.',
      questionText: '41. Mai loves ______ to music, especially pop music in her free time.',
      options: ['hearing', 'playing', 'listening', 'talking'],
      correctAnswer: 'listening',
      explanation:
        'Cụm động từ chuẩn: "listen to music" (nghe nhạc) + "love + V-ing" → "listening" → Chọn C.',
    },
    {
      id: 'se14_q42',
      unit: 2,
      category: 'Ngữ pháp',
      type: 'MCQ',
      instruction: 'Exercise 7. Choose the correct answers.',
      questionText: '42. He did the test _______ I did.',
      options: ['as bad as', 'badder than', 'more badly than', 'worse than'],
      correctAnswer: 'worse than',
      explanation:
        'Bổ nghĩa cho động từ "did" cần trạng từ; dạng so sánh hơn bất quy tắc của "badly" là "worse than" (làm bài kém hơn tôi) → Chọn D.',
    },
    {
      id: 'se14_q43',
      unit: 1,
      category: 'Từ vựng & Giao tiếp',
      type: 'MCQ',
      instruction: 'Exercise 7. Choose the correct answers.',
      questionText:
        "43. Lily used to love ______ in front of the computer for hours but now she doesn't. She takes part in a judo club.",
      options: ['using', 'sitting', 'doing', 'having'],
      correctAnswer: 'sitting',
      explanation:
        'Cụm động từ hợp ngữ cảnh với "in front of the computer for hours" là "sitting" (ngồi trước máy tính hàng giờ liền) → Chọn B.',
    },
    {
      id: 'se14_q44',
      unit: 3,
      category: 'Ngữ pháp',
      type: 'MCQ',
      instruction: 'Exercise 7. Choose the correct answers.',
      questionText: '44. I am learning English _______ I want to get a good job after school.',
      options: ['but', 'because', 'so', 'therefore'],
      correctAnswer: 'because',
      explanation:
        'Vế sau chỉ lý do ("tôi muốn có công việc tốt sau khi ra trường") → dùng liên từ "because" (bởi vì) → Chọn B.',
    },
    {
      id: 'se14_q45',
      unit: 3,
      category: 'Ngữ pháp',
      type: 'MCQ',
      instruction: 'Exercise 7. Choose the correct answers.',
      questionText: "45. You can take a seat, _______ you can go around and take a look. It's up to you.",
      options: ['or', 'and', 'but', 'so'],
      correctAnswer: 'or',
      explanation:
        'Câu sau "It\'s up to you" (tùy bạn chọn) cho thấy hai vế là hai lựa chọn → dùng liên từ "or" (hoặc) → Chọn A.',
    },

    // =========================================================================
    // PART II · EXERCISE 8. ERROR CORRECTION (QUESTIONS 46–50)
    // =========================================================================
    {
      id: 'se14_q46',
      unit: 1,
      category: 'Ngữ pháp',
      type: 'FILL_BLANK',
      instruction:
        'Exercise 8. There is ONE mistake in each sentence. Write the correction (ví dụ: improving -> improve).',
      questionText:
        '46. When I want to improving my English, there are a lot of great website with vocabulary games and practice exercises.',
      correctAnswer: 'improving -> improve',
      acceptableAnswers: [
        'improve',
        'improving → improve',
        'improving - improve',
        'website -> websites',
        'websites',
        'website → websites',
        'When I want to improve my English, there are a lot of great websites with vocabulary games and practice exercises.',
      ],
      hint: 'Kiểm tra cấu trúc sau "want to + ...".',
      explanation:
        'Cấu trúc: "want to + V-nguyên mẫu" → sửa "improving" thành "improve". (Lưu ý thêm: "a lot of great website" trong đề in cũng cần số nhiều "websites").',
    },
    {
      id: 'se14_q47',
      unit: 3,
      category: 'Ngữ pháp',
      type: 'FILL_BLANK',
      instruction: 'Exercise 8. There is ONE mistake in each sentence. Write the correction.',
      questionText: '47. Mai and her family love Nha Trang, or they went to Nha Trang last week.',
      correctAnswer: 'or -> so',
      acceptableAnswers: [
        'so',
        'or → so',
        'or - so',
        'Mai and her family love Nha Trang, so they went to Nha Trang last week.',
      ],
      hint: 'Hai mệnh đề mang quan hệ nguyên nhân – kết quả, không phải lựa chọn ("or").',
      explanation:
        'Mai và gia đình yêu thích Nha Trang, VÌ VẬY tuần trước họ đã đi Nha Trang → Sửa liên từ: or -> so.',
    },
    {
      id: 'se14_q48',
      unit: 2,
      category: 'Ngữ pháp',
      type: 'FILL_BLANK',
      instruction: 'Exercise 8. There is ONE mistake in each sentence. Write the correction.',
      questionText: '48. Blue whales are heavy than elephants.',
      correctAnswer: 'heavy -> heavier',
      acceptableAnswers: [
        'heavier',
        'heavy → heavier',
        'heavy - heavier',
        'Blue whales are heavier than elephants.',
      ],
      hint: 'Trước "than", tính từ 2 âm tiết tận cùng "-y" ("heavy") phải đổi sang so sánh hơn.',
      explanation:
        'So sánh hơn với "than": tính từ "heavy" đổi "y" thành "i" rồi thêm "-er" → Sửa: heavy -> heavier.',
    },
    {
      id: 'se14_q49',
      unit: 3,
      category: 'Ngữ pháp',
      type: 'FILL_BLANK',
      instruction: 'Exercise 8. There is ONE mistake in each sentence. Write the correction.',
      questionText: '49. He has studied hard the whole year; therefore he looks forward to a long Holiday.',
      correctAnswer: 'therefore -> therefore,',
      acceptableAnswers: [
        'therefore,',
        'therefore → therefore,',
        'therefore - therefore,',
        'Holiday -> holiday',
        'holiday',
        'He has studied hard the whole year; therefore, he looks forward to a long holiday.',
        'He has studied hard the whole year; therefore, he looks forward to a long Holiday.',
      ],
      hint: 'Quy tắc dấu câu Unit 3 với trạng từ liên kết "; therefore,": sau "therefore" bắt buộc có dấu phẩy.',
      explanation:
        'Quy tắc câu ghép Unit 3: trước "therefore" là dấu chấm phẩy ";" và sau "therefore" BẮT BUỘC có dấu phẩy "," → Sửa: therefore -> therefore, (ngoài ra "holiday" là danh từ thường nên không cần viết hoa).',
    },
    {
      id: 'se14_q50',
      unit: 2,
      category: 'Ngữ pháp',
      type: 'FILL_BLANK',
      instruction: 'Exercise 8. There is ONE mistake in each sentence. Write the correction.',
      questionText: '50. Ann solves the problem more exact than Alex.',
      correctAnswer: 'exact -> exactly',
      acceptableAnswers: [
        'exactly',
        'more exact -> more exactly',
        'more exactly',
        'exact → exactly',
        'exact - exactly',
        'Ann solves the problem more exactly than Alex.',
      ],
      hint: 'Bổ nghĩa cho động từ thường "solves" phải dùng trạng từ (thêm đuôi -ly), không dùng tính từ "exact".',
      explanation:
        'Bổ nghĩa cho động từ thường "solves" cần trạng từ so sánh hơn "more exactly" thay vì tính từ "more exact" → Sửa: exact -> exactly.',
    },
  ],
};
