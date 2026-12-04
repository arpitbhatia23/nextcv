"use client";

import React, { useState, useEffect } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/shared/components/ui/tabs";
import { Button } from "@/shared/components/ui/button";
import { Plus, X, BadgePercent, FileText, PenLine, Share2 } from "lucide-react";

import axios from "axios";
import { useRouter } from "next/navigation";
import { Input } from "../../../shared/components/ui/input";
import { toast } from "sonner";
import { useCoupon } from "@/modules/payment/hooks/useCoupon";
import { usePayment } from "@/modules/payment/hooks/usePayment";
import { usePricing } from "@/modules/payment/hooks/usePricing";
import { useIsMobile } from "@/shared/hooks/use-mobile";
import dynamic from "next/dynamic";
import { FontImports } from "./fontImport";
import { useAuthGuard } from "@/modules/auth/hooks/useAuth";
import useResumeStore from "@/store/useResumeStore";

const PDFPreview = dynamic(() => import("./pdfPreview"), {
  ssr: false,
  loading: () => <div className="text-sm text-[#777970]">Loading preview...</div>,
});

const ShareResumeModal = dynamic(
  () => import("@/modules/shared-resume/components/ShareResumeModal")
);

const SharePortfolioModal = dynamic(
  () => import("@/modules/portfolio/components/SharePortfolioModal")
);

const EmptyState = dynamic(() => import("./empty"));
const ResumeCard = dynamic(() => import("./resumeCard"));

