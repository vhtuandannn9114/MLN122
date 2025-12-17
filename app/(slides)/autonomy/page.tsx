import SlideShell from "@/app/components/SlideShell";
import { slides } from "@/lib/slides";

export default function AutonomyPage() {
  const index = slides.findIndex((s) => s.slug === "/autonomy");

  return (
    <SlideShell
      index={index}
      total={slides.length}
      chipLeft="Mục 6.2.3"
      chipRight="tr. 263–268"
      title={slides[index].title}
      subtitle={slides[index].subtitle}
    >
      <div className="grid gap-5 md:grid-cols-2">
        <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
          <h3 className="text-lg font-semibold">a) Nhận thức biện chứng (tr. 263–264)</h3>
          <p className="mt-2 text-white/80 leading-relaxed">
            Giáo trình nhấn mạnh: <b>Hội nhập</b> và <b>Độc lập, tự chủ</b> là quan hệ biện chứng, không triệt tiêu
            nhau.
          </p>
          <ul className="mt-3 space-y-2 text-white/80">
            <li>
              • <b>Tự chủ</b> là nền tảng: giữ vững đường lối, không để thế lực kinh tế bên ngoài chi phối.
            </li>
            <li>
              • <b>Hội nhập</b> là phương thức: dùng hội nhập để phát triển, từ đó củng cố tự chủ.
            </li>
          </ul>
          <div className="mt-4 rounded-xl border border-white/10 bg-white/5 p-4 text-white/80">
            <b>Thông điệp:</b> Tự chủ không phải “đóng cửa”. Tự chủ là đủ bản lĩnh lựa chọn luật chơi và đủ thực lực để
            không bị bắt nạt.
          </div>
        </div>

        <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
          <h3 className="text-lg font-semibold">b) Xây dựng nền kinh tế độc lập, tự chủ</h3>
          <p className="mt-2 text-white/80 leading-relaxed">
            Trọng tâm: tạo “nội lực” đủ mạnh để đứng vững trong biên giới mềm.
          </p>

          <div className="mt-4 grid gap-3">
            <div className="rounded-xl border border-white/10 bg-white/5 p-4">
              <p className="font-semibold">Hoàn thiện thể chế (tr. 265–266)</p>
              <p className="mt-1 text-white/80">
                Xây dựng hành lang pháp lý rõ ràng để bảo vệ lợi ích quốc gia khi mở cửa.
              </p>
            </div>

            <div className="rounded-xl border border-white/10 bg-white/5 p-4">
              <p className="font-semibold">Nâng cao năng lực cạnh tranh (tr. 266)</p>
              <ul className="mt-1 text-white/80 space-y-1">
                <li>• Đào tạo nhân lực chất lượng cao → làm chủ công nghệ</li>
                <li>• Phát triển doanh nghiệp dân tộc → đối trọng với doanh nghiệp FDI</li>
              </ul>
            </div>

            <div className="rounded-xl border border-white/10 bg-white/5 p-4">
              <p className="font-semibold">Kết hợp nội lực & ngoại lực (tr. 267)</p>
              <p className="mt-1 text-white/80">
                <b>Nội lực là quyết định</b>, ngoại lực là quan trọng. Dùng FDI để kích thích doanh nghiệp nội phát
                triển, tránh “mong manh” biên giới kinh tế.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-6 rounded-2xl border border-white/10 bg-white/5 p-5">
        <h3 className="text-lg font-semibold">Minh họa “mở rộng biên giới mềm” của Việt Nam</h3>
        <p className="mt-2 text-white/80 leading-relaxed">
          Khi doanh nghiệp Việt vươn ra thế giới (ví dụ: VinFast, Viettel, FPT), đó là lúc “biên giới mềm” của Việt Nam
          được mở rộng theo năng lực cạnh tranh và công nghệ.
        </p>
      </div>
    </SlideShell>
  );
}
