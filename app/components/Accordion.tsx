// "use client";

// import { useState } from "react";

// export type AccItem = { title: string; content: string[] };

// export default function Accordion({ items }: { items: AccItem[] }) {
//   const [open, setOpen] = useState(0);

//   return (
//     <div className="panel rounded-2xl overflow-hidden border border-white/10">
//       {items.map((it, i) => {
//         const isOpen = open === i;
//         return (
//           <div key={it.title} className="border-b border-white/10 last:border-b-0">
//             <button
//               onClick={() => setOpen(isOpen ? -1 : i)}
//               className="w-full flex items-center justify-between px-5 py-4 text-left"
//             >
//               <div className="font-semibold text-white/85">{it.title}</div>
//               <div className="text-white/55">{isOpen ? "▾" : "▸"}</div>
//             </button>

//             {isOpen && (
//               <div className="px-5 pb-5 text-white/70 leading-relaxed">
//                 <ul className="list-disc pl-5 space-y-2">
//                   {it.content.map((c, idx) => (
//                     <li key={idx}>{c}</li>
//                   ))}
//                 </ul>
//               </div>
//             )}
//           </div>
//         );
//       })}
//     </div>
//   );
// }
