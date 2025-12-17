import SlideShell from "@/app/components/SlideShell";
import { slides } from "@/lib/slides";

export default function ConclusionPage() {
  const index = slides.findIndex((s) => s.slug === "/conclusion");

  return (
    <SlideShell
      index={index}
      total={slides.length}
      chipLeft="Kết luận"
      chipRight="tr. 268"
      title={slides[index].title}
      subtitle={slides[index].subtitle}
    >
      <div className="grid gap-5 md:grid-cols-3">
        <div className="rounded-2xl border border-white/10 bg-white/5 p-5 md:col-span-2">
          <h3 className="text-lg font-semibold">Câu trả lời trung tâm</h3>
          <p className="mt-2 text-white/80 leading-relaxed">
            Trong “biên giới mềm”, Việt Nam chọn <b>Tự chủ trong Hội nhập</b>: chấp nhận <b>tùy thuộc lẫn nhau</b>{" "}
            (interdependence) nhưng kiên quyết không để thành <b>lệ thuộc</b> (dependence).
          </p>
          <div className="mt-4 grid gap-3 md:grid-cols-2">
            <div className="rounded-xl border border-white/10 bg-white/5 p-4">
              <p className="font-semibold">Nguyên tắc</p>
              <p className="mt-1 text-white/80">Giữ vững định hướng XHCN – đảm bảo lợi ích thuộc về nhân dân.</p>
            </div>
            <div className="rounded-xl border border-white/10 bg-white/5 p-4">
              <p className="font-semibold">Trọng tâm</p>
              <p className="mt-1 text-white/80">Tăng sức mạnh nội sinh: công nghệ, con người, doanh nghiệp nội.</p>
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
          <h3 className="text-lg font-semibold">An ninh</h3>
          <p className="mt-2 text-white/80 leading-relaxed">
            Đảm bảo an ninh kinh tế song hành với an ninh quốc phòng, để “biên giới mềm” không trở thành điểm yếu chiến
            lược.
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            <span className="chip">Kinh tế</span>
            <span className="chip">Công nghệ</span>
            <span className="chip">Văn hóa</span>
            <span className="chip">Chủ quyền</span>
          </div>
        </div>
      </div>

      <div className="mt-6 rounded-2xl border border-white/10 bg-white/5 p-5">
        <h3 className="text-lg font-semibold">Ghi chú khi thuyết trình</h3>
        <p className="mt-2 text-white/80 leading-relaxed">
          Khi trình bày, bạn có thể mở giáo trình ở phần xây dựng nền kinh tế độc lập, tự chủ (khoảng tr. 266–268) và
          trích dẫn 1 câu then chốt để tăng độ thuyết phục với giảng viên.
        </p>
        <p className="mt-3 text-xs text-white/60">
          (Bạn tự chép đúng nguyên văn theo bản giáo trình bạn đang dùng để tránh sai chữ.)
        </p>
      </div>
    </SlideShell>
  );
}
