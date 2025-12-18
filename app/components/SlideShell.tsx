import TopBar from "./TopBar";
import NavArrows from "./NavArrows";
// import ProgressBar from "./ProgressBar";

export default function SlideShell({
  index,
  total,
  chipLeft,
  chipRight,
  title,
  subtitle,
  children,
}: {
  index: number;
  total: number;
  chipLeft: string;
  chipRight: string;
  title: string;
  subtitle: string;
  children: React.ReactNode;
}) {
  return (
    <main className="min-h-screen px-5 py-6 md:px-10 md:py-8">
      <div className="mx-auto max-w-6xl">
        {/* TopBar */}
        <div className="mb-6">
          <TopBar />
        </div>

        {/* Header compact (FIX vùng trống vàng) */}
        <div className="panel rounded-2xl p-5 md:p-6">
          <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
            <div className="min-w-0">
              {/* <div className="flex flex-wrap items-center gap-2">
                <span className="badge">Kinh tế Chính trị Mác – Lênin (2021)</span>
                <span className="badge">tr. 260–268</span>
                <span className="badge">{chipLeft}</span>
                <span className="badge">{chipRight}</span>
              </div> */}

              <h1 className="title mt-4">
                {title}{" "}
                {/* <span className="text-white/45 text-base font-medium">
                  ({index + 1}/{total})
                </span> */}
              </h1>

              <p className="subtitle mt-2 max-w-3xl">{subtitle}</p>

              {/* <div className="mt-4 max-w-lg">
                <ProgressBar index={index} total={total} />
              </div> */}
            </div>

            {/* Nav right */}
            <div className="md:pt-1 flex md:justify-end">
              <NavArrows />
            </div>
          </div>
        </div>

        {/* Content surface */}
        <section
          className="mt-6 space-y-10 rounded-3xl p-6 md:p-8"
          style={{
            background: "rgba(10,14,26,.62)",
            border: "1px solid rgba(255,255,255,.06)",
          }}
        >
          {children}
        </section>

        <footer className="mt-8 text-center text-xs text-white/45"></footer>
      </div>
    </main>
  );
}
