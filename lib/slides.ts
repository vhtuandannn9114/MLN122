export type Slide = {
  slug: string;
  title: string;
  subtitle: string;
};

export const slides: Slide[] = [
  {
    slug: "/issue",
    title: "Mở đầu",
    subtitle: "",
  },
  {
    slug: "/intro",
    title: "1) “Biên giới mềm” là gì dưới góc nhìn Kinh tế Chính trị?",
    subtitle: "Kết nối khái niệm thực tế với lý luận Kinh tế Chính trị Mác – Lênin (2021), tr. 260",
  },
  {
    slug: "/risk",
    title: "2) Nguy cơ “Phụ thuộc” trong biên giới mềm",
    subtitle: "Dựa trên mục 6.2.2 – Tác động của hội nhập (tr. 260–262)",
  },
  {
    slug: "/autonomy",
    title: "3) Lời giải “Tự chủ”: Hội nhập mà không hòa tan",
    subtitle: "Dựa trên mục 6.2.3 – Phương hướng (tr. 263–268)",
  },
  {
    slug: "/conclusion",
    title: "4) Kết luận: Tự chủ trong hội nhập",
    subtitle: "Tổng hợp trọng tâm tr. 268 – interdependence ≠ dependence",
  },
];
