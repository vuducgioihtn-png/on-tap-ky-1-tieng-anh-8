import { ExamPaper } from '../types';
import { ExamSectionRange } from './standaloneExam1Data';

export const STANDALONE_EXAM_13_PDF_HREF =
  '/assets/aistudio/___c__ng__n_t_p_gi_a_k__1_Ti_ng_Anh_8_Global_Success_c____p__n_-____thi_tham_kh_o_s__1_-_Tr_c_nghi_m___2048.vn_c915002c.pdf';

const VILLAGE_CHANGES_AUDIO_SCRIPT =
  "I live in a mountain village. My parents often tell me stories about their life in the past. It's not much like the village I can see nowadays. Some villagers now live in brick houses instead of earthen ones. Our houses are better equipped with electric fans and TVs. Thanks to the TV, we now know more about life outside our village. We don't use oil lamps any more. We have electric lights which are much brighter. More villagers are using motorcycles for transport instead of riding a horse or walking. They come to experience our way of life.";

const FACEBOOK_LEARNING_PASSAGE = `With approximately 2.96 billion users as of 2022, Facebook is undoubtedly one of the favoured social networking sites in the globe. As for students, they use Facebook for different purposes, including entertainment or academic learning. First, [u]it[/u] is a relaxing channel where students comfortably tend to vent their negative thoughts on their school life via a status, share unforgettable memories, or watch multiple funny clips to relieve stress. Additionally, they can easily connect with those who have the same interests through various Facebook pages where they enjoy reading top comments or discussing hot topics with each other.

Second, Facebook, regarded as the biggest knowledge platform, enables learners to get access to an array of free learning materials and even ask for specialised knowledge from other friendly users. Besides, it's very convenient for students to create a Facebook group chat on Facebook Messenger to upload and share lectures, prepare for class presentations as well as do assignments together. In short, Facebook can contribute to students' academic achievements if they take full advantage of it in an appropriate way.`;

const JIGSAW_PUZZLES_PASSAGE = `During the early years, (1) ___________ jigsaw puzzles is a popular activity that many parents choose for their children to develop their concentration and creativity. With various colours, shapes and sizes, this hobby significantly draws kids' attention, which they can spend all day handling the small pieces (2) ___________ boredom. It's also quite challenging for little kids to use their eyes and hands for finding and (3) ___________ many pieces together to make the given image.

To motivate kids more effectively, parents should choose suitable and captivating jigsaw images. They can let kids do simple ones first and then (4) ___________ the levels of difficulty gradually. But remember that this indoor game can make a child get frustrated and even give it up. That's why parents should be ready to give children support in time and cheer them up (5) ___________ they reach the last jigsaw.`;

export const STANDALONE_EXAM_13_SECTIONS: ExamSectionRange[] = [
  { id: 'e13_s1', label: 'Part I', title: 'Nghe hiểu · Điền từ · Làng quê xưa & nay (Câu 1–4)', startIdx: 0, endIdx: 3 },
  { id: 'e13_s2', label: 'Part II · Task 1', title: 'Đọc hiểu · Lợi ích của Facebook (Câu 5–9)', startIdx: 4, endIdx: 8 },
  { id: 'e13_s3', label: 'Part II · Task 2', title: 'Đọc điền 1 từ · Jigsaw Puzzles (Câu 10–14)', startIdx: 9, endIdx: 13 },
  { id: 'e13_s4', label: 'Part III · Task 1', title: 'Viết lại câu không quá 3 từ (Câu 15–19)', startIdx: 14, endIdx: 18 },
  { id: 'e13_s5', label: 'Part III · Task 2', title: 'Kỹ năng viết đoạn văn · Social Media (Câu 20)', startIdx: 19, endIdx: 19 },
  { id: 'e13_s6', label: 'Part IV · Task 1', title: 'Ngữ âm · Phát âm khác (Câu 21–24)', startIdx: 20, endIdx: 23 },
  { id: 'e13_s7', label: 'Part IV · Task 2', title: 'Chia dạng đúng của từ trong ngoặc (Câu 25–29)', startIdx: 24, endIdx: 28 },
  { id: 'e13_s8', label: 'Part IV · Task 3', title: 'Trắc nghiệm Từ vựng (Câu 30–34)', startIdx: 29, endIdx: 33 },
];

