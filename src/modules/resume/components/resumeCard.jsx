import { PostmarkBadge } from "./postmarkBadge";
import {
  Download,
  Edit2,
  FileText,
  LayoutDashboard,
  MoreVertical,
  Share2,
  Trash2,
} from "lucide-react";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/shared/components/ui/dropdown-menu";

import { Button } from "@/shared/components/ui/button";
import { getTemplateByName } from "../services/templateMap";

const ResumeCard = ({
  resume,
  onPreview,
  onDownload,
  onEdit,
  onDelete,
  onShare,
  onSharePortfolio,
  getTemplateDisplayName,
}) => {
  const templateTier = getTemplateByName(resume?.ResumeType)?.tier?.toLowerCase();

  const isPaid = resume?.status === "paid";
  const isPremiumOrElite = isPaid && (templateTier === "premium" || templateTier === "elite");
  const isElite = isPaid && templateTier === "elite";

  return (
    <article className="group relative min-w-0 bg-transparent">
      <PostmarkBadge status={resume.status} />

      {/* Document preview */}
      <button
        type="button"
        onClick={() => onPreview(resume)}
        className="
          relative flex h-44 w-full cursor-pointer
          items-center justify-center overflow-hidden
          border border-[#EAE8E0] bg-[#F5F3EC]
          transition-colors duration-200
          hover:bg-[#F0EEE6]
        "
        aria-label={`Preview ${resume.name || "Untitled Resume"}`}
      >
        <div className="flex h-[78%] w-[58%] max-w-37.5 flex-col items-center justify-center border border-[#DCD9D0] bg-[#FFFEF9] px-5 transition-transform duration-200 group-hover:-translate-y-1">
          <div className="mb-3 h-1 w-10 bg-[#DCD9D0]" />
          <div className="mb-1 h-1 w-full bg-[#EAE8E0]" />
          <div className="mb-1 h-1 w-[85%] bg-[#EAE8E0]" />
          <div className="mb-4 h-1 w-[65%] bg-[#EAE8E0]" />

          <div className="mb-2 h-1 w-full bg-[#DCD9D0]" />
          <div className="mb-1 h-1 w-full bg-[#EAE8E0]" />
          <div className="mb-1 h-1 w-[90%] bg-[#EAE8E0]" />
          <div className="mb-1 h-1 w-[75%] bg-[#EAE8E0]" />
        </div>

        <span
          className="
            absolute bottom-3 right-3
            font-mono text-[10px] uppercase tracking-wider
            text-[#777970] opacity-0 transition-opacity
            group-hover:opacity-100
          "
        >
          Preview <span aria-hidden="true">↗</span>
        </span>
      </button>

      {/* Resume details */}
      <div className="pt-4">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0 flex-1">
            <h2
              className="truncate font-display text-base font-medium leading-snug text-[#24231F]"
              title={resume.name}
            >
              {resume.name || "Untitled Resume"}
            </h2>

            <p className="mt-1 truncate text-xs text-[#777970]">
              {getTemplateDisplayName(resume.ResumeType)}
            </p>
          </div>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="
                  -mr-1.5 h-8 w-8 shrink-0 rounded-none
                  text-[#777970] hover:bg-[#F5F3EC]
                  hover:text-[#24231F]
                "
                aria-label="Resume actions"
              >
                <MoreVertical className="h-4 w-4" strokeWidth={1.5} />
              </Button>
            </DropdownMenuTrigger>

            <DropdownMenuContent
              align="end"
              className="
                w-52 rounded-none border-[#DCD9D0]
                bg-[#FFFEF9] p-1 text-[#24231F] shadow-lg
              "
            >
              <DropdownMenuItem
                onClick={() => onDownload(resume)}
                className="rounded-none text-sm focus:bg-[#F5F3EC]"
              >
                <Download className="mr-2 h-4 w-4 text-[#777970]" />
                Download PDF
              </DropdownMenuItem>

              {isPremiumOrElite && (
                <DropdownMenuItem
                  onClick={() => onShare && onShare(resume)}
                  className="rounded-none text-sm focus:bg-[#F5F3EC]"
                >
                  <Share2 className="mr-2 h-4 w-4 text-[#777970]" />
                  Share Resume Link
                </DropdownMenuItem>
              )}

              {isElite && (
                <DropdownMenuItem
                  onClick={() => onSharePortfolio && onSharePortfolio(resume)}
                  className="rounded-none text-sm focus:bg-[#F5F3EC]"
                >
                  <LayoutDashboard className="mr-2 h-4 w-4 text-[#777970]" />
                  <span>
                    Share Portfolio
                    <span className="ml-1.5 font-mono text-[9px] text-[#777970]">ELITE</span>
                  </span>
                </DropdownMenuItem>
              )}

              <DropdownMenuItem
                onClick={() => onEdit(resume?._id)}
                className="rounded-none text-sm focus:bg-[#F5F3EC]"
              >
                <Edit2 className="mr-2 h-4 w-4 text-[#777970]" />
                Edit Resume
              </DropdownMenuItem>

              <DropdownMenuSeparator className="bg-[#EAE8E0]" />

              <DropdownMenuItem
                onClick={() => onDelete(resume._id)}
                className="
                  rounded-none text-sm text-[#9A6B3F]
                  focus:bg-[#F5F3EC] focus:text-[#7F5432]
                "
              >
                <Trash2 className="mr-2 h-4 w-4" />
                Delete
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        {/* Reference and quick actions */}
        <div className="mt-4 flex min-h-9 items-center justify-between gap-2 border-t border-[#EAE8E0] pt-3">
          <span className="truncate font-mono text-[10px] tracking-wide text-[#85867F]">
            REF · {(resume?._id || "0000").toString().slice(-6).toUpperCase()}
          </span>

          {isElite ? (
            <div className="flex shrink-0 items-center gap-2">
              <button
                type="button"
                onClick={e => {
                  e.stopPropagation();
                  onShare?.(resume);
                }}
                className="inline-flex cursor-pointer items-center gap-1 font-mono text-[10px] text-[#62645D] transition-colors hover:text-[#24231F]"
                title="Share resume link"
              >
                <Share2 className="h-3 w-3" strokeWidth={1.5} />
                SHARE
              </button>

              <span className="text-[#DCD9D0]">/</span>

              <button
                type="button"
                onClick={e => {
                  e.stopPropagation();
                  onSharePortfolio?.(resume);
                }}
                className="inline-flex cursor-pointer items-center gap-1 font-mono text-[10px] text-[#62645D] transition-colors hover:text-[#24231F]"
                title="Share portfolio page (Elite)"
              >
                <LayoutDashboard className="h-3 w-3" strokeWidth={1.5} />
                PORTFOLIO
              </button>
            </div>
          ) : isPremiumOrElite ? (
            <button
              type="button"
              onClick={e => {
                e.stopPropagation();
                onShare?.(resume);
              }}
              className="inline-flex shrink-0 cursor-pointer items-center gap-1 font-mono text-[10px] text-[#62645D] transition-colors hover:text-[#24231F]"
              title="Share public link"
            >
              <Share2 className="h-3 w-3" strokeWidth={1.5} />
              SHARE
            </button>
          ) : (
            <span className="shrink-0 font-mono text-[10px] text-[#777970]">
              {new Date(resume?.updatedAt || resume?.createdAt).toLocaleDateString("en-US", {
                month: "short",
                day: "numeric",
              })}
            </span>
          )}
        </div>
      </div>
    </article>
  );
};

export default ResumeCard;
