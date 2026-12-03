import { ExamPaper } from '../types';
import { ExamSectionRange } from './standaloneExam1Data';

export interface TeacherGuideData {
  subtitle: string;
  partA: Array<{ num: number; answer: string }>;
  partB: Array<{ num: number; answer: string; note: string }>;
  partC: Array<{ num: number; prefix: string; boldAnswer: string; suffix?: string }>;
  teachingNoteTitle: string;
  teachingNoteBody: string;
}

export const STANDALONE_EXAM_22_SECTIONS: ExamSectionRange[] = [
  {
    id: 'e22_pa',
    label: 'Phần A',
    title: 'Chọn đáp án đúng (Câu 1–8 · 8 × 0,25 = 2,0 điểm)',
    startIdx: 0,
    endIdx: 7,
  },
  {
    id: 'e22_pb1',
    label: 'Phần B1',
    title: 'Chia dạng đúng của động từ trong ngoặc (Câu 9–13 · 5 × 0,2 = 1,0 điểm)',
    startIdx: 8,
    endIdx: 12,
  },
  {
    id: 'e22_pb2',
    label: 'Phần B2',
    title: 'Tìm và sửa một lỗi sai trong câu (Câu 14–18 · 5 × 0,2 = 1,0 điểm)',
    startIdx: 13,
    endIdx: 17,
  },
  {
    id: 'e22_pc',
    label: 'Phần C',
    title: 'Viết lại câu sao cho nghĩa không đổi (Câu 19–30 · 12 × 0,5 = 6,0 điểm)',
    startIdx: 18,
    endIdx: 29,
  },
];

export const STANDALONE_EXAM_22_TEACHER_GUIDE: TeacherGuideData = {
  subtitle:
    'Thang điểm: Phần A (8 × 0,25đ = 2,0đ) · Phần B (10 × 0,2đ = 2,0đ) · Phần C (12 × 0,5đ = 6,0đ). Khi phát đề giấy, thầy/cô có thể tách riêng phần đáp án dưới đây.',
  partA: [
    { num: 1, answer: 'B (making)' },
    { num: 2, answer: 'C (more fluently)' },
    { num: 3, answer: 'B (so)' },
    { num: 4, answer: 'D (or)' },
    { num: 5, answer: 'B (many)' },
    { num: 6, answer: 'B (an)' },
    { num: 7, answer: 'A (gets)' },
    { num: 8, answer: 'C (on)' },
  ],
  partB: [
    { num: 9, answer: 'playing', note: 'be interested in + V-ing' },
    { num: 10, answer: 'begin', note: 'Sau does, động từ chính dùng dạng nguyên mẫu.' },
    { num: 11, answer: 'will hold', note: 'I think … will … diễn tả dự đoán.' },
    { num: 12, answer: 'leaves', note: 'Vế unless dùng hiện tại đơn. Chủ ngữ Nam đi với leaves.' },
    { num: 13, answer: 'was reading', note: 'Hành động đang diễn ra khi một sự việc khác xảy ra.' },
    { num: 14, answer: 'Mai fancies making models at weekends.', note: 'fancy + V-ing' },
    { num: 15, answer: 'Hoa drives more carefully than her brother.', note: 'Dùng trạng từ để mô tả cách lái xe.' },
    { num: 16, answer: 'How much rice do we need for the meal?', note: 'Rice là danh từ không đếm được.' },
    { num: 17, answer: 'Did they visit the craft village yesterday?', note: 'Sau did, dùng động từ nguyên mẫu.' },
    { num: 18, answer: 'Although Lan was nervous, she gave her talk.', note: 'Bỏ but khi đã dùng although để nối hai vế.' },
  ],
  partC: [
    { num: 19, prefix: 'My younger brother is fond ', boldAnswer: 'of doing puzzles', suffix: '.' },
    { num: 20, prefix: 'I prefer ', boldAnswer: 'playing badminton to surfing the net', suffix: '.' },
    { num: 21, prefix: 'Mai drives ', boldAnswer: 'more carefully than Hoa does', suffix: '.' },
    { num: 22, prefix: 'Minh can ', boldAnswer: 'run faster than Nam', suffix: '.' },
    { num: 23, prefix: 'If you ', boldAnswer: "don’t leave now, you’ll miss the bus", suffix: '.' },
    { num: 24, prefix: 'Unless ', boldAnswer: "Lan practises regularly, she won’t improve", suffix: '.' },
    { num: 25, prefix: 'Although ', boldAnswer: 'Tom was tired, he finished the test', suffix: '.' },
    { num: 26, prefix: 'The road was flooded. ', boldAnswer: 'Therefore, we took a different route.' },
    { num: 27, prefix: 'They use ', boldAnswer: 'flowers to decorate the hall', suffix: '.' },
    { num: 28, prefix: 'My sister goes ', boldAnswer: 'to school on foot every day', suffix: '.' },
    { num: 29, prefix: 'Mai uses this app to practise English, and ', boldAnswer: 'so does Lan', suffix: '.' },
    { num: 30, prefix: 'Bill ', boldAnswer: 'is the tallest student in my class', suffix: '.' },
  ],
  teachingNoteTitle: 'Gợi ý trọng tâm khi chữa Phần C (Câu 21, 23, 24 và 29)',
  teachingNoteBody:
    'Khi chữa phần C, nên dành thêm thời gian cho câu 21, 23, 24 và 29. Cho học sinh giải thích vì sao careful đổi thành carefully, vì sao câu 23 cần don’t leave nhưng câu 24 cần practises, và vì sao câu 29 dùng so does Lan. Có thể chấp nhận cách diễn đạt tương đương nếu học sinh giữ đúng nghĩa, đúng cấu trúc và dùng từ bắt buộc theo đề.',
};

