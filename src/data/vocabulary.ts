import { VocabGroup, VocabItem } from '../types';
import { VOCAB_UNITS_AND_EXTENDED } from './vocabUnits';
import { VOCAB_SOLUTIONS } from './vocabSolutions';

export const VOCAB_PDF_HREF =
  '/assets/aistudio/Tu-vung-on-tap-Tieng-Anh-8-Hoc-ki-1__1__22e7969f.pdf';

export const VOCABULARY: VocabItem[] = [
  ...VOCAB_UNITS_AND_EXTENDED,
  ...VOCAB_SOLUTIONS,
];

export interface VocabGroupMeta {
  id: VocabGroup;
  shortLabel: string;
  title: string;
  pageRange: string;
  count: number;
}

export const VOCAB_GROUPS: VocabGroupMeta[] = [
  {
    id: 1,
    shortLabel: 'Unit 1',
    title: 'Unit 1 · Thời gian rảnh',
    pageRange: 'Trang 2',
    count: VOCABULARY.filter((v) => v.group === 1).length,
  },
  {
    id: 2,
    shortLabel: 'Unit 2',
    title: 'Unit 2 · Nông thôn',
    pageRange: 'Trang 3',
    count: VOCABULARY.filter((v) => v.group === 2).length,
  },
  {
    id: 3,
    shortLabel: 'Unit 3',
    title: 'Unit 3 · Thanh thiếu niên',
    pageRange: 'Trang 4',
    count: VOCABULARY.filter((v) => v.group === 3).length,
  },
  {
    id: 4,
    shortLabel: 'Unit 4',
    title: 'Unit 4 · Các dân tộc Việt Nam',
    pageRange: 'Trang 5',
    count: VOCABULARY.filter((v) => v.group === 4).length,
  },
  {
    id: 5,
    shortLabel: 'Unit 5',
    title: 'Unit 5 · Phong tục và truyền thống',
    pageRange: 'Trang 6',
    count: VOCABULARY.filter((v) => v.group === 5).length,
  },
  {
    id: 6,
    shortLabel: 'Unit 6',
    title: 'Unit 6 · Lối sống',
    pageRange: 'Trang 7',
    count: VOCABULARY.filter((v) => v.group === 6).length,
  },
  {
    id: 'extended',
    shortLabel: 'Mở rộng',
    title: 'Mở rộng · Bài đọc, bài nghe và viết lại câu',
    pageRange: 'Trang 8',
    count: VOCABULARY.filter((v) => v.group === 'extended').length,
  },
  {
    id: 'solutions',
    shortLabel: 'Từ trong lời giải',
    title: 'Từ trong lời giải · Bảng giải thích các đề thi',
    pageRange: 'Trang 9–15',
    count: VOCABULARY.filter((v) => v.group === 'solutions').length,
  },
];

export function getVocabGroupLabel(item: VocabItem): string {
  if (item.group === 'extended') return 'Mở rộng';
  if (item.group === 'solutions') return 'Lời giải';
  return `Unit ${item.group}`;
}