export const STANDALONE_EXAM_13: ExamPaper = {
  id: 'standalone_exam_gk1_ref_1',
  code: 'Đề GK1 · Tham khảo 1',
  title: 'Đề cương Ôn tập Giữa kì 1 Tiếng Anh 8 Global Success — Đề thi tham khảo số 1',
  sourceLabel: 'Nguồn: 2048.vn · Bản thi tương tác tạo mới độc lập (34 câu · 6 trang PDF)',
  year: 'Global Success 8',
  durationMinutes: 45,
  difficulty: 'Chuẩn đề thi',
  description:
    'Trọn vẹn 34 câu hỏi ôn tập Giữa kì 1 (Unit 1–3) theo 4 phần (8 mục): Nghe điền từ về đổi thay ở làng quê miền núi có phát âm thanh, Đọc hiểu Facebook & Jigsaw Puzzles, Viết lại câu ≤ 3 từ, Kỹ năng viết đoạn văn (kèm bài mẫu), Phát âm, Chia từ và Trắc nghiệm Từ vựng.',
  questions: [
    // =========================================================================
    // PART I. LISTENING — VILLAGE CHANGES (QUESTIONS 1–4)
    // =========================================================================
    {
      id: 'se13_q1',
      unit: 2,
      category: 'Nghe hiểu',
      type: 'FILL_BLANK',
      instruction: 'I. LISTENING — Listen and complete the passage with ONE word for each blank.',
      audioScript: VILLAGE_CHANGES_AUDIO_SCRIPT,
      questionText: '1. I live in a (1) ___________ village.',
      correctAnswer: 'mountain',
      hint: 'Nghe từ đứng ngay trước "village" ở câu đầu tiên (ngôi làng miền núi).',
      explanation:
        'Câu mở đầu bài nghe: "I live in a mountain village." (Tôi sống ở một ngôi làng miền núi) → Điền "mountain".',
    },
    {
      id: 'se13_q2',
      unit: 2,
      category: 'Nghe hiểu',
      type: 'FILL_BLANK',
      instruction: 'I. LISTENING — Listen and complete the passage with ONE word for each blank.',
      audioScript: VILLAGE_CHANGES_AUDIO_SCRIPT,
      questionText: '2. Some villagers now live in brick houses instead of (2) ___________ ones.',
      correctAnswer: 'earthen',
      hint: 'Tính từ chỉ vật liệu "bằng đất" đối lập với "brick houses" (nhà gạch).',
      explanation:
        'Thông tin trong bài nghe: "Some villagers now live in brick houses instead of earthen ones." (nhà gạch thay vì nhà trình tường/nhà đất) → Điền "earthen".',
    },
    {
      id: 'se13_q3',
      unit: 2,
      category: 'Nghe hiểu',
      type: 'FILL_BLANK',
      instruction: 'I. LISTENING — Listen and complete the passage with ONE word for each blank.',
      audioScript: VILLAGE_CHANGES_AUDIO_SCRIPT,
      questionText: '3. Thanks to the TV, we now know more (3) ___________ life outside our village.',
      correctAnswer: 'about',
      hint: 'Giới từ đi sau "know more" mang nghĩa "biết thêm về...".',
      explanation:
        'Thông tin trong bài nghe: "Thanks to the TV, we now know more about life outside our village." → Điền "about".',
    },
    {
      id: 'se13_q4',
      unit: 2,
      category: 'Nghe hiểu',
      type: 'FILL_BLANK',
      instruction: 'I. LISTENING — Listen and complete the passage with ONE word for each blank.',
      audioScript: VILLAGE_CHANGES_AUDIO_SCRIPT,
      questionText:
        '4. More villagers are using motorcycles for (4) ___________ instead of riding a horse or walking.',
      correctAnswer: 'transport',
      hint: 'Danh từ chỉ "việc đi lại, giao thông vận tải" đi sau "for".',
      explanation:
        'Thông tin trong bài nghe: "More villagers are using motorcycles for transport instead of riding a horse or walking." → Điền "transport".',
    },

    // =========================================================================
    // PART II · TASK 1. READING COMPREHENSION — FACEBOOK (QUESTIONS 5–9)
    // =========================================================================
    {
      id: 'se13_q5',
      unit: 3,
      category: 'Đọc hiểu',
      type: 'MCQ',
      instruction:
        'II. READING — TASK 1. Read the passage. Circle the best answer A, B, or C to each of the questions.',
      passageTitle: 'Facebook for Students',
      passageText: FACEBOOK_LEARNING_PASSAGE,
      questionText: '5. What is the passage mainly about?',
      options: [
        "The drawbacks of Facebook in student's learning.",
        "The benefits of Facebook in student's learning.",
        "The development of Facebook in student's learning.",
      ],
      correctAnswer: "The benefits of Facebook in student's learning.",
      explanation:
        'Bài đọc trình bày 2 nhóm lợi ích chính của Facebook đối với học sinh: giải trí giảm căng thẳng + kết nối bạn bè cùng sở thích và kho tài liệu học tập + nhóm chat học tập → Chọn B.',
    },
    {
      id: 'se13_q6',
      unit: 3,
      category: 'Đọc hiểu',
      type: 'MCQ',
      instruction:
        'II. READING — TASK 1. Read the passage. Circle the best answer A, B, or C to each of the questions.',
      passageTitle: 'Facebook for Students',
      passageText: FACEBOOK_LEARNING_PASSAGE,
      questionText: '6. What does the word "it" in line 4 mean?',
      options: ['Facebook', 'Entertainment', 'School life'],
      correctAnswer: 'Facebook',
      explanation:
        'Câu trước nhắc đến việc học sinh dùng Facebook cho nhiều mục đích; câu tiếp theo: "First, it is a relaxing channel..." → "it" thay cho "Facebook" → Chọn A.',
    },
    {
      id: 'se13_q7',
      unit: 3,
      category: 'Đọc hiểu',
      type: 'MCQ',
      instruction:
        'II. READING — TASK 1. Read the passage. Circle the best answer A, B, or C to each of the questions.',
      passageTitle: 'Facebook for Students',
      passageText: FACEBOOK_LEARNING_PASSAGE,
      questionText: '7. According to the passage, where can students find like-minded ones?',
      options: ['Facebook Messenger', 'Facebook comments', 'Facebook pages'],
      correctAnswer: 'Facebook pages',
      explanation:
        'Thông tin đoạn 1: "they can easily connect with those who have the same interests through various Facebook pages" ("those who have the same interests" = like-minded ones) → Chọn C.',
    },
    {
      id: 'se13_q8',
      unit: 3,
      category: 'Đọc hiểu',
      type: 'MCQ',
      instruction:
        'II. READING — TASK 1. Read the passage. Circle the best answer A, B, or C to each of the questions.',
      passageTitle: 'Facebook for Students',
      passageText: FACEBOOK_LEARNING_PASSAGE,
      questionText: '8. Why is Facebook called the biggest knowledge platform?',
      options: [
        'Because students can gain a large number of free learning materials.',
        'Because students can enjoy a large number of English videos.',
        'Because students can talk to a large number of knowledgeable users there.',
      ],
      correctAnswer: 'Because students can gain a large number of free learning materials.',
      explanation:
        'Thông tin đoạn 2: "Facebook, regarded as the biggest knowledge platform, enables learners to get access to an array of free learning materials..." ("an array of" = a large number of) → Chọn A.',
    },
    {
      id: 'se13_q9',
      unit: 3,
      category: 'Đọc hiểu',
      type: 'MCQ',
      instruction:
        'II. READING — TASK 1. Read the passage. Circle the best answer A, B, or C to each of the questions.',
      passageTitle: 'Facebook for Students',
      passageText: FACEBOOK_LEARNING_PASSAGE,
      questionText:
        '9. Which of the following is NOT the main purpose when students form a learning group chat?',
      options: [
        'Preparing for class presentations.',
        'Venting their negative thoughts on their school life.',
        'Discussing hot topics with each other.',
      ],
      correctAnswer: 'Venting their negative thoughts on their school life.',
      explanation:
        'Trong bài đọc, "vent their negative thoughts on their school life" được thực hiện qua đăng trạng thái cá nhân ("via a status") để xả stress, KHÔNG phải mục đích lập nhóm chat học tập → Chọn B.',
    },

    // =========================================================================
    // PART II · TASK 2. OPEN CLOZE — JIGSAW PUZZLES (QUESTIONS 10–14)
    // =========================================================================
    {
      id: 'se13_q10',
      unit: 1,
      category: 'Đọc hiểu',
      type: 'FILL_BLANK',
      instruction: 'TASK 2. Complete the reading passage. Write ONE suitable word in each blank.',
      passageTitle: 'Jigsaw Puzzles for Kids',
      passageText: JIGSAW_PUZZLES_PASSAGE,
      questionText:
        '10. During the early years, (1) ___________ jigsaw puzzles is a popular activity that many parents choose for their children to develop their concentration and creativity.',
      correctAnswer: 'doing',
      acceptableAnswers: ['solving', 'playing'],
      hint: 'Danh động từ (V-ing) đứng đầu làm chủ ngữ đi với cụm "___ jigsaw puzzles".',
      explanation:
        'Cụm động từ Unit 1: "do jigsaw puzzles" (chơi trò ghép hình). Đứng làm chủ ngữ câu chia V-ing → "doing" (hoặc "solving").',
    },
    {
      id: 'se13_q11',
      unit: 1,
      category: 'Đọc hiểu',
      type: 'FILL_BLANK',
      instruction: 'TASK 2. Complete the reading passage. Write ONE suitable word in each blank.',
      passageTitle: 'Jigsaw Puzzles for Kids',
      passageText: JIGSAW_PUZZLES_PASSAGE,
      questionText:
        "11. With various colours, shapes and sizes, this hobby significantly draws kids' attention, which they can spend all day handling the small pieces (2) ___________ boredom.",
      correctAnswer: 'without',
      hint: 'Giới từ mang nghĩa "mà không có" (chơi cả ngày mà không biết chán).',
      explanation:
        'Trẻ em có thể dành cả ngày lắp các mảnh ghép nhỏ MÀ KHÔNG thấy chán → "without boredom" → Điền "without".',
    },
    {
      id: 'se13_q12',
      unit: 1,
      category: 'Đọc hiểu',
      type: 'FILL_BLANK',
      instruction: 'TASK 2. Complete the reading passage. Write ONE suitable word in each blank.',
      passageTitle: 'Jigsaw Puzzles for Kids',
      passageText: JIGSAW_PUZZLES_PASSAGE,
      questionText:
        "12. It's also quite challenging for little kids to use their eyes and hands for finding and (3) ___________ many pieces together to make the given image.",
      correctAnswer: 'putting',
      acceptableAnswers: ['joining', 'piecing'],
      hint: 'Danh động từ song song với "finding" đi với "pieces together" (ghép các mảnh lại với nhau).',
      explanation:
        'Cấu trúc song song sau "for": "finding and putting/joining many pieces together" (tìm và ghép nhiều mảnh lại với nhau) → Điền "putting" (hoặc "joining").',
    },
    {
      id: 'se13_q13',
      unit: 1,
      category: 'Đọc hiểu',
      type: 'FILL_BLANK',
      instruction: 'TASK 2. Complete the reading passage. Write ONE suitable word in each blank.',
      passageTitle: 'Jigsaw Puzzles for Kids',
      passageText: JIGSAW_PUZZLES_PASSAGE,
      questionText:
        '13. They can let kids do simple ones first and then (4) ___________ the levels of difficulty gradually.',
      correctAnswer: 'increase',
      acceptableAnswers: ['raise'],
      hint: 'Động từ nguyên mẫu mang nghĩa "tăng dần" mức độ khó.',
      explanation:
        'Cho trẻ làm những bức tranh dễ trước rồi sau đó TĂNG DẦN mức độ khó → "increase the levels of difficulty" (hoặc "raise") → Điền "increase".',
    },
    {
      id: 'se13_q14',
      unit: 1,
      category: 'Đọc hiểu',
      type: 'FILL_BLANK',
      instruction: 'TASK 2. Complete the reading passage. Write ONE suitable word in each blank.',
      passageTitle: 'Jigsaw Puzzles for Kids',
      passageText: JIGSAW_PUZZLES_PASSAGE,
      questionText:
        "14. That's why parents should be ready to give children support in time and cheer them up (5) ___________ they reach the last jigsaw.",
      correctAnswer: 'until',
      acceptableAnswers: ['till', 'when'],
      hint: 'Liên từ chỉ thời gian mang nghĩa "cho đến khi" trẻ ghép tới mảnh cuối cùng.',
      explanation:
        'Cha mẹ nên sẵn sàng hỗ trợ và cổ vũ trẻ CHO ĐẾN KHI trẻ ghép được mảnh ghép cuối cùng → "until" (hoặc "till" / "when").',
    },

    // =========================================================================
    // PART III · TASK 1. REWRITE ≤ 3 WORDS (QUESTIONS 15–19)
    // =========================================================================
    {
      id: 'se13_q15',
      unit: 1,
      category: 'Viết & Sắp xếp câu',
      type: 'FILL_BLANK',
      instruction:
        'III. WRITING — TASK 1. Complete the second sentence so that it means the same as the first. Use the word in brackets and write NO MORE THAN THREE WORDS.',
      questionText:
        '15. When Trang has free time, she likes hanging out with her friends. (LEISURE)\n=> In ____________________, Trang likes hanging out with her friends.',
      correctAnswer: 'her leisure time',
      hint: 'Cụm 3 từ tương đương "When Trang has free time": In ___ leisure ___ .',
      explanation:
        '"free time" = "leisure time" → "In her leisure time, Trang likes hanging out with her friends."',
    },
    {
      id: 'se13_q16',
      unit: 1,
      category: 'Viết & Sắp xếp câu',
      type: 'FILL_BLANK',
      instruction:
        'III. WRITING — TASK 1. Complete the second sentence so that it means the same as the first. Use the word in brackets and write NO MORE THAN THREE WORDS.',
      questionText:
        '16. When Minh has free time, he likes surfing the net more than going shopping. (TO)\n=> When Minh has free time, he prefers surfing the net ____________________.',
      correctAnswer: 'to going shopping',
      hint: 'Cấu trúc Unit 1: prefer V-ing TO V-ing (thích làm gì hơn làm gì).',
      explanation:
        'Cấu trúc so sánh sở thích: "prefer + V-ing + to + V-ing" → "to going shopping".',
    },
    {
      id: 'se13_q17',
      unit: 2,
      category: 'Viết & Sắp xếp câu',
      type: 'FILL_BLANK',
      instruction:
        'III. WRITING — TASK 1. Complete the second sentence so that it means the same as the first. Use the word in brackets and write NO MORE THAN THREE WORDS.',
      questionText:
        '17. Nick spent an hour loading the fruit onto the truck. (IT)\n=> ____________________ an hour to load the fruit onto the truck.',
      correctAnswer: 'It took Nick',
      hint: 'Cấu trúc chuyển đổi thời gian: S + spent + time + V-ing = It took + sb + time + to V.',
      explanation:
        'Cấu trúc tương đương thì Quá khứ đơn: "Nick spent an hour + V-ing" = "It took Nick an hour + to V" → "It took Nick".',
    },
    {
      id: 'se13_q18',
      unit: 2,
      category: 'Viết & Sắp xếp câu',
      type: 'FILL_BLANK',
      instruction:
        'III. WRITING — TASK 1. Complete the second sentence so that it means the same as the first. Use the word in brackets and write NO MORE THAN THREE WORDS.',
      questionText:
        '18. During the rice harvest, they often need a combine harvester. (USING)\n=> They often harvest ____________________ a combine harvester.',
      correctAnswer: 'rice using',
      acceptableAnswers: ['the rice using'],
      hint: 'Động từ "harvest" + tân ngữ "rice" + từ gợi ý "using".',
      explanation:
        'Họ thường gặt lúa bằng cách sử dụng máy gặt đập liên hợp → "harvest rice using a combine harvester" → Điền "rice using".',
    },
    {
      id: 'se13_q19',
      unit: 3,
      category: 'Viết & Sắp xếp câu',
      type: 'FILL_BLANK',
      instruction:
        'III. WRITING — TASK 1. Complete the second sentence so that it means the same as the first. Use the word in brackets and write NO MORE THAN THREE WORDS.',
      questionText:
        '19. Ann is very tired; however, she helps her mother with the housework. (BUT)\n=> Ann is very tired, ____________________ her mother with the housework.',
      correctAnswer: 'but she helps',
      hint: 'Thay "; however," bằng ", but" và giữ nguyên chủ ngữ + động từ "she helps" (3 từ).',
      explanation:
        'Chuyển từ trạng từ liên kết "; however," sang liên từ đẳng lập ", but": "Ann is very tired, but she helps her mother with the housework." → Điền "but she helps".',
    },

    // =========================================================================
    // PART III · TASK 2. PARAGRAPH WRITING SKILLS (QUESTION 20)
    // =========================================================================
    {
      id: 'se13_q20',
      unit: 3,
      category: 'Viết & Sắp xếp câu',
      type: 'MCQ',
      instruction:
        'TASK 2. Đề tự luận gốc: Write a paragraph (80–100 words) about what you like about social media (Cues: Types you use · Favourite one · Why you like it · Benefits). Chọn dàn ý đầy đủ cả 4 yêu cầu:',
      questionText:
        '20. Which plan covers ALL FOUR required cues for the paragraph about what you like about social media?',
      options: [
        'List apps you use (Facebook, YouTube, Zalo), name your favourite (YouTube), give reasons (easy to use, rich content), and explain benefits (learning English, relaxing, sharing ideas).',
        'Talk only about the history of smartphones and their prices in Viet Nam.',
        'Explain why teenagers should delete all social media accounts immediately.',
        'Describe your last summer holiday in the countryside with your grandparents.',
      ],
      correctAnswer:
        'List apps you use (Facebook, YouTube, Zalo), name your favourite (YouTube), give reasons (easy to use, rich content), and explain benefits (learning English, relaxing, sharing ideas).',
      explanation:
        'Đoạn văn mẫu chuẩn (92 từ) đủ 4 ý gợi ý: "Nowadays, I often use several social media platforms such as Facebook, Zalo, and YouTube in my free time. Among them, YouTube is the one I like the most. I love it because its interface is user-friendly and it offers a huge variety of interesting videos for teenagers. Using YouTube brings me many great benefits. First, I can watch free English lessons and science clips to support my schoolwork. Second, it helps me relax with music and funny videos after a stressful day at school." → Chọn A.',
    },

    // =========================================================================
    // PART IV · TASK 1. PRONUNCIATION (QUESTIONS 21–24)
    // =========================================================================
    {
      id: 'se13_q21',
      unit: 2,
      category: 'Phát âm & Trọng âm',
      type: 'MCQ',
      instruction:
        'IV. LANGUAGE FOCUS — TASK 1. Choose the word with a different way of pronunciation in the underlined part.',
      questionText: '21. Choose the word with a different underlined sound:',
      options: ['[u]u[/u]nload', 'cr[u]u[/u]el', 'p[u]u[/u]zzle', 'm[u]u[/u]scle'],
      correctAnswer: 'cr[u]u[/u]el',
      explanation:
        'B. cruel /ˈkruːəl/ có "u" phát âm là /uː/; các từ A. unload /ˌʌnˈləʊd/, C. puzzle /ˈpʌzl/, D. muscle /ˈmʌsl/ đều phát âm là /ʌ/ → Chọn B.',
    },
    {
      id: 'se13_q22',
      unit: 1,
      category: 'Phát âm & Trọng âm',
      type: 'MCQ',
      instruction:
        'IV. LANGUAGE FOCUS — TASK 1. Choose the word with a different way of pronunciation in the underlined part.',
      questionText: '22. Choose the word with a different underlined sound:',
      options: ['d[u]e[/u]test', 'r[u]e[/u]sort', 'pr[u]e[/u]fer', 'm[u]e[/u]ssage'],
      correctAnswer: 'm[u]e[/u]ssage',
      explanation:
        'D. message /ˈmesɪdʒ/ có chữ "e" đầu tiên phát âm là /e/; các từ A. detest /dɪˈtest/, B. resort /rɪˈzɔːt/, C. prefer /prɪˈfɜːr/ đều phát âm là /ɪ/ → Chọn D.',
    },
    {
      id: 'se13_q23',
      unit: 1,
      category: 'Phát âm & Trọng âm',
      type: 'MCQ',
      instruction:
        'IV. LANGUAGE FOCUS — TASK 1. Choose the word with a different way of pronunciation in the underlined part.',
      questionText: '23. Choose the word with a different underlined sound:',
      options: ['origam[u]i[/u]', 'special[u]i[/u]ty', 'abil[u]i[/u]ty', 'celebr[u]i[/u]ty'],
      correctAnswer: 'origam[u]i[/u]',
      explanation:
        'A. origami /ˌɒrɪˈɡɑːmi/ có chữ "i" cuối phát âm là /i/; các từ B. speciality /ˌspeʃiˈæləti/, C. ability /əˈbɪləti/, D. celebrity /səˈlebrəti/ có chữ "i" không nhấn trọng âm trước "-ty" phát âm là /ə/ (hoặc /ɪ/) → Chọn A.',
    },
    {
      id: 'se13_q24',
      unit: 3,
      category: 'Phát âm & Trọng âm',
      type: 'MCQ',
      instruction:
        'IV. LANGUAGE FOCUS — TASK 1. Choose the word with a different way of pronunciation in the underlined part.',
      questionText: '24. Choose the word with a different underlined sound:',
      options: ['j[u]oi[/u]n', 'n[u]oi[/u]sy', 'p[u]oi[/u]nt', 'tort[u]oi[/u]se'],
      correctAnswer: 'tort[u]oi[/u]se',
      explanation:
        'Cặp âm Unit 3 (/ʊə/ và /ɔɪ/): D. tortoise /ˈtɔːtəs/ có "oi" phát âm là /ə/; các từ A. join /dʒɔɪn/, B. noisy /ˈnɔɪzi/, C. point /pɔɪnt/ đều phát âm là /ɔɪ/ → Chọn D.',
    },

    // =========================================================================
    // PART IV · TASK 2. CORRECT FORM OF WORDS (QUESTIONS 25–29)
    // =========================================================================
    {
      id: 'se13_q25',
      unit: 1,
      category: 'Ngữ pháp',
      type: 'FILL_BLANK',
      instruction: 'TASK 2. Fill each blank with the correct form of the word in brackets.',
      questionText: '25. Most students detest _______ (have) homework during the weekends.',
      correctAnswer: 'having',
      hint: 'Sau động từ "detest" (rất ghét) luôn dùng V-ing.',
      explanation:
        'Cấu trúc Unit 1: "detest + V-ing" (cực kỳ ghét làm gì) → "having".',
    },
    {
      id: 'se13_q26',
      unit: 1,
      category: 'Ngữ pháp',
      type: 'FILL_BLANK',
      instruction: 'TASK 2. Fill each blank with the correct form of the word in brackets.',
      questionText: '26. Alice is fond of _________ (create) small animals with paper.',
      correctAnswer: 'creating',
      hint: 'Sau giới từ "of" trong "be fond of" dùng V-ing.',
      explanation:
        'Cấu trúc Unit 1: "be fond of + V-ing" → "creating".',
    },
    {
      id: 'se13_q27',
      unit: 2,
      category: 'Ngữ pháp',
      type: 'FILL_BLANK',
      instruction: 'TASK 2. Fill each blank with the correct form of the word in brackets.',
      questionText:
        '27. After a course with a native teacher, Nam can speak English _______ (well) than before.',
      correctAnswer: 'better',
      hint: 'So sánh hơn bất quy tắc của trạng từ "well".',
      explanation:
        'Có "than before" → dạng so sánh hơn bất quy tắc của trạng từ "well" là "better" (nói tiếng Anh tốt hơn trước).',
    },
    {
      id: 'se13_q28',
      unit: 2,
      category: 'Ngữ pháp',
      type: 'FILL_BLANK',
      instruction: 'TASK 2. Fill each blank with the correct form of the word in brackets.',
      questionText:
        '28. Chi is intelligent, but she needs to study _______ (hard) than her first semester to pass the examination.',
      correctAnswer: 'harder',
      hint: 'Trạng từ ngắn "hard" chia so sánh hơn trước "than".',
      explanation:
        '"hard" là trạng từ ngắn → so sánh hơn thêm "-er": "harder" (chăm chỉ hơn).',
    },
    {
      id: 'se13_q29',
      unit: 3,
      category: 'Ngữ pháp',
      type: 'FILL_BLANK',
      instruction: 'TASK 2. Fill each blank with the correct form of the word in brackets.',
      questionText:
        '29. These students are learning how ________ (deal) with pressure before the final test.',
      correctAnswer: 'to deal',
      hint: 'Cấu trúc: learn how + to V (học cách làm gì).',
      explanation:
        'Cấu trúc: "learn + how + to V" (học cách đối phó với áp lực) → "to deal".',
    },

    // =========================================================================
    // PART IV · TASK 3. VOCABULARY MCQ (QUESTIONS 30–34)
    // =========================================================================
    {
      id: 'se13_q30',
      unit: 1,
      category: 'Từ vựng & Giao tiếp',
      type: 'MCQ',
      instruction: 'TASK 3. Choose the best option to complete each sentence. Circle A, B, C, or D.',
      questionText: '30. We often play football ___________ during summer time.',
      options: ['one another', 'together', 'each other', 'themselves'],
      correctAnswer: 'together',
      explanation:
        'Trạng từ "together" (cùng nhau) bổ nghĩa cho động từ "play football" (chúng tôi thường đá bóng cùng nhau vào mùa hè) → Chọn B.',
    },
    {
      id: 'se13_q31',
      unit: 1,
      category: 'Từ vựng & Giao tiếp',
      type: 'MCQ',
      instruction: 'TASK 3. Choose the best option to complete each sentence. Circle A, B, C, or D.',
      questionText: '31. As a mental exercise, origami can help increase ___________.',
      options: ['health', 'stress', 'creativity', 'balance'],
      correctAnswer: 'creativity',
      explanation:
        'Từ vựng Unit 1: là một bài tập trí óc ("mental exercise"), nghệ thuật gấp giấy origami giúp tăng cường sự sáng tạo → "creativity" → Chọn C.',
    },
    {
      id: 'se13_q32',
      unit: 2,
      category: 'Từ vựng & Giao tiếp',
      type: 'MCQ',
      instruction: 'TASK 3. Choose the best option to complete each sentence. Circle A, B, C, or D.',
      questionText: '32. They are harvesting rice in the ___________.',
      options: ['crop', 'orchard', 'garden', 'paddy field'],
      correctAnswer: 'paddy field',
      explanation:
        'Từ vựng Unit 2: thu hoạch lúa trên cánh đồng lúa → "paddy field" (orchard là vườn cây ăn quả) → Chọn D.',
    },
    {
      id: 'se13_q33',
      unit: 2,
      category: 'Từ vựng & Giao tiếp',
      type: 'MCQ',
      instruction: 'TASK 3. Choose the best option to complete each sentence. Circle A, B, C, or D.',
      questionText:
        "33. Tom's father is very ___________ so he can control the combine harvester very well.",
      options: ['well-trained', 'surrounded', 'relaxed', 'interested'],
      correctAnswer: 'well-trained',
      explanation:
        'Từ vựng Unit 2: bố của Tom được đào tạo bài bản / rất thành thạo ("well-trained") nên có thể điều khiển máy gặt đập liên hợp rất giỏi → Chọn A.',
    },
    {
      id: 'se13_q34',
      unit: 3,
      category: 'Từ vựng & Giao tiếp',
      type: 'MCQ',
      instruction: 'TASK 3. Choose the best option to complete each sentence. Circle A, B, C, or D.',
      questionText:
        '34. Alice likes playing chess because she thinks it can help her ___________ better.',
      options: ['connect', 'show off', 'concentrate', 'keep fit'],
      correctAnswer: 'concentrate',
      explanation:
        'Chơi cờ vua giúp cô ấy tập trung tốt hơn → "concentrate" (tập trung). (show off: khoe khoang, keep fit: giữ dáng) → Chọn C.',
    },
  ],
};
