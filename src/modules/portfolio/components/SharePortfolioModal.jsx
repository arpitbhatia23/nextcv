"use client";

import React, { useState, useEffect } from "react";
import axios from "axios";
import { toast } from "sonner";
import {
  Share2,
  Copy,
  Check,
  ExternalLink,
  X,
  Globe,
  Sparkles,
  AlertCircle,
  Loader2,
  Pause,
  Play,
  Trash2,
  Link2,
} from "lucide-react";
import { Button } from "@/shared/components/ui/button";

export default function ShareResumeModal({ isOpen, onClose, resume }) {
  const [initialLoading, setInitialLoading] = useState(false);
  const [loading, setLoading] = useState(false);
  const [actionLoading, setActionLoading] = useState(false);
  const [shareUrl, setShareUrl] = useState("");
  const [isPublic, setIsPublic] = useState(true);
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState("");
  const [confirmDelete, setConfirmDelete] = useState(false);

  // Fetch existing share link when modal opens.
  // Reset state when closed or resume changes.
  useEffect(() => {
    let isMounted = true;

    if (!isOpen || !resume?._id) {
      setShareUrl("");
      setIsPublic(true);
      setError("");
      setCopied(false);
      setConfirmDelete(false);
      setLoading(false);
      setActionLoading(false);
      setInitialLoading(false);
      return;
    }

    const fetchShareStatus = async () => {
      setInitialLoading(true);
      setError("");
      setConfirmDelete(false);

      try {
        const res = await axios.get(`/api/r/status?resumeId=${resume._id}`);

        if (!isMounted) return;

        if (res.data?.success && res.data?.data?.slug) {
          const origin = window.location.origin;

          setShareUrl(`${origin}/r/${res.data.data.slug}`);
          setIsPublic(res.data.data.isPublic !== false);
        } else {
          setShareUrl("");
          setIsPublic(true);
        }
      } catch (err) {
        if (!isMounted) return;

        const status = axios.isAxiosError(err) ? err.response?.status : undefined;

        if (status === 404) {
          setShareUrl("");
          setIsPublic(true);
        } else {
          const message =
            err.response?.data?.message ||
            (status === 403
              ? "You do not have permission to view this resume's sharing status."
              : "Could not load sharing status.");

          setError(message);
        }
      } finally {
        if (isMounted) {
          setInitialLoading(false);
        }
      }
    };

    fetchShareStatus();

    return () => {
      isMounted = false;
    };
  }, [isOpen, resume?._id]);

  // Generate the public link only after an explicit user action.
  const handleGenerateLink = async () => {
    if (!resume?._id || loading || actionLoading || initialLoading) return;

    setLoading(true);
    setError("");
    setConfirmDelete(false);

    try {
      const res = await axios.post("/api/r/create", {
        resumeId: resume._id,
      });

      if (res.data?.success && res.data?.data?.slug) {
        const origin = window.location.origin;
        const url = `${origin}/r/${res.data.data.slug}`;

        setShareUrl(url);
        setIsPublic(res.data.data.isPublic !== false);

        toast.success("Resume share link is ready!");
      } else {
        const message = res.data?.message || "Failed to generate public share link";

        setError(message);
        toast.error(message);
      }
    } catch (err) {
      const status = axios.isAxiosError(err) ? err.response?.status : undefined;

      const message =
        err.response?.data?.message ||
        (status === 403
          ? "You are not authorized to create a public share link for this resume."
          : err.message || "Could not create a share link.");

      setError(message);
      toast.error(message);
    } finally {
      setLoading(false);
    }
  };

  const handleManualCopy = async () => {
    if (!shareUrl) return;

    try {
      if (!navigator.clipboard) {
        throw new Error("Clipboard access is unavailable");
      }

      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      toast.success("Link copied to clipboard!");

      setTimeout(() => setCopied(false), 2500);
    } catch {
      toast.error("Failed to copy link");
    }
  };

  const handleTogglePause = async () => {
    if (!resume?._id || actionLoading || initialLoading) return;

    setActionLoading(true);

    try {
      const nextState = !isPublic;

      const res = await axios.post("/api/r/toggle", {
        resumeId: resume._id,
        isPublic: nextState,
      });

      if (res.data?.success) {
        setIsPublic(nextState);

        toast.success(
          nextState
            ? "Resume sharing is now live and public!"
            : "Resume sharing paused. The link is now private."
        );
      } else {
        toast.error(res.data?.message || "Failed to update sharing status");
      }
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to toggle sharing status");
    } finally {
      setActionLoading(false);
    }
  };

  const handleDeleteSharedLink = async () => {
    if (!resume?._id || actionLoading || initialLoading) return;

    setActionLoading(true);

    try {
      const res = await axios.post("/api/r/delete", {
        resumeId: resume._id,
      });

      if (res.data?.success) {
        toast.success("Shared resume link deleted successfully");

        setShareUrl("");
        setIsPublic(true);
        setConfirmDelete(false);
      } else {
        toast.error(res.data?.message || "Failed to delete share link");
      }
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to delete share link");
    } finally {
      setActionLoading(false);
    }
  };

  if (!isOpen) return null;

  const hasShareLink = Boolean(shareUrl);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#24231F]/45 backdrop-blur-[2px] p-4 animate-in fade-in duration-200">
      <div className="relative w-full max-w-lg overflow-hidden border border-[#DCD9D0] bg-[#FFFEF9] shadow-xl animate-in zoom-in-95 duration-200">
        {/* Editorial Header */}
        <div className="flex items-start justify-between gap-4 border-b border-[#EAE8E0] px-6 py-5 sm:px-7">
          <div className="flex items-start gap-3">
            <div className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center border border-[#DCD9D0] text-[#62645D]">
              <Share2 className="h-4 w-4" strokeWidth={1.5} />
            </div>

            <div>
              <p className="mb-1 text-[10px] font-medium uppercase tracking-[0.16em] text-[#777970]">
                NextCV / Resume
              </p>

              <h3 className="font-display text-xl font-medium tracking-tight text-[#24231F] sm:text-2xl">
                Share your resume
              </h3>

              <p className="mt-1 text-xs text-[#777970]">
                {resume?.name || "Professional"} · Public web link
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="p-1 text-[#777970] transition-colors hover:text-[#24231F]"
          >
            <X className="h-4 w-4" strokeWidth={1.5} />
          </button>
        </div>

        {/* Body */}
        <div className="px-6 py-6 sm:px-7">
          {initialLoading ? (
            <div className="flex flex-col items-center justify-center gap-3 py-12 text-center">
              <Loader2 className="h-6 w-6 animate-spin text-[#777970]" strokeWidth={1.5} />
              <p className="text-xs text-[#777970]">Checking sharing status...</p>
            </div>
          ) : loading ? (
            <div className="flex flex-col items-center justify-center gap-3 py-12 text-center">
              <Loader2 className="h-6 w-6 animate-spin text-[#777970]" strokeWidth={1.5} />
              <p className="text-xs text-[#777970]">Generating secure public link...</p>
            </div>
          ) : error && !hasShareLink ? (
            <div className="py-3">
              <div className="flex items-start gap-3">
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#9A6B3F]" strokeWidth={1.5} />

                <div className="space-y-2">
                  <p className="font-display text-lg text-[#24231F]">Sharing unavailable</p>

                  <p className="text-sm leading-relaxed text-[#62645D]">{error}</p>

                  <Button
                    type="button"
                    onClick={() => setError("")}
                    variant="outline"
                    size="sm"
                    className="mt-2 h-8 rounded-none border-[#DCD9D0] bg-transparent text-xs text-[#62645D] hover:bg-[#F5F3EC] hover:text-[#24231F]"
                  >
                    Dismiss
                  </Button>
                </div>
              </div>
            </div>
          ) : !hasShareLink ? (
            /* Generate Share Link */
            <div className="py-7">
              <div className="mb-5 flex h-11 w-11 items-center justify-center border border-[#DCD9D0] text-[#62645D]">
                <Link2 className="h-5 w-5" strokeWidth={1.4} />
              </div>

              <p className="mb-2 text-[10px] font-medium uppercase tracking-[0.16em] text-[#777970]">
                A resume worth sharing
              </p>

              <h4 className="mb-3 font-display text-2xl font-medium tracking-tight text-[#24231F]">
                Create your public resume link
              </h4>

              <p className="max-w-sm text-sm leading-relaxed text-[#62645D]">
                Generate a shareable link so recruiters and others can view your resume without
                signing in.
              </p>

              <section className="mt-6 border-y border-[#EAE8E0] py-4">
                <div className="mb-2 flex items-center gap-2">
                  <Sparkles className="h-4 w-4 text-[#777970]" strokeWidth={1.5} />
                  <h5 className="font-display text-base font-medium text-[#24231F]">
                    Public resume profile
                  </h5>
                </div>

                <p className="text-xs leading-relaxed text-[#62645D]">
                  You control sharing. Pause public access or delete the link whenever you need to.
                </p>
              </section>

              <Button
                type="button"
                onClick={handleGenerateLink}
                disabled={!resume?._id || loading}
                className="mt-6 h-10 w-full gap-2 rounded-none bg-[#24231F] text-sm font-medium text-[#FFFEF9] hover:bg-[#3A3933]"
              >
                <Share2 className="h-4 w-4" strokeWidth={1.5} />
                Generate share link
              </Button>
            </div>
          ) : (
            /* Share Link Management */
            <div className="space-y-6">
              {/* URL and status */}
              <section>
                <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                  <label className="flex items-center gap-2 text-xs font-medium text-[#62645D]">
                    <Globe className="h-3.5 w-3.5" strokeWidth={1.5} />
                    Public view URL
                  </label>

                  {isPublic ? (
                    <span className="inline-flex items-center gap-1.5 text-[10px] font-medium uppercase tracking-widest text-[#62645D]">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#777970]" />
                      Live &amp; public
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 text-[10px] font-medium uppercase tracking-widest text-[#9A6B3F]">
                      <Pause className="h-3 w-3" strokeWidth={1.5} />
                      Paused · Private
                    </span>
                  )}
                </div>

                <div className="flex items-stretch gap-2">
                  <input
                    type="text"
                    readOnly
                    value={shareUrl}
                    aria-label="Public resume URL"
                    className="min-w-0 flex-1 border-b border-[#DCD9D0] bg-transparent px-0 py-2 text-xs text-[#62645D] focus:border-[#777970] focus:outline-none select-all"
                  />

                  <Button
                    type="button"
                    onClick={handleManualCopy}
                    size="sm"
                    className="h-9 shrink-0 gap-1.5 rounded-none bg-[#24231F] px-3 text-xs text-[#FFFEF9] hover:bg-[#3A3933]"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5" strokeWidth={1.5} />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" strokeWidth={1.5} />
                        <span>Copy</span>
                      </>
                    )}
                  </Button>
                </div>
              </section>

              {/* Paused notice */}
              {!isPublic && (
                <div className="flex items-start gap-2 border-l-2 border-[#B58A5A] py-1 pl-3 text-xs leading-relaxed text-[#62645D]">
                  <AlertCircle
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#9A6B3F]"
                    strokeWidth={1.5}
                  />
                  <span>
                    Resume sharing is currently paused. Anyone visiting this link will see a private
                    notice until you resume.
                  </span>
                </div>
              )}

              {/* Sharing controls */}
              <section className="border-y border-[#EAE8E0] py-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <Button
                    type="button"
                    onClick={handleTogglePause}
                    disabled={actionLoading}
                    variant="outline"
                    size="sm"
                    className="h-8 gap-1.5 rounded-none border-[#DCD9D0] bg-transparent text-xs text-[#62645D] hover:bg-[#F5F3EC] hover:text-[#24231F]"
                  >
                    {actionLoading ? (
                      <Loader2 className="h-3.5 w-3.5 animate-spin" />
                    ) : isPublic ? (
                      <>
                        <Pause className="h-3.5 w-3.5" strokeWidth={1.5} />
                        <span>Pause sharing</span>
                      </>
                    ) : (
                      <>
                        <Play className="h-3.5 w-3.5" strokeWidth={1.5} />
                        <span>Resume sharing</span>
                      </>
                    )}
                  </Button>

                  {!confirmDelete ? (
                    <Button
                      type="button"
                      onClick={() => setConfirmDelete(true)}
                      disabled={actionLoading}
                      variant="ghost"
                      size="sm"
                      className="h-8 gap-1.5 rounded-none px-2 text-xs text-[#9A6B3F] hover:bg-[#F5F3EC] hover:text-[#7F5432]"
                    >
                      <Trash2 className="h-3.5 w-3.5" strokeWidth={1.5} />
                      <span>Delete link</span>
                    </Button>
                  ) : (
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-xs text-[#9A6B3F]">Delete this link?</span>

                      <Button
                        type="button"
                        onClick={handleDeleteSharedLink}
                        disabled={actionLoading}
                        size="sm"
                        className="h-7 rounded-none bg-[#24231F] px-3 text-xs text-[#FFFEF9] hover:bg-[#3A3933]"
                      >
                        {actionLoading ? <Loader2 className="h-3 w-3 animate-spin" /> : "Confirm"}
                      </Button>

                      <Button
                        type="button"
                        onClick={() => setConfirmDelete(false)}
                        disabled={actionLoading}
                        variant="outline"
                        size="sm"
                        className="h-7 rounded-none border-[#DCD9D0] bg-transparent px-2 text-xs text-[#62645D] hover:bg-[#F5F3EC]"
                      >
                        Cancel
                      </Button>
                    </div>
                  )}
                </div>
              </section>

              {/* Information */}
              <section>
                <div className="mb-3 flex items-center gap-2">
                  <Sparkles className="h-4 w-4 text-[#777970]" strokeWidth={1.5} />
                  <h4 className="font-display text-lg font-medium text-[#24231F]">
                    Public resume profile
                  </h4>
                </div>

                <p className="text-xs leading-relaxed text-[#62645D]">
                  Anyone with this link can view your resume and download it without requiring an
                  account.
                </p>
              </section>

              {error && <p className="text-xs leading-relaxed text-[#9A6B3F]">{error}</p>}
            </div>
          )}
        </div>

        {/* Editorial Footer */}
        <div className="flex items-center justify-between gap-3 border-t border-[#EAE8E0] px-6 py-4 sm:px-7">
          {hasShareLink && !error ? (
            <a
              href={shareUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs text-[#62645D] transition-colors hover:text-[#24231F]"
            >
              <span>Preview public page</span>
              <ExternalLink className="h-3.5 w-3.5" strokeWidth={1.5} />
            </a>
          ) : (
            <span className="text-[10px] uppercase tracking-[0.12em] text-[#A5A298]">
              NextCV · Resume sharing
            </span>
          )}

          <Button
            type="button"
            onClick={onClose}
            variant="outline"
            size="sm"
            className="h-8 rounded-none border-[#DCD9D0] bg-transparent px-4 text-xs text-[#62645D] hover:bg-[#F5F3EC] hover:text-[#24231F]"
          >
            Close
          </Button>
        </div>
      </div>
    </div>
  );
}
