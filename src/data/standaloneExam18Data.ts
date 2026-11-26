import { ExamPaper } from '../types';
import { ExamSectionRange } from './standaloneExam1Data';

export const STANDALONE_EXAM_18_PDF_HREF =
  '/assets/aistudio/B__5____thi_cu_i_k__1_Ti_ng_Anh_8_Global_Success_c____p__n_____2__-_Tr_c_nghi_m___2048.vn_222ee031.pdf';

const JOHN_EMMA_HOLIDAY_AUDIO = `John: Hi, Emma. What is your plan for the New Year?
Emma: Hi, John. I usually have a family reunion, but this year I'm going to break with tradition and spend the first two weeks of the New Year in Japan.
John: How interesting! Last summer, I had a one-month-long holiday there.
Emma: Oh, really? How was the trip? Did it meet your expectations, John?
John: Yes, my family and I had a great time. We stayed at a coastal resort with beautiful scenery. Where are you going to stay?
Emma: At a farm with a local family. I'm not keen on doing traditional tourist activities. I want to try more outdoor activities and learn more about the Japanese countryside's lifestyles.
John: What do you have in mind?
Emma: I want to harvest rice and make mochi, the traditional rice cake of the Japanese New Year.
John: That sounds great. When I was on my holiday, what I favoured greatly was eating local specialities.`;

const HOLIDAY_TABLE_TEXT = `So sánh kì nghỉ của John và Emma tại Nhật Bản:
• Time: John — Last summer | Emma — This (1) ___________
• Duration: John — 1 month | Emma — (2) ________ week(s)
• Accommodation: John — A (3) _________________ | Emma — A (4) _________________
• Interest: John — Eating local specialities | Emma — (5) ___________ activities`;

const CINDERELLA_PASSAGE = `Once upon a time there was a young girl called Cinderella. Cinderella was living happily with her family when her mother died. Her father married an evil widow with two daughters. Cinderella's stepmother and two stepsisters mistreated her. She had to wear old clothes and work hard while the sisters wore fancy clothes and had fun.

A good witch helped Cinderella. She turned Cinderella's old dress into a beautiful gown. Cinderella went to a party and a handsome prince politely invited her to dance with him. He fell in love with her and wanted to find out who she was. Cinderella left the party in a hurry and didn't tell the prince her name, but she left a glass slipper, and the prince used that to find her. They got married and lived happily ever after.`;

const TET_WORD_BOX_PASSAGE = `Từ cho sẵn trong khung: [ worship | celebrate | However | preparation | traditional ]

Tet is the biggest festival in Viet Nam. It takes place in the first lunar month of the year; it's a time for family reunion. To (1) _____________ Tet, Vietnamese people make many tasty (2) ______________ foods. The most important food includes Chung cakes, sausages, boiled chicken, spring rolls, and sticky rice. Chung cake is made of sticky rice, pork, green beans and other spices, wrapped in the green leaves; therefore, this cake needs a lot of (3) _____________. This cake can be kept for a long time, even though the weather is often humid during Tet.

Other significant food that can't be missed to (4) ______________ the ancestors are sausages, spring rolls and sticky rice. Because sausages are difficult to make, people often buy them from famous suppliers. (5) _____________, sticky rice and spring rolls are easier to prepare and must be served immediately after they are cooked, so they are often made at home.`;

const CITY_ADVANTAGES_EMAIL_SAMPLE = `Đề bài gốc (Câu 19): Write an email (80–100 words) to your friend about the advantages of living in a city.

Bài viết mẫu tham khảo (~95 từ):
Dear Anna,
Thanks for your email! You asked me what I like about living in the city, so I'm writing to share some of its great advantages. First, city life is very convenient because there are plenty of good schools, modern hospitals, and large shopping centres nearby. Second, public transport like buses and the metro makes travelling around quick and easy. Finally, the city offers many exciting entertainment places such as cinemas, parks, and museums where I can relax with my friends at weekends. I really enjoy living here!
Best wishes,
Minh`;