const MyResume = () => {
  const [resumes, setResumes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [isModelOpen, setIsModelOpen] = useState(false);
  const [pdfUrl, setPdfUrl] = useState("");
  const [paid, setPaid] = useState(null);
  const [paymentModal, setPaymentModal] = useState(false);
  const [resumeData, setResumeData] = useState(null);
  const [applied, setApplied] = useState(false);
  const [couponCode, setCouponCode] = useState("");
  const [amount, setAmount] = useState(100);
  const [originalAmount, setOriginalAmount] = useState(100);
  const [isSubmit, setIsSubmit] = useState(false);
  const [discount, setDiscount] = useState(null);
  const [sharingResume, setSharingResume] = useState(null);
  const [portfolioResume, setPortfolioResume] = useState(null);

  const { authOverlay } = useAuthGuard();
  const route = useRouter();

  const createResume = useResumeStore(s => s.createResume);

  const handleCreateNewResume = () => {
    createResume("Untitled Resume", {
      currentStep: "template-selection",
    });

    route.push("/dashboard/builder/template-selection");
  };

  useEffect(() => {
    const fetchResume = async () => {
      setLoading(true);

      try {
        const res = await axios.get("/api/resume/getAllResume");

        setResumes(
          res.data.data || {
            draft: [],
            paid: [],
          }
        );
      } catch {
        setResumes({
          draft: [],
          paid: [],
        });
      } finally {
        setLoading(false);
      }
    };

    fetchResume();
  }, []);

  const paidResumes = resumes.paid;
  const draftResumes = resumes.draft;

  const getTemplateDisplayName = templateKey => {
    const templateNames = {
      modernTemplate: "Modern",
      classicTemplate: "Classic",
      MinimalistTemplate: "Minimalist",
      MordenBluesidebar: "Modern Blue Sidebar",
      ModernFullStack: "Modern Full Stack",
    };

    return templateNames[templateKey] || templateKey;
  };

  const handleDownload = async resume => {
    if (resume.status === "paid") {
      const { pdfGenerator } = await import("@/shared/lib/pdfGenerator");

      const pdfGen = new pdfGenerator(resume, resume.ResumeType, { type: "resume" });

      await pdfGen.downloadPdf();
    } else {
      setPaymentModal(true);
      setResumeData(resume);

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

  const handleDelete = async resumeId => {
    try {
      const res = await axios.delete(`/api/resume/deleteById?id=${resumeId}`);

      if (res.data.success) {
        setResumes(prev => ({
          ...prev,
          paid: prev.paid?.filter(resume => resume.resumedata._id !== resumeId),
          draft: prev.draft?.filter(resume => resume.resumedata._id !== resumeId),
        }));
      }
    } catch (error) {
      toast.error(error.message || "Something went wrong while deleting resume");
    }
  };

  const handleEdit = resumeId => {
    route.push(`/dashboard/resume/${resumeId}`);
  };

  const handleViewResume = async resumeData => {
    const { pdfGenerator } = await import("@/shared/lib/pdfGenerator");

    const pdfGen = new pdfGenerator(resumeData, resumeData.ResumeType, { type: "resume" });

    const url = await pdfGen.createPdf();

    setPdfUrl(url);

    if (resumeData.status === "paid") {
      setPaid(true);
    }

    setIsModelOpen(true);
  };

  const isMobile = useIsMobile();

  const paymentFormData = {
    draftId: resumeData?._id,
  };

  const { handelPayment, isRedirecting } = usePayment({
    discount: couponDiscount,
    originalAmount,
    formData: paymentFormData,
    applied,
    selectedTemplate: resumeData?.ResumeType,
    setIsSubmit,
    draftId: resumeData?._id,
    couponCode,
  });

  const { basePrice } = usePricing({
    selectedTemplate: resumeData?.ResumeType,
    applied,
    originalAmount,
    discount: couponDiscount,
    setAmount,
    setOriginalAmount,
  });

  if (loading) {
    return (
      <div className="min-h-screen" style={{ backgroundColor: "#FFFEF9" }}>
        <FontImports />

        <div className="max-w-7xl mx-auto px-5 py-10 md:px-10 md:py-14">
          <div
            className="pb-8 mb-12 border-b flex flex-col md:flex-row md:items-end justify-between gap-6"
            style={{ borderColor: "#EAE8E0" }}
          >
            <div>
              <div className="h-3 w-32 mb-5 animate-pulse" style={{ backgroundColor: "#EAE8E0" }} />

              <div
                className="h-10 w-56 mb-4 animate-pulse"
                style={{ backgroundColor: "#EAE8E0" }}
              />

              <div
                className="h-4 w-80 max-w-full animate-pulse"
                style={{ backgroundColor: "#EAE8E0" }}
              />
            </div>

            <div className="h-11 w-40 animate-pulse" style={{ backgroundColor: "#EAE8E0" }} />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-8 gap-y-12">
            {[...Array(8)].map((_, i) => (
              <div key={i} className="animate-pulse">
                <div className="aspect-3/4 mb-4" style={{ backgroundColor: "#F5F3EC" }} />

                <div className="h-3 w-3/4 mb-3" style={{ backgroundColor: "#EAE8E0" }} />

                <div className="h-3 w-1/2" style={{ backgroundColor: "#EAE8E0" }} />
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen" style={{ backgroundColor: "#FFFEF9" }}>
      <FontImports />

      <div className="max-w-7xl mx-auto px-5 py-10 md:px-10 md:py-14">
        {/* Editorial page heading */}
        <div
          className="pb-8 mb-12 border-b flex flex-col md:flex-row md:items-end justify-between gap-6"
          style={{ borderColor: "#EAE8E0" }}
          id="tour-my-resumes-header"
        >
          <div>
            <p
              className="font-mono text-[10px] tracking-[0.2em] uppercase mb-4"
              style={{ color: "#777970" }}
            >
              Your workspace · Resume library
            </p>

            <h1
              className="font-display text-4xl md:text-5xl lg:text-6xl font-normal tracking-tight leading-[1.05]"
              style={{ color: "#24231F" }}
            >
              My Resumes
            </h1>

            <p
              className="mt-4 max-w-lg text-sm md:text-base leading-7"
              style={{ color: "#777970" }}
            >
              A place for every version of your professional story. Preview, refine, and take your
              next step.
            </p>
          </div>

          <Button
            onClick={handleCreateNewResume}
            className="h-11 px-5 rounded-none text-white shadow-none hover:bg-[#3A3933] transition-colors cursor-pointer"
            style={{ backgroundColor: "#24231F" }}
            id="tour-create-new-button"
          >
            <Plus className="mr-2 h-4 w-4" />
            Create Resume
          </Button>
        </div>

        {/* PDF Preview Modal */}
        {isModelOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#24231F]/80 backdrop-blur-sm p-4 animate-in fade-in duration-200">
            <div className="relative w-full max-w-5xl h-[90vh] bg-white shadow-2xl overflow-hidden flex flex-col border border-[#EAE8E0]">
              <div
                className="flex items-center justify-between p-4 border-b bg-white z-10"
                style={{ borderColor: "#EAE8E0" }}
              >
                <h3 className="font-display text-base font-medium" style={{ color: "#24231F" }}>
                  Resume Preview
                </h3>

                <div className="flex items-center gap-2">
                  {paid && resumeData && (
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setSharingResume(resumeData)}
                      className="font-sans text-xs flex items-center gap-1.5 border-[#EAE8E0] text-[#62645D] hover:bg-[#F5F3EC] hover:border-[#DCD9D0]"
                    >
                      <Share2 className="w-3.5 h-3.5" />
                      <span>Share Link</span>
                    </Button>
                  )}

                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => {
                      setPdfUrl("");
                      setPaid(false);
                      setIsModelOpen(false);
                    }}
                    className="hover:bg-[#F5F3EC]"
                  >
                    <X className="w-5 h-5" style={{ color: "#777970" }} />
                  </Button>
                </div>
              </div>

              <div
                className="flex-1 overflow-auto p-8 flex justify-center"
                style={{ backgroundColor: "#FFFEF9" }}
              >
                <PDFPreview pdfUrl={pdfUrl} paid={paid} variant={isMobile ? "mobile" : "desktop"} />
              </div>
            </div>
          </div>
        )}

        {/* Payment Modal */}
        {paymentModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#24231F]/80 backdrop-blur-sm p-4 animate-in fade-in duration-200">
            <div className="bg-[#FFFEF9] w-full max-w-md shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200">
              <div
                className="p-6 border-b flex justify-between items-center"
                style={{ borderColor: "#EAE8E0" }}
              >
                <div>
                  <p
                    className="font-mono text-[10px] tracking-[0.18em] uppercase mb-2"
                    style={{ color: "#777970" }}
                  >
                    Resume download
                  </p>

                  <h3 className="font-display text-xl font-medium" style={{ color: "#24231F" }}>
                    Unlock your resume
                  </h3>
                </div>

                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => {
                    setPaymentModal(false);
                    setResumeData(null);
                  }}
                  className="h-8 w-8 p-0 hover:bg-[#F5F3EC]"
                >
                  <X className="w-4 h-4" />
                </Button>
              </div>

              <div className="p-6 space-y-6">
                {/* Open editorial price area */}
                <div className="py-5 border-y" style={{ borderColor: "#EAE8E0" }}>
                  <p
                    className="font-mono text-[10px] tracking-[0.18em] uppercase mb-3"
                    style={{ color: "#777970" }}
                  >
                    One-time payment
                  </p>

                  <div className="flex items-baseline gap-3">
                    <span
                      className="font-display text-4xl md:text-5xl font-normal tracking-tight"
                      style={{ color: "#24231F" }}
                    >
                      ₹{basePrice}
                    </span>

                    <span className="text-sm line-through" style={{ color: "#A5A298" }}>
                      ₹{originalAmount}
                    </span>
                  </div>

                  <p className="text-xs mt-3" style={{ color: "#777970" }}>
                    You save ₹{originalAmount - basePrice} · No subscription
                  </p>
                </div>

                <div className="space-y-3">
                  <label className="text-xs font-sans font-medium" style={{ color: "#777970" }}>
                    Have a coupon code?
                  </label>

                  <div className="flex gap-2">
                    <Input
                      value={couponCode}
                      onChange={e => setCouponCode(e.target.value)}
                      placeholder="ENTER COUPON CODE"
                      className="font-mono uppercase placeholder:normal-case border-[#EAE8E0] focus-visible:ring-[#24231F] rounded-none"
                      disabled={applied}
                    />

                    {!applied ? (
                      <Button
                        onClick={() => handleCoupon(couponCode)}
                        disabled={!couponCode.trim() || isSubmit || applied}
                        variant="secondary"
                        className="font-sans text-xs bg-[#F5F3EC] hover:bg-[#EAE8E0] text-[#24231F] rounded-none"
                      >
                        Apply
                      </Button>
                    ) : (
                      <Button
                        onClick={removeCoupon}
                        variant="secondary"
                        size="icon"
                        className="shrink-0 rounded-none bg-[#F5F3EC] hover:bg-[#EAE8E0] text-[#24231F]"
                      >
                        <X className="w-4 h-4" />
                      </Button>
                    )}
                  </div>

                  {applied && couponDiscount && (
                    <div
                      className="flex items-center gap-2 text-sm font-mono py-2"
                      style={{ color: "#24231F" }}
                    >
                      <BadgePercent className="w-4 h-4 text-[#62645D]" />

                      {couponDiscount.type === "percentage"
                        ? `${couponDiscount.value}% OFF APPLIED`
                        : `₹${couponDiscount.value} OFF APPLIED`}
                    </div>
                  )}
                </div>

                <Button
                  className="w-full text-white font-medium h-12 text-base shadow-none cursor-pointer rounded-none"
                  style={{ backgroundColor: "#24231F" }}
                  onClick={() => handelPayment()}
                  disabled={isSubmit || isRedirecting}
                >
                  Pay ₹{amount} &amp; Download
                </Button>

                <p
                  className="text-[10px] text-center font-mono tracking-wider"
                  style={{ color: "#777970" }}
                >
                  SECURE PAYMENT · PHONEPE / RAZORPAY
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Resume library navigation */}
        <Tabs defaultValue="My-Resume" className="w-full" id="tour-resume-tabs">
          <div className="border-b mb-10" style={{ borderColor: "#EAE8E0" }}>
            <TabsList className="bg-transparent h-auto p-0 gap-8 rounded-none">
              <TabsTrigger
                value="My-Resume"
                className="
                bg-transparent
                border-0 border-b border-transparent
                rounded-none px-4 py-4
                font-sans text-xs md:text-sm font-normal
                shadow-none! transition-colors
                data-[state=active]:border-b-[#24231F]
                data-[state=active]:text-[#24231F]
              "
                style={{ color: "#777970" }}
              >
                My Resumes
                <span className="ml-2 font-mono text-[10px]">{paidResumes?.length || 0}</span>
              </TabsTrigger>

              <TabsTrigger
                value="Draft-Resume"
                className="
                bg-transparent
                border-0 border-b border-transparent
                rounded-none px-4 py-4
                font-sans text-xs md:text-sm font-normal
                shadow-none! transition-colors
                data-[state=active]:border-b-[#24231F]
                data-[state=active]:text-[#24231F]
              "
                style={{ color: "#777970" }}
              >
                Drafts
                <span className="ml-2 font-mono text-[10px]">{draftResumes?.length || 0}</span>
              </TabsTrigger>
            </TabsList>
          </div>

          {/* Paid resumes */}
          <TabsContent value="My-Resume" className="outline-none rounded-none">
            {!paidResumes || paidResumes.length === 0 ? (
              <EmptyState
                icon={FileText}
                title="No unlocked resumes"
                body="Once you complete a payment for a resume draft, it will appear here for unlimited downloads."
              />
            ) : (
              <div
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-8 gap-y-12 pt-2"
                id="tour-resume-list"
              >
                {paidResumes.map(resume => (
                  <ResumeCard
                    key={resume?.resumedata._id}
                    resume={resume?.resumedata}
                    onPreview={handleViewResume}
                    onDownload={handleDownload}
                    onEdit={handleEdit}
                    onDelete={handleDelete}
                    onSharePortfolio={resume => setPortfolioResume(resume)}
                    onShare={resumeToShare => setSharingResume(resumeToShare)}
                    getTemplateDisplayName={getTemplateDisplayName}
                  />
                ))}
              </div>
            )}
          </TabsContent>

          {/* Draft resumes */}
          <TabsContent value="Draft-Resume" className="outline-none space-y-8">
            {draftResumes && draftResumes.length > 0 ? (
              <div className="space-y-5">
                <h3 className="font-mono text-[10px] tracking-[0.18em] uppercase text-[#777970]">
                  Saved drafts
                  <span className="ml-2">/ {draftResumes.length}</span>
                </h3>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-8 gap-y-12 pt-2">
                  {draftResumes.map(resume => (
                    <ResumeCard
                      key={resume?.resumedata._id}
                      resume={resume?.resumedata}
                      onPreview={handleViewResume}
                      onDownload={handleDownload}
                      onEdit={handleEdit}
                      onDelete={handleDelete}
                      getTemplateDisplayName={getTemplateDisplayName}
                    />
                  ))}
                </div>
              </div>
            ) : (
              <EmptyState
                icon={PenLine}
                title="Start your first resume"
                body="Create a new resume to get started. It will be saved here automatically."
                action={
                  <Button
                    onClick={handleCreateNewResume}
                    className="cursor-pointer text-white rounded-none h-11 px-5 shadow-none"
                    style={{ backgroundColor: "#24231F" }}
                  >
                    <Plus className="mr-2 h-4 w-4" />
                    Create Resume
                  </Button>
                }
              />
            )}
          </TabsContent>
        </Tabs>
      </div>

      <ShareResumeModal
        isOpen={Boolean(sharingResume)}
        onClose={() => setSharingResume(null)}
        resume={sharingResume}
      />

      <SharePortfolioModal
        isOpen={Boolean(portfolioResume)}
        onClose={() => setPortfolioResume(false)}
        resume={portfolioResume}
      />

      {authOverlay}
    </div>
  );
};

export default MyResume;
