import Image from "next/image";
import Link from "next/link";
import {
  ArrowDownRight,
  Check,
  FilePlus2,
  MonitorSmartphone,
  ScanLine,
  ShieldCheck,
  Upload,
  Zap,
} from "lucide-react";

import BuildButton from "./BuildButton";

const portraitSrc = "/hero.png";
const studioSteps = ["Start", "Template", "Basic info", "Experience", "Review"];

const valuePoints = ["Free to build and edit", "One-time payment", "Downloads from ₹49"];

function ResumeStudioPreview() {
  return (
    <div className="relative overflow-hidden border border-white/90 bg-[linear-gradient(145deg,rgba(255,255,255,0.98),rgba(250,248,242,0.96))] shadow-[0_22px_55px_rgba(53,43,78,0.13),0_3px_10px_rgba(53,43,78,0.06)]">
      <div className="flex items-center justify-between gap-2 border-b border-[#EAE5F2] bg-white/90 px-3 py-2.5 text-[#252238] shadow-[0_1px_0_rgba(255,255,255,0.9)] sm:px-4 sm:py-3">
        <div className="flex min-w-0 items-center gap-2 sm:gap-3">
          <span className="hidden items-center gap-1.5 sm:flex" aria-hidden="true">
            <span className="size-1.5 bg-[#B7B1A4]" />
            <span className="size-1.5 bg-[#C9C2B4]" />
            <span className="size-1.5 bg-[#D9D2C5]" />
          </span>
          <span className="truncate text-[11px] font-semibold sm:text-xs">Resume Studio</span>
        </div>

        <span className="flex shrink-0 items-center gap-1 text-[9px] font-medium text-[#526B50] sm:text-[10px]">
          <Check className="size-3" />
          Draft saved
        </span>
      </div>

      <div className="flex items-center gap-2 overflow-hidden border-b border-[#E5DFD3] px-3 py-2 text-[9px] font-medium text-[#716D63] sm:gap-3 sm:px-4 sm:text-[10px]">
        {studioSteps.map((step, index) => (
          <span
            key={step}
            className={
              index === 0
                ? "shrink-0 border-b-2 border-[#7657C8] px-1 py-1 text-[#4E397F]"
                : "shrink-0 whitespace-nowrap px-1 py-1"
            }
          >
            {step}
          </span>
        ))}
      </div>

      <div className="px-3 pb-4 pt-3 sm:px-5 sm:pb-5 sm:pt-4">
        <p className="font-display text-base leading-tight tracking-tight text-[#24271F] sm:text-[1.45rem]">
          How would you like to begin?
        </p>
        <p className="mt-1 text-[9px] leading-relaxed text-[#777267] sm:text-[11px]">
          Create a new resume or import the one you already have.
        </p>

        <div className="mt-3 grid grid-cols-2 gap-2 sm:mt-4 sm:gap-3">
          <div className="min-w-0 border border-[#E8E1F3] bg-white/90 p-2.5 shadow-[0_5px_14px_rgba(76,57,122,0.05)] sm:p-3.5">
            <FilePlus2 className="size-3.5 text-[#7657C8] sm:size-4" />
            <p className="mt-1.5 text-[9px] font-semibold leading-snug text-[#24271F] sm:text-[11px]">
              Start fresh
            </p>
          </div>

          <div className="min-w-0 border border-[#DCD2EF] bg-[#F7F3FF] p-2.5 shadow-[0_5px_14px_rgba(76,57,122,0.06)] sm:p-3.5">
            <Upload className="size-3.5 text-[#7657C8] sm:size-4" />
            <p className="mt-1.5 text-[9px] font-semibold leading-snug text-[#24271F] sm:text-[11px]">
              Bring your resume
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function ResumeScorePreview() {
  const score = 82;
  const keywords = ["React", "TypeScript"];

  return (
    <div className="border border-white/95 bg-[linear-gradient(145deg,#FFFFFF_0%,#FBF9FF_100%)] p-2.5 text-[#29243A] shadow-[0_22px_48px_rgba(53,43,78,0.16),0_3px_10px_rgba(53,43,78,0.07)] sm:p-3.5">
      <div className="flex items-center gap-1.5 sm:gap-2">
        <div className="grid size-5 shrink-0 place-items-center border border-[#E5DCF4] bg-[#F2ECFF] sm:size-6">
          <ScanLine aria-hidden="true" className="size-3 text-[#7657C8] sm:size-3.5" />
        </div>
        <p className="text-[11px] font-semibold leading-tight sm:text-xs">ATS Score Checker</p>
      </div>

      <div className="mt-2.5 flex items-center gap-2 sm:mt-3 sm:gap-3">
        <div className="relative grid size-11 shrink-0 place-items-center sm:size-14">
          <svg aria-hidden="true" viewBox="0 0 48 48" className="absolute inset-0 size-full">
            <circle cx="24" cy="24" r="20" fill="none" stroke="#D8D2C5" strokeWidth="3" />
            <circle
              cx="24"
              cy="24"
              r="20"
              fill="none"
              stroke="#8060D2"
              strokeWidth="3"
              strokeLinecap="round"
              pathLength="100"
              strokeDasharray={`${score} 100`}
              transform="rotate(-90 24 24)"
            />
          </svg>
          <span className="relative text-center leading-none tabular-nums">
            <span className="block text-sm font-semibold sm:text-lg">{score}</span>
            <span className="mt-0.5 block text-[8px] text-[#777267] sm:text-[9px]">/ 100</span>
          </span>
        </div>

        <div className="min-w-0">
          <p className="text-[10px] font-semibold leading-tight sm:text-xs">Resume score</p>
          <p className="mt-1 text-[9px] leading-tight text-[#777267] sm:text-[10px]">
            Example result
          </p>
        </div>
      </div>

      <div className="mt-2.5 border-t border-[#D8D2C5] pt-2 sm:mt-3 sm:pt-2.5">
        <p className="text-[9px] font-medium text-[#5E5A50] sm:text-[10px]">Matched keywords</p>
        <ul className="mt-1.5 flex flex-wrap gap-1">
          {keywords.map(keyword => (
            <li
              key={keyword}
              className="inline-flex items-center gap-1 border border-[#E4DCF2] bg-white px-1.5 py-0.5 text-[9px] font-medium text-[#51436F] shadow-[0_2px_5px_rgba(76,57,122,0.05)] sm:text-[10px]"
            >
              <Check aria-hidden="true" className="size-2.5 shrink-0 text-[#7657C8]" />
              {keyword}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default function LandingHero() {
  return (
    <section
      aria-labelledby="nextcv-hero-heading"
      className="overflow-hidden bg-[#FFFEFA] pt-24 sm:pt-28 lg:pt-32"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 pb-14 sm:gap-12 sm:px-8 sm:pb-20 lg:grid-cols-[minmax(0,0.88fr)_minmax(0,1.12fr)] lg:gap-10 lg:px-10 lg:pb-24 xl:gap-14">
        <div className="min-w-0">
          <div className="flex items-center gap-3">
            <span aria-hidden="true" className="h-px w-7 bg-[#89867D]" />
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#65625B]">
              Resume builder for India
            </p>
          </div>

          <h1
            id="nextcv-hero-heading"
            className="mt-5 max-w-[12ch] font-display text-[clamp(2.55rem,8vw,3.2rem)] leading-[1.04] tracking-[-0.046em] text-[#171714] sm:max-w-[14ch] lg:text-[clamp(2.75rem,4.1vw,3.8rem)]"
          >
            Build an ATS-friendly resume with <span className="italic">AI.</span>
            <span className="mt-2 block text-[#65625B]">Get ready for your next job.</span>
          </h1>

          <p className="mt-6 max-w-[46ch] text-base leading-7 text-[#5E5B54] sm:text-[17px] sm:leading-8">
            Create a professional resume with AI-powered writing, modern templates and
            job-description matching. Built for Indian freshers, students and professionals.
          </p>

          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
            <BuildButton className="w-full sm:w-auto">Build My Resume</BuildButton>
            <Link
              href="/ats-resume-checker"
              className="group inline-flex min-h-12 items-center justify-center gap-2 border border-[#C9C6BC] px-5 py-3 text-sm font-semibold text-[#171714] transition-colors hover:border-[#171714] hover:bg-[#F5F3EC] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#171714] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FFFEF9]"
            >
              Check My Resume
              <ArrowDownRight
                aria-hidden="true"
                className="size-4 motion-safe:transition-transform motion-safe:group-hover:translate-x-0.5"
              />
            </Link>
          </div>

          <ul className="mt-5 flex flex-wrap gap-x-4 gap-y-2 text-xs font-medium text-[#5E5B54]">
            {valuePoints.map(point => (
              <li key={point} className="inline-flex items-center gap-1.5">
                <Check aria-hidden="true" className="size-3.5 shrink-0 text-[#375C48]" />
                {point}
              </li>
            ))}
          </ul>

          <div className="mt-6 border-t border-[#DEDAD1] pt-4">
            <ul className="flex flex-wrap gap-x-4 gap-y-2 text-xs text-[#5E5B54]">
              <li className="inline-flex items-center gap-1.5">
                <ShieldCheck aria-hidden="true" className="size-4 shrink-0 text-[#353832]" />
                Secure payments
              </li>
              <li className="inline-flex items-center gap-1.5">
                <MonitorSmartphone aria-hidden="true" className="size-4 shrink-0 text-[#353832]" />
                Works on any device
              </li>
              <li className="inline-flex items-center gap-1.5">
                <Zap aria-hidden="true" className="size-4 shrink-0 text-[#353832]" />
                Instant PDF download
              </li>
            </ul>

            <ul aria-label="Payment methods" className="mt-3 flex flex-wrap items-center gap-4">
              {paymentMethods.map(({ name, viewBox, artwork }) => (
                <li key={name} className="flex h-7 min-w-12 items-center justify-center  px-2">
                  <svg
                    role="img"
                    aria-label={name}
                    focusable="false"
                    viewBox={viewBox}
                    className="h-4 w-10.5 overflow-hidden"
                  >
                    {artwork}
                  </svg>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <figure className="mx-auto w-full min-w-0 max-w-172 lg:ml-auto lg:mr-0">
          <div
            aria-hidden="true"
            className="relative isolate aspect-[1.02] overflow-hidden bg-[#FFFEFA] sm:aspect-[1.32] lg:aspect-[1.08] xl:aspect-[1.25]"
          >
            {/* <span className="absolute inset-0 bg-[radial-gradient(ellipse_at_18%_78%,rgba(220,210,190,0.30)_0%,transparent_54%),radial-gradient(ellipse_at_88%_12%,rgba(220,210,255,0.48)_0%,transparent_48%),linear-gradient(135deg,rgba(255,255,255,0.98)_0%,rgba(250,247,239,0.82)_48%,rgba(245,240,255,0.72)_100%)]" />
            <span className="absolute inset-0 opacity-30 [background-image:linear-gradient(rgba(116,108,89,0.07)_1px,transparent_1px),linear-gradient(90deg,rgba(116,108,89,0.07)_1px,transparent_1px)] [background-size:36px_36px]" />
            <span className="absolute -right-[8%] top-[10%] size-[48%] rounded-full bg-white/70 blur-[70px]" />
            <span className="absolute -bottom-[12%] left-[4%] size-[44%] rounded-full bg-[#DCD0FF]/35 blur-[75px]" />
            <span className="absolute left-[4%] top-[5%] h-px w-[24%] bg-[#C9C1B1]" />
            <span className="absolute bottom-[5%] right-[4%] h-px w-[18%] bg-[#C9C1B1]" /> */}

            <div className="absolute left-[7%] top-[8%] w-[81%] sm:left-[9%] sm:top-[9%] sm:w-[72%] lg:w-[78%] xl:w-[72%]">
              <ResumeStudioPreview />
            </div>

            <div className="absolute -bottom-[5%] -left-[4%] z-10 w-[79%] sm:-bottom-[7%] sm:w-[67%] lg:w-[74%] xl:w-[68%]">
              <Image
                src={portraitSrc}
                alt=""
                width={1448}
                height={1086}
                priority
                sizes="(min-width: 1280px) 448px, (min-width: 1024px) 40vw, (min-width: 640px) 65vw, 76vw"
                className="block h-auto w-full select-none drop-shadow-[0_14px_18px_rgba(48,43,32,0.16)]"
              />
            </div>

            <div className="absolute bottom-[10%] right-[4%] z-20 w-[42%] max-w-[14rem] sm:bottom-[13%] sm:right-[5%] sm:w-[37%] lg:w-[42%] xl:w-[37%]">
              <ResumeScorePreview />
            </div>
          </div>

          <figcaption className="mt-4 flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-t border-[#D8D2C5] pt-3 text-xs text-[#65625B]">
            <span>A preview of Resume Studio and the ATS Score Checker</span>
            <Link
              href="/ai-resume-builder"
              className="group inline-flex items-center gap-1.5 font-semibold text-[#171714] underline decoration-[#9D9A91] underline-offset-4 transition-colors hover:decoration-[#171714] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#171714] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FFFEF9]"
            >
              See how it works
              <ArrowDownRight
                aria-hidden="true"
                className="size-3.5 motion-safe:transition-transform motion-safe:group-hover:translate-x-0.5"
              />
            </Link>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}

const paymentMethods = [
  {
    // https://commons.wikimedia.org/wiki/File:Google_Pay_Logo.svg
    name: "Google Pay",
    viewBox: "0 0 80 38.1",
    artwork: (
      <>
        <path
          fill="#5F6368"
          d="M37.8,19.7V29h-3V6h7.8c1.9,0,3.7,0.7,5.1,2c1.4,1.2,2.1,3,2.1,4.9c0,1.9-0.7,3.6-2.1,4.9c-1.4,1.3-3.1,2-5.1,2 L37.8,19.7L37.8,19.7z M37.8,8.8v8h5c1.1,0,2.2-0.4,2.9-1.2c1.6-1.5,1.6-4,0.1-5.5c0,0-0.1-0.1-0.1-0.1c-0.8-0.8-1.8-1.3-2.9-1.2 L37.8,8.8L37.8,8.8z"
        />
        <path
          fill="#5F6368"
          d="M56.7,12.8c2.2,0,3.9,0.6,5.2,1.8s1.9,2.8,1.9,4.8V29H61v-2.2h-0.1c-1.2,1.8-2.9,2.7-4.9,2.7 c-1.7,0-3.2-0.5-4.4-1.5c-1.1-1-1.8-2.4-1.8-3.9c0-1.6,0.6-2.9,1.8-3.9c1.2-1,2.9-1.4,4.9-1.4c1.8,0,3.2,0.3,4.3,1v-0.7 c0-1-0.4-2-1.2-2.6c-0.8-0.7-1.8-1.1-2.9-1.1c-1.7,0-3,0.7-3.9,2.1l-2.6-1.6C51.8,13.8,53.9,12.8,56.7,12.8z M52.9,24.2 c0,0.8,0.4,1.5,1,1.9c0.7,0.5,1.5,0.8,2.3,0.8c1.2,0,2.4-0.5,3.3-1.4c1-0.9,1.5-2,1.5-3.2c-0.9-0.7-2.2-1.1-3.9-1.1 c-1.2,0-2.2,0.3-3,0.9C53.3,22.6,52.9,23.3,52.9,24.2z"
        />
        <path
          fill="#5F6368"
          d="M80,13.3l-9.9,22.7h-3l3.7-7.9l-6.5-14.7h3.2l4.7,11.3h0.1l4.6-11.3H80z"
        />
        <path
          fill="#4285F4"
          d="M25.9,17.7c0-0.9-0.1-1.8-0.2-2.7H13.2v5.1h7.1c-0.3,1.6-1.2,3.1-2.6,4v3.3H22C24.5,25.1,25.9,21.7,25.9,17.7z"
        />
        <path
          fill="#34A853"
          d="M13.2,30.6c3.6,0,6.6-1.2,8.8-3.2l-4.3-3.3c-1.2,0.8-2.7,1.3-4.5,1.3c-3.4,0-6.4-2.3-7.4-5.5H1.4v3.4 C3.7,27.8,8.2,30.6,13.2,30.6z"
        />
        <path
          fill="#FBBC04"
          d="M5.8,19.9c-0.6-1.6-0.6-3.4,0-5.1v-3.4H1.4c-1.9,3.7-1.9,8.1,0,11.9L5.8,19.9z"
        />
        <path
          fill="#EA4335"
          d="M13.2,9.4c1.9,0,3.7,0.7,5.1,2l0,0l3.8-3.8c-2.4-2.2-5.6-3.5-8.8-3.4c-5,0-9.6,2.8-11.8,7.3l4.4,3.4 C6.8,11.7,9.8,9.4,13.2,9.4z"
        />
      </>
    ),
  },
  {
    // https://www.finmarks.org/entities/phonepe/
    name: "PhonePe",
    viewBox: "0 0 234.67 64",
    artwork: (
      <>
        <path
          fill="#5f259f"
          d="M160.65 50.1V38.56c0-2.84-1.07-4.27-3.73-4.27-1.07 0-2.31.18-3.03.36v16.89c0 .53-.53 1.06-1.06 1.06h-4.1c-.52 0-1.06-.53-1.06-1.06V31.79c0-.7.54-1.24 1.07-1.42a26 26 0 0 1 8.18-1.42c6.4 0 9.95 3.38 9.95 9.6v13.16c0 .53-.53 1.06-1.06 1.06h-2.5a2.6 2.6 0 0 1-2.66-2.66m16-6.93-.18 1.6c0 2.14 1.42 3.38 3.74 3.38 1.77 0 3.37-.53 5.15-1.42.18 0 .36-.18.53-.18.36 0 .54.18.72.36s.53.7.53.7c.35.54.71 1.25.71 1.78 0 .9-.53 1.78-1.25 2.14a14 14 0 0 1-6.75 1.6q-4.27 0-6.93-2.14a8.3 8.3 0 0 1-2.85-6.4v-6.93c0-5.51 3.56-8.89 9.6-8.89 5.87 0 9.25 3.2 9.25 8.9v4.26c0 .53-.54 1.06-1.07 1.06h-11.2zm-.18-3.9h6.76v-1.79c0-2.13-1.25-3.55-3.38-3.55s-3.38 1.24-3.38 3.55zm45.34 3.9-.18 1.6c0 2.14 1.42 3.38 3.73 3.38 1.78 0 3.38-.53 5.16-1.42.17 0 .35-.18.53-.18.35 0 .53.18.71.36s.53.7.53.7c.36.54.72 1.25.72 1.78 0 .9-.54 1.78-1.25 2.14a14 14 0 0 1-6.75 1.6q-4.27 0-6.94-2.14a8.3 8.3 0 0 1-2.84-6.4v-6.93c0-5.51 3.55-8.89 9.6-8.89 5.86 0 9.24 3.2 9.24 8.9v4.26c0 .53-.53 1.06-1.06 1.06h-11.2zm-.18-3.9h6.75v-1.79c0-2.13-1.24-3.55-3.37-3.55-2.14 0-3.38 1.24-3.38 3.55zm-104.54 13.5h2.5c.53 0 1.06-.53 1.06-1.06V38.55c0-6.04-3.2-9.6-8.53-9.6-1.6 0-3.38.36-4.45.71v-6.58a2.73 2.73 0 0 0-2.67-2.66h-2.48c-.54 0-1.07.53-1.07 1.06v30.23c0 .53.53 1.06 1.07 1.06h4.09c.53 0 1.06-.53 1.06-1.06V34.99a9 9 0 0 1 3.02-.53c2.67 0 3.74 1.25 3.74 4.27v11.55c.17 1.25 1.24 2.5 2.66 2.5m26.85-14.93v6.58c0 5.5-3.73 8.89-9.96 8.89-6.04 0-9.95-3.38-9.95-8.9v-6.57c0-5.51 3.73-8.89 9.95-8.89 6.23 0 9.96 3.38 9.96 8.89m-6.22 0c0-2.13-1.25-3.56-3.56-3.56s-3.56 1.25-3.56 3.56v6.58c0 2.13 1.25 3.37 3.56 3.37s3.56-1.24 3.56-3.37zm-39.65-3.02c0 5.69-4.26 9.6-9.95 9.6a10 10 0 0 1-3.91-.71v8c0 .53-.54 1.06-1.07 1.06h-4.09c-.53 0-1.07-.53-1.07-1.06V23.44c0-.71.54-1.25 1.07-1.42a26 26 0 0 1 8.18-1.43c6.4 0 10.84 3.92 10.84 9.96zm-6.4-4.63c0-2.84-1.95-4.26-4.62-4.26-1.6 0-2.67.53-2.67.53V38.2c1.07.54 1.6.72 2.85.72 2.66 0 4.62-1.6 4.62-4.27V30.2zm121.25 4.63c0 5.69-4.27 9.6-9.96 9.6a10 10 0 0 1-3.91-.71v8c0 .53-.53 1.06-1.07 1.06h-4.09c-.53 0-1.06-.53-1.06-1.06V23.44c0-.71.53-1.25 1.06-1.42a26 26 0 0 1 8.18-1.43c6.4 0 10.85 3.92 10.85 9.96zm-6.4-4.63c0-2.84-1.96-4.26-4.63-4.26-1.6 0-2.66.53-2.66.53V38.2c1.06.54 1.6.72 2.84.72 2.67 0 4.62-1.6 4.62-4.27V30.2z"
        />
        <path fill="#5f259f" d="M63.36 31.92a31.82 31.82 0 1 0-63.64 0 31.82 31.82 0 0 0 63.64 0" />
        <path
          fill="#fff"
          d="M45.98 23.62a2.35 2.35 0 0 0-2.3-2.32H39.4l-9.78-11.2a3.6 3.6 0 0 0-3.74-1.06l-3.37 1.07c-.54.17-.71.88-.36 1.24l10.67 10.13H16.65c-.53 0-.89.36-.89.9v1.77a2.35 2.35 0 0 0 2.31 2.31h2.5V35c0 6.4 3.37 10.14 9.06 10.14 1.78 0 3.2-.18 4.98-.9v5.7a2.8 2.8 0 0 0 2.84 2.84h2.49c.53 0 1.07-.53 1.07-1.07V26.28h4.08c.54 0 .9-.35.9-.89zM34.61 38.9a8.5 8.5 0 0 1-3.56.7c-2.84 0-4.27-1.42-4.27-4.62v-8.53h7.83z"
        />
      </>
    ),
  },
  {
    // https://www.finmarks.org/entities/paytm/
    name: "Paytm",
    viewBox: "0 0 203.9 64",
    artwork: (
      <>
        <path
          fill="#54c1f0"
          d="M203.17 18.9a13.6 13.6 0 0 0-12.82-9.08h-.12c-3.85 0-7.32 1.6-9.79 4.17a13.5 13.5 0 0 0-9.78-4.17h-.13a13.5 13.5 0 0 0-8.85 3.29v-1.05a2 2 0 0 0-2-1.85h-9.07a2 2 0 0 0-2.01 2.01v49.32a2 2 0 0 0 2 2.02h9.09a2 2 0 0 0 1.98-1.74v-35.4l.01-.36a3.3 3.3 0 0 1 3.13-3.04h1.68q1.14.12 1.91.74c.8.63 1.23 1.6 1.23 2.65l.04 35.24a2 2 0 0 0 2 2.01h9.09a2 2 0 0 0 2-1.92l-.01-35.37a3.33 3.33 0 0 1 3.15-3.4h1.67a3.3 3.3 0 0 1 3.15 3.4l.04 35.18a2 2 0 0 0 2 2.01h9.09a2 2 0 0 0 2-2V23.7c0-2.58-.29-3.68-.68-4.8"
        />
        <path
          fill="#54c1f0"
          d="M141.68 10.34h-5.2V1.9a1.83 1.83 0 0 0-2.17-1.8c-5.76 1.58-4.6 9.56-15.12 10.24h-1.02q-.23 0-.44.05c-.9.2-1.58 1-1.58 1.96v9.08c0 1.1.9 2 2.02 2h5.48l-.01 38.52c0 1.1.89 1.99 1.99 1.99h8.98a2 2 0 0 0 1.98-2v-38.5h5.09a2 2 0 0 0 2-2.01v-9.08a2 2 0 0 0-2-2.01"
        />
        <path
          fill="#233266"
          d="M109 10.34h-9.08a2 2 0 0 0-2 2v18.79a2.13 2.13 0 0 1-2.13 2.09h-3.8a2.13 2.13 0 0 1-2.13-2.13l-.04-18.74a2 2 0 0 0-2-2.01h-9.09a2 2 0 0 0-2 2v20.59c0 7.82 5.57 13.4 13.39 13.4 0 0 5.87 0 6.05.03a2.12 2.12 0 0 1 .03 4.2l-.15.03-13.29.04a2 2 0 0 0-2 2.01v9.08a2 2 0 0 0 2 2h14.85c7.83 0 13.4-5.56 13.4-13.39V12.35a2 2 0 0 0-2-2.01"
        />
        <path
          fill="#233266"
          d="M21.1 26.98v5.61c0 1.17-.96 2.13-2.14 2.13H13.2V23.5h5.76c1.18 0 2.13.95 2.13 2.13zm.79-16.64H2.04c-1.1 0-1.97.88-1.97 1.97v49.35c0 1.09.82 1.98 1.84 2h9.25a2 2 0 0 0 2-2l.04-13.8h8.7c7.26 0 12.33-5.05 12.33-12.35V22.7c0-7.3-5.07-12.36-12.34-12.36"
        />
        <path
          fill="#233266"
          d="M58.78 48.3v1.42a2 2 0 0 1-.12.63 2.1 2.1 0 0 1-2.02 1.37h-3.79c-1.17 0-2.14-.9-2.14-2v-7.77c.01-1.1.97-1.99 2.14-1.99h3.79c1.18 0 2.14.9 2.14 2zm-1.45-37.9h-12.6c-1.12 0-2.02.84-2.02 1.88v8.52c0 1.1.96 2 2.14 2h12c.95.15 1.7.84 1.8 1.92v1.17a2 2 0 0 1-1.75 1.87h-5.94c-7.9 0-13.54 5.25-13.54 12.62v10.56c0 7.33 4.84 12.55 12.7 12.55h16.46c2.96 0 5.35-2.24 5.35-5V24.02c0-8.36-4.3-13.63-14.6-13.63"
        />
      </>
    ),
  },
  {
    // https://commons.wikimedia.org/wiki/File:UPI-Logo-vector.svg
    name: "UPI",
    viewBox: "0 0 130.54 34.35",
    artwork: (
      <>
        <path
          fill="#66686c"
          transform="matrix(0.35277777,0,0,-0.35277777,-10.926321,61.158633) translate(316.4629,76.4951)"
          d="M 0,0 H -19.283 L 7.535,96.855 h 19.284 z"
        />
        <path
          fill="#66686c"
          transform="matrix(0.35277777,0,0,-0.35277777,-10.926321,61.158633) translate(306.4521,170.2881)"
          d="m 0,0 c -1.337,1.843 -3.399,2.773 -6.2,2.773 h -106.036 l -5.252,-18.97 h 19.294 v 0.011 h 77.169 l -5.614,-20.272 h -77.171 l 0.007,0.042 h -19.286 l -16.007,-57.787 h 19.296 l 10.742,38.786 h 86.746 c 2.709,0 5.259,0.924 7.657,2.772 2.393,1.85 3.968,4.131 4.723,6.855 L 0.809,-6.996 C 1.593,-4.181 1.322,-1.845 0,0"
        />
        <path
          fill="#66686c"
          transform="matrix(0.35277777,0,0,-0.35277777,-10.926321,61.158633) translate(156.1196,82.541)"
          d="m 0,0 c -1.065,-3.835 -4.557,-6.488 -8.538,-6.488 h -99.491 c -2.711,0 -4.726,0.924 -6.051,2.77 -1.324,1.848 -1.608,4.134 -0.851,6.857 l 24.276,87.387 h 19.301 l -21.683,-78.05 h 77.206 l 21.683,78.05 h 19.297 z"
        />
        <path
          fill="#27803b"
          transform="matrix(0.35277777,0,0,-0.35277777,-10.926321,61.158633) translate(376.5859,173.1689)"
          d="m 0,0 24.414,-48.553 -51.322,-48.54 z"
        />
        <path
          fill="#e9661c"
          transform="matrix(0.35277777,0,0,-0.35277777,-10.926321,61.158633) translate(359.4717,173.1689)"
          d="m 0,0 24.396,-48.553 -51.343,-48.54 z"
        />
      </>
    ),
  },
  {
    // https://commons.wikimedia.org/wiki/File:RuPay.svg
    name: "RuPay",
    viewBox: "0 0 71.866997 18.905001",
    artwork: (
      <>
        <path
          fill="#008c44"
          transform="matrix(0.35277777,0,0,-0.35277777,67.797845,1.4031532)"
          d="m 0,0 11.488,-22.811 -24.15,-22.822 z"
        />
        <path
          fill="#f47920"
          transform="matrix(0.35277777,0,0,-0.35277777,64.991459,1.4031532)"
          d="M 0,0 11.471,-22.811 -12.663,-45.633 Z"
        />
        <path
          fill="#1b3281"
          transform="matrix(0.35277777,0,0,-0.35277777,0.01611121,14.573442)"
          d="m 0,0 11.454,41.266 h 18.312 c 5.723,0 9.546,-0.906 11.491,-2.773 1.931,-1.852 2.303,-4.875 1.139,-9.124 -0.704,-2.503 -1.774,-4.604 -3.244,-6.264 -1.458,-1.663 -3.381,-2.978 -5.749,-3.945 2.009,-0.483 3.287,-1.442 3.86,-2.88 0.57,-1.438 0.504,-3.535 -0.188,-6.284 L 35.682,4.232 35.678,4.076 C 35.276,2.462 35.395,1.598 36.05,1.528 L 35.628,0 H 23.24 c 0.042,0.971 0.119,1.839 0.201,2.568 0.09,0.746 0.201,1.324 0.311,1.721 l 1.155,4.121 c 0.582,2.143 0.618,3.638 0.078,4.499 -0.545,0.884 -1.765,1.319 -3.691,1.319 H 16.088 L 12.118,0 Z m 18.664,23.527 h 5.576 c 1.954,0 3.396,0.279 4.285,0.856 0.893,0.582 1.556,1.565 1.945,2.987 0.403,1.446 0.304,2.454 -0.274,3.027 -0.577,0.582 -1.958,0.865 -4.129,0.865 h -5.256 z"
        />
        <path
          fill="#1b3281"
          transform="matrix(0.35277777,0,0,-0.35277777,26.966392,3.8309332)"
          d="m 0,0 -8.444,-30.451 h -10.261 l 1.261,4.461 c -1.806,-1.774 -3.654,-3.121 -5.517,-3.982 -1.848,-0.876 -3.798,-1.307 -5.851,-1.307 -1.697,0 -3.154,0.308 -4.327,0.919 -1.187,0.609 -2.071,1.535 -2.666,2.756 -0.528,1.069 -0.758,2.389 -0.668,3.966 0.095,1.552 0.643,4.17 1.659,7.836 L -30.438,0 h 11.224 l -4.367,-15.728 c -0.638,-2.302 -0.79,-3.92 -0.479,-4.801 0.324,-0.889 1.189,-1.348 2.593,-1.348 1.414,0 2.603,0.512 3.585,1.557 0.996,1.036 1.765,2.581 2.343,4.637 L -11.208,0 Z"
        />
        <path
          fill="#1b3281"
          transform="matrix(0.35277777,0,0,-0.35277777,25.52981,14.573442)"
          d="m 0,0 11.442,41.266 h 15.74 c 3.473,0 6.161,-0.205 8.078,-0.655 1.913,-0.431 3.413,-1.131 4.528,-2.118 1.397,-1.291 2.253,-2.889 2.605,-4.806 0.331,-1.917 0.135,-4.15 -0.59,-6.772 C 40.521,22.302 38.274,18.767 35.072,16.297 31.86,13.859 27.886,12.634 23.143,12.634 H 15.777 L 12.278,0 Z m 18.566,22.712 h 3.958 c 2.559,0 4.358,0.316 5.412,0.926 1.02,0.618 1.745,1.716 2.187,3.277 0.442,1.582 0.328,2.688 -0.34,3.306 -0.643,0.615 -2.286,0.926 -4.915,0.926 h -3.95 z"
        />
        <path
          fill="#1b3281"
          transform="matrix(0.35277777,0,0,-0.35277777,44.934987,14.573442)"
          d="m 0,0 0.114,2.892 c -1.81,-1.355 -3.643,-2.379 -5.486,-3.019 -1.835,-0.652 -3.789,-0.983 -5.882,-0.983 -3.179,0 -5.396,0.864 -6.678,2.536 -1.266,1.675 -1.474,4.08 -0.61,7.148 0.827,3.028 2.298,5.257 4.42,6.682 2.11,1.442 5.634,2.474 10.578,3.134 0.627,0.102 1.467,0.184 2.519,0.311 3.655,0.423 5.707,1.397 6.149,2.986 0.23,0.87 0.09,1.512 -0.45,1.906 -0.521,0.409 -1.495,0.61 -2.901,0.61 -1.167,0 -2.106,-0.242 -2.876,-0.745 -0.769,-0.508 -1.343,-1.25 -1.732,-2.294 h -10.943 c 0.988,3.428 3.007,6.018 6.038,7.75 3.02,1.762 7.002,2.61 11.934,2.61 2.319,0 4.396,-0.217 6.232,-0.688 1.839,-0.451 3.183,-1.094 4.055,-1.872 1.073,-0.971 1.708,-2.078 1.889,-3.302 0.209,-1.221 -0.02,-2.971 -0.66,-5.261 L 11.003,3.424 C 10.852,2.868 10.823,2.372 10.905,1.921 11.003,1.491 11.191,1.123 11.523,0.86 L 11.27,0 Z M 2.728,13.597 C 1.536,13.118 -0.013,12.659 -1.938,12.155 -4.961,11.344 -6.662,10.262 -7.03,8.923 -7.285,8.062 -7.182,7.399 -6.761,6.895 c 0.415,-0.479 1.136,-0.721 2.152,-0.721 1.863,0 3.359,0.471 4.474,1.401 1.118,0.942 1.954,2.421 2.539,4.461 0.102,0.434 0.192,0.746 0.25,0.979 z"
        />
        <path
          fill="#1b3281"
          transform="matrix(0.35277777,0,0,-0.35277777,48.940953,18.806421)"
          d="m 0,0 2.491,9.013 h 3.212 c 1.073,0 1.917,0.212 2.515,0.598 0.607,0.401 1.02,1.077 1.258,1.987 0.119,0.401 0.192,0.823 0.242,1.302 0.032,0.508 0.032,1.045 0,1.667 L 8.004,42.45 H 19.365 L 19.189,23.974 29.107,42.45 H 39.672 L 22.138,12.146 C 20.148,8.759 18.702,6.432 17.784,5.162 16.878,3.908 16.018,2.933 15.183,2.273 14.101,1.36 12.893,0.713 11.589,0.336 10.282,-0.049 8.292,-0.241 5.617,-0.241 c -0.77,0 -1.656,0.015 -2.614,0.065 C 2.052,-0.139 1.037,-0.082 0,0"
        />
      </>
    ),
  },
];