export const STANDALONE_EXAM_18_SECTIONS: ExamSectionRange[] = [
  { id: 'e18_s1', label: 'Phần I', title: 'Nghe hiểu điền bảng · John & Emma (Câu 1–5)', startIdx: 0, endIdx: 4 },
  { id: 'e18_s2', label: 'Phần II', title: 'Đọc hiểu trả lời câu hỏi · Cinderella (Câu 6–9)', startIdx: 5, endIdx: 8 },
  { id: 'e18_s3', label: 'Phần III', title: 'Đọc điền từ trong khung · Tết Việt Nam (Câu 10–14)', startIdx: 9, endIdx: 13 },
  { id: 'e18_s4', label: 'Phần IV', title: 'Viết lại câu đồng nghĩa (Câu 15–18)', startIdx: 14, endIdx: 17 },
  { id: 'e18_s5', label: 'Phần V', title: 'Viết email mẫu · Ưu điểm sống ở thành phố (Câu 19)', startIdx: 18, endIdx: 18 },
  { id: 'e18_s6', label: 'Phần VI', title: 'Ngữ âm · Phát âm khác (Câu 20–24)', startIdx: 19, endIdx: 23 },
  { id: 'e18_s7', label: 'Phần VII', title: 'Trắc nghiệm Từ vựng & Ngữ pháp (Câu 25–30)', startIdx: 24, endIdx: 29 },
  { id: 'e18_s8', label: 'Phần VIII', title: 'Chia động từ trong ngoặc (Câu 31–34)', startIdx: 30, endIdx: 33 },
];

