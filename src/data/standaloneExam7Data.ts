import { ExamPaper } from '../types';
import { ExamSectionRange } from './standaloneExam1Data';

export const STANDALONE_EXAM_7_PDF_HREF =
  '/assets/aistudio/de-thi-hoc-ki-1-tieng-anh-8-global-success-de-so-7-1734495755_a4191abc.pdf';

const GLOBAL_WARMING_CLOZE_PASSAGE = `Many natural (26) __________, such as floods, storms and heat waves, are caused by global warming. The question is what causes global warming? Most scientists agree that human activities are to blame for warming the Earth. The increased temperature can cause a number of environmental issues. Firstly, this causes rain to come more frequently and makes storms (27) __________ even stronger.

Secondly, global warming makes ice caps melt. When ice caps melt, the sea level will (28) __________ – which is dangerous to people living near the sea. Finally, global warming also causes changes in (29) __________ environment, which destroys many animals' habitats. Many animals are now threatened by habitat (30) __________.

It is critical to protect the environment. To prevent the Earth from warming, we must be prepared and find solutions to help save our planet.`;

const SKELETON_COAST_PASSAGE = `The Skeleton Coast is the coastline of southern Africa. It got its name because people found many bones from whales and seals there. There were also a lot of human bones along the coast. This place is famous for having a large number of shipwrecks, over a thousand in fact. When sailors hear about the Skeleton Coast, they are usually terrified.

In 1912, a ship called The Gertrud Woermann II sank and disappeared into the ocean. The ship was carrying hundreds of people, horses, and other items when it was destroyed by a strong storm. The Winston was another shipwreck off the Skeleton Coast. It hit the shore on 17 October, 1970. People can still see parts of the ship along the coast.

Sometimes a shipwreck comes with treasure. The discovery of the Bom Jesus was in April 2008, and a worker found many gold coins from the shipwreck. Most of the coins were of Spanish origin. However, it is believed that the ship came from Portugal, and it was sailing to India.`;

export const STANDALONE_EXAM_7_SECTIONS: ExamSectionRange[] = [
  { id: 'e7_s1', label: 'Part I', title: 'Nghe hiểu · 5 hội thoại ngắn (Câu 1–5)', startIdx: 0, endIdx: 4 },
  { id: 'e7_s2', label: 'Part IIA', title: 'Ngữ âm · Phát âm khác (Câu 6–8)', startIdx: 5, endIdx: 7 },
  { id: 'e7_s3', label: 'Part IIB', title: 'Ngữ âm · Trọng âm khác (Câu 9–10)', startIdx: 8, endIdx: 9 },
  { id: 'e7_s4', label: 'Part IIC', title: 'Trắc nghiệm Từ vựng, Ngữ pháp & Giao tiếp (Câu 11–20)', startIdx: 10, endIdx: 19 },
  { id: 'e7_s5', label: 'Part IID', title: 'Chia dạng đúng của từ · Word Form (Câu 21–25)', startIdx: 20, endIdx: 24 },
  { id: 'e7_s6', label: 'Part IIIA', title: 'Đọc điền từ · Global Warming (Câu 26–30)', startIdx: 25, endIdx: 29 },
  { id: 'e7_s7', label: 'Part IIIB', title: 'Đọc hiểu Đúng / Sai · The Skeleton Coast (Câu 31–35)', startIdx: 30, endIdx: 34 },
  { id: 'e7_s8', label: 'Part IVA', title: 'Sắp xếp từ thành câu hoàn chỉnh (Câu 36–37)', startIdx: 35, endIdx: 36 },
  { id: 'e7_s9', label: 'Part IVB', title: 'Viết lại câu đồng nghĩa (Câu 38–40)', startIdx: 37, endIdx: 39 },
];

