import {
  Warehouse,
  Route,
  LineChart,
  ClipboardList,
  Globe,
  PackageCheck,
} from "lucide-react";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/card";

const SERVICES = [
  {
    icon: Warehouse,
    title: "창고 운영 최적화",
    description:
      "입출고 동선 분석부터 재고 배치 전략, WMS 시스템 도입까지 창고 전반의 효율을 높입니다.",
    items: ["레이아웃 & 동선 설계", "재고 회전율 개선", "WMS 도입 컨설팅"],
    color: "text-blue-600",
    bg: "bg-blue-50",
  },
  {
    icon: Route,
    title: "운송 경로 최적화",
    description:
      "배차 계획 자동화와 경로 알고리즘으로 운송비를 절감하고 납기 준수율을 높입니다.",
    items: ["라스트마일 효율화", "배차·스케줄 자동화", "차량 가동률 분석"],
    color: "text-indigo-600",
    bg: "bg-indigo-50",
  },
  {
    icon: LineChart,
    title: "SCM 전략 컨설팅",
    description:
      "공급망 전체를 가시화하여 리스크를 줄이고 조달·생산·배송의 흐름을 최적화합니다.",
    items: ["공급망 가시성 구축", "재고 정책 수립", "협력사 평가 체계"],
    color: "text-violet-600",
    bg: "bg-violet-50",
  },
  {
    icon: ClipboardList,
    title: "물류 운영 진단",
    description:
      "현장 실사와 데이터 분석을 통해 숨겨진 비효율을 찾아내고 개선 우선순위를 제시합니다.",
    items: ["AS-IS 현장 분석", "KPI 벤치마킹", "개선 로드맵 제시"],
    color: "text-cyan-600",
    bg: "bg-cyan-50",
  },
  {
    icon: Globe,
    title: "해외 물류 & 통관",
    description:
      "수출입 통관 절차 간소화와 글로벌 운송 파트너 네트워크로 국제 물류비를 절감합니다.",
    items: ["FTA 활용 전략", "해상·항공 운임 최적화", "통관 자동화 지원"],
    color: "text-teal-600",
    bg: "bg-teal-50",
  },
  {
    icon: PackageCheck,
    title: "품질·반품 관리",
    description:
      "반품 프로세스를 체계화하고 품질 이슈의 근본 원인을 제거해 고객 만족도를 높입니다.",
    items: ["역물류 프로세스 설계", "QC 체크포인트 수립", "반품율 감소 전략"],
    color: "text-emerald-600",
    bg: "bg-emerald-50",
  },
];

export function ServicesSection() {
  return (
    <section id="services" className="py-24 bg-slate-50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="mb-16 text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-blue-600">
            Core Services
          </p>
          <h2 className="mb-4 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
            중소 물류기업을 위한
            <br />
            6가지 핵심 서비스
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-slate-500">
            전략 수립부터 현장 실행까지, 귀사의 규모와 상황에 맞는 맞춤형
            컨설팅을 제공합니다.
          </p>
        </div>

        {/* Service cards grid */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service) => {
            const Icon = service.icon;
            return (
              <Card
                key={service.title}
                className="group relative overflow-hidden border-slate-200 hover:border-blue-200 hover:shadow-md transition-all duration-300"
              >
                <CardHeader>
                  <div
                    className={`mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl ${service.bg}`}
                  >
                    <Icon className={`h-6 w-6 ${service.color}`} />
                  </div>
                  <CardTitle>{service.title}</CardTitle>
                  <CardDescription>{service.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {service.items.map((item) => (
                      <li
                        key={item}
                        className="flex items-center gap-2 text-sm text-slate-600"
                      >
                        <span className="h-1.5 w-1.5 flex-shrink-0 rounded-full bg-blue-400" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
