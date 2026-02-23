import Link from "next/link";
import { ArrowRight, BarChart3, Shield, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";

const STATS = [
  { value: "300+", label: "컨설팅 완료 기업" },
  { value: "42%", label: "평균 물류비 절감" },
  { value: "15년", label: "물류 컨설팅 경력" },
  { value: "98%", label: "고객 만족도" },
];

const FEATURES = [
  { icon: BarChart3, text: "데이터 기반 물류 최적화" },
  { icon: Shield, text: "검증된 SCM 프레임워크" },
  { icon: Zap, text: "즉시 실행 가능한 실행 계획" },
];

export function HeroSection() {
  return (
    <section className="relative min-h-[calc(100vh-64px)] mt-16 flex items-center overflow-hidden bg-gradient-to-br from-slate-950 via-blue-950 to-slate-900">
      {/* Background decorative grid */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:60px_60px]"
      />

      {/* Glow orb */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 -right-40 h-[600px] w-[600px] rounded-full bg-blue-600/20 blur-[120px]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-40 -left-40 h-[400px] w-[400px] rounded-full bg-blue-800/20 blur-[100px]"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-24 lg:py-32">
        <div className="max-w-4xl">
          {/* Badge */}
          <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-blue-500/30 bg-blue-500/10 px-4 py-1.5 text-sm font-medium text-blue-300">
            <span className="h-1.5 w-1.5 rounded-full bg-blue-400 animate-pulse" />
            중소 물류기업 전문 오퍼레이션 컨설팅
          </div>

          {/* Headline */}
          <h1 className="mb-6 text-4xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl xl:text-7xl">
            물류 비용을 줄이고
            <br />
            <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
              경쟁력을 높이는
            </span>
            <br />
            오퍼레이션 혁신
          </h1>

          {/* Sub-headline */}
          <p className="mb-10 max-w-2xl text-lg leading-relaxed text-slate-300 sm:text-xl">
            현대글로비스·삼성SDS 출신 전문가들이 귀사의 물류 운영을 진단하고,
            즉시 실행 가능한 최적화 로드맵을 제시합니다.
            <br className="hidden sm:block" />
            평균{" "}
            <span className="font-semibold text-blue-300">
              물류비 42% 절감
            </span>
            을 경험해 보세요.
          </p>

          {/* Feature bullets */}
          <ul className="mb-12 flex flex-wrap gap-x-8 gap-y-3">
            {FEATURES.map(({ icon: Icon, text }) => (
              <li key={text} className="flex items-center gap-2 text-slate-300">
                <Icon className="h-4 w-4 flex-shrink-0 text-blue-400" />
                <span className="text-sm font-medium">{text}</span>
              </li>
            ))}
          </ul>

          {/* CTA buttons */}
          <div className="flex flex-wrap gap-4">
            <Button size="lg" className="gap-2 bg-blue-600 hover:bg-blue-500 shadow-lg shadow-blue-900/40" asChild>
              <Link href="#contact">
                무료 물류 진단 신청
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-slate-600 text-slate-200 hover:bg-slate-800 hover:border-slate-500 hover:text-white"
              asChild
            >
              <Link href="#services">서비스 알아보기</Link>
            </Button>
          </div>
        </div>

        {/* Stats bar */}
        <div className="mt-20 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-slate-700/60 bg-slate-700/40 sm:grid-cols-4 backdrop-blur-sm">
          {STATS.map((stat) => (
            <div
              key={stat.label}
              className="flex flex-col items-center justify-center px-6 py-8 bg-slate-900/60"
            >
              <span className="text-3xl font-extrabold text-white sm:text-4xl">
                {stat.value}
              </span>
              <span className="mt-1 text-sm text-slate-400">{stat.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
