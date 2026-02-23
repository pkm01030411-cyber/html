"use client";

import { useState } from "react";
import { Send, Phone, Mail, MapPin, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

const CONTACT_INFO = [
  {
    icon: Phone,
    label: "전화 상담",
    value: "02-1599-1234",
    sub: "평일 09:00 – 18:00",
  },
  {
    icon: Mail,
    label: "이메일",
    value: "consult@logiconsult.kr",
    sub: "24시간 접수 가능",
  },
  {
    icon: MapPin,
    label: "주소",
    value: "서울특별시 강남구 테헤란로 152",
    sub: "강남파이낸스센터 15F",
  },
];

const SERVICE_OPTIONS = [
  "창고 운영 최적화",
  "운송 경로 최적화",
  "SCM 전략 컨설팅",
  "물류 운영 진단",
  "해외 물류 & 통관",
  "품질·반품 관리",
  "기타 문의",
];

export function ContactSection() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    // In production, connect to a real API endpoint here
    setSubmitted(true);
  }

  return (
    <section id="contact" className="py-24 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="mb-16 text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-blue-600">
            Contact Us
          </p>
          <h2 className="mb-4 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            무료 물류 진단을 신청하세요
          </h2>
          <p className="mx-auto max-w-xl text-lg text-slate-500">
            전문 컨설턴트가 1영업일 이내에 연락드립니다. 초기 상담은 무료입니다.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-5">
          {/* Contact info */}
          <div className="lg:col-span-2 flex flex-col justify-start gap-8">
            <div>
              <h3 className="mb-2 text-lg font-bold text-slate-900">
                직접 연락하기
              </h3>
              <p className="text-sm text-slate-500">
                빠른 답변을 원하신다면 전화 또는 이메일로 직접 문의하세요.
              </p>
            </div>

            <ul className="space-y-6">
              {CONTACT_INFO.map(({ icon: Icon, label, value, sub }) => (
                <li key={label} className="flex gap-4">
                  <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl bg-blue-50">
                    <Icon className="h-5 w-5 text-blue-600" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                      {label}
                    </p>
                    <p className="mt-0.5 font-semibold text-slate-800">{value}</p>
                    <p className="text-xs text-slate-400">{sub}</p>
                  </div>
                </li>
              ))}
            </ul>

            {/* Trust badges */}
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
              <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-slate-400">
                왜 LogiConsult인가요?
              </p>
              {[
                "대기업 물류 출신 전문가 보유",
                "중소기업 맞춤 합리적 비용",
                "현장 실행까지 책임지는 컨설팅",
              ].map((item) => (
                <div key={item} className="flex items-center gap-2 py-1">
                  <CheckCircle2 className="h-4 w-4 flex-shrink-0 text-blue-500" />
                  <span className="text-sm text-slate-700">{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Contact form */}
          <div className="lg:col-span-3">
            {submitted ? (
              <div className="flex h-full min-h-[420px] flex-col items-center justify-center rounded-2xl border border-blue-100 bg-blue-50 p-10 text-center">
                <CheckCircle2 className="mb-4 h-14 w-14 text-blue-600" />
                <h3 className="mb-2 text-xl font-bold text-slate-900">
                  문의가 접수되었습니다
                </h3>
                <p className="text-slate-500">
                  담당 컨설턴트가 1영업일 이내에 연락드리겠습니다.
                  <br />
                  감사합니다.
                </p>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="rounded-2xl border border-slate-200 bg-slate-50 p-8 shadow-sm"
              >
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div className="flex flex-col gap-1.5">
                    <label className="text-sm font-medium text-slate-700" htmlFor="name">
                      담당자 성함 <span className="text-red-500">*</span>
                    </label>
                    <Input
                      id="name"
                      name="name"
                      placeholder="홍길동"
                      required
                      className="bg-white"
                    />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label className="text-sm font-medium text-slate-700" htmlFor="company">
                      회사명 <span className="text-red-500">*</span>
                    </label>
                    <Input
                      id="company"
                      name="company"
                      placeholder="(주)물류기업"
                      required
                      className="bg-white"
                    />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label className="text-sm font-medium text-slate-700" htmlFor="phone">
                      연락처 <span className="text-red-500">*</span>
                    </label>
                    <Input
                      id="phone"
                      name="phone"
                      type="tel"
                      placeholder="010-0000-0000"
                      required
                      className="bg-white"
                    />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label className="text-sm font-medium text-slate-700" htmlFor="email">
                      이메일
                    </label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      placeholder="example@company.com"
                      className="bg-white"
                    />
                  </div>

                  <div className="flex flex-col gap-1.5 sm:col-span-2">
                    <label className="text-sm font-medium text-slate-700" htmlFor="service">
                      관심 서비스
                    </label>
                    <select
                      id="service"
                      name="service"
                      className="flex h-11 w-full rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm text-slate-900 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent"
                    >
                      <option value="">선택해주세요</option>
                      {SERVICE_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="flex flex-col gap-1.5 sm:col-span-2">
                    <label className="text-sm font-medium text-slate-700" htmlFor="message">
                      문의 내용
                    </label>
                    <Textarea
                      id="message"
                      name="message"
                      placeholder="현재 물류 운영의 주요 어려움이나 개선하고 싶은 점을 간략히 적어주세요."
                      className="bg-white"
                    />
                  </div>
                </div>

                <div className="mt-6">
                  <Button type="submit" size="lg" className="w-full gap-2">
                    <Send className="h-4 w-4" />
                    무료 상담 신청하기
                  </Button>
                  <p className="mt-3 text-center text-xs text-slate-400">
                    제출하시면 개인정보 처리방침에 동의한 것으로 간주됩니다.
                  </p>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
