import { GrammarTopic } from '../types';

export const GRAMMAR_TOPICS: GrammarTopic[] = [
  {
    id: 'g_u1',
    unitLabel: 'Unit 01 · Leisure Time',
    unitId: 1,
    title: 'Động từ chỉ sự yêu thích & ghét (+ V-ing / to V)',
    summary:
      'Dạng bài chiếm ít nhất 2–3 câu trong mọi đề thi Cuối kì 1: chia đúng V-ing hay to V và viết lại câu với các cụm tính từ sở thích.',
    keyTakeaway:
      'Mẹo nhớ nhanh: Nhóm "Mạnh & Cụm giới từ" (adore, detest, enjoy, fancy, mind + fond of, keen on, into, crazy about) CHỈ đi với V-ing!',
    rules: [
      {
        label: 'Chỉ cộng V-ing',
        formula: 'adore / enjoy / fancy / detest / mind / dislike + V-ing',
        example: 'Most students detest having homework at weekends.',
        note: 'Không bao giờ dùng "to V" sau 6 động từ này.',
      },
      {
        label: 'Cộng V-ing hoặc to V',
        formula: 'like / love / hate / prefer + V-ing / to V',
        example: 'People in the countryside prefer to eat / eating fresh food.',
        note: 'Nhưng khi so sánh thích A hơn B: prefer V-ing TO V-ing!',
      },
      {
        label: 'Cụm tính từ + giới từ',
        formula: 'be fond of / keen on / interested in / crazy about / into + V-ing',
        example: 'She is keen on hanging out with friends on Saturday.',
        note: 'Sau mọi giới từ (of, on, in, about, into) động từ BẮT BUỘC thêm -ing.',
      },
      {
        label: 'Cấu trúc Spend vs It takes',
        formula: 'S + spend + thời gian + V-ing  ⇔  It takes + O + thời gian + to V',
        example: 'I spend two hours doing my homework. = It takes me two hours to do it.',
        note: 'Rất hay ra trong phần viết lại câu tự luận.',
      },
    ],
    traps: [
      {
        wrong: 'She prefers hanging out than watching TV.',
        right: 'She prefers hanging out to watching TV.',
        reason: 'Prefer đi với giới từ TO (không dùng THAN) và hai vế phải song song V-ing.',
      },
      {
        wrong: 'Nam is interested about sports.',
        right: 'Nam is crazy about sports. / interested in sports.',
        reason: 'Học thuộc cặp giới từ cố định: fond OF, keen ON, interested IN, crazy ABOUT.',
      },
    ],
    miniQuiz: [
      {
        id: 'gq_u1_1',
        prompt: 'My brother spends lots of time surfing the net, but I am not ______ it.',
        options: ['about', 'to', 'into', 'in'],
        correctAnswer: 'into',
        explanation: 'Cụm "be into sth" mang nghĩa hứng thú, đam mê cái gì đó.',
      },
      {
        id: 'gq_u1_2',
        prompt: 'I detest ______ so early in the morning.',
        options: ['get up', 'getting up', 'gets up', 'to get up'],
        correctAnswer: 'getting up',
        explanation: 'Động từ "detest" (căm ghét) luôn đi với V-ing.',
      },
      {
        id: 'gq_u1_3',
        prompt: 'She prefers hanging out ______ TV.',
        options: ['to watch', 'than watching', 'to watching', 'than to watch'],
        correctAnswer: 'to watching',
        explanation: 'Cấu trúc so sánh sở thích: prefer + V-ing + to + V-ing.',
      },
      {
        id: 'gq_u1_4',
        prompt: 'Some students are keen ______ riding bicycles around the lake.',
        options: ['of', 'on', 'in', 'about'],
        correctAnswer: 'on',
        explanation: 'Cụm cố định: be keen on + V-ing = thích thú làm gì.',
      },
    ],
  },
  {
    id: 'g_u2',
    unitLabel: 'Unit 02 · Life in the Countryside',
    unitId: 2,
    title: 'So sánh hơn của Trạng từ (Comparative Adverbs)',
    summary:
      'Phân biệt khi nào dùng tính từ (sau be/look/seem) và khi nào dùng trạng từ (bổ nghĩa cho động từ thường như drive, speak, work, react).',
    keyTakeaway:
      'Thấy động từ thường (drive, run, speak, work) + "than" → BẮT BUỘC dùng TRẠNG TỪ so sánh hơn (more carefully / faster / better), KHÔNG dùng tính từ!',
    rules: [
      {
        label: 'Trạng từ ngắn (1 âm tiết)',
        formula: 'V + adv-er + than (faster, harder, earlier, later, higher)',
        example: 'The young farmer works faster than the old one.',
        note: 'Chú ý: "early" có 2 âm tiết tận cùng -y vẫn đổi thành "earlier"!',
      },
      {
        label: 'Trạng từ dài (tận cùng -ly)',
        formula: 'V + more / less + adv + than',
        example: 'After his accident, now he is driving more carefully.',
        note: 'Không bao giờ thêm "-er" vào đuôi "-ly" (sai: quicklier, carefullier).',
      },
      {
        label: 'Trạng từ bất quy tắc',
        formula: 'well → better  |  badly → worse  |  far → farther / further',
        example: 'He did the chemistry test worse than the physics test.',
        note: 'Rất hay bẫy học sinh viết "more badly" hoặc "badder".',
      },
      {
        label: 'Viết lại câu không bằng → hơn',
        formula: 'A + not V + as + adv + as + B  ⇔  B + V + adv so sánh hơn + than + A',
        example: 'Mai doesn’t dance as beautifully as Hoa. → Hoa dances more beautifully than Mai.',
        note: 'Đổi vị trí 2 chủ ngữ khi chuyển từ "not as...as" sang "more...than".',
      },
    ],
    traps: [
      {
        wrong: 'City people react quicklier to changes than countryside people.',
        right: 'City people react more quickly to changes than countryside people.',
        reason: '"quickly" là trạng từ có đuôi -ly nên phải dùng "more quickly".',
      },
      {
        wrong: 'They work very hardly on the paddy fields.',
        right: 'They work very hard on the paddy fields.',
        reason: '"hard" vừa là tính từ vừa là trạng từ (chăm chỉ); "hardly" nghĩa là hầu như không!',
      },
    ],
    miniQuiz: [
      {
        id: 'gq_u2_1',
        prompt: 'After his accident last month, now he is driving ______.',
        options: ['more careful', 'careful', 'more carefully', 'carefullier'],
        correctAnswer: 'more carefully',
        explanation: 'Bổ nghĩa cho động từ thường "driving" phải dùng trạng từ "carefully" → so sánh hơn là "more carefully".',
      },
      {
        id: 'gq_u2_2',
        prompt: 'The student did the chemistry test ______ than the physics test.',
        options: ['more badly', 'badder', 'worse', 'as bad as'],
        correctAnswer: 'worse',
        explanation: 'So sánh hơn bất quy tắc của trạng từ "badly" là "worse".',
      },
      {
        id: 'gq_u2_3',
        prompt: 'People in the countryside live ______ than those in the city.',
        options: ['happy', 'happily', 'more happily', 'less happy'],
        correctAnswer: 'more happily',
        explanation: 'Động từ thường "live" đi với trạng từ "happily" → so sánh hơn là "more happily".',
      },
      {
        id: 'gq_u2_4',
        prompt: 'She came to the party ______ than her friends.',
        options: ['later', 'more lately', 'more late', 'lately'],
        correctAnswer: 'later',
        explanation: 'Trạng từ ngắn "late" có dạng so sánh hơn là "later" ("lately" nghĩa là gần đây).',
      },
    ],
  },
  {
    id: 'g_u3',
    unitLabel: 'Unit 03 · Teenagers',
    unitId: 3,
    title: 'Câu ghép, Liên từ & Trạng từ liên kết',
    summary:
      'Cách nối 2 mệnh đề độc lập sao cho đúng cả nghĩa lẫn dấu câu — điểm khác biệt quyết định giữa "but" và "however", "so" và "therefore".',
    keyTakeaway:
      'Nhìn DẤU CÂU trước chỗ trống! Thấy dấu phẩy ( , ) → chọn and / but / or / so. Thấy dấu chấm phẩy và dấu phẩy ( ; ______, ) → chọn however / therefore / otherwise!',
    rules: [
      {
        label: 'Liên từ kết hợp (dấu phẩy)',
        formula: 'Mệnh đề 1, + and / but / or / so + Mệnh đề 2',
        example: 'He was very busy, but he spent the whole day helping me.',
        note: 'and (và), but (nhưng), or (hoặc/nếu không thì), so (vì vậy).',
      },
      {
        label: 'Trạng từ liên kết (chấm phẩy)',
        formula: 'Mệnh đề 1; + however / therefore / otherwise / moreover, + Mệnh đề 2',
        example: 'Tom worked harder than Mi; however, he got worse results.',
        note: 'however = tuy nhiên; therefore = vì vậy; otherwise = nếu không thì.',
      },
      {
        label: 'Phân biệt Although vs In spite of',
        formula: 'Although / Even though + S + V  |  In spite of / Despite + N / V-ing',
        example: 'Although the weather is bad, farmers still work on their fields.',
        note: 'Đằng sau có Chủ ngữ + Động từ thì BẮT BUỘC chọn Although / Because.',
      },
      {
        label: 'Phân biệt Because vs Because of',
        formula: 'Because / As + S + V  |  Because of / Due to + N / V-ing',
        example: 'Students prefer modern technology as it helps them learn conveniently.',
        note: 'Lưu ý: "as" trong câu nguyên nhân đồng nghĩa với "because".',
      },
    ],
    traps: [
      {
        wrong: 'Tom worked harder than Mi; so, he got worse results.',
        right: 'Tom worked harder than Mi; however, he got worse results.',
        reason: 'Vừa trái nghĩa (chăm hơn nhưng điểm thấp hơn) vừa có dấu chấm phẩy + phẩy → chỉ dùng however.',
      },
      {
        wrong: 'In spite of the weather is bad, farmers still work.',
        right: 'Although the weather is bad, farmers still work.',
        reason: '"the weather is bad" là một mệnh đề hoàn chỉnh (S+V), không thể dùng sau In spite of.',
      },
    ],
    miniQuiz: [
      {
        id: 'gq_u3_1',
        prompt: 'Tom worked harder than Mi; ______, he got worse results in the exam.',
        options: ['so', 'however', 'and', 'therefore'],
        correctAnswer: 'however',
        explanation: 'Hai vế tương phản và có cặp dấu "; ______, " nên chọn trạng từ liên kết "however".',
      },
      {
        id: 'gq_u3_2',
        prompt: '______ the weather is bad, farmers still work on their fields.',
        options: ['In spite of', 'Although', 'Because of', 'However'],
        correctAnswer: 'Although',
        explanation: 'Theo sau là mệnh đề "the weather is bad" và mang nghĩa nhượng bộ → chọn "Although".',
      },
      {
        id: 'gq_u3_3',
        prompt: 'Lac Long Quan missed his life in the sea; ______, he took 50 sons back there.',
        options: ['therefore', 'however', 'moreover', 'otherwise'],
        correctAnswer: 'therefore',
        explanation: 'Quan hệ nguyên nhân – kết quả kèm dấu "; ______, " → chọn "therefore" (vì vậy).',
      },
      {
        id: 'gq_u3_4',
        prompt: 'Students prefer modern technology ______ it can help them learn conveniently.',
        options: ['as', 'because of', 'due to', 'such as'],
        correctAnswer: 'as',
        explanation: 'Sau chỗ trống là một mệnh đề (S + V) chỉ nguyên nhân → chọn "as" (= because).',
      },
    ],
  },
  {
    id: 'g_u4',
    unitLabel: 'Unit 04 · Ethnic Groups of Viet Nam',
    unitId: 4,
    title: 'Câu hỏi Wh- & Danh từ đếm được / không đếm được',
    summary:
      'Cách đặt câu hỏi với trợ động từ (Do/Does/Did/Can) và chọn đúng lượng từ (many, much, a few, a little, some) theo loại danh từ.',
    keyTakeaway:
      'Danh từ Đếm được số nhiều (friends, ethnic groups) → many / few / a few. Danh từ Không đếm được (information, water, livestock) → much / little / a little!',
    rules: [
      {
        label: 'Công thức đặt câu hỏi',
        formula: 'Wh-word + do / does / did / modal + S + V (nguyên mẫu)?',
        example: 'Where can we find the most beautiful terraced fields?',
        note: 'Khi đã mượn "Did" thì động từ chính PHẢI trả về nguyên mẫu (Did you attend...?).',
      },
      {
        label: 'Hỏi số lượng',
        formula: 'How many + N(số nhiều) + are there...?  |  How much + N(không đếm được)...?',
        example: 'How many Katu people are there in Viet Nam?',
        note: 'Nhớ đảo "are there" trong câu hỏi từ "There are about 74,000...".',
      },
      {
        label: 'Lượng từ đếm được',
        formula: 'many / a few (một vài) / few (rất ít, hầu như không) + Ns',
        example: 'She isn’t very popular. She has few friends.',
        note: '"few" mang nghĩa tiêu cực (rất ít); "a few" mang nghĩa tích cực (có một vài).',
      },
      {
        label: 'Lượng từ không đếm được',
        formula: 'much / a little / little / some + N (không đếm được)',
        example: 'I am searching for some information about the Van Kieu.',
        note: '"information" là danh từ KHÔNG đếm được → không dùng a / an / many.',
      },
    ],
    traps: [
      {
        wrong: 'I am searching for an information about the Van Kieu.',
        right: 'I am searching for some information about the Van Kieu.',
        reason: '"information" không đếm được nên tuyệt đối không đi với "a / an / many".',
      },
      {
        wrong: 'Did you attended the Ban Flower Festival last year?',
        right: 'Did you attend the Ban Flower Festival last year?',
        reason: 'Đã có trợ động từ "Did" đứng đầu, động từ "attend" phải bỏ "-ed".',
      },
    ],
    miniQuiz: [
      {
        id: 'gq_u4_1',
        prompt: 'She isn’t very popular. She has ______ friends.',
        options: ['few', 'much', 'little', 'many'],
        correctAnswer: 'few',
        explanation: '"friends" là danh từ đếm được số nhiều và ngữ cảnh không nổi tiếng (rất ít bạn) → chọn "few".',
      },
      {
        id: 'gq_u4_2',
        prompt: 'I am searching for ______ information about the lifestyle of the Van Kieu.',
        options: ['some', 'an', 'many', 'a'],
        correctAnswer: 'some',
        explanation: '"information" không đếm được nên chỉ đi được với "some".',
      },
      {
        id: 'gq_u4_3',
        prompt: '______ do the cattle provide the Tay? — Milk, meat, and clothing.',
        options: ['Why', 'What', 'When', 'Where'],
        correctAnswer: 'What',
        explanation: 'Câu trả lời chỉ sự vật (sữa, thịt, quần áo) nên từ để hỏi là "What".',
      },
      {
        id: 'gq_u4_4',
        prompt: 'Vietnam is a country with ______ ethnic groups.',
        options: ['an', 'a little', 'many', 'much'],
        correctAnswer: 'many',
        explanation: '"ethnic groups" là danh từ đếm được số nhiều → chọn "many".',
      },
    ],
  },
  {
    id: 'g_u5',
    unitLabel: 'Unit 05 · Our Customs and Traditions',
    unitId: 5,
    title: 'Mạo từ a / an / the & Mạo từ rỗng (Zero Article Ø)',
    summary:
      'Điểm ngữ pháp quan trọng nhất của học kì 1 lớp 8: nhận biết chính xác khi nào KHÔNG dùng mạo từ (Zero article Ø).',
    keyTakeaway:
      'KHÔNG dùng mạo từ (Ø) trước: danh từ số nhiều nói chung (take Ø photos, Ø flowers), tên quốc gia đơn (Canada, Viet Nam), bữa ăn, môn học và phương tiện đi với "by" (by train).',
    rules: [
      {
        label: 'Dùng "a / an"',
        formula: 'a + phụ âm (phát âm)  |  an + nguyên âm (u, e, o, a, i)',
        example: 'It is an exciting trip. / an indispensable custom / a unique market.',
        note: 'Dựa vào ÂM ĐỌC: "unique" /juː/ dùng "a"; "hour" /aʊə/ dùng "an".',
      },
      {
        label: 'Dùng "the"',
        formula: 'So sánh nhất | Duy nhất | Đã xác định rõ | Tên quốc gia có States/Kingdom',
        example: 'Fansipan is the highest mountain in Viet Nam.',
        note: 'Cụm hay gặp: the highest, the Vietnamese, the Khmer, the park (đã biết).',
      },
      {
        label: 'Mạo từ rỗng (Ø)',
        formula: 'N số nhiều / N không đếm được nói chung · Quốc gia · Bữa ăn · by + xe',
        example: 'Many people visit flower villages to take Ø photos.',
        note: 'Không dùng a/an/the trước: Canada, Tet, breakfast, parties, gifts, flowers.',
      },
    ],
    traps: [
      {
        wrong: 'It is a important meeting to elect our manager.',
        right: 'It is an important meeting to elect our manager.',
        reason: '"important" bắt đầu bằng nguyên âm /ɪ/ nên phải dùng "an".',
      },
      {
        wrong: 'Mike and Thomas come from the Canada.',
        right: 'Mike and Thomas come from Canada. (Ø)',
        reason: 'Trước tên hầu hết các quốc gia (Canada, Viet Nam, Japan) không dùng mạo từ.',
      },
    ],
    miniQuiz: [
      {
        id: 'gq_u5_1',
        prompt: 'Many people visit flower villages to take ______ photos.',
        options: ['a', 'an', 'the', 'zero article (Ø)'],
        correctAnswer: 'zero article (Ø)',
        explanation: '"photos" là danh từ số nhiều nói chung, không xác định cụ thể → dùng mạo từ rỗng (Ø).',
      },
      {
        id: 'gq_u5_2',
        prompt: 'Fansipan is ______ highest mountain in Viet Nam.',
        options: ['a', 'an', 'the', 'zero article (Ø)'],
        correctAnswer: 'the',
        explanation: 'Trước tính từ so sánh nhất (highest) luôn dùng mạo từ "the".',
      },
      {
        id: 'gq_u5_3',
        prompt: 'Like many women, she loves ______ parties and ______ gifts.',
        options: ['a - the', 'a - a', 'Ø - Ø', 'the - a'],
        correctAnswer: 'Ø - Ø',
        explanation: '"parties" và "gifts" là danh từ số nhiều nói chung về sở thích → không dùng mạo từ.',
      },
      {
        id: 'gq_u5_4',
        prompt: 'Tet is coming. I see ______ flowers and ornamental trees everywhere.',
        options: ['Ø', 'the', 'much', 'a'],
        correctAnswer: 'Ø',
        explanation: '"flowers and ornamental trees" là danh từ số nhiều nói chung → dùng mạo từ rỗng (Ø).',
      },
    ],
  },
  {
    id: 'g_u6',
    unitLabel: 'Unit 06 · Lifestyles',
    unitId: 6,
    title: 'Thì Tương lai đơn & Câu điều kiện loại 1 (If / Unless)',
    summary:
      'Làm chủ thì Tương lai đơn (will + V) cho dự đoán/lời hứa và quy tắc vàng khi dùng câu điều kiện loại 1 với If và Unless.',
    keyTakeaway:
      'Mệnh đề IF / UNLESS chia Hiện tại đơn (V / Vs / Ves), mệnh đề chính chia Tương lai đơn (will / won’t + V). Đặc biệt: UNLESS = IF ... NOT nên sau Unless chia KHẲNG ĐỊNH!',
    rules: [
      {
        label: 'Thì Tương lai đơn',
        formula: 'S + will / won’t + V (nguyên mẫu)',
        example: 'I think people won’t live on the Moon in five years.',
        note: 'Dấu hiệu: tomorrow, next week, in + thời gian, I think, I promise, I’m sure.',
      },
      {
        label: 'Câu điều kiện loại 1',
        formula: 'If + S + V(hiện tại đơn), S + will / won’t / can + V',
        example: 'If the bridge collapses, we won’t be able to cross the river.',
        note: 'Mệnh đề If KHÔNG bao giờ chia "will" hay quá khứ đơn trong loại 1.',
      },
      {
        label: 'Chuyển đổi If ... not ⇔ Unless',
        formula: 'If you don’t study hard, you will fail. ⇔ Unless you study hard, you will fail.',
        example: 'Unless you stop using tablets before bedtime, you won’t be able to sleep.',
        note: 'Mẹo: Bỏ "If ... don’t / doesn’t", thay bằng "Unless" và giữ nguyên vế sau!',
      },
      {
        label: 'Mệnh lệnh + OR → If ... not',
        formula: 'Be careful or you may lose money. ⇔ If you are not careful, you may lose money.',
        example: 'Hurry up or you will miss the bus. → If you don’t hurry up, you will miss it.',
        note: 'Rất thường gặp trong câu trắc nghiệm chọn câu đồng nghĩa.',
      },
    ],
    traps: [
      {
        wrong: 'The farmers will work in the field unless it doesn’t rain heavily.',
        right: 'The farmers will work in the field unless it rains heavily.',
        reason: '"Unless" đã mang nghĩa phủ định ("trừ khi / nếu không"), KHÔNG dùng thêm "doesn’t".',
      },
      {
        wrong: 'Let me know as soon as Louise will get here tomorrow.',
        right: 'Let me know as soon as Louise gets here tomorrow.',
        reason: 'Sau mệnh đề trạng ngữ chỉ thời gian (as soon as, when, until) chia Hiện tại đơn, không dùng will.',
      },
    ],
    miniQuiz: [
      {
        id: 'gq_u6_1',
        prompt: 'If the bridge ______, we won’t be able to cross the river.',
        options: ['collapse', 'collapsing', 'collapses', 'collapsed'],
        correctAnswer: 'collapses',
        explanation: 'Câu điều kiện loại 1: mệnh đề If chia Hiện tại đơn, chủ ngữ số ít "the bridge" → "collapses".',
      },
      {
        id: 'gq_u6_2',
        prompt: '______ you study harder, you won’t be able to pass the examination.',
        options: ['Unless', 'Because', 'If', 'How'],
        correctAnswer: 'Unless',
        explanation: '"Trừ khi bạn học chăm hơn (Nếu không học chăm hơn), bạn sẽ không thể đỗ" → chọn "Unless".',
      },
      {
        id: 'gq_u6_3',
        prompt: 'If you tell me your secret, I promise I ______ anyone!',
        options: ['am not telling', 'doesn’t tell', 'won’t tell', 'am telling'],
        correctAnswer: 'won’t tell',
        explanation: 'Lời hứa (promise) dùng thì Tương lai đơn → "won’t tell".',
      },
      {
        id: 'gq_u6_4',
        prompt: 'Unless she ______ warm clothes, she will have a cold.',
        options: ['wears', 'doesn’t wear', 'is wearing', 'will wear'],
        correctAnswer: 'wears',
        explanation: 'Sau "Unless" chia Hiện tại đơn thể khẳng định với chủ ngữ "she" → "wears".',
      },
    ],
  },
  {
    id: 'g_phonetics',
    unitLabel: 'Tổng hợp · Phát âm & Trọng âm',
    title: 'Quy tắc ăn trọn điểm Phát âm & Trọng âm',
    summary:
      '4 câu Phát âm & Trọng âm đầu đề thi là phần dễ lấy điểm tuyệt đối nhất nếu nắm vững 5 quy tắc cốt lõi hay xuất hiện trong đề lớp 8.',
    keyTakeaway:
      'Học thuộc thần chú đuôi -ed: "Tiền Đô" (/ɪd/: t, d) — "Sáng Sớm Chạy Khắp Phố Phường" (/t/: s, sh, ch, k, f, p) — còn lại đọc /d/!',
    rules: [
      {
        label: 'Đuôi -ed (cực hay thi)',
        formula: '/ɪd/: t, d (needed)  |  /t/: k, p, s, sh, ch, f (booked, watched, missed)  |  /d/: còn lại (played, arrived)',
        example: 'needed (/ɪd/) khác booked, watched, missed (/t/).',
        note: 'Chú ý: "laughed" có "gh" đọc là /f/ nên đuôi -ed đọc là /t/!',
      },
      {
        label: 'Chữ "c" (/s/ vs /k/)',
        formula: 'c + e, i, y → /s/ (receive, circle, centre, cinema)  |  c + a, o, u → /k/ (culture, communal, custom)',
        example: 'receive (/s/) khác communal, culture, staircase (/k/).',
        note: 'Mẹo: Thấy "c" đứng trước e/i/y thì đọc /s/ nhẹ.',
      },
      {
        label: 'Âm /n/ vs /ŋ/ (Unit 5)',
        formula: 'n trước g / k → /ŋ/ (bring, sing, spring, link, strong)  |  n thường → /n/ (cousin, longevity)',
        example: 'longevity (/n/) khác bring, sing, spring (/ŋ/).',
        note: 'Rất hay xuất hiện trong Đề thi 2024–2025.',
      },
      {
        label: 'Trọng âm 2 âm tiết',
        formula: 'Danh từ & Tính từ → thường âm 1 (fancy, leisure, custom, village)  |  Động từ → thường âm 2 (prefer, maintain, prepare, obey, accept)',
        example: 'prefer (âm 2) khác fancy, leisure, crazy (âm 1).',
        note: 'Đuôi -tion / -sion (promotion, concentration) nhấn ngay âm tiết TRƯỚC nó!',
      },
    ],
    traps: [
      {
        wrong: 'Chọn "good / book / cook" khác nhau khi đọc chữ "oo".',
        right: 'good, book, cook đều đọc /ʊ/ ngắn; chỉ có "cool" đọc /u:/ dài.',
        reason: 'Nhớ cụm /ʊ/ ngắn Unit 1: good, book, cook, look, wood, foot.',
      },
      {
        wrong: 'Nghĩ "recipe" nhấn âm 2 như "concluding / descriptive".',
        right: 'RE-ci-pe nhấn âm 1 (/ˈresəpi/).',
        reason: 'Các từ gốc tiếng Pháp/Latin 3 âm tiết kết thúc -e thường nhấn âm 1.',
      },
    ],
    miniQuiz: [
      {
        id: 'gq_ph_1',
        prompt: 'Choose the word whose underlined part is pronounced differently: A. need[u]ed[/u]  B. book[u]ed[/u]  C. watch[u]ed[/u]  D. miss[u]ed[/u]',
        options: ['needed', 'booked', 'watched', 'missed'],
        correctAnswer: 'needed',
        explanation: '"needed" tận cùng bằng "d" nên -ed đọc /ɪd/; 3 từ còn lại đọc /t/.',
      },
      {
        id: 'gq_ph_2',
        prompt: 'Choose the word whose underlined part is pronounced differently: A. re[u]c[/u]eive  B. [u]c[/u]ommunal  C. [u]c[/u]ulture  D. stair[u]c[/u]ase',
        options: ['receive', 'communal', 'culture', 'staircase'],
        correctAnswer: 'receive',
        explanation: 'Chữ "c" trong "receive" đứng trước "e" nên đọc /s/; 3 từ còn lại đọc /k/.',
      },
      {
        id: 'gq_ph_3',
        prompt: 'Choose the word whose stress pattern is different: A. fancy  B. leisure  C. crazy  D. prefer',
        options: ['fancy', 'leisure', 'crazy', 'prefer'],
        correctAnswer: 'prefer',
        explanation: '"prefer" là động từ 2 âm tiết nhấn âm 2 (/prɪˈfɜː/); 3 từ còn lại nhấn âm 1.',
      },
      {
        id: 'gq_ph_4',
        prompt: 'Choose the word whose underlined part is pronounced differently: A. g[u]oo[/u]d  B. b[u]oo[/u]k  C. c[u]oo[/u]k  D. c[u]oo[/u]l',
        options: ['good', 'book', 'cook', 'cool'],
        correctAnswer: 'cool',
        explanation: '"cool" phát âm nguyên âm dài /u:/; "good, book, cook" phát âm /ʊ/ ngắn.',
      },
    ],
  },
];
