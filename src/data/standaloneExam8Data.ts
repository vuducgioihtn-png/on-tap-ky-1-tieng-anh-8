import { ExamPaper } from '../types';
import { ExamSectionRange } from './standaloneExam1Data';

export const STANDALONE_EXAM_8_PDF_HREF =
  '/assets/aistudio/de-thi-hoc-ki-1-tieng-anh-8-global-success-de-so-8-1734501544_27e93126.pdf';

const IPOD_NANO_PASSAGE = `Today I learn about a convenient gadget called the iPod nano, which works as a music player. iPod nano is a product by Apple. It is only 1.6 inches wide and 3.5 inches long, so it's a very tiny device. These iPods come with two different colours (black and white) and two different memory sizes: 2GB (for almost 500 songs) and 4GB (1000 songs) so you can choose what fits you most. Apple also includes some accessories when you buy the iPod nano: the package comes with a pair of earphones, a charger and a cable. iPod nano's battery can last for up to 5 hours when it is fully charged.

You can download your favourite songs and import them into the iPods to listen to your music anywhere you go. To do this, plug in the cable and connect your iPod to your laptop or computer. Next, go to some music websites like Soundcloud to download your favourite tracks. When the music files are on your computer, you can move [u]them[/u] into the iPod folder. You can also add in more songs or delete the songs in this way!`;

const NATURAL_DISASTERS_CLOZE_PASSAGE = `When violent events happen outside the control of humans, they are called natural disasters. Natural forces are the causes of these events. There are many kinds of natural disasters, and they can (26) ________ loss of life, injury, and damage to property.

So, can we predict natural disasters? The answer is a definite 'yes' for (27) ________ kinds of natural disasters. Scientists understand the factors that lead to storms, tornadoes, and floods. (28) ________, it is much more difficult to predict earthquakes and volcanic eruptions. Some volcanos (29) ________ leak gases or pour out lava before erupting, but others do not give any warnings at all. It is also difficult to predict earthquakes although scientists are (30) ________ of the regions where earthquakes are most likely to happen.`;

const FUTURE_DREAMS_AUDIO_SCRIPT =
  "Margaret: Hi, Mom. Mom: Hi, Margaret. How was school? Margaret: It was good. We talked about our dreams for the future. Mine is to be a doctor. Mom: Oh, I thought your dream was to be a famous actress. Margaret: It was, but I think that helping people is more important than being famous. Mom: What about Patricia and Barbara? What's their dream? Margaret: Theirs is to work at a bank. Mom: Why do they want to work at a bank? Margaret: It's because they want to be rich. Mom: I see. How about your friend Ken? Margaret: His dream is to be a blogger. Mom: That's a good idea. He's very funny. Margaret: I know. Mom, when you were my age, what was your dream? Mom: Oh, mine was to become a musician. Margaret: But Mom, why didn't you do that? Mom: It's because your father and I didn't have the same dream. His was to start a family. Margaret: Oh!";

export const STANDALONE_EXAM_8_SECTIONS: ExamSectionRange[] = [
  { id: 'e8_s1', label: 'Part IA', title: 'Ngữ âm · Phát âm khác (Câu 1–3)', startIdx: 0, endIdx: 2 },
  { id: 'e8_s2', label: 'Part IB', title: 'Ngữ âm · Trọng âm khác (Câu 4–5)', startIdx: 3, endIdx: 4 },
  { id: 'e8_s3', label: 'Part IC', title: 'Trắc nghiệm Từ vựng & Ngữ pháp (Câu 6–15)', startIdx: 5, endIdx: 14 },
  { id: 'e8_s4', label: 'Part ID', title: 'Chia dạng đúng của từ · Word Form (Câu 16–20)', startIdx: 15, endIdx: 19 },
  { id: 'e8_s5', label: 'Part IIA', title: 'Đọc hiểu · iPod nano (Câu 21–25)', startIdx: 20, endIdx: 24 },
  { id: 'e8_s6', label: 'Part IIB', title: 'Đọc điền từ · Natural Disasters (Câu 26–30)', startIdx: 25, endIdx: 29 },
  { id: 'e8_s7', label: 'Part III', title: 'Viết lại câu với từ gợi ý (Câu 31–35)', startIdx: 30, endIdx: 34 },
  { id: 'e8_s8', label: 'Part IV', title: 'Nghe hiểu · Điền từ vào chỗ trống · Future Dreams (Câu 36–40)', startIdx: 35, endIdx: 39 },
];

