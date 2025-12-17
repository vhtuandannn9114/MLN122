import SlideShell from "@/app/components/SlideShell";
import { slides } from "@/lib/slides";

export default function RiskPage() {
  const index = slides.findIndex((s) => s.slug === "/risk");

  return (
    <SlideShell
      index={index}
      total={slides.length}
      chipLeft="Mục 6.2.2"
      chipRight="tr. 260–262"
      title={slides[index].title}
      subtitle={slides[index].subtitle}
    >
      <div className="grid gap-5 md:grid-cols-3">
        <div className="rounded-2xl border border-white/10 bg-white/5 p-5 md:col-span-3">
          <h3 className="text-lg font-semibold">Vì sao “biên giới mềm” đặt ra nguy cơ phụ thuộc?</h3>
          <p className="mt-2 text-white/80 leading-relaxed">
            Khi hàng rào thuế quan giảm, cạnh tranh tăng mạnh; nếu năng lực nội tại yếu, quốc gia/doanh nghiệp dễ bị chi
            phối bởi vốn – công nghệ – thị trường từ bên ngoài.
          </p>
        </div>

        <div className="kpi md:col-span-1">
          <p className="text-sm text-white/70">a) Cạnh tranh & nguy cơ bị thâu tóm (tr. 260–261)</p>
          <p className="mt-2 text-white/85 leading-relaxed">
            Hội nhập làm gia tăng cạnh tranh gay gắt. DN trong nước có thể “thua ngay trên sân nhà”. Khi “biên giới
            cứng” giảm, ai nắm hệ thống phân phối sẽ nắm “biên giới mềm” thị trường.
          </p>
          <div className="mt-3 text-xs text-white/60">
            Ví dụ minh họa: thâu tóm kênh bán lẻ → phụ thuộc đầu ra & giá cả.
          </div>
        </div>

        <div className="kpi md:col-span-1">
          <p className="text-sm text-white/70">b) “Bãi thải” & lệ thuộc công nghệ (tr. 261)</p>
          <p className="mt-2 text-white/85 leading-relaxed">
            Nguy cơ tiếp nhận công nghệ lạc hậu, phụ thuộc vốn và công nghệ từ nước ngoài. Nếu chỉ gia công (dệt may,
            lắp ráp) mà không nắm <b>công nghệ lõi</b>, ta lệ thuộc chuỗi cung ứng.
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            <span className="chip">Core Tech</span>
            <span className="chip">Gia công</span>
            <span className="chip">Chuỗi cung ứng</span>
          </div>
        </div>

        <div className="kpi md:col-span-1">
          <p className="text-sm text-white/70">c) An ninh & bản sắc (tr. 262)</p>
          <p className="mt-2 text-white/85 leading-relaxed">
            Hội nhập tạo áp lực lên bản sắc văn hóa và an ninh kinh tế, chủ quyền. “Biên giới mềm” còn là văn hóa – tư
            tưởng: sản phẩm, truyền thông, lối sống có thể tạo “xâm lấn không tiếng súng”.
          </p>
          <div className="mt-3 text-xs text-white/60">
            Hệ quả: rủi ro chi phối xã hội → gián tiếp ảnh hưởng lựa chọn chính sách.
          </div>
        </div>
      </div>

      <div className="mt-6 rounded-2xl border border-white/10 bg-white/5 p-5">
        <h3 className="text-lg font-semibold">Kết luận phần 2</h3>
        <p className="mt-2 text-white/80 leading-relaxed">
          Phụ thuộc công nghệ → phụ thuộc kinh tế → có thể bị chi phối về chính trị. Vì vậy, “biên giới mềm” luôn đi kèm
          câu hỏi: <b>tự chủ hay lệ thuộc</b>?
        </p>
      </div>
    </SlideShell>
  );
}