export const STANDALONE_EXAM_7: ExamPaper = {
  id: 'standalone_exam_hk1_de7',
  code: 'Đề thi HK1 · Đề số 7',
  title: 'Đề thi Học kì 1 — Đề số 7 (Tiếng Anh 8 Global Success)',
  sourceLabel: 'Biên soạn: Ban Chuyên môn Loigiaihay.com · Bản thi tương tác độc lập (20 trang)',
  year: 'Global Success 8',
  durationMinutes: 45,
  difficulty: 'Chuẩn đề thi',
  description:
    'Trọn vẹn 40 câu hỏi theo cấu trúc 4 phần chuẩn đề thi chính thức: Part I Listening (5 đoạn hội thoại ngắn có phát âm thanh), Part II Language (Phát âm, Trọng âm, 10 câu Trắc nghiệm, 5 câu Word Form), Part III Reading (Đọc điền từ Global Warming & Đọc hiểu Đúng/Sai The Skeleton Coast) và Part IV Writing (Sắp xếp từ & Viết lại câu đồng nghĩa).',
  questions: [
    // =========================================================================
    // PART I. LISTENING (QUESTIONS 1–5)
    // =========================================================================
    {
      id: 'se7_q1',
      unit: 1,
      category: 'Nghe hiểu',
      type: 'LISTEN_CHOICE',
      instruction: 'PART I. LISTENING — Listen to five short conversations and choose the correct answer A, B, C, or D.',
      audioScript:
        "This dress looks great, Mary! You are always very creative. I'm sure you will become an excellent designer in the future. Thanks! I prefer working at the zoo and looking after the animals. I think I'll be a zookeeper when I grow up. What about you, Drew? I want to be a forest firefighter. That's cool.",
      questionText: '1. What does Mary want to be in the future?',
      options: ['a forest firefighter', 'a zookeeper', 'a vet', 'a designer'],
      correctAnswer: 'a zookeeper',
      explanation:
        'Trong đoạn hội thoại, Mary nói rõ: "I prefer working at the zoo and looking after the animals. I think I\'ll be a zookeeper when I grow up." (Còn Drew muốn làm forest firefighter, bạn kia chỉ khen Mary có thể làm designer) → Chọn B. a zookeeper.',
    },
    {
      id: 'se7_q2',
      unit: 2,
      category: 'Nghe hiểu',
      type: 'LISTEN_CHOICE',
      instruction: 'PART I. LISTENING — Listen to five short conversations and choose the correct answer A, B, C, or D.',
      audioScript:
        "I'm really excited about coming to your city next summer, Mark. Me too, Mie. Tell me a bit about your city. Well, the traffic is quite busy, but there's lots of entertainment and you can go shopping in lots of shops and malls. There's also a famous museum. But what I love most about my city is the local food. It's very delicious.",
      questionText: '2. What does Mark like best about his city?',
      options: ['the traffic', 'the museum', 'the local dishes', 'the entertainment'],
      correctAnswer: 'the local dishes',
      explanation:
        'Mark nhấn mạnh: "But what I love most about my city is the local food. It\'s very delicious." Trong đó "local food" đồng nghĩa với "the local dishes" (các món ăn địa phương) → Chọn C.',
    },
    {
      id: 'se7_q3',
      unit: 3,
      category: 'Nghe hiểu',
      type: 'LISTEN_CHOICE',
      instruction: 'PART I. LISTENING — Listen to five short conversations and choose the correct answer A, B, C, or D.',
      audioScript:
        "Everyone's attention please. We were going to have a clean-up day at the beach this weekend. Wow, how come, Mr. Jones? It was canceled because of the big storm coming in. However, you will have to collect plastic bottles at home and recycle them, and you need to send me pictures of your results. Is that clear to everyone? Yes, Mr. Jones.",
      questionText: '3. What are the students going to do this weekend?',
      options: [
        'recycle plastic bottles',
        'go to the beach',
        'collect rubbish',
        'join the clean-up day',
      ],
      correctAnswer: 'recycle plastic bottles',
      explanation:
        'Ngày dọn dẹp bãi biển bị hủy do bão lớn sắp đến ("It was canceled because of the big storm coming in"). Thay vào đó, thầy Jones dặn: "you will have to collect plastic bottles at home and recycle them" → Chọn A.',
    },
    {
      id: 'se7_q4',
      unit: 4,
      category: 'Nghe hiểu',
      type: 'LISTEN_CHOICE',
      instruction: 'PART I. LISTENING — Listen to five short conversations and choose the correct answer A, B, C, or D.',
      audioScript:
        "Laura, did you finish your homework about endangered animals? Yes, I just finished it yesterday. I heard you wrote about the sea turtles, right? Exactly. What animal did you write about? Well, I wanted to write about the gorilla, but I didn't know much about this animal. Then the lemur was quite difficult to write about, so I chose the macaw.",
      questionText: '4. Which animal did the girl decide to write about?',
      options: ['the lemur', 'the gorilla', 'the sea turtle', 'the macaw'],
      correctAnswer: 'the macaw',
      explanation:
        'Laura (bạn nữ) nói rõ: ban đầu muốn viết về gorilla nhưng không biết nhiều, lemur thì hơi khó viết, "so I chose the macaw" (vì vậy mình chọn vẹt đuôi dài macaw). Lưu ý: rùa biển (sea turtles) là chủ đề của bạn nam, bảng đáp án tóm tắt trong file PDF gốc bị ghi nhầm sang C → Đáp án chuẩn theo lời thoại là D. the macaw.',
    },
    {
      id: 'se7_q5',
      unit: 6,
      category: 'Nghe hiểu',
      type: 'LISTEN_CHOICE',
      instruction: 'PART I. LISTENING — Listen to five short conversations and choose the correct answer A, B, C, or D.',
      audioScript:
        "The shop is going to close. Why are you so late? I got stuck in traffic. There was a car crash on my way here, and the roads were crowded. Oh really? Where was the car crash? It was in front of the restaurant near our school. I think two people were injured. Oh dear, that's bad.",
      questionText: '5. Where did the car crash happen?',
      options: [
        'in front of the restaurant',
        'in front of the shop',
        'in front of the school',
        'in front of the library',
      ],
      correctAnswer: 'in front of the restaurant',
      explanation:
        'Khi được hỏi vụ tai nạn xe xảy ra ở đâu ("Where was the car crash?"), người nói trả lời: "It was in front of the restaurant near our school." (Ở ngay phía trước nhà hàng gần trường) → Chọn A.',
    },

    // =========================================================================
    // PART IIA. PRONUNCIATION (QUESTIONS 6–8)
    // =========================================================================
    {
      id: 'se7_q6',
      unit: 1,
      category: 'Phát âm & Trọng âm',
      type: 'MCQ',
      instruction:
        'PART II. LANGUAGE — Choose the word whose underlined part is pronounced differently from the others.',
      questionText: '6. Choose the word with a different underlined sound:',
      options: ['perf[u]o[/u]rm', 'r[u]o[/u]cky', 'b[u]o[/u]ring', 'imp[u]o[/u]rtant'],
      correctAnswer: 'r[u]o[/u]cky',
      explanation:
        'B. rocky /ˈrɒki/ có chữ "o" phát âm là /ɒ/; các từ A. perform /pəˈfɔːm/, C. boring /ˈbɔːrɪŋ/, D. important /ɪmˈpɔːtnt/ đều có phần gạch chân phát âm là /ɔː/ → Chọn B.',
    },
    {
      id: 'se7_q7',
      unit: 2,
      category: 'Phát âm & Trọng âm',
      type: 'MCQ',
      instruction:
        'PART II. LANGUAGE — Choose the word whose underlined part is pronounced differently from the others.',
      questionText: '7. Choose the word with a different underlined sound:',
      options: ['leave[u]s[/u]', 'enjoy[u]s[/u]', 'pollute[u]s[/u]', 'avoid[u]s[/u]'],
      correctAnswer: 'pollute[u]s[/u]',
      explanation:
        'Quy tắc phát âm đuôi -s: tận cùng là âm vô thanh /t/ → đọc /s/ (C. pollutes /pəˈluːts/). Các từ A. leaves /liːvz/, B. enjoys /ɪnˈdʒɔɪz/, D. avoids /əˈvɔɪdz/ tận cùng là âm hữu thanh nên đọc là /z/ → Chọn C.',
    },
    {
      id: 'se7_q8',
      unit: 5,
      category: 'Phát âm & Trọng âm',
      type: 'MCQ',
      instruction:
        'PART II. LANGUAGE — Choose the word whose underlined part is pronounced differently from the others.',
      questionText: '8. Choose the word with a different underlined sound:',
      options: ['happen[u]ed[/u]', 'appear[u]ed[/u]', 'erupt[u]ed[/u]', 'destroy[u]ed[/u]'],
      correctAnswer: 'erupt[u]ed[/u]',
      explanation:
        'Quy tắc phát âm đuôi -ed: động từ tận cùng là /t/, /d/ → đọc /ɪd/ (C. erupted /ɪˈrʌptɪd/). Các từ A. happened /ˈhæpənd/, B. appeared /əˈpɪəd/, D. destroyed /dɪˈstrɔɪd/ tận cùng là âm hữu thanh nên đọc là /d/ → Chọn C.',
    },

    // =========================================================================
    // PART IIB. WORD STRESS (QUESTIONS 9–10)
    // =========================================================================
    {
      id: 'se7_q9',
      unit: 2,
      category: 'Phát âm & Trọng âm',
      type: 'MCQ',
      instruction:
        'Choose the word whose primary stress is placed differently from the others.',
      questionText: '9. Choose the word with a different primary stress position:',
      options: ['design', 'village', 'shelter', 'province'],
      correctAnswer: 'design',
      explanation:
        'A. design /dɪˈzaɪn/ nhấn trọng âm âm tiết thứ 2; các danh từ hai âm tiết B. village /ˈvɪlɪdʒ/, C. shelter /ˈʃeltər/, D. province /ˈprɒvɪns/ đều nhấn âm tiết thứ 1 → Chọn A.',
    },
    {
      id: 'se7_q10',
      unit: 4,
      category: 'Phát âm & Trọng âm',
      type: 'MCQ',
      instruction:
        'Choose the word whose primary stress is placed differently from the others.',
      questionText: '10. Choose the word with a different primary stress position:',
      options: ['important', 'historic', 'exciting', 'beautiful'],
      correctAnswer: 'beautiful',
      explanation:
        'D. beautiful /ˈbjuːtɪfl/ nhấn trọng âm âm tiết thứ 1; các tính từ A. important /ɪmˈpɔːtnt/, B. historic /hɪˈstɒrɪk/, C. exciting /ɪkˈsaɪtɪŋ/ đều nhấn âm tiết thứ 2 → Chọn D.',
    },

    // =========================================================================
    // PART IIC. MULTIPLE CHOICE — VOCABULARY, GRAMMAR & COMMUNICATION (Q11–20)
    // =========================================================================
    {
      id: 'se7_q11',
      unit: 4,
      category: 'Từ vựng & Giao tiếp',
      type: 'MCQ',
      instruction: 'Choose the best option (A, B, C, or D) to complete each sentence.',
      questionText:
        '11. Many people love going to Hội An for its _____________ buildings. They are old and unique.',
      options: ['modern', 'historic', 'friendly', 'busy'],
      correctAnswer: 'historic',
      explanation:
        'Câu sau giải thích "They are old and unique" (chúng cổ kính và độc đáo) → cần tính từ "historic" (mang tính lịch sử, cổ kính). Các đáp án khác: modern (hiện đại), friendly (thân thiện), busy (bận rộn) không phù hợp → Chọn B.',
    },
    {
      id: 'se7_q12',
      unit: 6,
      category: 'Từ vựng & Giao tiếp',
      type: 'MCQ',
      instruction: 'Choose the best option (A, B, C, or D) to complete each sentence.',
      questionText:
        '12. The building _________ while my family was sleeping at this time yesterday.',
      options: ['shook', 'blew', 'erupted', 'overflowed'],
      correctAnswer: 'shook',
      explanation:
        'Chủ ngữ là "The building" (tòa nhà) → dùng động từ "shake → shook" (rung lắc). Các động từ khác: blew (thổi - gió), erupted (phun trào - núi lửa), overflowed (tràn bờ - nước/sông) → Chọn A.',
    },
    {
      id: 'se7_q13',
      unit: 1,
      category: 'Ngữ pháp',
      type: 'MCQ',
      instruction: 'Choose the best option (A, B, C, or D) to complete each sentence.',
      questionText: '13. Kim is planning __________ the Times Square in New York City.',
      options: ['visit', 'visits', 'to visit', 'visiting'],
      correctAnswer: 'to visit',
      explanation:
        'Cấu trúc động từ: "plan + to V-infinitive" (lên kế hoạch làm gì) → "is planning to visit" → Chọn C.',
    },
    {
      id: 'se7_q14',
      unit: 5,
      category: 'Ngữ pháp',
      type: 'MCQ',
      instruction: 'Choose the best option (A, B, C, or D) to complete each sentence.',
      questionText:
        '14. In May 2010, heavy rains caused floods in _____ Nashville, the USA. The flood waters covered all the areas of _________ city.',
      options: ['the / the', 'the / a', '- / a', '- / the'],
      correctAnswer: '- / the',
      explanation:
        'Chỗ trống 1: Trước tên thành phố riêng "Nashville" không dùng mạo từ (zero article "-"). Chỗ trống 2: "city" đã xác định rõ là thành phố Nashville vừa nhắc ở câu trước nên dùng mạo từ xác định "the" → Chọn D.',
    },
    {
      id: 'se7_q15',
      unit: 1,
      category: 'Ngữ pháp',
      type: 'MCQ',
      instruction: 'Choose the best option (A, B, C, or D) to complete each sentence.',
      questionText: '15. I suggest _________ clean-up events at the beach every week.',
      options: ['join', 'joins', 'to join', 'joining'],
      correctAnswer: 'joining',
      explanation:
        'Cấu trúc gợi ý: "suggest + V-ing" (đề xuất làm việc gì) → "suggest joining" → Chọn D.',
    },
    {
      id: 'se7_q16',
      unit: 6,
      category: 'Từ vựng & Giao tiếp',
      type: 'MCQ',
      instruction: 'Choose the best option (A, B, C, or D) to complete each sentence.',
      questionText:
        '16. John: "Hey, did you hear about the plane crash yesterday? Many people were lost." — Sarah: "________________"',
      options: [
        'How terrible!',
        "It's nice of you to say so.",
        'Thank you.',
        "I'm well.",
      ],
      correctAnswer: 'How terrible!',
      explanation:
        'John thông báo tin buồn về vụ tai nạn máy bay khiến nhiều người thiệt mạng → Sarah bày tỏ sự bàng hoàng, cảm thông: "How terrible!" (Thật kinh khủng!). Các đáp án khác dùng để cảm ơn hoặc đáp lại lời khen/hỏi thăm → Chọn A.',
    },
    {
      id: 'se7_q17',
      unit: 6,
      category: 'Ngữ pháp',
      type: 'MCQ',
      instruction: 'Choose the best option (A, B, C, or D) to complete each sentence.',
      questionText:
        '17. The emergency lighting __________ as soon as the electricity _________ cut.',
      options: ['work / is', 'will work / will be', 'will work / is', 'work / will be'],
      correctAnswer: 'will work / is',
      explanation:
        'Mệnh đề trạng ngữ chỉ thời gian trong tương lai: S + will + V (tương lai đơn) + as soon as + S + V (hiện tại đơn). Chủ ngữ "electricity" ở thể bị động hiện tại đơn là "is cut" → "will work / is" → Chọn C.',
    },
    {
      id: 'se7_q18',
      unit: 6,
      category: 'Ngữ pháp',
      type: 'MCQ',
      instruction: 'Choose the best option (A, B, C, or D) to complete each sentence.',
      questionText:
        '18. The documentary about the Titanic shipwreck ___________ at 8 p.m on Channel 4.',
      options: ['starts', 'is going to start', 'will start', 'is starting'],
      correctAnswer: 'starts',
      explanation:
        'Dùng thì Hiện tại đơn (Present Simple) để diễn tả lịch trình, thời gian biểu cố định (lịch phát sóng truyền hình, tàu xe, chuyến bay). Chủ ngữ số ít "The documentary" → "starts" → Chọn A.',
    },
    {
      id: 'se7_q19',
      unit: 3,
      category: 'Từ vựng & Giao tiếp',
      type: 'MCQ',
      instruction: 'Choose the best option (A, B, C, or D) to complete each sentence.',
      questionText: '19. Everybody was ___________ when the disaster happened.',
      options: ['terrified', 'relieved', 'relaxed', 'excited'],
      correctAnswer: 'terrified',
      explanation:
        'Khi thảm họa xảy ra ("when the disaster happened"), mọi người đều kinh hãi → "terrified" (khiếp sợ, hoảng hốt). Các đáp án khác: relieved (nhẹ nhõm), relaxed (thư giãn), excited (hào hứng) → Chọn A.',
    },
    {
      id: 'se7_q20',
      unit: 2,
      category: 'Từ vựng & Giao tiếp',
      type: 'MCQ',
      instruction: 'Choose the best option (A, B, C, or D) to complete each sentence.',
      questionText:
        '20. The town was ________ with a lot of volunteers from different places.',
      options: ['quiet', 'crowded', 'beautiful', 'empty'],
      correctAnswer: 'crowded',
      explanation:
        'Cụm tính từ đi với giới từ "with": "be crowded with + N" (đông đúc, chật kín cái gì/ai) → Thị trấn đông kín tình nguyện viên từ nhiều nơi đến → Chọn B.',
    },

    // =========================================================================
    // PART IID. WORD FORM (QUESTIONS 21–25)
    // =========================================================================
    {
      id: 'se7_q21',
      unit: 2,
      category: 'Từ vựng & Giao tiếp',
      type: 'FILL_BLANK',
      instruction: 'Give the correct form of the word in brackets to complete each sentence.',
      questionText:
        "21. Henry doesn't like living in the cities because there's too much _______ in the air. (POLLUTE)",
      correctAnswer: 'pollution',
      hint: 'Sau "too much" cần một danh từ không đếm được từ gốc POLLUTE.',
      explanation:
        'Sau "too much" cần danh từ không đếm được. Động từ "pollute" (làm ô nhiễm) → danh từ "pollution" (sự ô nhiễm). Dịch: Henry không thích sống ở thành phố vì có quá nhiều ô nhiễm trong không khí.',
    },
    {
      id: 'se7_q22',
      unit: 4,
      category: 'Từ vựng & Giao tiếp',
      type: 'FILL_BLANK',
      instruction: 'Give the correct form of the word in brackets to complete each sentence.',
      questionText:
        '22. We can save many endangered animals if we stop _________ hunting. (LEGAL)',
      correctAnswer: 'illegal',
      hint: 'Thêm tiền tố phủ định vào "legal" để mang nghĩa "trái phép, bất hợp pháp".',
      explanation:
        'Trước danh từ "hunting" (việc săn bắn) cần tính từ mang nghĩa tiêu cực (chúng ta có thể cứu động vật nguy cấp nếu chấm dứt nạn săn bắn trái phép) → "illegal" (bất hợp pháp).',
    },
    {
      id: 'se7_q23',
      unit: 2,
      category: 'Từ vựng & Giao tiếp',
      type: 'FILL_BLANK',
      instruction: 'Give the correct form of the word in brackets to complete each sentence.',
      questionText:
        '23. In West End, you can enjoy the _______ city life and go shopping in the crowded high streets. (EXCITE)',
      correctAnswer: 'exciting',
      hint: 'Tính từ mô tả bản chất thú vị/sôi động của danh từ "city life" dùng đuôi -ing.',
      explanation:
        'Trước cụm danh từ "city life" cần tính từ đuôi -ing để mô tả bản chất của sự vật/cuộc sống → "exciting" (thú vị, sôi động). Không dùng "excited" (chỉ cảm xúc của người).',
    },
    {
      id: 'se7_q24',
      unit: 6,
      category: 'Từ vựng & Giao tiếp',
      type: 'FILL_BLANK',
      instruction: 'Give the correct form of the word in brackets to complete each sentence.',
      questionText:
        '24. Everyone was relieved after the __________ put out the fire. (FIRE)',
      correctAnswer: 'firefighter',
      acceptableAnswers: ['firefighters', 'fire-fighter', 'fire-fighters'],
      hint: 'Danh từ chỉ người làm nhiệm vụ dập tắt đám cháy ("put out the fire").',
      explanation:
        'Sau mạo từ "the" và trước động từ "put out" (dập tắt đám cháy) cần danh từ chỉ người lính cứu hỏa → "firefighter" (hoặc dạng số nhiều "firefighters").',
    },
    {
      id: 'se7_q25',
      unit: 3,
      category: 'Từ vựng & Giao tiếp',
      type: 'FILL_BLANK',
      instruction: 'Give the correct form of the word in brackets to complete each sentence.',
      questionText:
        '25. Dolphins are friendly animals, but you must be ________ when you are around them. (CARE)',
      correctAnswer: 'careful',
      hint: 'Sau "must be" cần một tính từ mang nghĩa "cẩn thận".',
      explanation:
        'Sau động từ to-be ("must be") cần một tính từ. Theo ngữ cảnh (tuy cá heo thân thiện nhưng bạn vẫn phải cẩn thận khi ở gần chúng) → "careful" (cẩn thận).',
    },

    // =========================================================================
    // PART IIIA. READING CLOZE — GLOBAL WARMING (QUESTIONS 26–30)
    // =========================================================================
    {
      id: 'se7_q26',
      unit: 6,
      category: 'Đọc hiểu',
      type: 'MCQ',
      instruction:
        'PART III. READING — Read the passage about Global Warming and choose the best option (A, B, C, or D) for each blank.',
      passageTitle: 'GLOBAL WARMING',
      passageText: GLOBAL_WARMING_CLOZE_PASSAGE,
      questionText: '26. Choose the best word for blank (26): "Many natural (26) __________, such as floods, storms and heat waves..."',
      options: ['crashes', 'disasters', 'accidents', 'experiences'],
      correctAnswer: 'disasters',
      explanation:
        'Cụm danh từ cố định: "natural disasters" (thiên tai / thảm họa tự nhiên) — tiếp nối bằng các ví dụ lũ lụt, bão, sóng nhiệt → Chọn B. disasters.',
    },
    {
      id: 'se7_q27',
      unit: 6,
      category: 'Đọc hiểu',
      type: 'MCQ',
      instruction:
        'PART III. READING — Read the passage about Global Warming and choose the best option (A, B, C, or D) for each blank.',
      passageTitle: 'GLOBAL WARMING',
      passageText: GLOBAL_WARMING_CLOZE_PASSAGE,
      questionText: '27. Choose the best word for blank (27): "...and makes storms (27) __________ even stronger."',
      options: ['become', 'becomes', 'to become', 'becoming'],
      correctAnswer: 'become',
      explanation:
        'Cấu trúc sai khiến với "make": "make + O + V-bare (nguyên mẫu không to)" → "makes storms become even stronger" (khiến những cơn bão trở nên mạnh hơn nữa) → Chọn A. become.',
    },
    {
      id: 'se7_q28',
      unit: 6,
      category: 'Đọc hiểu',
      type: 'MCQ',
      instruction:
        'PART III. READING — Read the passage about Global Warming and choose the best option (A, B, C, or D) for each blank.',
      passageTitle: 'GLOBAL WARMING',
      passageText: GLOBAL_WARMING_CLOZE_PASSAGE,
      questionText: '28. Choose the best word for blank (28): "When ice caps melt, the sea level will (28) __________..."',
      options: ['dry up', 'disappear', 'rise', 'pollute'],
      correctAnswer: 'rise',
      explanation:
        'Khi băng ở hai cực tan chảy, mực nước biển sẽ dâng lên → "the sea level will rise". Các đáp án khác: dry up (khô cạn), disappear (biến mất), pollute (gây ô nhiễm) → Chọn C. rise.',
    },
    {
      id: 'se7_q29',
      unit: 5,
      category: 'Đọc hiểu',
      type: 'MCQ',
      instruction:
        'PART III. READING — Read the passage about Global Warming and choose the best option (A, B, C, or D) for each blank.',
      passageTitle: 'GLOBAL WARMING',
      passageText: GLOBAL_WARMING_CLOZE_PASSAGE,
      questionText: '29. Choose the best word for blank (29): "...global warming also causes changes in (29) __________ environment..."',
      options: ['a', 'an', 'the', '–'],
      correctAnswer: 'the',
      explanation:
        'Danh từ "environment" khi chỉ môi trường tự nhiên chung trên Trái Đất luôn đi với mạo từ xác định "the" → "in the environment" → Chọn C. the.',
    },
    {
      id: 'se7_q30',
      unit: 6,
      category: 'Đọc hiểu',
      type: 'MCQ',
      instruction:
        'PART III. READING — Read the passage about Global Warming and choose the best option (A, B, C, or D) for each blank.',
      passageTitle: 'GLOBAL WARMING',
      passageText: GLOBAL_WARMING_CLOZE_PASSAGE,
      questionText: '30. Choose the best word for blank (30): "Many animals are now threatened by habitat (30) __________."',
      options: ['loss', 'lost', 'lose', 'loose'],
      correctAnswer: 'loss',
      explanation:
        'Cụm danh từ ghép quen thuộc về môi trường: "habitat loss" (sự mất môi trường sống). "loss" (n) là danh từ; "lose" (v), "lost" (V2/V3/adj), "loose" (adj: lỏng lẻo) → Chọn A. loss.',
    },

    // =========================================================================
    // PART IIIB. READING COMPREHENSION — RIGHT / WRONG (QUESTIONS 31–35)
    // =========================================================================
    {
      id: 'se7_q31',
      unit: 4,
      category: 'Đọc hiểu',
      type: 'MCQ',
      instruction:
        'Read the passage about The Skeleton Coast and decide whether each statement is Right (R) or Wrong (W).',
      passageTitle: 'The Skeleton Coast',
      passageText: SKELETON_COAST_PASSAGE,
      questionText: '31. People found many bones of animals and humans along the coast.',
      options: ['Right (R)', 'Wrong (W)'],
      correctAnswer: 'Right (R)',
      explanation:
        'Thông tin đoạn 1: "people found many bones from whales and seals there. There were also a lot of human bones along the coast." (Người ta tìm thấy nhiều xương cá voi, hải cẩu và cả xương người dọc bờ biển) → Đúng (Right).',
    },
    {
      id: 'se7_q32',
      unit: 4,
      category: 'Đọc hiểu',
      type: 'MCQ',
      instruction:
        'Read the passage about The Skeleton Coast and decide whether each statement is Right (R) or Wrong (W).',
      passageTitle: 'The Skeleton Coast',
      passageText: SKELETON_COAST_PASSAGE,
      questionText: '32. Skeleton Coast is a favourite place for sailors.',
      options: ['Right (R)', 'Wrong (W)'],
      correctAnswer: 'Wrong (W)',
      explanation:
        'Thông tin đoạn 1: "When sailors hear about the Skeleton Coast, they are usually terrified." (Khi thủy thủ nghe đến Bờ biển Bộ Xương, họ thường rất khiếp sợ, không phải nơi yêu thích) → Sai (Wrong).',
    },
    {
      id: 'se7_q33',
      unit: 6,
      category: 'Đọc hiểu',
      type: 'MCQ',
      instruction:
        'Read the passage about The Skeleton Coast and decide whether each statement is Right (R) or Wrong (W).',
      passageTitle: 'The Skeleton Coast',
      passageText: SKELETON_COAST_PASSAGE,
      questionText: '33. A strong storm caused the shipwreck of The Gertrud Woermann II.',
      options: ['Right (R)', 'Wrong (W)'],
      correctAnswer: 'Right (R)',
      explanation:
        'Thông tin đoạn 2: "a ship called The Gertrud Woermann II sank and disappeared into the ocean... when it was destroyed by a strong storm." (Con tàu bị đánh đắm bởi một cơn bão lớn) → Đúng (Right).',
    },
    {
      id: 'se7_q34',
      unit: 6,
      category: 'Đọc hiểu',
      type: 'MCQ',
      instruction:
        'Read the passage about The Skeleton Coast and decide whether each statement is Right (R) or Wrong (W).',
      passageTitle: 'The Skeleton Coast',
      passageText: SKELETON_COAST_PASSAGE,
      questionText: '34. Parts of The Winston disappeared completely after the shipwreck.',
      options: ['Right (R)', 'Wrong (W)'],
      correctAnswer: 'Wrong (W)',
      explanation:
        'Thông tin đoạn 2: "The Winston was another shipwreck off the Skeleton Coast... People can still see parts of the ship along the coast." (Người ta vẫn có thể nhìn thấy các mảnh vỡ của con tàu dọc bờ biển, không hề biến mất hoàn toàn) → Sai (Wrong).',
    },
    {
      id: 'se7_q35',
      unit: 4,
      category: 'Đọc hiểu',
      type: 'MCQ',
      instruction:
        'Read the passage about The Skeleton Coast and decide whether each statement is Right (R) or Wrong (W).',
      passageTitle: 'The Skeleton Coast',
      passageText: SKELETON_COAST_PASSAGE,
      questionText: '35. The Bom Jesus was a Spanish ship.',
      options: ['Right (R)', 'Wrong (W)'],
      correctAnswer: 'Wrong (W)',
      explanation:
        'Thông tin đoạn 3: "Most of the coins were of Spanish origin. However, it is believed that the ship came from Portugal..." (Phần lớn đồng tiền vàng có nguồn gốc Tây Ban Nha, nhưng con tàu Bom Jesus đến từ Bồ Đào Nha) → Sai (Wrong).',
    },

    // =========================================================================
    // PART IVA. WORD REARRANGEMENT (QUESTIONS 36–37)
    // =========================================================================
    {
      id: 'se7_q36',
      unit: 1,
      category: 'Viết & Sắp xếp câu',
      type: 'REARRANGE',
      instruction:
        'PART IV. WRITING — Rearrange the given words to make a complete and meaningful sentence.',
      questionText: '36. wants / landscape / to / brother / become / a / gardener. / My',
      segments: ['wants', 'landscape', 'to', 'brother', 'become', 'a', 'gardener.', 'My'],
      correctAnswer: 'My brother wants to become a landscape gardener.',
      hint: 'Chủ ngữ "My brother" + động từ "wants to become" + nghề nghiệp "a landscape gardener."',
      explanation:
        'Cấu trúc: S + want + to V (muốn làm gì). Cụm danh từ nghề nghiệp: "a landscape gardener" (người làm vườn cảnh quan) → My brother wants to become a landscape gardener.',
    },
    {
      id: 'se7_q37',
      unit: 6,
      category: 'Viết & Sắp xếp câu',
      type: 'REARRANGE',
      instruction:
        'PART IV. WRITING — Rearrange the given words to make a complete and meaningful sentence.',
      questionText: '37. Lily / in / explosion / was / when / the / reading / happened. / library / the',
      segments: ['Lily', 'in', 'explosion', 'was', 'when', 'the', 'reading', 'happened.', 'library', 'the'],
      correctAnswer: 'Lily was reading in the library when the explosion happened.',
      hint: 'Thì Quá khứ tiếp diễn ("was reading in the library") kết hợp "when" + Quá khứ đơn ("the explosion happened.").',
      explanation:
        'Hành động đang xảy ra (Quá khứ tiếp diễn: Lily was reading in the library) thì có hành động khác cắt ngang (Quá khứ đơn sau when: when the explosion happened) → Lily was reading in the library when the explosion happened.',
    },

    // =========================================================================
    // PART IVB. SENTENCE TRANSFORMATION (QUESTIONS 38–40)
    // =========================================================================
    {
      id: 'se7_q38',
      unit: 6,
      category: 'Viết & Sắp xếp câu',
      type: 'FILL_BLANK',
      instruction:
        'Rewrite the following sentences without changing their meaning, using the given words.',
      questionText:
        "38. If we don't stop illegal pet trade, many animals will be endangered.\n=> Unless _______________________________________.",
      correctAnswer: 'Unless we stop illegal pet trade, many animals will be endangered.',
      acceptableAnswers: [
        'Unless we stop the illegal pet trade, many animals will be endangered.',
        'we stop illegal pet trade, many animals will be endangered',
        'we stop illegal pet trade, many animals will be endangered.',
        'we stop the illegal pet trade, many animals will be endangered',
        'we stop the illegal pet trade, many animals will be endangered.',
      ],
      hint: 'Unless = If ... not. Bỏ "don\'t" ở mệnh đề điều kiện và giữ nguyên mệnh đề chính.',
      explanation:
        'Công thức chuyển đổi câu điều kiện loại 1: "If + S + don\'t/doesn\'t + V..." = "Unless + S + V(s/es)..." (Trừ khi... / Nếu không...) → Unless we stop illegal pet trade, many animals will be endangered.',
    },
    {
      id: 'se7_q39',
      unit: 1,
      category: 'Viết & Sắp xếp câu',
      type: 'FILL_BLANK',
      instruction:
        'Rewrite the following sentences without changing their meaning, using the given words.',
      questionText:
        "39. My parents don't like living in the city because there's too much traffic.\n=> My parents hate _______________________________.",
      correctAnswer: "My parents hate living in the city because there's too much traffic.",
      acceptableAnswers: [
        'My parents hate living in the city because there is too much traffic.',
        "living in the city because there's too much traffic",
        "living in the city because there's too much traffic.",
        'living in the city because there is too much traffic',
        'living in the city because there is too much traffic.',
      ],
      hint: 'Thay "don\'t like + V-ing" bằng "hate + V-ing" và giữ nguyên vế nguyên nhân.',
      explanation:
        'Cấu trúc Unit 1: "don\'t like + V-ing" = "hate + V-ing" (ghét làm gì) → My parents hate living in the city because there\'s too much traffic.',
    },
    {
      id: 'se7_q40',
      unit: 6,
      category: 'Viết & Sắp xếp câu',
      type: 'FILL_BLANK',
      instruction:
        'Rewrite the following sentences without changing their meaning, using the given words.',
      questionText:
        "40. Don't use your car too much, or you'll make the air more polluted.\n=> If you ______________________________________.",
      correctAnswer: "If you use your car too much, you'll make the air more polluted.",
      acceptableAnswers: [
        'If you use your car too much, you will make the air more polluted.',
        "use your car too much, you'll make the air more polluted",
        "use your car too much, you'll make the air more polluted.",
        'use your car too much, you will make the air more polluted',
        'use your car too much, you will make the air more polluted.',
      ],
      hint: 'Câu mệnh lệnh phủ định "Don\'t + V, or + S + will..." chuyển thành "If you + V (khẳng định), S + will...".',
      explanation:
        'Chuyển câu mệnh lệnh với "or" sang câu điều kiện loại 1: "Don\'t use your car too much, or you\'ll..." (Đừng dùng ô tô quá nhiều, nếu không bạn sẽ...) = "If you use your car too much, you\'ll make the air more polluted." (Nếu bạn dùng ô tô quá nhiều, bạn sẽ làm không khí ô nhiễm hơn).',
    },
  ],
};