export const STANDALONE_EXAM_8: ExamPaper = {
  id: 'standalone_exam_hk1_de8',
  code: 'Đề thi HK1 · Đề số 8',
  title: 'Đề thi Học kì 1 — Đề số 8 (Tiếng Anh 8 Global Success)',
  sourceLabel: 'Biên soạn: Ban Chuyên môn Loigiaihay.com · Bản thi tương tác độc lập (20 trang)',
  year: 'Global Success 8',
  durationMinutes: 45,
  difficulty: 'Chuẩn đề thi',
  description:
    'Trọn vẹn 40 câu theo cấu trúc 4 phần lớn chuẩn đề thi chính thức: Part I Language (Phát âm, Trọng âm, 10 câu Trắc nghiệm, 5 câu Word Form), Part II Reading (Đọc hiểu iPod nano & Đọc điền từ Natural Disasters), Part III Writing (5 câu viết lại câu giữ nguyên từ gợi ý) và Part IV Listening (5 câu nghe điền từ về Ước mơ tương lai có phát âm thanh).',
  questions: [
    // =========================================================================
    // PART IA. PRONUNCIATION (QUESTIONS 1–3)
    // =========================================================================
    {
      id: 'se8_q1',
      unit: 1,
      category: 'Phát âm & Trọng âm',
      type: 'MCQ',
      instruction: 'PART I. LANGUAGE — Choose the word whose underlined part is pronounced differently.',
      questionText: '1. Choose the word with a different underlined sound:',
      options: ['bl[u]o[/u]ck', 'rep[u]o[/u]rt', 'iP[u]o[/u]d', 'n[u]o[/u]vel'],
      correctAnswer: 'rep[u]o[/u]rt',
      explanation:
        'B. report /rɪˈpɔːt/ có chữ "o" phát âm là /ɔː/; các từ A. block /blɒk/, C. iPod /ˈaɪ.pɒd/, D. novel /ˈnɒv.əl/ đều phát âm là /ɒ/ → Chọn B.',
    },
    {
      id: 'se8_q2',
      unit: 3,
      category: 'Phát âm & Trọng âm',
      type: 'MCQ',
      instruction: 'PART I. LANGUAGE — Choose the word whose underlined part is pronounced differently.',
      questionText: '2. Choose the word with a different underlined sound:',
      options: ['v[u]i[/u]ctim', 'real[u]i[/u]ze', 'v[u]i[/u]olence', 'ch[u]i[/u]ldhood'],
      correctAnswer: 'v[u]i[/u]ctim',
      explanation:
        'A. victim /ˈvɪk.tɪm/ có chữ "i" phát âm là /ɪ/; các từ B. realize /ˈrɪə.laɪz/, C. violence /ˈvaɪə.ləns/, D. childhood /ˈtʃaɪld.hʊd/ đều phát âm là /aɪ/ → Chọn A.',
    },
    {
      id: 'se8_q3',
      unit: 1,
      category: 'Phát âm & Trọng âm',
      type: 'MCQ',
      instruction: 'PART I. LANGUAGE — Choose the word whose underlined part is pronounced differently.',
      questionText: '3. Choose the word with a different underlined sound:',
      options: ['t[u]a[/u]blet', 'g[u]a[/u]dget', 'b[u]a[/u]ttery', 'str[u]a[/u]nge'],
      correctAnswer: 'str[u]a[/u]nge',
      explanation:
        'D. strange /streɪndʒ/ có chữ "a" phát âm là /eɪ/; các từ A. tablet /ˈtæb.lət/, B. gadget /ˈɡædʒ.ɪt/, C. battery /ˈbæt.ər.i/ đều phát âm là /æ/ → Chọn D.',
    },

    // =========================================================================
    // PART IB. WORD STRESS (QUESTIONS 4–5)
    // =========================================================================
    {
      id: 'se8_q4',
      unit: 6,
      category: 'Phát âm & Trọng âm',
      type: 'MCQ',
      instruction: 'Choose the word that has a different stressed syllable from the rest.',
      questionText: '4. Choose the word with a different primary stress position:',
      options: ['typhoon', 'outdoor', 'valley', 'thunder'],
      correctAnswer: 'typhoon',
      explanation:
        'A. typhoon /taɪˈfuːn/ nhấn trọng âm âm tiết thứ 2; các từ B. outdoor /ˈaʊtˌdɔːr/, C. valley /ˈvæl.i/, D. thunder /ˈθʌn.dər/ đều nhấn âm tiết thứ 1 → Chọn A.',
    },
    {
      id: 'se8_q5',
      unit: 1,
      category: 'Phát âm & Trọng âm',
      type: 'MCQ',
      instruction: 'Choose the word that has a different stressed syllable from the rest.',
      questionText: '5. Choose the word with a different primary stress position:',
      options: ['actor', 'produce', 'perform', 'review'],
      correctAnswer: 'actor',
      explanation:
        'A. actor /ˈæk.tər/ (danh từ 2 âm tiết) nhấn trọng âm âm tiết thứ 1; các động từ B. produce /prəˈdʒuːs/, C. perform /pəˈfɔːm/, D. review /rɪˈvjuː/ đều nhấn âm tiết thứ 2 → Chọn A.',
    },

    // =========================================================================
    // PART IC. MULTIPLE CHOICE — VOCABULARY & GRAMMAR (QUESTIONS 6–15)
    // =========================================================================
    {
      id: 'se8_q6',
      unit: 1,
      category: 'Từ vựng & Giao tiếp',
      type: 'MCQ',
      instruction: 'Choose the best answer for each question.',
      questionText:
        "6. It's not a good _________ movie. We didn't find it funny and slept throughout most of the film.",
      options: ['sci-fi', 'comedy', 'fairy tale', 'romantic'],
      correctAnswer: 'comedy',
      explanation:
        'Câu sau có từ khóa "funny" (buồn cười) → thể loại phim hài "comedy" (hài kịch). Các đáp án khác: sci-fi (khoa học viễn tưởng), fairy tale (cổ tích), romantic (lãng mạn) → Chọn B.',
    },
    {
      id: 'se8_q7',
      unit: 3,
      category: 'Từ vựng & Giao tiếp',
      type: 'MCQ',
      instruction: 'Choose the best answer for each question.',
      questionText:
        '7. The process when kids undergo a lot of physical and mental changes to become teenagers is called _______.',
      options: ['childhood', 'adulthood', 'puberty', 'adolescents'],
      correctAnswer: 'puberty',
      explanation:
        'Quá trình trẻ em trải qua nhiều thay đổi về thể chất và tinh thần để trở thành thiếu niên được gọi là tuổi dậy thì → "puberty". (childhood: thời thơ ấu, adulthood: tuổi trưởng thành, adolescents: thanh thiếu niên) → Chọn C.',
    },
    {
      id: 'se8_q8',
      unit: 5,
      category: 'Ngữ pháp',
      type: 'MCQ',
      instruction: 'Choose the best answer for each question.',
      questionText:
        '8. There ________ some news for you, both good and bad. What would you like to hear first?',
      options: ['is', 'are', 'were', 'was'],
      correctAnswer: 'is',
      explanation:
        'Ngữ cảnh nói ở hiện tại ("What would you like to hear first?") và danh từ "news" (tin tức) là danh từ KHÔNG đếm được → chia động từ to-be số ít hiện tại đơn "is" → Chọn A.',
    },
    {
      id: 'se8_q9',
      unit: 3,
      category: 'Ngữ pháp',
      type: 'MCQ',
      instruction: 'Choose the best answer for each question.',
      questionText:
        '9. 50% of the interviewed teenagers in the UK said they used their phones more than 3 hours per day, and __________ do the teenagers from Japan.',
      options: ['neither', 'so', 'too', 'either'],
      correctAnswer: 'so',
      explanation:
        'Câu đồng tình khẳng định dạng đảo ngữ: "so + trợ động từ (do/does/did) + S" (ai/cái gì cũng vậy) → "and so do the teenagers from Japan" → Chọn B.',
    },
    {
      id: 'se8_q10',
      unit: 6,
      category: 'Từ vựng & Giao tiếp',
      type: 'MCQ',
      instruction: 'Choose the best answer for each question.',
      questionText: "10. Get me the jacket please, it's __________ cold today.",
      options: ['freezing', 'boiling', 'stormy', 'raining'],
      correctAnswer: 'freezing',
      explanation:
        'Cụm từ cố định (collocation): "freezing cold" (lạnh cóng, rét buốt) → Làm ơn lấy cho tôi chiếc áo khoác, hôm nay trời lạnh cóng → Chọn A.',
    },
    {
      id: 'se8_q11',
      unit: 1,
      category: 'Từ vựng & Giao tiếp',
      type: 'MCQ',
      instruction: 'Choose the best answer for each question.',
      questionText: '11. You use a __________ to make your phone battery go full again.',
      options: ['gadget', 'camera', 'charger', 'tablet'],
      correctAnswer: 'charger',
      explanation:
        'Để làm pin điện thoại đầy trở lại ("make your phone battery go full again"), bạn cần dùng bộ sạc → "charger". (gadget: thiết bị tiện ích, camera: máy ảnh, tablet: máy tính bảng) → Chọn C.',
    },
    {
      id: 'se8_q12',
      unit: 3,
      category: 'Từ vựng & Giao tiếp',
      type: 'MCQ',
      instruction: 'Choose the best answer for each question.',
      questionText:
        '12. Bullying can make the victims feel ________ and pressured to go back to school.',
      options: ['hopeful', 'envious', 'hopeless', 'amazing'],
      correctAnswer: 'hopeless',
      explanation:
        'Bắt nạt (bullying) khiến nạn nhân cảm thấy tiêu cực, song hành với "pressured" (áp lực) → "hopeless" (tuyệt vọng). Các đáp án khác: hopeful (hy vọng), envious (ghen tị), amazing (tuyệt vời) → Chọn C.',
    },
    {
      id: 'se8_q13',
      unit: 3,
      category: 'Ngữ pháp',
      type: 'MCQ',
      instruction: 'Choose the best answer for each question.',
      questionText:
        '13. No one in my team wants to lose the game, and _________ does the opponent team.',
      options: ['neither', 'so', 'either', 'too'],
      correctAnswer: 'neither',
      explanation:
        'Vế trước mang nghĩa phủ định ("No one in my team wants...") → câu đồng tình phủ định dạng đảo ngữ dùng "neither + trợ động từ (does) + S" (đội đối thủ cũng không muốn thua) → Chọn A.',
    },
    {
      id: 'se8_q14',
      unit: 3,
      category: 'Từ vựng & Giao tiếp',
      type: 'MCQ',
      instruction: 'Choose the best answer for each question.',
      questionText:
        "14. I and Anna were best friends during my childhood, but now we don't __________ well.",
      options: ['get along', 'break down', 'give up', 'hang up'],
      correctAnswer: 'get along',
      explanation:
        'Cụm động từ: "get along (well)" = hòa thuận, thân thiết, có mối quan hệ tốt. Các cụm khác: break down (hỏng/suy sụp), give up (từ bỏ), hang up (cúp máy) → Chọn A.',
    },
    {
      id: 'se8_q15',
      unit: 2,
      category: 'Ngữ pháp',
      type: 'MCQ',
      instruction: 'Choose the best answer for each question.',
      questionText:
        "15. She's the _________ actress in the play. She did the role so well that everyone was crying over the character.",
      options: ['good', 'better', 'best', 'worst'],
      correctAnswer: 'best',
      explanation:
        'Có mạo từ "the" và phạm vi "in the play" → dùng so sánh hơn nhất. Câu sau khen cô ấy diễn xuất sắc đến mức ai cũng khóc → dạng so sánh nhất của "good" là "best" → Chọn C.',
    },

    // =========================================================================
    // PART ID. WORD FORM (QUESTIONS 16–20)
    // =========================================================================
    {
      id: 'se8_q16',
      unit: 5,
      category: 'Từ vựng & Giao tiếp',
      type: 'FILL_BLANK',
      instruction: 'Fill in the blank with the correct form of the word in the bracket.',
      questionText: "16. The ______________ at our school's anniversary was amazing. (PERFORM)",
      correctAnswer: 'performance',
      hint: 'Sau mạo từ "The" và trước động từ số ít "was" cần danh từ số ít từ động từ PERFORM.',
      explanation:
        'Chủ ngữ đứng sau "The" và đi với động từ to-be số ít "was" → cần danh từ số ít. Động từ "perform" (biểu diễn) → "performance" (màn trình diễn / buổi biểu diễn).',
    },
    {
      id: 'se8_q17',
      unit: 1,
      category: 'Từ vựng & Giao tiếp',
      type: 'FILL_BLANK',
      instruction: 'Fill in the blank with the correct form of the word in the bracket.',
      questionText:
        '17. This ______________ is so awful. He makes me look so ugly in my wedding album! (PHOTO)',
      correctAnswer: 'photographer',
      hint: 'Câu sau dùng đại từ "He" → cần danh từ chỉ người chụp ảnh số ít.',
      explanation:
        'Sau "This" và đại từ thay thế ở câu sau là "He" → cần danh từ chỉ người số ít. Gốc "photo" (bức ảnh) → "photographer" (nhiếp ảnh gia).',
    },
    {
      id: 'se8_q18',
      unit: 3,
      category: 'Từ vựng & Giao tiếp',
      type: 'FILL_BLANK',
      instruction: 'Fill in the blank with the correct form of the word in the bracket.',
      questionText:
        '18. Many teenagers go through a difficult ______________ due to parental pressure. (CHILD)',
      correctAnswer: 'childhood',
      hint: 'Sau "a difficult" cần danh từ chỉ giai đoạn "tuổi thơ".',
      explanation:
        'Sau mạo từ "a" và tính từ "difficult" cần một danh từ chỉ thời kỳ tuổi thơ: "child" (đứa trẻ) → "childhood" (tuổi thơ). Dịch: Nhiều thanh thiếu niên trải qua tuổi thơ khó khăn do áp lực từ cha mẹ.',
    },
    {
      id: 'se8_q19',
      unit: 6,
      category: 'Từ vựng & Giao tiếp',
      type: 'FILL_BLANK',
      instruction: 'Fill in the blank with the correct form of the word in the bracket.',
      questionText: '19. In 2011, there was a massive ______________ in Japan. (EARTH)',
      correctAnswer: 'earthquake',
      hint: 'Danh từ chỉ thảm họa thiên nhiên "trận động đất" bắt đầu bằng EARTH.',
      explanation:
        'Sau "a massive" cần danh từ số ít chỉ thảm họa nổi tiếng năm 2011 ở Nhật Bản → "earthquake" (trận động đất).',
    },
    {
      id: 'se8_q20',
      unit: 1,
      category: 'Từ vựng & Giao tiếp',
      type: 'FILL_BLANK',
      instruction: 'Fill in the blank with the correct form of the word in the bracket.',
      questionText:
        '20. The film receives both positive and negative ______________ from the audience. (VIEW)',
      correctAnswer: 'reviews',
      hint: 'Danh từ mang nghĩa "các bài nhận xét, đánh giá" (số nhiều vì có "both positive and negative").',
      explanation:
        'Cụm "both positive and negative ..." đòi hỏi danh từ đếm được số nhiều mang nghĩa nhận xét, đánh giá phim → "reviews" (từ gốc VIEW → review → reviews).',
    },

    // =========================================================================
    // PART IIA. READING COMPREHENSION — IPOD NANO (QUESTIONS 21–25)
    // =========================================================================
    {
      id: 'se8_q21',
      unit: 1,
      category: 'Đọc hiểu',
      type: 'MCQ',
      instruction: 'PART II. READING — Read the text and choose the best answer for the below questions.',
      passageTitle: 'The iPod nano',
      passageText: IPOD_NANO_PASSAGE,
      questionText: '21. How many songs can you download with a 4GB iPod nano?',
      options: ['500 songs', 'more than 1000 songs', '1000 songs', 'less than 500 songs'],
      correctAnswer: '1000 songs',
      explanation:
        'Thông tin đoạn 1: "two different memory sizes: 2GB (for almost 500 songs) and 4GB (1000 songs)." Bản 4GB lưu được 1000 bài hát → Chọn C.',
    },
    {
      id: 'se8_q22',
      unit: 1,
      category: 'Đọc hiểu',
      type: 'MCQ',
      instruction: 'PART II. READING — Read the text and choose the best answer for the below questions.',
      passageTitle: 'The iPod nano',
      passageText: IPOD_NANO_PASSAGE,
      questionText: '22. What item is NOT included in the iPod nano package?',
      options: ['charger', 'memory card', 'earphones', 'cable'],
      correctAnswer: 'memory card',
      explanation:
        'Thông tin đoạn 1: "the package comes with a pair of earphones, a charger and a cable." Không có thẻ nhớ (memory card) đi kèm → Chọn B.',
    },
    {
      id: 'se8_q23',
      unit: 1,
      category: 'Đọc hiểu',
      type: 'MCQ',
      instruction: 'PART II. READING — Read the text and choose the best answer for the below questions.',
      passageTitle: 'The iPod nano',
      passageText: IPOD_NANO_PASSAGE,
      questionText: '23. What does the word "them" refer to?',
      options: ['iPod nano', 'computer', 'folder', 'music files'],
      correctAnswer: 'music files',
      explanation:
        'Thông tin đoạn 2: "When the music files are on your computer, you can move them into the iPod folder." Đại từ "them" thay cho danh từ số nhiều "music files" (các tệp tin nhạc) → Chọn D.',
    },
    {
      id: 'se8_q24',
      unit: 1,
      category: 'Đọc hiểu',
      type: 'MCQ',
      instruction: 'PART II. READING — Read the text and choose the best answer for the below questions.',
      passageTitle: 'The iPod nano',
      passageText: IPOD_NANO_PASSAGE,
      questionText: '24. What is NOT true about the iPod nano?',
      options: [
        'The battery can last for 5 hours.',
        'They are made by Apple.',
        'They are big devices.',
        'They have two different colours.',
      ],
      correctAnswer: 'They are big devices.',
      explanation:
        'Thông tin đoạn 1: "It is only 1.6 inches wide and 3.5 inches long, so it\'s a very tiny device." iPod nano là thiết bị rất nhỏ, KHÔNG phải thiết bị lớn → Chọn C.',
    },
    {
      id: 'se8_q25',
      unit: 1,
      category: 'Đọc hiểu',
      type: 'MCQ',
      instruction: 'PART II. READING — Read the text and choose the best answer for the below questions.',
      passageTitle: 'The iPod nano',
      passageText: IPOD_NANO_PASSAGE,
      questionText: '25. What is the main idea of the text?',
      options: [
        "Apple's iPod industry.",
        'The features of iPod nano.',
        'How to download songs.',
        'The benefits of music.',
      ],
      correctAnswer: 'The features of iPod nano.',
      explanation:
        'Toàn bài giới thiệu kích thước, màu sắc, dung lượng, phụ kiện, thời lượng pin và cách chép nhạc vào iPod nano → Ý chính là "The features of iPod nano" (Các tính năng/đặc điểm của iPod nano) → Chọn B.',
    },

    // =========================================================================
    // PART IIB. READING CLOZE — NATURAL DISASTERS (QUESTIONS 26–30)
    // =========================================================================
    {
      id: 'se8_q26',
      unit: 6,
      category: 'Đọc hiểu',
      type: 'MCQ',
      instruction: 'Choose the best answer to fill in each numbered blank in the text below.',
      passageTitle: 'Predicting Natural Disasters',
      passageText: NATURAL_DISASTERS_CLOZE_PASSAGE,
      questionText:
        '26. Choose the best option for blank (26): "There are many kinds of natural disasters, and they can (26) ________ loss of life, injury, and damage to property."',
      options: ['take in', 'result in', 'come in', 'get in'],
      correctAnswer: 'result in',
      explanation:
        'Cụm động từ: "result in + N" = dẫn đến, gây ra (thiệt hại về người và tài sản). Các cụm khác: take in (hấp thụ/lừa), come in (đi vào), get in (vào trong) → Chọn B.',
    },
    {
      id: 'se8_q27',
      unit: 6,
      category: 'Đọc hiểu',
      type: 'MCQ',
      instruction: 'Choose the best answer to fill in each numbered blank in the text below.',
      passageTitle: 'Predicting Natural Disasters',
      passageText: NATURAL_DISASTERS_CLOZE_PASSAGE,
      questionText:
        '27. Choose the best option for blank (27): "The answer is a definite \'yes\' for (27) ________ kinds of natural disasters."',
      options: ['some', 'few', 'lots', 'little'],
      correctAnswer: 'some',
      explanation:
        'Trước danh từ đếm được số nhiều "kinds" trong câu khẳng định mang nghĩa "một số loại thiên tai" → dùng "some". ("lots" thiếu "of", "little" dùng cho danh từ không đếm được, "few" mang nghĩa hầu như không) → Chọn A.',
    },
    {
      id: 'se8_q28',
      unit: 3,
      category: 'Đọc hiểu',
      type: 'MCQ',
      instruction: 'Choose the best answer to fill in each numbered blank in the text below.',
      passageTitle: 'Predicting Natural Disasters',
      passageText: NATURAL_DISASTERS_CLOZE_PASSAGE,
      questionText:
        '28. Choose the best option for blank (28): "Scientists understand the factors that lead to storms, tornadoes, and floods. (28) ________, it is much more difficult to predict earthquakes..."',
      options: ['Moreover', 'Therefore', 'However', 'Otherwise'],
      correctAnswer: 'However',
      explanation:
        'Hai câu mang nghĩa đối lập: các nhà khoa học hiểu rõ yếu tố gây bão/lũ, TUY NHIÊN việc dự báo động đất và núi lửa phun trào khó hơn nhiều → dùng trạng từ liên kết "However" → Chọn C.',
    },
    {
      id: 'se8_q29',
      unit: 6,
      category: 'Đọc hiểu',
      type: 'MCQ',
      instruction: 'Choose the best answer to fill in each numbered blank in the text below.',
      passageTitle: 'Predicting Natural Disasters',
      passageText: NATURAL_DISASTERS_CLOZE_PASSAGE,
      questionText:
        '29. Choose the best option for blank (29): "Some volcanos (29) ________ leak gases or pour out lava before erupting, but others do not give any warnings at all."',
      options: ['should', 'must', 'will', 'may'],
      correctAnswer: 'may',
      explanation:
        'Diễn tả khả năng có thể xảy ra (không chắc chắn 100%, vì "some... but others do not") → dùng động từ khuyết thiếu "may" (có thể) → Chọn D.',
    },
    {
      id: 'se8_q30',
      unit: 6,
      category: 'Đọc hiểu',
      type: 'MCQ',
      instruction: 'Choose the best answer to fill in each numbered blank in the text below.',
      passageTitle: 'Predicting Natural Disasters',
      passageText: NATURAL_DISASTERS_CLOZE_PASSAGE,
      questionText:
        '30. Choose the best option for blank (30): "...although scientists are (30) ________ of the regions where earthquakes are most likely to happen."',
      options: ['aware', 'fond', 'concerned', 'crazy'],
      correctAnswer: 'aware',
      explanation:
        'Cấu trúc tính từ + giới từ "of": "be aware of + N" (nhận thức được, biết rõ về...). "fond of" (thích), "concerned about" (lo lắng), "crazy about" (phát cuồng) không hợp nghĩa hoặc sai giới từ → Chọn A.',
    },

    // =========================================================================
    // PART III. WRITING — REWRITE WITH GIVEN WORD (QUESTIONS 31–35)
    // =========================================================================
    {
      id: 'se8_q31',
      unit: 3,
      category: 'Viết & Sắp xếp câu',
      type: 'FILL_BLANK',
      instruction:
        'PART III. WRITING — Rewrite the sentence using the word given in the bracket. DO NOT CHANGE THE GIVEN WORDS.',
      questionText:
        '31. Both Mary and Bob use electronic devices for more than 5 hours a day. (SO)',
      correctAnswer: 'Mary uses electronic devices for more than 5 hours a day, so does Bob.',
      acceptableAnswers: [
        'Mary uses electronic devices for more than 5 hours a day, and so does Bob.',
        'Bob uses electronic devices for more than 5 hours a day, so does Mary.',
        'Bob uses electronic devices for more than 5 hours a day, and so does Mary.',
      ],
      hint: 'Chia chủ ngữ thứ nhất ở hiện tại đơn ("Mary uses..."), vế sau dùng cấu trúc đồng tình "so does Bob."',
      explanation:
        'Chuyển "Both A and B + V..." sang câu đồng tình khẳng định với "so": A + V(s/es)..., (and) so does B → Mary uses electronic devices for more than 5 hours a day, so does Bob.',
    },
    {
      id: 'se8_q32',
      unit: 1,
      category: 'Viết & Sắp xếp câu',
      type: 'FILL_BLANK',
      instruction:
        'PART III. WRITING — Rewrite the sentence using the word given in the bracket. DO NOT CHANGE THE GIVEN WORDS.',
      questionText: '32. Jill and Anna plan to meet each other once a week. (GET)',
      correctAnswer: 'Jill and Anna plan to get together once a week.',
      hint: 'Thay cụm "meet each other" bằng cụm động từ đồng nghĩa bắt đầu bằng "get".',
      explanation:
        'Cụm động từ đồng nghĩa: "meet each other" = "get together" (gặp gỡ, tụ họp) → Jill and Anna plan to get together once a week.',
    },
    {
      id: 'se8_q33',
      unit: 6,
      category: 'Viết & Sắp xếp câu',
      type: 'FILL_BLANK',
      instruction:
        'PART III. WRITING — Rewrite the sentence using the word given in the bracket. DO NOT CHANGE THE GIVEN WORDS.',
      questionText:
        '33. I was watching the news on TV. Suddenly, they reported an emergency notice about the typhoon. (WHEN)',
      correctAnswer:
        'I was watching the news on TV when they reported an emergency notice about the typhoon.',
      acceptableAnswers: [
        'When they reported an emergency notice about the typhoon, I was watching the news on TV.',
      ],
      hint: 'Nối 2 mệnh đề bằng "when" (bỏ "Suddenly,"): Quá khứ tiếp diễn + when + Quá khứ đơn.',
      explanation:
        'Hành động đang diễn ra trong quá khứ (was watching) bị hành động ngắn xen vào (reported) → nối bằng "when" và bỏ "Suddenly": I was watching the news on TV when they reported an emergency notice about the typhoon.',
    },
    {
      id: 'se8_q34',
      unit: 1,
      category: 'Viết & Sắp xếp câu',
      type: 'FILL_BLANK',
      instruction:
        'PART III. WRITING — Rewrite the sentence using the word given in the bracket. DO NOT CHANGE THE GIVEN WORDS.',
      questionText: '34. My dad watches sports news everyday. He loves it. (WATCHING)',
      correctAnswer: 'My dad loves watching sports news every day.',
      acceptableAnswers: ['My dad loves watching sports news everyday.'],
      hint: 'Dùng cấu trúc "love + V-ing" để gộp hai câu thành một câu.',
      explanation:
        'Cấu trúc Unit 1: "S + love + V-ing" (yêu thích làm gì) → My dad loves watching sports news every day.',
    },
    {
      id: 'se8_q35',
      unit: 2,
      category: 'Viết & Sắp xếp câu',
      type: 'FILL_BLANK',
      instruction:
        'PART III. WRITING — Rewrite the sentence using the word given in the bracket. DO NOT CHANGE THE GIVEN WORDS.',
      questionText: '35. Everyone in my class is shorter than Bill. (TALLEST)',
      correctAnswer: 'Bill is the tallest person in my class.',
      acceptableAnswers: [
        'Bill is the tallest student in my class.',
        'Bill is the tallest in my class.',
        'Bill is the tallest boy in my class.',
      ],
      hint: 'Chuyển câu so sánh hơn ("Everyone ... is shorter than Bill") sang so sánh nhất với "the tallest".',
      explanation:
        'Mọi người trong lớp đều thấp hơn Bill = Bill là người cao nhất trong lớp → Bill is the tallest person in my class.',
    },

    // =========================================================================
    // PART IV. LISTENING — FILL IN THE BLANKS (QUESTIONS 36–40)
    // =========================================================================
    {
      id: 'se8_q36',
      unit: 1,
      category: 'Nghe hiểu',
      type: 'FILL_BLANK',
      instruction: 'PART IV. LISTENING — Listen to the conversation between Margaret and her mom and fill in each blank with ONE word.',
      audioScript: FUTURE_DREAMS_AUDIO_SCRIPT,
      questionText: '36. Margaret wants to become a __________.',
      correctAnswer: 'doctor',
      hint: 'Nghề nghiệp giúp đỡ mọi người mà Margaret nhắc tới ngay đầu bài nghe.',
      explanation:
        'Lời thoại của Margaret: "We talked about our dreams for the future. Mine is to be a doctor." → Điền "doctor" (bác sĩ).',
    },
    {
      id: 'se8_q37',
      unit: 1,
      category: 'Nghe hiểu',
      type: 'FILL_BLANK',
      instruction: 'PART IV. LISTENING — Listen to the conversation between Margaret and her mom and fill in each blank with ONE word.',
      audioScript: FUTURE_DREAMS_AUDIO_SCRIPT,
      questionText: '37. Patricia and Barbara want to be __________.',
      correctAnswer: 'rich',
      hint: 'Lý do Patricia và Barbara muốn làm việc ở ngân hàng (1 tính từ).',
      explanation:
        'Khi mẹ hỏi vì sao Patricia và Barbara muốn làm ở ngân hàng, Margaret trả lời: "It\'s because they want to be rich." → Điền "rich" (giàu có).',
    },
    {
      id: 'se8_q38',
      unit: 3,
      category: 'Nghe hiểu',
      type: 'FILL_BLANK',
      instruction: 'PART IV. LISTENING — Listen to the conversation between Margaret and her mom and fill in each blank with ONE word.',
      audioScript: FUTURE_DREAMS_AUDIO_SCRIPT,
      questionText: "38. Ken will be a good __________ because he's funny.",
      correctAnswer: 'blogger',
      hint: 'Ước mơ nghề nghiệp của bạn Ken (1 danh từ).',
      explanation:
        'Margaret nói: "His dream is to be a blogger." Mẹ đáp: "That\'s a good idea. He\'s very funny." → Điền "blogger" (người viết blog).',
    },
    {
      id: 'se8_q39',
      unit: 1,
      category: 'Nghe hiểu',
      type: 'FILL_BLANK',
      instruction: 'PART IV. LISTENING — Listen to the conversation between Margaret and her mom and fill in each blank with ONE word.',
      audioScript: FUTURE_DREAMS_AUDIO_SCRIPT,
      questionText: "39. The dream of Margaret's mother was to become a __________.",
      correctAnswer: 'musician',
      hint: 'Ước mơ thời trẻ của mẹ Margaret liên quan đến âm nhạc.',
      explanation:
        'Mẹ Margaret trả lời: "Oh, mine was to become a musician." → Điền "musician" (nhạc sĩ).',
    },
    {
      id: 'se8_q40',
      unit: 5,
      category: 'Nghe hiểu',
      type: 'FILL_BLANK',
      instruction: 'PART IV. LISTENING — Listen to the conversation between Margaret and her mom and fill in each blank with ONE word.',
      audioScript: FUTURE_DREAMS_AUDIO_SCRIPT,
      questionText: "40. Margaret's father wanted to start a __________.",
      correctAnswer: 'family',
      hint: 'Cụm từ "start a ___" mang nghĩa lập gia đình.',
      explanation:
        'Mẹ Margaret giải thích: "It\'s because your father and I didn\'t have the same dream. His was to start a family." → Điền "family" (gia đình).',
    },
  ],
};
