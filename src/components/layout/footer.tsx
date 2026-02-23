import Link from "next/link";
import { TruckIcon } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-slate-950 py-12 text-slate-400">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-3">
          {/* Brand */}
          <div>
            <div className="mb-3 flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-700">
                <TruckIcon className="h-4 w-4 text-white" />
              </div>
              <span className="font-bold text-white">LogiConsult</span>
            </div>
            <p className="text-sm leading-relaxed">
              중소 물류기업의 경쟁력을 높이는
              <br />
              오퍼레이션 컨설팅 전문 기업
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="mb-3 text-sm font-semibold uppercase tracking-wider text-slate-300">
              서비스
            </h4>
            <ul className="space-y-2 text-sm">
              {[
                "창고 운영 최적화",
                "운송 경로 최적화",
                "SCM 전략 컨설팅",
                "물류 운영 진단",
              ].map((item) => (
                <li key={item}>
                  <Link href="#services" className="hover:text-white transition-colors">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="mb-3 text-sm font-semibold uppercase tracking-wider text-slate-300">
              연락처
            </h4>
            <ul className="space-y-2 text-sm">
              <li>Tel: 02-1599-1234</li>
              <li>Email: consult@logiconsult.kr</li>
              <li>서울시 강남구 테헤란로 152</li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-slate-800 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
          <p>© 2025 LogiConsult. All rights reserved.</p>
          <div className="flex gap-4">
            <Link href="#" className="hover:text-white transition-colors">
              개인정보처리방침
            </Link>
            <Link href="#" className="hover:text-white transition-colors">
              이용약관
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
