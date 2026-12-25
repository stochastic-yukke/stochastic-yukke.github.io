// PDFは public/pdf/ に置き，ここに1件ずつ書き足す
// slug は URL になる: /archive/<slug>/(英数字とハイフンのみ)
export type ArchiveItem = {
  slug: string;
  title: string;
  file: string; // '/pdf/hogehoge.pdf'
  description?: string;
  date?: string;
};

export const archive: ArchiveItem[] = [
  {
    slug: 'sample',
    title: 'ガロア対応のメモ',
    file: '/pdf/sample.pdf',
    description: 'テステス。こちらsampleです。',
    date: '2026-11-05',
  },
];