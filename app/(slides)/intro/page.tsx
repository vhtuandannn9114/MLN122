import SlideShell from "@/app/components/SlideShell";
import { slides } from "@/lib/slides";

export default function IntroPage() {
  const index = slides.findIndex((s) => s.slug === "/intro");

  return (
    <SlideShell
      index={index}
      total={slides.length}
      chipLeft="Chủ đề"
      chipRight="Biên giới mềm"
      title={slides[index].title}
      subtitle={slides[index].subtitle}
    >
      <div className="grid gap-5 md:grid-cols-3">
        <div className="kpi">
          <p className="text-sm text-white/70">Khái niệm gợi mở</p>
          <p className="mt-2 text-white/90 leading-relaxed">
            “Biên giới mềm” là trạng thái mà ranh giới kinh tế không còn chỉ là đường biên địa lý, mà được quyết định
            bởi <b>năng lực cạnh tranh</b>, <b>công nghệ</b>, <b>khả năng thích ứng</b>.
          </p>
        </div>

        <div className="kpi md:col-span-2">
          <p className="text-sm text-white/70">Đối chiếu giáo trình (tr. 260)</p>
          <p className="mt-2 text-white/85 leading-relaxed">
            Hội nhập kinh tế quốc tế là <b>tất yếu khách quan</b>. Nền kinh tế quốc gia gắn kết với khu vực và thế giới,
            tạo ra sự <b>tùy thuộc lẫn nhau</b> về vốn, công nghệ, thị trường và lao động.
          </p>
        </div>
      </div>

      <div className="mt-6 grid gap-5 md:grid-cols-2">
        <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
          <h3 className="text-lg font-semibold">Luận điểm thuyết trình</h3>
          <p className="mt-2 text-white/80 leading-relaxed">
            “Biên giới mềm” là biểu hiện sinh động của <b>xã hội hóa sản xuất</b> ở quy mô toàn cầu. Khi chuỗi cung ứng
            vươn đến đâu, “biên giới kinh tế” mở rộng đến đó.
          </p>
        </div>

        {/* <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
          <h3 className="text-lg font-semibold">Câu hỏi kiến tạo</h3>
          <p className="mt-2 text-white/80 leading-relaxed">
            Trong toàn cầu hóa, làm sao Việt Nam vừa tham gia sâu vào mạng lưới kinh tế thế giới, vừa giữ được{" "}
            <b>tự chủ</b> thay vì rơi vào <b>lệ thuộc</b>?
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            <span className="chip">Interdependence</span>
            <span className="chip">Dependence</span>
            <span className="chip">Nội lực – Ngoại lực</span>
          </div>
        </div> */}
      </div>
    </SlideShell>
  );
}
