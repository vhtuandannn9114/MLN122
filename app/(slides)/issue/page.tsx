import SlideShell from "@/app/components/SlideShell";
import { slides } from "@/lib/slides";

export default function IssuePage() {
  const index = Math.max(
    0,
    slides.findIndex((s) => s.slug === "/issue")
  );

  return (
    <SlideShell
      index={index} 
      total={slides.length}
      chipLeft="Mở đầu"
      chipRight="Vấn đề"
      title={slides[index].title}
      subtitle={slides[index].subtitle}
    >
      {/* Cover */}
      <div className="grid gap-6 lg:grid-cols-[1.2fr_.8fr] items-stretch">
        {/* Big title block */}
        <div
          className="card relative overflow-hidden"
          style={{
            background: "linear-gradient(135deg, rgba(139,92,246,.18), rgba(59,130,246,.10), rgba(255,255,255,.03))",
            border: "1px solid rgba(255,255,255,.10)",
          }}
        >
          <div
            className="absolute -top-24 -left-24 h-72 w-72 rounded-full"
            style={{ background: "rgba(139,92,246,.18)", filter: "blur(40px)" }}
          />
          <div
            className="absolute -bottom-24 -right-24 h-72 w-72 rounded-full"
            style={{ background: "rgba(59,130,246,.14)", filter: "blur(40px)" }}
          />

          <div className="relative">
            <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight leading-tight">
              “BIÊN GIỚI MỀM” – TỰ CHỦ HAY PHỤ THUỘC?
            </h2>

            <div className="mt-7 flex flex-wrap items-center gap-2">
              <span className="badge">Hội nhập</span>
              <span className="badge">Tự chủ</span>
              <span className="badge">Phụ thuộc</span>
              <span className="badge">Biên giới mềm</span>
            </div>

            <div className="mt-8">
              <a href="/intro" className="btnPrimary">
                Bắt đầu →
              </a>
            </div>
          </div>
        </div>

        {/* Right info */}
        <div className="card">
          <h3 className="text-lg font-semibold text-white/90">Mục tiêu trình bày</h3>

          <ul className="mt-3 space-y-2 text-white/70 leading-relaxed">
            <li>• Làm rõ “biên giới mềm” trong bối cảnh hội nhập kinh tế quốc tế.</li>
            <li>• Phân tích nguy cơ lệ thuộc: thị trường, công nghệ, bản sắc – an ninh.</li>
            <li>• Đề xuất hướng tự chủ: thể chế, năng lực cạnh tranh, nội lực – ngoại lực.</li>
          </ul>
        </div>
      </div>
    </SlideShell>
  );
}