export const STANDALONE_EXAM_18: ExamPaper = {
  id: 'standalone_exam_bo5_de2',
  code: 'Bộ 5 đề GS · Đề 2',
  title: 'Bộ 5 đề thi Cuối kì 1 Tiếng Anh 8 Global Success — Đề 2',
  sourceLabel: 'Nguồn: 2048.vn · Bản thi tương tác tạo mới độc lập (34 câu · 5 trang PDF · Có audio Nghe hiểu)',
  year: 'Global Success',
  durationMinutes: 60,
  difficulty: 'Chuẩn đề thi',
  description:
    'Trọn vẹn 34 câu hỏi thuộc Bộ 5 đề thi Cuối kì 1 Tiếng Anh 8 Global Success (Đề 2): Nghe hiểu điền bảng John & Emma có phát âm thanh, Đọc hiểu Cinderella, Điền từ trong khung về Tết, Viết lại câu, Email mẫu về lợi ích sống ở thành phố, Ngữ âm, Trắc nghiệm và Chia động từ.',
  questions: [
    // =========================================================================
    // PART I. LISTENING TABLE COMPLETION — JOHN & EMMA (Q1–5)
    // =========================================================================
    {
      id: 'se18_q1',
      unit: 5,
      category: 'Nghe hiểu',
      type: 'FILL_BLANK',
      instruction: 'Listen to two students talking about their holidays and complete the table. Write NO MORE THAN TWO WORDS AND/OR A NUMBER.',
      passageTitle: "John's holiday & Emma's holiday",
      passageText: HOLIDAY_TABLE_TEXT,
      audioScript: JOHN_EMMA_HOLIDAY_AUDIO,
      questionText: "Câu 1. Emma's holiday — Time: This (1) ___________",
      correctAnswer: 'New Year',
      acceptableAnswers: ['new year', "New Year's", 'New Year holiday'],
      hint: 'Nghe câu hỏi mở đầu của John: "What is your plan for the...?"',
      explanation: 'Trong bài nghe, Emma nói dự định dành 2 tuần đầu của năm mới ("New Year") tại Nhật Bản -> Đáp án: New Year.',
    },
    {
      id: 'se18_q2',
      unit: 5,
      category: 'Nghe hiểu',
      type: 'FILL_BLANK',
      instruction: 'Listen and write NO MORE THAN TWO WORDS AND/OR A NUMBER.',
      passageTitle: "John's holiday & Emma's holiday",
      passageText: HOLIDAY_TABLE_TEXT,
      audioScript: JOHN_EMMA_HOLIDAY_AUDIO,
      questionText: "Câu 2. Emma's holiday — Duration: (2) ________ week(s)",
      correctAnswer: '2',
      acceptableAnswers: ['two', 'Two'],
      hint: 'Nghe khoảng thời gian Emma sẽ ở Nhật Bản.',
      explanation: 'Emma nói: "...spend the first two weeks of the New Year in Japan" -> Đáp án: 2 (hoặc two).',
    },
    {
      id: 'se18_q3',
      unit: 2,
      category: 'Nghe hiểu',
      type: 'FILL_BLANK',
      instruction: 'Listen and write NO MORE THAN TWO WORDS AND/OR A NUMBER.',
      passageTitle: "John's holiday & Emma's holiday",
      passageText: HOLIDAY_TABLE_TEXT,
      audioScript: JOHN_EMMA_HOLIDAY_AUDIO,
      questionText: "Câu 3. John's holiday — Accommodation: A (3) _________________",
      correctAnswer: 'coastal resort',
      acceptableAnswers: ['Coastal resort', 'resort'],
      hint: 'Nghe nơi John và gia đình đã lưu trú (2 từ).',
      explanation: 'John nói: "We stayed at a coastal resort with beautiful scenery." -> Đáp án: coastal resort.',
    },
    {
      id: 'se18_q4',
      unit: 2,
      category: 'Nghe hiểu',
      type: 'FILL_BLANK',
      instruction: 'Listen and write NO MORE THAN TWO WORDS AND/OR A NUMBER.',
      passageTitle: "John's holiday & Emma's holiday",
      passageText: HOLIDAY_TABLE_TEXT,
      audioScript: JOHN_EMMA_HOLIDAY_AUDIO,
      questionText: "Câu 4. Emma's holiday — Accommodation: A (4) _________________",
      correctAnswer: 'farm',
      acceptableAnswers: ['Farm'],
      hint: 'Nghe nơi Emma sẽ ở cùng một gia đình bản địa.',
      explanation: 'Emma trả lời: "At a farm with a local family." -> Đáp án: farm.',
    },
    {
      id: 'se18_q5',
      unit: 1,
      category: 'Nghe hiểu',
      type: 'FILL_BLANK',
      instruction: 'Listen and write NO MORE THAN TWO WORDS AND/OR A NUMBER.',
      passageTitle: "John's holiday & Emma's holiday",
      passageText: HOLIDAY_TABLE_TEXT,
      audioScript: JOHN_EMMA_HOLIDAY_AUDIO,
      questionText: "Câu 5. Emma's holiday — Interest: (5) ___________ activities",
      correctAnswer: 'outdoor',
      acceptableAnswers: ['Outdoor'],
      hint: 'Nghe loại hoạt động Emma muốn trải nghiệm ở vùng quê Nhật Bản.',
      explanation: 'Emma nói: "I want to try more outdoor activities..." -> Đáp án: outdoor.',
    },

    // =========================================================================
    // PART II. READING COMPREHENSION — CINDERELLA (Q6–9)
    // =========================================================================
    {
      id: 'se18_q6',
      unit: 5,
      category: 'Đọc hiểu',
      type: 'FILL_BLANK',
      instruction: 'Read the following passage and answer the questions.',
      passageTitle: 'Cinderella',
      passageText: CINDERELLA_PASSAGE,
      questionText: "Câu 6. What did Cinderella's father do when his wife died?",
      correctAnswer: 'He married an evil widow with two daughters.',
      acceptableAnswers: [
        'He married an evil widow with two daughters',
        'Her father married an evil widow with two daughters.',
        'Her father married an evil widow with two daughters',
      ],
      hint: 'Xem câu thứ 3 trong đoạn 1.',
      explanation: 'Theo bài đọc: "Her father married an evil widow with two daughters."',
    },
    {
      id: 'se18_q7',
      unit: 5,
      category: 'Đọc hiểu',
      type: 'FILL_BLANK',
      instruction: 'Read the following passage and answer the questions.',
      passageTitle: 'Cinderella',
      passageText: CINDERELLA_PASSAGE,
      questionText: "Câu 7. How did Cinderella's stepmother and two stepsisters treat her?",
      correctAnswer: 'They mistreated her.',
      acceptableAnswers: [
        'They mistreated her',
        "Cinderella's stepmother and two stepsisters mistreated her.",
        "Cinderella's stepmother and two stepsisters mistreated her",
      ],
      hint: 'Xem câu thứ 4 trong đoạn 1.',
      explanation: 'Theo bài đọc: "Cinderella\'s stepmother and two stepsisters mistreated her." (Họ ngược đãi cô).',
    },
    {
      id: 'se18_q8',
      unit: 5,
      category: 'Đọc hiểu',
      type: 'FILL_BLANK',
      instruction: 'Read the following passage and answer the questions.',
      passageTitle: 'Cinderella',
      passageText: CINDERELLA_PASSAGE,
      questionText: 'Câu 8. Did a good witch help Cinderella?',
      correctAnswer: 'Yes, she did.',
      acceptableAnswers: ['Yes, she did', 'Yes.', 'Yes'],
      hint: 'Câu hỏi Yes/No ở quá khứ đơn (Did a good witch...?).',
      explanation: 'Theo đoạn 2: "A good witch helped Cinderella." -> Trả lời ngắn chuẩn: Yes, she did.',
    },
    {
      id: 'se18_q9',
      unit: 5,
      category: 'Đọc hiểu',
      type: 'FILL_BLANK',
      instruction: 'Read the following passage and answer the questions.',
      passageTitle: 'Cinderella',
      passageText: CINDERELLA_PASSAGE,
      questionText: 'Câu 9. What happened in the end?',
      correctAnswer: 'They got married and lived happily ever after.',
      acceptableAnswers: [
        'They got married and lived happily ever after',
        'Cinderella and the prince got married and lived happily ever after.',
      ],
      hint: 'Xem câu cuối cùng của đoạn văn.',
      explanation: 'Theo câu cuối: "They got married and lived happily ever after."',
    },

    // =========================================================================
    // PART III. WORD BOX CLOZE — TET FESTIVAL (Q10–14)
    // =========================================================================
    {
      id: 'se18_q10',
      unit: 5,
      category: 'Đọc hiểu',
      type: 'FILL_BLANK',
      instruction: 'Fill in each numbered blank with one suitable word from the box: [ worship | celebrate | However | preparation | traditional ].',
      passageTitle: 'Tet Festival in Viet Nam',
      passageText: TET_WORD_BOX_PASSAGE,
      questionText: 'Câu 10. To (1) _____________ Tet, Vietnamese people make many tasty...',
      correctAnswer: 'celebrate',
      hint: 'Sau "To" cần động từ nguyên mẫu mang nghĩa "ăn mừng/tổ chức lễ Tết".',
      explanation: '"To celebrate Tet" = Để đón/ăn mừng Tết Nguyên đán.',
    },
    {
      id: 'se18_q11',
      unit: 5,
      category: 'Đọc hiểu',
      type: 'FILL_BLANK',
      instruction: 'Fill in each numbered blank with one suitable word from the box.',
      passageTitle: 'Tet Festival in Viet Nam',
      passageText: TET_WORD_BOX_PASSAGE,
      questionText: 'Câu 11. Vietnamese people make many tasty (2) ______________ foods.',
      correctAnswer: 'traditional',
      hint: 'Trước danh từ "foods" cần một tính từ (món ăn truyền thống).',
      explanation: '"traditional foods" = các món ăn truyền thống.',
    },
    {
      id: 'se18_q12',
      unit: 5,
      category: 'Đọc hiểu',
      type: 'FILL_BLANK',
      instruction: 'Fill in each numbered blank with one suitable word from the box.',
      passageTitle: 'Tet Festival in Viet Nam',
      passageText: TET_WORD_BOX_PASSAGE,
      questionText: 'Câu 12. ... therefore, this cake needs a lot of (3) _____________.',
      correctAnswer: 'preparation',
      hint: 'Sau "a lot of" cần một danh từ (sự chuẩn bị).',
      explanation: '"needs a lot of preparation" = cần nhiều công đoạn chuẩn bị.',
    },
    {
      id: 'se18_q13',
      unit: 5,
      category: 'Đọc hiểu',
      type: 'FILL_BLANK',
      instruction: 'Fill in each numbered blank with one suitable word from the box.',
      passageTitle: 'Tet Festival in Viet Nam',
      passageText: TET_WORD_BOX_PASSAGE,
      questionText: "Câu 13. Other significant food that can't be missed to (4) ______________ the ancestors are sausages, spring rolls and sticky rice.",
      correctAnswer: 'worship',
      hint: 'Động từ đi với "the ancestors" (thờ cúng tổ tiên).',
      explanation: 'Cụm từ cố định "worship the ancestors" = thờ cúng tổ tiên.',
    },
    {
      id: 'se18_q14',
      unit: 5,
      category: 'Đọc hiểu',
      type: 'FILL_BLANK',
      instruction: 'Fill in each numbered blank with one suitable word from the box.',
      passageTitle: 'Tet Festival in Viet Nam',
      passageText: TET_WORD_BOX_PASSAGE,
      questionText: 'Câu 14. Because sausages are difficult to make, people often buy them from famous suppliers. (5) _____________, sticky rice and spring rolls are easier to prepare...',
      correctAnswer: 'However',
      acceptableAnswers: ['however'],
      hint: 'Trạng từ liên kết đứng đầu câu, sau có dấu phẩy, biểu thị sự tương phản.',
      explanation: '"However," (Tuy nhiên) nối ý tương phản giữa giò chả (khó làm) với xôi và nem rán (dễ làm hơn).',
    },

    // =========================================================================
    // PART IV. SENTENCE TRANSFORMATION (Q15–18)
    // =========================================================================
    {
      id: 'se18_q15',
      unit: 1,
      category: 'Viết & Sắp xếp câu',
      type: 'FILL_BLANK',
      instruction: 'Complete each sentence so it means the same as the sentence above.',
      questionText: 'Câu 15. Minh really loves to hang out with friends.\n→ Minh really enjoys ...',
      correctAnswer: 'Minh really enjoys hanging out with friends.',
      acceptableAnswers: [
        'Minh really enjoys hanging out with friends',
        'hanging out with friends.',
        'hanging out with friends',
      ],
      hint: 'Sau "enjoy" dùng V-ing.',
      explanation: 'love to V = enjoy + V-ing -> Minh really enjoys hanging out with friends.',
    },
    {
      id: 'se18_q16',
      unit: 1,
      category: 'Viết & Sắp xếp câu',
      type: 'FILL_BLANK',
      instruction: 'Complete each sentence so it means the same as the sentence above.',
      questionText: 'Câu 16. Playing beach games is very interesting.\n→ It is ...',
      correctAnswer: 'It is very interesting to play beach games.',
      acceptableAnswers: [
        'It is very interesting to play beach games',
        'very interesting to play beach games.',
        'very interesting to play beach games',
      ],
      hint: 'Cấu trúc chủ ngữ giả: It is + adj + to V.',
      explanation: 'V-ing + is + adj = It is + adj + to V -> It is very interesting to play beach games.',
    },
    {
      id: 'se18_q17',
      unit: 1,
      category: 'Viết & Sắp xếp câu',
      type: 'FILL_BLANK',
      instruction: 'Complete each sentence so it means the same as the sentence above.',
      questionText: 'Câu 17. He uses all his free time to look after his garden.\n→ He spends ...',
      correctAnswer: 'He spends all his free time looking after his garden.',
      acceptableAnswers: [
        'He spends all his free time looking after his garden',
        'all his free time looking after his garden.',
        'all his free time looking after his garden',
      ],
      hint: 'Cấu trúc: spend + thời gian + V-ing.',
      explanation: 'use time to V = spend time + V-ing -> He spends all his free time looking after his garden.',
    },
    {
      id: 'se18_q18',
      unit: 2,
      category: 'Viết & Sắp xếp câu',
      type: 'FILL_BLANK',
      instruction: 'Complete each sentence so it means the same as the sentence above.',
      questionText: 'Câu 18. The red car is more expensive than the black one.\n→ The black car ...',
      correctAnswer: 'The black car is cheaper than the red one.',
      acceptableAnswers: [
        'The black car is cheaper than the red one',
        'is cheaper than the red one.',
        'is cheaper than the red one',
        'The black car is not as expensive as the red one.',
        'is not as expensive as the red one.',
        'The black car is less expensive than the red one.',
        'is less expensive than the red one.',
      ],
      hint: 'Chuyển sang so sánh hơn với "cheaper" hoặc so sánh không bằng "not as expensive as".',
      explanation: 'Chiếc xe đỏ đắt hơn chiếc xe đen = Chiếc xe đen rẻ hơn (hoặc không đắt bằng) chiếc xe đỏ.',
    },

    // =========================================================================
    // PART V. WRITING EMAIL — CITY LIVING ADVANTAGES (Q19)
    // =========================================================================
    {
      id: 'se18_q19',
      unit: 2,
      category: 'Viết & Sắp xếp câu',
      type: 'MCQ',
      instruction: 'Đọc đề bài viết email Câu 19 và bài mẫu tham khảo, sau đó chọn phương án nêu đúng các ý trọng tâm của bài viết.',
      passageTitle: 'Đề viết Email & Bài mẫu (Câu 19)',
      passageText: CITY_ADVANTAGES_EMAIL_SAMPLE,
      questionText: 'Câu 19. Khi viết email (80–100 từ) gửi bạn về các ưu điểm khi sống ở thành phố, nhóm ý nào sau đây phù hợp và đúng bố cục email nhất?',
      options: [
        'Lời chào (Dear ...), nêu các tiện ích giáo dục – y tế – mua sắm, giao thông công cộng thuận tiện, nhiều khu vui chơi giải trí, và lời kết thư (Best wishes, ...).',
        'Chỉ kể về tình trạng kẹt xe, ô nhiễm khói bụi và chi phí sinh hoạt đắt đỏ ở thành phố.',
        'Không cần lời chào hay chữ ký cuối thư, chỉ liệt kê tên các bộ phim yêu thích.',
        'Chỉ so sánh vụ mùa lúa ở nông thôn và cách chăn trâu.',
      ],
      correctAnswer:
        'Lời chào (Dear ...), nêu các tiện ích giáo dục – y tế – mua sắm, giao thông công cộng thuận tiện, nhiều khu vui chơi giải trí, và lời kết thư (Best wishes, ...).',
      explanation:
        'Một email chuẩn cần có lời chào (Dear ...), mở đầu nêu lý do viết thư, thân bài triển khai 2–3 ưu điểm rõ ràng của cuộc sống thành thị (tiện ích, giao thông, giải trí) bằng từ nối First/Second/Finally, và lời kết thư thân mật.',
    },

    // =========================================================================
    // PART VI. PRONUNCIATION (Q20–24)
    // =========================================================================
    {
      id: 'se18_q20',
      unit: 1,
      category: 'Phát âm & Trọng âm',
      type: 'MCQ',
      instruction: 'Choose the word with a different way of pronunciation in the underlined part.',
      questionText: 'Câu 20. Chọn từ có chữ cái (a) phát âm khác với các từ còn lại:',
      options: ['strange', 'space', 'skateboard', 'stamp'],
      correctAnswer: 'stamp',
      explanation: '"stamp" (/stæmp/) phát âm là /æ/, còn "strange", "space", "skateboard" đều phát âm là /eɪ/.',
    },
    {
      id: 'se18_q21',
      unit: 4,
      category: 'Phát âm & Trọng âm',
      type: 'MCQ',
      instruction: 'Choose the word with a different way of pronunciation in the underlined part.',
      questionText: 'Câu 21. Chọn từ có phần vần (or) phát âm khác với các từ còn lại:',
      options: ['formal', 'visitor', 'transport', 'shore'],
      correctAnswer: 'visitor',
      explanation: '"visitor" (/ˈvɪzɪtə(r)/) có âm cuối "-or" phát âm là /ə/, trong khi "formal", "transport", "shore" phát âm là /ɔː/.',
    },
    {
      id: 'se18_q22',
      unit: 4,
      category: 'Phát âm & Trọng âm',
      type: 'MCQ',
      instruction: 'Choose the word with a different way of pronunciation in the underlined part.',
      questionText: 'Câu 22. Chọn từ có phần chữ cái (i) phát âm khác với các từ còn lại:',
      options: ['crisp', 'sticky', 'skinny', 'majority'],
      correctAnswer: 'majority',
      explanation: '"crisp" (/krɪsp/), "sticky" (/ˈstɪki/), "skinny" (/ˈskɪni/) có chữ "i" phát âm là /ɪ/; riêng "majority" (/məˈdʒɒrəti/) phát âm là /ə/.',
    },
    {
      id: 'se18_q23',
      unit: 3,
      category: 'Phát âm & Trọng âm',
      type: 'MCQ',
      instruction: 'Choose the word with a different way of pronunciation in the underlined part.',
      questionText: 'Câu 23. Chọn từ có phần đuôi (gh / ph) phát âm khác với các từ còn lại:',
      options: ['although', 'laugh', 'paragraph', 'cough'],
      correctAnswer: 'although',
      explanation: '"although" (/ɔːlˈðəʊ/) có "gh" câm, trong khi "laugh", "paragraph", "cough" đều phát âm là /f/.',
    },
    {
      id: 'se18_q24',
      unit: 5,
      category: 'Phát âm & Trọng âm',
      type: 'MCQ',
      instruction: 'Choose the word with a different way of pronunciation in the underlined part.',
      questionText: 'Câu 24. Chọn từ có đuôi (-ed) phát âm khác với các từ còn lại:',
      options: ['striped', 'skipped', 'weighed', 'laughed'],
      correctAnswer: 'weighed',
      explanation: '"weighed" (/weɪd/) có đuôi -ed phát âm là /d/, còn "striped", "skipped", "laughed" phát âm đuôi -ed là /t/.',
    },

    // =========================================================================
    // PART VII. VOCABULARY & GRAMMAR MCQ (Q25–30)
    // =========================================================================
    {
      id: 'se18_q25',
      unit: 5,
      category: 'Ngữ pháp',
      type: 'MCQ',
      instruction: 'Choose the best answer A, B, C or D to complete the sentences.',
      questionText: 'Câu 25. In some areas, when you meet old people, you ________ take off your hat to greet them and show your respect.',
      options: ['should', "shouldn't", "don't have to", 'have to'],
      correctAnswer: 'should',
      explanation: 'Khuyên nên làm một phép lịch sự xã giao ("show your respect") ta dùng "should".',
    },
    {
      id: 'se18_q26',
      unit: 5,
      category: 'Ngữ pháp',
      type: 'MCQ',
      instruction: 'Choose the best answer A, B, C or D to complete the sentences.',
      questionText: "Câu 26. Lang Lieu couldn't buy any special food ________ he was very poor.",
      options: ['although', 'when', 'while', 'because'],
      correctAnswer: 'because',
      explanation: '"because" (bởi vì) nối mệnh đề chỉ nguyên nhân.',
    },
    {
      id: 'se18_q27',
      unit: 1,
      category: 'Ngữ pháp',
      type: 'MCQ',
      instruction: 'Choose the best answer A, B, C or D to complete the sentences.',
      questionText: 'Câu 27. Mary adores ________ with her best friend, Susan during the weekend.',
      options: ['to hang out', 'hang out', 'hanging out', 'to hanging out'],
      correctAnswer: 'hanging out',
      explanation: 'Động từ "adore" (vô cùng yêu thích) luôn đi kèm V-ing: adore + V-ing -> "hanging out".',
    },
    {
      id: 'se18_q28',
      unit: 5,
      category: 'Từ vựng & Giao tiếp',
      type: 'MCQ',
      instruction: 'Choose the best answer A, B, C or D to complete the sentences.',
      questionText: 'Câu 28. Tet is an occasion for family ________ in Viet Nam.',
      options: ['visiting', 'meeting', 'seeing', 'reunions'],
      correctAnswer: 'reunions',
      explanation: 'Cụm từ cố định "family reunions" (sự sum họp/đoàn tụ gia đình).',
    },
    {
      id: 'se18_q29',
      unit: 2,
      category: 'Ngữ pháp',
      type: 'MCQ',
      instruction: 'Choose the best answer A, B, C or D to complete the sentences.',
      questionText: 'Câu 29. People in the countryside live ________ than those in the city.',
      options: ['happy', 'happily', 'more happily', 'less happy'],
      correctAnswer: 'more happily',
      explanation: 'Bổ nghĩa cho động từ thường "live" và có "than" nên dùng so sánh hơn của trạng từ dài "happily" -> "more happily".',
    },
    {
      id: 'se18_q30',
      unit: 3,
      category: 'Ngữ pháp',
      type: 'MCQ',
      instruction: 'Choose the best answer A, B, C or D to complete the sentences.',
      questionText: 'Câu 30. Lac Long Quan missed his life in the sea; ________, he took 50 sons back there.',
      options: ['therefore', 'however', 'moreover', 'otherwise'],
      correctAnswer: 'therefore',
      explanation: 'Vế sau là kết quả của vế trước nên dùng trạng từ liên kết "; therefore," (do đó / vì vậy).',
    },

    // =========================================================================
    // PART VIII. VERB FORMS (Q31–34)
    // =========================================================================
    {
      id: 'se18_q31',
      unit: 3,
      category: 'Ngữ pháp',
      type: 'FILL_BLANK',
      instruction: 'Supply the correct tense or form of the verb in parentheses.',
      questionText: 'Câu 31. My mother often (make) _____________ important decisions in my family.',
      correctAnswer: 'makes',
      hint: 'Trạng từ tần suất "often" -> Hiện tại đơn, chủ ngữ số ít "My mother".',
      explanation: 'Thói quen ở hiện tại (often) với chủ ngữ ngôi thứ 3 số ít "My mother" -> "makes".',
    },
    {
      id: 'se18_q32',
      unit: 4,
      category: 'Ngữ pháp',
      type: 'FILL_BLANK',
      instruction: 'Supply the correct tense or form of the verb in parentheses.',
      questionText: 'Câu 32. My house (repair) _____________ in 2009.',
      correctAnswer: 'was repaired',
      hint: 'Chủ ngữ vật "My house" + mốc thời gian quá khứ "in 2009" -> Bị động Quá khứ đơn.',
      explanation: 'Ngôi nhà được sửa chữa vào năm 2009 (bị động Quá khứ đơn: was/were + V3/ed) -> "was repaired".',
    },
    {
      id: 'se18_q33',
      unit: 1,
      category: 'Ngữ pháp',
      type: 'FILL_BLANK',
      instruction: 'Supply the correct tense or form of the verb in parentheses.',
      questionText: 'Câu 33. I am looking forward to (see) _____________ my parents.',
      correctAnswer: 'seeing',
      hint: 'Cụm từ cố định: look forward to + V-ing.',
      explanation: 'Cấu trúc "look forward to + V-ing" (mong chờ làm gì) -> "seeing".',
    },
    {
      id: 'se18_q34',
      unit: 5,
      category: 'Ngữ pháp',
      type: 'FILL_BLANK',
      instruction: 'Supply the correct tense or form of the verb in parentheses.',
      questionText: 'Câu 34. While Mary (play) _____________ basketball in the park, she fell over.',
      correctAnswer: 'was playing',
      hint: 'Hành động đang diễn ra sau "While" khi một sự việc khác xen vào ("fell over").',
      explanation: 'Hành động đang xảy ra trong quá khứ chia Quá khứ tiếp diễn: While + S + was/were + V-ing -> "was playing".',
    },
  ],
};
