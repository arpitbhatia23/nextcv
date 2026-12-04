"use client";

import React, { useState, useEffect } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/shared/components/ui/tabs";
import { Card, CardContent } from "@/shared/components/ui/card";
import { Button } from "@/shared/components/ui/button";
import {
  Download,
  Trash2,
  MoreVertical,
  Plus,
  X,
  BadgePercent,
  FileText,
  PenLine,
  ArrowUpRight,
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from "@/shared/components/ui/dropdown-menu";

import axios from "axios";
import { useRouter } from "next/navigation";
import { Input } from "../../../shared/components/ui/input";
import { toast } from "sonner";
import { useCoupon } from "@/modules/payment/hooks/useCoupon";
import { usePricing } from "@/modules/payment/hooks/usePricing";
import { useIsMobile } from "@/shared/hooks/use-mobile";
import dynamic from "next/dynamic";
import { usePayment } from "@/modules/cover-letter/Hook/usePayment";
import { FontImports } from "@/modules/resume/components/fontImport";

const PDFPreview = dynamic(() => import("@/modules/resume/components/pdfPreview"), {
  ssr: false,
  loading: () => <div className="text-sm text-[#777970]">Loading preview...</div>,
});

// ---------------------------------------------------------
// EDITORIAL CONSTANTS
// ---------------------------------------------------------

const COLORS = {
  paper: "#FFFEF9",
  canvas: "#F5F3EC",
  ink: "#24231F",
  muted: "#62645D",
  soft: "#777970",
  line: "#EAE8E0",
  lineStrong: "#DCD9D0",
  white: "#FFFFFF",
};

// ---------------------------------------------------------
// STATUS LABEL
// ---------------------------------------------------------

const PostmarkBadge = ({ status }) => {
  const isPaid = status === "paid";

  return (
    <div
      className="absolute right-4 top-4 z-10 border px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.12em]"
      style={{
        backgroundColor: COLORS.paper,
        borderColor: COLORS.lineStrong,
        color: isPaid ? COLORS.ink : COLORS.muted,
      }}
    >
      {isPaid ? "Unlocked" : "Draft"}
    </div>
  );
};

// ---------------------------------------------------------
// COVER LETTER DOCUMENT
// ---------------------------------------------------------

const CoverLetterCard = ({ coverLetter, onPreview, onDownload, onDelete }) => (
  <Card
    className="group relative overflow-hidden rounded-none border shadow-none transition-colors duration-200 hover:border-[#BDB9AE]"
    style={{
      backgroundColor: COLORS.paper,
      borderColor: COLORS.line,
    }}
  >
    <PostmarkBadge status={coverLetter?.status} />

    <CardContent className="p-0">
      {/* Document preview area */}
      <div
        className="relative flex h-48 cursor-pointer items-center justify-center overflow-hidden border-b transition-colors duration-200 group-hover:bg-[#F1EFE7]"
        style={{
          backgroundColor: COLORS.canvas,
          borderColor: COLORS.line,
        }}
        onClick={() => onPreview(coverLetter)}
      >
        <div
          className="flex h-28 w-20 flex-col border bg-white p-3 shadow-none transition-transform duration-200 group-hover:-translate-y-1"
          style={{ borderColor: COLORS.lineStrong }}
        >
          <div className="mb-2 h-0.5 w-7" style={{ backgroundColor: COLORS.ink }} />
          <div className="mb-1 h-0.75 w-10" style={{ backgroundColor: "#DCD9D0" }} />
          <div className="mb-3 h-0.75 w-8" style={{ backgroundColor: "#EAE8E0" }} />
          <div className="space-y-1">
            <div className="h-0.5 w-full bg-[#EAE8E0]" />
            <div className="h-0.5 w-full bg-[#EAE8E0]" />
            <div className="h-0.5 w-4/5 bg-[#EAE8E0]" />
            <div className="h-0.5 w-full bg-[#EAE8E0]" />
            <div className="h-0.5 w-3/4 bg-[#EAE8E0]" />
          </div>
        </div>

        <div
          className="absolute inset-0 flex items-center justify-center opacity-0 transition-opacity duration-200 group-hover:opacity-100"
          style={{ backgroundColor: "rgba(36,35,31,0.06)" }}
        >
          <span
            className="border px-4 py-2 text-[10px] font-medium tracking-[0.12em]"
            style={{
              backgroundColor: COLORS.paper,
              borderColor: COLORS.ink,
              color: COLORS.ink,
            }}
          >
            OPEN PREVIEW
          </span>
        </div>
      </div>

      {/* Document information */}
      <div className="px-5 py-4">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0 flex-1">
            <h2
              className="truncate text-sm font-medium"
              style={{ color: COLORS.ink }}
              title={coverLetter?.name}
            >
              {coverLetter?.name || "Untitled Cover Letter"}
            </h2>

            <p
              className="mt-2 text-[10px] uppercase tracking-widest"
              style={{ color: COLORS.soft }}
            >
              {coverLetter?.status === "paid" ? "Ready to download" : "Saved draft"}
            </p>
          </div>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="h-7 w-7 shrink-0 -mr-2"
                style={{ color: COLORS.muted }}
              >
                <MoreVertical className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>

            <DropdownMenuContent align="end" className="w-48 rounded-none">
              <DropdownMenuItem onClick={() => onPreview(coverLetter)}>
                <FileText className="mr-2 h-4 w-4" />
                Preview
              </DropdownMenuItem>

              <DropdownMenuItem onClick={() => onDownload(coverLetter)}>
                <Download className="mr-2 h-4 w-4" />
                Download PDF
              </DropdownMenuItem>

              <DropdownMenuSeparator />

              <DropdownMenuItem
                onClick={() => onDelete()}
                className="text-red-700 focus:bg-red-50 focus:text-red-700"
              >
                <Trash2 className="mr-2 h-4 w-4" />
                Delete
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        <div
          className="mt-4 border-t pt-3 text-[10px] tracking-[0.08em]"
          style={{
            borderColor: COLORS.line,
            color: COLORS.soft,
          }}
        >
          REF. {(coverLetter?._id || "0000").toString().slice(-6).toUpperCase()}
        </div>
      </div>
    </CardContent>
  </Card>
);

// ---------------------------------------------------------
// EMPTY STATE
// ---------------------------------------------------------

const EmptyState = ({ icon: Icon, title, body, action }) => (
  <div
    className="border-t border-b px-6 py-20 text-center"
    style={{
      borderColor: COLORS.lineStrong,
      backgroundColor: COLORS.paper,
    }}
  >
    <div
      className="mx-auto mb-6 flex h-12 w-12 items-center justify-center"
      style={{
        backgroundColor: COLORS.canvas,
        color: COLORS.muted,
      }}
    >
      <Icon className="h-6 w-6" strokeWidth={1.25} />
    </div>

    <h3
      className="mb-3 font-serif text-2xl font-normal tracking-[-0.02em]"
      style={{ color: COLORS.ink }}
    >
      {title}
    </h3>

    <p className="mx-auto mb-7 max-w-sm text-sm leading-6" style={{ color: COLORS.muted }}>
      {body}
    </p>

    {action}
  </div>
);

// ---------------------------------------------------------
// PAGE
// ---------------------------------------------------------

const MyCoverLetter = () => {
  const [coverLetters, setCoverLetters] = useState({
    paid: [],
    draft: [],
  });

  const [loading, setLoading] = useState(false);
  const [isModelOpen, setIsModelOpen] = useState(false);
  const [pdfUrl, setPdfUrl] = useState("");
  const [paid, setPaid] = useState(null);
  const [paymentModal, setPaymentModal] = useState(false);
  const [coverLetterData, setCoverLetterData] = useState(null);
  const [applied, setApplied] = useState(false);
  const [couponCode, setCouponCode] = useState("");
  const [amount, setAmount] = useState(79);
  const [originalAmount, setOriginalAmount] = useState(79);
  const [isSubmit, setIsSubmit] = useState(false);
  const [discount, setDiscount] = useState(null);

  const route = useRouter();
  const isMobile = useIsMobile();

  useEffect(() => {
    const fetchCoverLetter = async () => {
      setLoading(true);

      try {
        const res = await axios.get("/api/cover-letter/getAllCoverLetter");

        const data = res.data.data;

        setCoverLetters({
          paid: data.paid || [],
          draft: data.draft || [],
        });
      } catch (error) {
        toast.error(error.message || "Unable to load your cover letters");
      } finally {
        setLoading(false);
      }
    };

    fetchCoverLetter();
  }, []);

  const paidCoverLetters = coverLetters.paid;
  const draftCoverLetters = coverLetters.draft;

  const handleDownload = async coverLetter => {
    if (coverLetter.status === "paid") {
      const { pdfGenerator } = await import("@/shared/lib/pdfGenerator");

      const pdfGen = new pdfGenerator(coverLetter, "classic", { type: "cover-letter" });

      await pdfGen.downloadPdf();
    } else {
      setPaymentModal(true);
      setCoverLetterData(coverLetter);
      setAmount(originalAmount);
      setApplied(false);
      setCouponCode("");
    }
  };

  const {
    discount: couponDiscount,
    handleCoupon,
    removeCoupon,
  } = useCoupon({
    setIsSubmit,
    originalAmount,
    setAmount,
    setCouponCode,
    setApplied,
    setDiscount,
  });

  const handleDelete = async coverLetterId => {
    try {
      const res = await axios.delete(`/api/cover-letter/deleteById/${coverLetterId}`);

      if (res.data.success) {
        setCoverLetters(prev => ({
          ...prev,
          paid: prev.paid?.filter(coverLetter => coverLetter._id !== coverLetterId),
          draft: prev.draft?.filter(coverLetter => coverLetter._id !== coverLetterId),
        }));

        toast.success("Cover letter deleted");
      }
    } catch (error) {
      toast.error(error.message || "Something went wrong while deleting cover letter");
    }
  };

  const handleViewCoverLetter = async coverLetterData => {
    const { pdfGenerator } = await import("@/shared/lib/pdfGenerator");

    const pdfGen = new pdfGenerator(coverLetterData, "classic", { type: "cover-letter" });

    const url = await pdfGen.createPdf();

    setPdfUrl(url);
    setPaid(coverLetterData.status === "paid");
    setIsModelOpen(true);
  };

  const paymentFormData = {
    draftId: coverLetterData?._id,
  };

  const { handelPayment, isPaymentSubmit, isRedirecting } = usePayment({
    coverLetter: coverLetterData,
    couponCode,
  });

  const { basePrice } = usePricing({
    selectedTemplate: coverLetterData?.CoverLetterType,
    applied,
    originalAmount,
    discount: couponDiscount,
    setAmount,
    setOriginalAmount,
  });

  // ---------------------------------------------------------
  // LOADING STATE
  // ---------------------------------------------------------

  if (loading) {
    return (
      <div className="nextcv-sans min-h-screen" style={{ backgroundColor: COLORS.paper }}>
        <FontImports />

        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
          <div className="mb-10 border-b pb-8" style={{ borderColor: COLORS.lineStrong }}>
            <div className="mb-3 h-3 w-28 animate-pulse" style={{ backgroundColor: COLORS.line }} />
            <div
              className="mb-4 h-10 w-64 animate-pulse"
              style={{ backgroundColor: COLORS.line }}
            />
            <div
              className="h-4 w-80 max-w-full animate-pulse"
              style={{ backgroundColor: COLORS.line }}
            />
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {[...Array(8)].map((_, i) => (
              <div key={i} className="overflow-hidden border" style={{ borderColor: COLORS.line }}>
                <div className="h-48 animate-pulse" style={{ backgroundColor: COLORS.canvas }} />
                <div className="p-5">
                  <div
                    className="mb-3 h-4 w-3/4 animate-pulse"
                    style={{ backgroundColor: COLORS.line }}
                  />
                  <div
                    className="h-3 w-1/2 animate-pulse"
                    style={{ backgroundColor: COLORS.line }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // ---------------------------------------------------------
  // PAGE CONTENT
  // ---------------------------------------------------------

  return (
    <div className="nextcv-sans min-h-screen" style={{ backgroundColor: COLORS.paper }}>
      <FontImports />

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
        {/* Editorial page heading */}
        <header
          className="mb-10 flex flex-col justify-between gap-6 border-b pb-8 md:flex-row md:items-end"
          style={{ borderColor: COLORS.lineStrong }}
          id="tour-my-cover-letters-header"
        >
          <div>
            <p
              className="mb-3 text-[10px] font-medium uppercase tracking-[0.18em]"
              style={{ color: COLORS.muted }}
            >
              Your documents / Cover letters
            </p>

            <h1
              className="font-serif text-4xl font-normal tracking-[-0.035em] sm:text-5xl"
              style={{ color: COLORS.ink }}
            >
              My cover letters
            </h1>

            <p
              className="mt-4 max-w-xl text-sm leading-6 sm:text-[15px]"
              style={{ color: COLORS.muted }}
            >
              Your saved letters, working drafts, and unlocked documents — kept together for your
              next application.
            </p>
          </div>

          <Button
            onClick={() => route.push("/dashboard/cover-letter")}
            className="h-11 rounded-none px-5 text-sm font-medium shadow-none"
            style={{
              backgroundColor: COLORS.ink,
              color: COLORS.paper,
            }}
            id="tour-create-new-button"
          >
            <Plus className="mr-2 h-4 w-4" />
            Create cover letter
          </Button>
        </header>

        {/* PDF Preview Modal */}
        {isModelOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#24231F]/80 p-3 sm:p-6">
            <div className="relative flex h-[92vh] w-full max-w-6xl flex-col overflow-hidden bg-white">
              <div
                className="flex items-center justify-between border-b px-5 py-4"
                style={{ borderColor: COLORS.line }}
              >
                <div>
                  <p
                    className="mb-1 text-[10px] uppercase tracking-[0.15em]"
                    style={{ color: COLORS.soft }}
                  >
                    Document preview
                  </p>
                  <h3 className="font-serif text-lg font-normal" style={{ color: COLORS.ink }}>
                    Cover letter
                  </h3>
                </div>

                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => {
                    setPdfUrl("");
                    setPaid(false);
                    setIsModelOpen(false);
                  }}
                  className="rounded-none"
                >
                  <X className="h-5 w-5" style={{ color: COLORS.muted }} />
                </Button>
              </div>

              <div
                className="flex flex-1 justify-center overflow-auto p-4 sm:p-8"
                style={{ backgroundColor: COLORS.canvas }}
              >
                <PDFPreview pdfUrl={pdfUrl} paid={paid} variant={isMobile ? "mobile" : "desktop"} />
              </div>
            </div>
          </div>
        )}

        {/* Payment Modal */}
        {paymentModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#24231F]/75 p-4">
            <div
              className="w-full max-w-md overflow-hidden border bg-white"
              style={{ borderColor: COLORS.lineStrong }}
            >
              <div
                className="flex items-center justify-between border-b px-6 py-5"
                style={{ borderColor: COLORS.line }}
              >
                <div>
                  <p
                    className="mb-1 text-[10px] uppercase tracking-[0.15em]"
                    style={{ color: COLORS.soft }}
                  >
                    Complete your document
                  </p>
                  <h3 className="font-serif text-xl font-normal" style={{ color: COLORS.ink }}>
                    Unlock your download
                  </h3>
                </div>

                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => {
                    setPaymentModal(false);
                    setCoverLetterData(null);
                  }}
                  className="rounded-none"
                >
                  <X className="h-4 w-4" />
                </Button>
              </div>

              <div className="space-y-6 p-6">
                {/* Price summary */}
                <div
                  className="border px-5 py-5"
                  style={{
                    borderColor: COLORS.line,
                    backgroundColor: COLORS.canvas,
                  }}
                >
                  <p
                    className="text-[10px] uppercase tracking-[0.15em]"
                    style={{ color: COLORS.soft }}
                  >
                    Total amount
                  </p>

                  <div className="mt-2 flex items-baseline gap-3">
                    <span className="font-serif text-4xl font-normal" style={{ color: COLORS.ink }}>
                      ₹{amount}
                    </span>

                    {originalAmount > amount && (
                      <span className="text-sm line-through" style={{ color: COLORS.soft }}>
                        ₹{originalAmount}
                      </span>
                    )}
                  </div>

                  {originalAmount > amount && (
                    <p className="mt-2 text-xs" style={{ color: COLORS.muted }}>
                      You save ₹{originalAmount - amount}
                    </p>
                  )}
                </div>

                {/* Coupon */}
                <div className="space-y-3">
                  <label
                    className="block text-[10px] uppercase tracking-[0.15em]"
                    style={{ color: COLORS.muted }}
                  >
                    Have a coupon?
                  </label>

                  <div className="flex gap-2">
                    <Input
                      value={couponCode}
                      onChange={e => setCouponCode(e.target.value)}
                      placeholder="Enter coupon code"
                      className="h-11 rounded-none uppercase"
                      style={{ borderColor: COLORS.lineStrong }}
                      disabled={applied}
                    />

                    {!applied ? (
                      <Button
                        onClick={() => handleCoupon(couponCode)}
                        disabled={!couponCode.trim() || isSubmit || applied}
                        variant="outline"
                        className="h-11 rounded-none px-4 text-xs"
                        style={{
                          borderColor: COLORS.lineStrong,
                          color: COLORS.ink,
                        }}
                      >
                        APPLY
                      </Button>
                    ) : (
                      <Button
                        onClick={removeCoupon}
                        variant="outline"
                        size="icon"
                        className="h-11 w-11 shrink-0 rounded-none"
                        style={{ borderColor: COLORS.lineStrong }}
                      >
                        <X className="h-4 w-4" />
                      </Button>
                    )}
                  </div>

                  {applied && couponDiscount && (
                    <div
                      className="flex items-center gap-2 border px-3 py-2 text-xs"
                      style={{
                        borderColor: COLORS.line,
                        backgroundColor: COLORS.canvas,
                        color: COLORS.ink,
                      }}
                    >
                      <BadgePercent className="h-4 w-4" />
                      {couponDiscount.type === "percentage"
                        ? `${couponDiscount.value}% discount applied`
                        : `₹${couponDiscount.value} discount applied`}
                    </div>
                  )}
                </div>

                <Button
                  className="h-12 w-full rounded-none text-sm font-medium shadow-none"
                  style={{
                    backgroundColor: COLORS.ink,
                    color: COLORS.paper,
                  }}
                  onClick={() => handelPayment()}
                  disabled={isPaymentSubmit || isRedirecting}
                >
                  Pay ₹{amount} & download
                  <ArrowUpRight className="ml-2 h-4 w-4" />
                </Button>

                <p
                  className="text-center text-[10px] uppercase tracking-[0.12em]"
                  style={{ color: COLORS.soft }}
                >
                  Secure payment · PhonePe / Razorpay
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Document tabs */}
        <Tabs defaultValue="My-CoverLetter" className="w-full" id="tour-coverletter-tabs">
          <div className="mb-8 border-b" style={{ borderColor: COLORS.lineStrong }}>
            <TabsList className="h-auto gap-8 rounded-none bg-transparent p-0">
              <TabsTrigger
                value="My-CoverLetter"
                className="
                bg-transparent
                border-0 border-b border-transparent
                rounded-none px-4 py-4
                font-sans text-xs md:text-sm font-normal
                shadow-none! transition-colors
                data-[state=active]:border-b-[#24231F]
                data-[state=active]:text-[#24231F]
              "
                style={{ color: COLORS.soft }}
              >
                Unlocked
                <span className="ml-2" style={{ color: COLORS.soft }}>
                  {paidCoverLetters?.length || 0}
                </span>
              </TabsTrigger>

              <TabsTrigger
                value="Draft-CoverLetter"
                className="
                bg-transparent
                border-0 border-b border-transparent
                rounded-none px-4 py-4
                font-sans text-xs md:text-sm font-normal
                shadow-none! transition-colors
                data-[state=active]:border-b-[#24231F]
                data-[state=active]:text-[#24231F]
              "
                style={{ color: COLORS.soft }}
              >
                Drafts
                <span className="ml-2" style={{ color: COLORS.soft }}>
                  {draftCoverLetters?.length || 0}
                </span>
              </TabsTrigger>
            </TabsList>
          </div>

          {/* Unlocked letters */}
          <TabsContent value="My-CoverLetter" className="mt-0 outline-none">
            {!paidCoverLetters || paidCoverLetters.length === 0 ? (
              <EmptyState
                icon={FileText}
                title="No unlocked letters yet"
                body="When you unlock a cover letter, it will be kept here for future applications and unlimited downloads."
                action={
                  <Button
                    onClick={() => route.push("/dashboard/cover-letter")}
                    className="rounded-none px-5 shadow-none"
                    style={{
                      backgroundColor: COLORS.ink,
                      color: COLORS.paper,
                    }}
                  >
                    Create a cover letter
                  </Button>
                }
              />
            ) : (
              <div
                className="grid grid-cols-1 gap-5 pt-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
                id="tour-coverletter-list"
              >
                {paidCoverLetters.map(coverLetter => (
                  <CoverLetterCard
                    key={coverLetter?._id}
                    coverLetter={coverLetter}
                    onPreview={() => handleViewCoverLetter(coverLetter)}
                    onDownload={handleDownload}
                    onDelete={() => handleDelete(coverLetter._id)}
                  />
                ))}
              </div>
            )}
          </TabsContent>

          {/* Draft letters */}
          <TabsContent value="Draft-CoverLetter" className="mt-0 outline-none">
            {!draftCoverLetters || draftCoverLetters.length === 0 ? (
              <EmptyState
                icon={PenLine}
                title="Start your first cover letter"
                body="Begin with a job description and your experience. Your saved draft will be waiting here when you return."
                action={
                  <Button
                    onClick={() => route.push("/dashboard/builder")}
                    className="rounded-none px-5 shadow-none"
                    style={{
                      backgroundColor: COLORS.ink,
                      color: COLORS.paper,
                    }}
                  >
                    <Plus className="mr-2 h-4 w-4" />
                    Create cover letter
                  </Button>
                }
              />
            ) : (
              <div className="grid grid-cols-1 gap-5 pt-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {draftCoverLetters.map(coverLetter => (
                  <CoverLetterCard
                    key={coverLetter?._id}
                    coverLetter={coverLetter}
                    onPreview={() => handleViewCoverLetter(coverLetter)}
                    onDownload={handleDownload}
                    onDelete={() => handleDelete(coverLetter._id)}
                  />
                ))}
              </div>
            )}
          </TabsContent>
        </Tabs>

        {/* Quiet footer */}
        <footer
          className="mt-16 flex flex-col justify-between gap-3 border-t pt-5 sm:flex-row sm:items-center"
          style={{ borderColor: COLORS.line }}
        >
          <p className="text-xs" style={{ color: COLORS.soft }}>
            Your documents, ready when you need them.
          </p>

          <button
            onClick={() => route.push("/dashboard/cover-letter")}
            className="inline-flex items-center gap-2 text-xs transition-colors hover:opacity-70"
            style={{ color: COLORS.ink }}
          >
            Write a new letter
            <ArrowUpRight className="h-3.5 w-3.5" />
          </button>
        </footer>
      </div>
    </div>
  );
};

export default MyCoverLetter;
