// export default function ProgressBar({ index, total }: { index: number; total: number }) {
//   const pct = Math.round(((index + 1) / total) * 100);

//   return (
//     <div className="w-full">
//       <div className="flex items-center justify-between text-xs" style={{ color: "rgb(71 85 105)" }}>
//         <span>Tiến độ</span>
//         <span className="tabular-nums">{pct}%</span>
//       </div>

//       <div className="mt-2 h-2.5 w-full rounded-full" style={{ background: "rgb(226 232 240)" }}>
//         <div
//           className="h-full rounded-full"
//           style={{
//             width: `${pct}%`,
//             background: "linear-gradient(90deg, rgba(37,99,235,.95), rgba(14,165,233,.90), rgba(34,197,94,.75))",
//           }}
//         />
//       </div>
//     </div>
//   );
// }