export const STANDALONE_EXAM_22: ExamPaper = {
  id: 'standalone_exam_grammar_rewrite_30',
  code: 'Luyện Ngữ pháp & Viết lại câu',
  title: 'Đề luyện ngữ pháp và viết lại câu – Tiếng Anh 8 Global Success',
  sourceLabel:
    'Ôn tập học kì I · Units 1–6 · 30 câu mới luyện theo các dạng trong 8 đề đã gửi (Phần viết lại chiếm 6/10 điểm)',
  year: 'Units 1–6 · HK1',
  durationMinutes: 35,
  difficulty: 'Chuẩn đề thi',
  description:
    'Đề gồm 30 câu mới bám sát các dạng trọng tâm Units 1–6: Phần A Trắc nghiệm (8 câu × 0,25đ = 2,0đ), Phần B Chia động từ & Sửa lỗi (10 câu × 0,2đ = 2,0đ) và Phần C Viết lại câu nghĩa không đổi (12 câu × 0,5đ = 6,0đ) để học sinh luyện kỹ phần viết.',
  questions: [
    // =========================================================================
    // PHẦN A. CHỌN ĐÁP ÁN ĐÚNG (8 CÂU × 0,25 ĐIỂM = 2,0 ĐIỂM)
    // =========================================================================
    {
      id: 'se22_q1',
      unit: 1,
      category: 'Ngữ pháp',
      type: 'MCQ',
      points: 0.25,
      instruction: 'Phần A. Chọn đáp án đúng (0,25 điểm/câu).',
      questionText: 'Câu 1. My sister enjoys ______ paper flowers in her free time.',
      options: ['make', 'making', 'to making', 'made'],
      correctAnswer: 'making',
      explanation: 'Động từ chỉ sở thích "enjoy" luôn đi với V-ing (enjoy + V-ing) -> đáp án B (making).',
    },
    {
      id: 'se22_q2',
      unit: 2,
      category: 'Ngữ pháp',
      type: 'MCQ',
      points: 0.25,
      instruction: 'Phần A. Chọn đáp án đúng (0,25 điểm/câu).',
      questionText: 'Câu 2. Lan speaks English ______ than she did last year.',
      options: ['more fluent', 'fluently', 'more fluently', 'most fluently'],
      correctAnswer: 'more fluently',
      explanation:
        'Bổ nghĩa cho động từ thường "speaks" và có "than" nên dùng so sánh hơn của trạng từ dài "fluently" -> đáp án C (more fluently).',
    },
    {
      id: 'se22_q3',
      unit: 3,
      category: 'Ngữ pháp',
      type: 'MCQ',
      points: 0.25,
      instruction: 'Phần A. Chọn đáp án đúng (0,25 điểm/câu).',
      questionText: 'Câu 3. The Internet was slow, ______ I couldn’t upload the file.',
      options: ['but', 'so', 'or', 'because'],
      correctAnswer: 'so',
      explanation:
        'Vế trước chỉ nguyên nhân ("mạng chậm"), vế sau chỉ kết quả ("không thể tải tệp lên") -> dùng liên từ "so" (vì vậy) -> đáp án B.',
    },
    {
      id: 'se22_q4',
      unit: 3,
      category: 'Ngữ pháp',
      type: 'MCQ',
      points: 0.25,
      instruction: 'Phần A. Chọn đáp án đúng (0,25 điểm/câu).',
      questionText: 'Câu 4. Save your work now, ______ you may lose it.',
      options: ['and', 'but', 'so', 'or'],
      correctAnswer: 'or',
      explanation:
        'Câu mệnh lệnh + ", or ..." mang nghĩa cảnh báo "nếu không thì" (Hãy lưu bài ngay, nếu không bạn có thể làm mất nó) -> đáp án D (or).',
    },
    {
      id: 'se22_q5',
      unit: 4,
      category: 'Ngữ pháp',
      type: 'MCQ',
      points: 0.25,
      instruction: 'Phần A. Chọn đáp án đúng (0,25 điểm/câu).',
      questionText: 'Câu 5. How ______ traditional costumes did you see at the festival?',
      options: ['much', 'many', 'a little', 'any'],
      correctAnswer: 'many',
      explanation:
        '"traditional costumes" là danh từ đếm được số nhiều nên dùng "How many" để hỏi số lượng -> đáp án B (many).',
    },
    {
      id: 'se22_q6',
      unit: 5,
      category: 'Ngữ pháp',
      type: 'MCQ',
      points: 0.25,
      instruction: 'Phần A. Chọn đáp án đúng (0,25 điểm/câu).',
      questionText: 'Câu 6. We visited ______ old stilt house near the river.',
      options: ['a', 'an', 'Ø', 'some'],
      correctAnswer: 'an',
      explanation:
        '"old stilt house" là danh từ đếm được số ít chưa xác định và tính từ "old" bắt đầu bằng nguyên âm /əʊ/ -> dùng mạo từ "an" -> đáp án B.',
    },
    {
      id: 'se22_q7',
      unit: 6,
      category: 'Ngữ pháp',
      type: 'MCQ',
      points: 0.25,
      instruction: 'Phần A. Chọn đáp án đúng (0,25 điểm/câu).',
      questionText: 'Câu 7. If Hoa ______ enough sleep tonight, she will feel better tomorrow.',
      options: ['gets', 'will get', 'get', 'got'],
      correctAnswer: 'gets',
      explanation:
        'Câu điều kiện loại 1: mệnh đề "If" chia thì Hiện tại đơn. Chủ ngữ số ít "Hoa" đi với động từ thêm -s -> đáp án A (gets).',
    },
    {
      id: 'se22_q8',
      unit: 2,
      category: 'Ngữ pháp',
      type: 'MCQ',
      points: 0.25,
      instruction: 'Phần A. Chọn đáp án đúng (0,25 điểm/câu).',
      questionText: 'Câu 8. My brother went to school ______ foot this morning.',
      options: ['by', 'in', 'on', 'with'],
      correctAnswer: 'on',
      explanation:
        'Cụm giới từ cố định chỉ việc đi bộ là "on foot" (khác với "by bus/bike/car") -> đáp án C (on).',
    },

    // =========================================================================
    // PHẦN B1. CHIA ĐỘNG TỪ TRONG NGOẶC (CÂU 9–13 · 5 × 0,2 ĐIỂM = 1,0 ĐIỂM)
    // =========================================================================
    {
      id: 'se22_q9',
      unit: 1,
      category: 'Ngữ pháp',
      type: 'FILL_BLANK',
      points: 0.2,
      instruction: 'Phần B (Câu 9–13). Viết dạng đúng của động từ trong ngoặc (0,2 điểm/câu).',
      questionText: 'Câu 9. Minh is interested in __________ chess after school. (play)',
      correctAnswer: 'playing',
      acceptableAnswers: ['Minh is interested in playing chess after school'],
      hint: 'Cấu trúc diễn tả sự yêu thích: be interested in + V-ing.',
      explanation: 'Cấu trúc "be interested in + V-ing" -> playing.',
    },
    {
      id: 'se22_q10',
      unit: 5,
      category: 'Ngữ pháp',
      type: 'FILL_BLANK',
      points: 0.2,
      instruction: 'Phần B (Câu 9–13). Viết dạng đúng của động từ trong ngoặc (0,2 điểm/câu).',
      questionText: 'Câu 10. What time does the festival __________? (begin)',
      correctAnswer: 'begin',
      acceptableAnswers: ['What time does the festival begin'],
      hint: 'Câu hỏi Hiện tại đơn đã có trợ động từ "does".',
      explanation: 'Sau trợ động từ "does", động từ chính dùng dạng nguyên mẫu -> begin.',
    },
    {
      id: 'se22_q11',
      unit: 6,
      category: 'Ngữ pháp',
      type: 'FILL_BLANK',
      points: 0.2,
      instruction: 'Phần B (Câu 9–13). Viết dạng đúng của động từ trong ngoặc (0,2 điểm/câu).',
      questionText: 'Câu 11. I think our school __________ a craft fair next month. (hold)',
      correctAnswer: 'will hold',
      acceptableAnswers: ["'ll hold", 'I think our school will hold a craft fair next month'],
      hint: 'Mẫu câu dự đoán tương lai với "I think ..." và "next month".',
      explanation: 'Cấu trúc "I think … will …" diễn tả dự đoán về tương lai -> will hold.',
    },
    {
      id: 'se22_q12',
      unit: 6,
      category: 'Ngữ pháp',
      type: 'FILL_BLANK',
      points: 0.2,
      instruction: 'Phần B (Câu 9–13). Viết dạng đúng của động từ trong ngoặc (0,2 điểm/câu).',
      questionText: 'Câu 12. Unless Nam __________ now, he’ll miss the first bus. (leave)',
      correctAnswer: 'leaves',
      acceptableAnswers: ["Unless Nam leaves now, he'll miss the first bus"],
      hint: 'Mệnh đề "Unless" trong câu điều kiện loại 1 dùng thì Hiện tại đơn.',
      explanation: 'Vế "unless" dùng thì Hiện tại đơn. Chủ ngữ số ít "Nam" đi với "leaves".',
    },
    {
      id: 'se22_q13',
      unit: 5,
      category: 'Ngữ pháp',
      type: 'FILL_BLANK',
      points: 0.2,
      instruction: 'Phần B (Câu 9–13). Viết dạng đúng của động từ trong ngoặc (0,2 điểm/câu).',
      questionText: 'Câu 13. I __________ a book when the lights suddenly went out. (read)',
      correctAnswer: 'was reading',
      acceptableAnswers: ['I was reading a book when the lights suddenly went out'],
      hint: 'Hành động đang diễn ra trong quá khứ thì có sự việc khác ("went out") xen vào.',
      explanation:
        'Hành động đang diễn ra khi một sự việc khác bất ngờ xảy ra dùng Quá khứ tiếp diễn -> was reading.',
    },

    // =========================================================================
    // PHẦN B2. MỖI CÂU CÓ MỘT LỖI. VIẾT LẠI CÂU ĐÚNG (CÂU 14–18 · 5 × 0,2 = 1,0Đ)
    // =========================================================================
    {
      id: 'se22_q14',
      unit: 1,
      category: 'Ngữ pháp',
      type: 'FILL_BLANK',
      points: 0.2,
      instruction: 'Phần B (Câu 14–18). Mỗi câu có một lỗi sai. Hãy viết lại cả câu đúng hoàn chỉnh.',
      questionText: 'Câu 14. Mai fancies to make models at weekends.',
      correctAnswer: 'Mai fancies making models at weekends.',
      hint: 'Kiểm tra dạng động từ đi sau "fancies".',
      explanation: 'Cấu trúc "fancy + V-ing" -> sửa "to make" thành "making": Mai fancies making models at weekends.',
    },
    {
      id: 'se22_q15',
      unit: 2,
      category: 'Ngữ pháp',
      type: 'FILL_BLANK',
      points: 0.2,
      instruction: 'Phần B (Câu 14–18). Mỗi câu có một lỗi sai. Hãy viết lại cả câu đúng hoàn chỉnh.',
      questionText: 'Câu 15. Hoa drives more careful than her brother.',
      correctAnswer: 'Hoa drives more carefully than her brother.',
      hint: 'Động từ thường "drives" cần trạng từ hay tính từ bổ nghĩa?',
      explanation:
        'Dùng trạng từ "carefully" để mô tả cách lái xe (bổ nghĩa cho động từ "drives"): Hoa drives more carefully than her brother.',
    },
    {
      id: 'se22_q16',
      unit: 4,
      category: 'Ngữ pháp',
      type: 'FILL_BLANK',
      points: 0.2,
      instruction: 'Phần B (Câu 14–18). Mỗi câu có một lỗi sai. Hãy viết lại cả câu đúng hoàn chỉnh.',
      questionText: 'Câu 16. How many rice do we need for the meal?',
      correctAnswer: 'How much rice do we need for the meal?',
      hint: '"Rice" là danh từ đếm được hay không đếm được?',
      explanation:
        '"Rice" là danh từ không đếm được nên phải dùng "How much" thay cho "How many": How much rice do we need for the meal?',
    },
    {
      id: 'se22_q17',
      unit: 5,
      category: 'Ngữ pháp',
      type: 'FILL_BLANK',
      points: 0.2,
      instruction: 'Phần B (Câu 14–18). Mỗi câu có một lỗi sai. Hãy viết lại cả câu đúng hoàn chỉnh.',
      questionText: 'Câu 17. Did they visited the craft village yesterday?',
      correctAnswer: 'Did they visit the craft village yesterday?',
      hint: 'Sau trợ động từ "Did", động từ chính chia như thế nào?',
      explanation:
        'Sau "did", dùng động từ nguyên mẫu "visit": Did they visit the craft village yesterday?',
    },
    {
      id: 'se22_q18',
      unit: 3,
      category: 'Ngữ pháp',
      type: 'FILL_BLANK',
      points: 0.2,
      instruction: 'Phần B (Câu 14–18). Mỗi câu có một lỗi sai. Hãy viết lại cả câu đúng hoàn chỉnh.',
      questionText: 'Câu 18. Although Lan was nervous, but she gave her talk.',
      correctAnswer: 'Although Lan was nervous, she gave her talk.',
      acceptableAnswers: ['Lan was nervous, but she gave her talk.'],
      hint: 'Trong tiếng Anh có dùng cả "Although" và "but" trong cùng một câu không?',
      explanation:
        'Bỏ "but" khi đã dùng "although" để nối hai vế tương phản: Although Lan was nervous, she gave her talk.',
    },

    // =========================================================================
    // PHẦN C. VIẾT LẠI CÂU SAO CHO NGHĨA KHÔNG ĐỔI (12 × 0,5 ĐIỂM = 6,0 ĐIỂM)
    // =========================================================================
    {
      id: 'se22_q19',
      unit: 1,
      category: 'Viết & Sắp xếp câu',
      type: 'FILL_BLANK',
      points: 0.5,
      instruction:
        'Phần C (0,5 điểm/câu). Viết lại câu dùng phần mở đầu hoặc từ in đậm đã cho (có thể nhập phần điền tiếp hoặc cả câu hoàn chỉnh).',
      questionText:
        'Câu 19. My younger brother enjoys doing puzzles.\n→ My younger brother is fond __________________________________________.',
      correctAnswer: 'of doing puzzles',
      acceptableAnswers: ['My younger brother is fond of doing puzzles'],
      hint: 'Cụm đồng nghĩa với "enjoy + V-ing": be fond of + V-ing.',
      explanation: 'enjoy + V-ing = be fond of + V-ing -> My younger brother is fond of doing puzzles.',
    },
    {
      id: 'se22_q20',
      unit: 1,
      category: 'Viết & Sắp xếp câu',
      type: 'FILL_BLANK',
      points: 0.5,
      instruction:
        'Phần C (0,5 điểm/câu). Viết lại câu dùng phần mở đầu đã cho (có thể nhập phần điền tiếp hoặc cả câu hoàn chỉnh).',
      questionText:
        'Câu 20. I like playing badminton better than surfing the net.\n→ I prefer ___________________________________________________________.',
      correctAnswer: 'playing badminton to surfing the net',
      acceptableAnswers: [
        'I prefer playing badminton to surfing the net',
        'to play badminton rather than surf the net',
        'I prefer to play badminton rather than surf the net',
      ],
      hint: 'Cấu trúc: prefer V-ing to V-ing (thích làm gì hơn làm gì).',
      explanation: 'like A better than B = prefer A to B -> I prefer playing badminton to surfing the net.',
    },
    {
      id: 'se22_q21',
      unit: 2,
      category: 'Viết & Sắp xếp câu',
      type: 'FILL_BLANK',
      points: 0.5,
      instruction:
        'Phần C (0,5 điểm/câu). Viết lại câu dùng phần mở đầu đã cho (có thể nhập phần điền tiếp hoặc cả câu hoàn chỉnh).',
      questionText:
        'Câu 21. Mai is a more careful driver than Hoa.\n→ Mai drives _________________________________________________________.',
      correctAnswer: 'more carefully than Hoa does',
      acceptableAnswers: [
        'more carefully than Hoa',
        'Mai drives more carefully than Hoa does',
        'Mai drives more carefully than Hoa',
      ],
      hint: 'Đổi tính từ "careful" (đi với danh từ "driver") sang trạng từ "carefully" (đi với động từ "drives").',
      explanation:
        'Vì câu mới dùng động từ thường "drives" nên tính từ "careful" phải đổi thành trạng từ "carefully" -> Mai drives more carefully than Hoa does (hoặc than Hoa).',
    },
    {
      id: 'se22_q22',
      unit: 2,
      category: 'Viết & Sắp xếp câu',
      type: 'FILL_BLANK',
      points: 0.5,
      instruction:
        'Phần C (0,5 điểm/câu). Viết lại câu dùng phần mở đầu đã cho (có thể nhập phần điền tiếp hoặc cả câu hoàn chỉnh).',
      questionText:
        'Câu 22. Nam can’t run as fast as Minh.\n→ Minh can __________________________________________________________.',
      correctAnswer: 'run faster than Nam',
      acceptableAnswers: [
        'run faster than Nam can',
        'Minh can run faster than Nam',
        'Minh can run faster than Nam can',
      ],
      hint: 'Đổi từ so sánh không bằng ("not as fast as") sang so sánh hơn ("faster than").',
      explanation: 'Nam không chạy nhanh bằng Minh = Minh chạy nhanh hơn Nam -> Minh can run faster than Nam.',
    },
    {
      id: 'se22_q23',
      unit: 6,
      category: 'Viết & Sắp xếp câu',
      type: 'FILL_BLANK',
      points: 0.5,
      instruction:
        'Phần C (0,5 điểm/câu). Viết lại câu dùng phần mở đầu đã cho (có thể nhập phần điền tiếp hoặc cả câu hoàn chỉnh).',
      questionText:
        'Câu 23. Leave now, or you’ll miss the bus.\n→ If you ____________________________________________________________.',
      correctAnswer: "don't leave now, you'll miss the bus",
      acceptableAnswers: [
        "do not leave now, you'll miss the bus",
        "don't leave now, you will miss the bus",
        'do not leave now, you will miss the bus',
        "If you don't leave now, you'll miss the bus",
        "If you do not leave now, you'll miss the bus",
        "If you don't leave now, you will miss the bus",
        'If you do not leave now, you will miss the bus',
      ],
      hint: 'Câu mệnh lệnh + ", or ..." chuyển sang câu điều kiện loại 1 dạng phủ định ("If you don\'t ...").',
      explanation:
        'Vì giữ nghĩa "nếu không đi ngay thì sẽ lỡ xe", vế "If you" phải chia phủ định "don\'t leave" -> If you don’t leave now, you’ll miss the bus.',
    },
    {
      id: 'se22_q24',
      unit: 6,
      category: 'Viết & Sắp xếp câu',
      type: 'FILL_BLANK',
      points: 0.5,
      instruction:
        'Phần C (0,5 điểm/câu). Viết lại câu dùng phần mở đầu đã cho (có thể nhập phần điền tiếp hoặc cả câu hoàn chỉnh).',
      questionText:
        'Câu 24. If Lan doesn’t practise regularly, she won’t improve.\n→ Unless ____________________________________________________________.',
      correctAnswer: "Lan practises regularly, she won't improve",
      acceptableAnswers: [
        "Lan practises regularly, she will not improve",
        "Lan practices regularly, she won't improve",
        "Lan practices regularly, she will not improve",
        "Unless Lan practises regularly, she won't improve",
        "Unless Lan practises regularly, she will not improve",
        "Unless Lan practices regularly, she won't improve",
        "Unless Lan practices regularly, she will not improve",
      ],
      hint: 'Unless = If ... not. Khi bỏ "doesn\'t", động từ "practise" phải chia với chủ ngữ số ít "Lan".',
      explanation:
        '"Unless" đã mang nghĩa "Nếu không", nên động từ ở vế Unless dùng dạng khẳng định Hiện tại đơn: chủ ngữ "Lan" chia "practises" -> Unless Lan practises regularly, she won’t improve.',
    },
    {
      id: 'se22_q25',
      unit: 3,
      category: 'Viết & Sắp xếp câu',
      type: 'FILL_BLANK',
      points: 0.5,
      instruction:
        'Phần C (0,5 điểm/câu). Viết lại câu dùng phần mở đầu đã cho (có thể nhập phần điền tiếp hoặc cả câu hoàn chỉnh).',
      questionText:
        'Câu 25. Despite being tired, Tom finished the test.\n→ Although __________________________________________________________.',
      correctAnswer: 'Tom was tired, he finished the test',
      acceptableAnswers: [
        'he was tired, Tom finished the test',
        'Although Tom was tired, he finished the test',
        'Although he was tired, Tom finished the test',
      ],
      hint: 'Despite + V-ing chuyển thành Although + S + V (chú ý thì Quá khứ đơn "finished").',
      explanation:
        'Sau "Although" cần một mệnh đề đầy đủ (S + V) chia Quá khứ đơn theo vế sau -> Although Tom was tired, he finished the test.',
    },
    {
      id: 'se22_q26',
      unit: 3,
      category: 'Viết & Sắp xếp câu',
      type: 'FILL_BLANK',
      points: 0.5,
      instruction:
        'Phần C (0,5 điểm/câu). Viết lại cả câu hoàn chỉnh và giữ nguyên từ bắt buộc trong ngoặc.',
      questionText:
        'Câu 26. The road was flooded, so we took a different route. **(THEREFORE)**\n→ __________________________________________________________________.',
      correctAnswer: 'The road was flooded. Therefore, we took a different route.',
      acceptableAnswers: [
        'The road was flooded; therefore, we took a different route.',
        'The road was flooded. Therefore, we took a different route',
        'The road was flooded; therefore, we took a different route',
      ],
      hint: 'Thay ", so" bằng ". Therefore," hoặc "; therefore,".',
      explanation:
        'Trạng từ liên kết "Therefore" đứng sau dấu chấm hoặc dấu chấm phẩy và có dấu phẩy theo sau -> The road was flooded. Therefore, we took a different route.',
    },
    {
      id: 'se22_q27',
      unit: 5,
      category: 'Viết & Sắp xếp câu',
      type: 'FILL_BLANK',
      points: 0.5,
      instruction:
        'Phần C (0,5 điểm/câu). Viết lại câu dùng phần mở đầu đã cho (có thể nhập phần điền tiếp hoặc cả câu hoàn chỉnh).',
      questionText:
        'Câu 27. They decorate the hall with flowers.\n→ They use __________________________________________________________.',
      correctAnswer: 'flowers to decorate the hall',
      acceptableAnswers: ['They use flowers to decorate the hall'],
      hint: 'Cấu trúc chỉ mục đích: use + N + to V.',
      explanation: 'decorate A with B = use B to decorate A -> They use flowers to decorate the hall.',
    },
    {
      id: 'se22_q28',
      unit: 2,
      category: 'Viết & Sắp xếp câu',
      type: 'FILL_BLANK',
      points: 0.5,
      instruction:
        'Phần C (0,5 điểm/câu). Viết lại câu dùng phần mở đầu và giữ nguyên từ in đậm bắt buộc.',
      questionText:
        'Câu 28. My sister walks to school every day. **(ON)**\n→ My sister goes _____________________________________________________.',
      correctAnswer: 'to school on foot every day',
      acceptableAnswers: ['My sister goes to school on foot every day'],
      hint: 'Cụm đồng nghĩa với "walk to school": go to school on foot.',
      explanation: 'walk to school = go to school on foot -> My sister goes to school on foot every day.',
    },
    {
      id: 'se22_q29',
      unit: 1,
      category: 'Viết & Sắp xếp câu',
      type: 'FILL_BLANK',
      points: 0.5,
      instruction:
        'Phần C (0,5 điểm/câu). Viết lại câu dùng phần mở đầu và giữ nguyên từ in đậm bắt buộc.',
      questionText:
        'Câu 29. Both Mai and Lan use this app to practise English. **(SO)**\n→ Mai uses this app to practise English, and _______________________________.',
      correctAnswer: 'so does Lan',
      acceptableAnswers: ['Mai uses this app to practise English, and so does Lan'],
      hint: 'Đảo ngữ đồng tình khẳng định với động từ thường ở Hiện tại đơn: so + do/does + S.',
      explanation:
        'Vế trước dùng động từ thường "uses" ở Hiện tại đơn và chủ ngữ vế sau là "Lan" (ngôi 3 số ít) nên mượn trợ động từ "does" -> so does Lan.',
    },
    {
      id: 'se22_q30',
      unit: 2,
      category: 'Viết & Sắp xếp câu',
      type: 'FILL_BLANK',
      points: 0.5,
      instruction:
        'Phần C (0,5 điểm/câu). Viết lại câu dùng phần mở đầu và giữ nguyên từ in đậm bắt buộc.',
      questionText:
        'Câu 30. Everyone else in my class is shorter than Bill. **(TALLEST)**\n→ Bill _______________________________________________________________.',
      correctAnswer: 'is the tallest student in my class',
      acceptableAnswers: [
        'is the tallest in my class',
        'is the tallest person in my class',
        'is the tallest boy in my class',
        'Bill is the tallest student in my class',
        'Bill is the tallest in my class',
        'Bill is the tallest person in my class',
        'Bill is the tallest boy in my class',
      ],
      hint: 'Chuyển từ so sánh hơn sang so sánh nhất với "the tallest".',
      explanation:
        '"Mọi người khác trong lớp đều thấp hơn Bill" = "Bill là học sinh cao nhất trong lớp tôi" -> Bill is the tallest student in my class.',
    },
  ],
};
