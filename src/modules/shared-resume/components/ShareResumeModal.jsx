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
        if (isMounted) setInitialLoading(false);
      }
    };

    fetchShareStatus();

    return () => {
      isMounted = false;
    };
  }, [isOpen, resume?._id]);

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

  const iconBox =
    "flex items-center justify-center border border-[#E5E1D8] bg-[#F5F3EC] text-[#24231F]";

  const labelStyle = "font-mono text-[10px] uppercase tracking-[0.14em] text-[#77746D]";

  const primaryButton =
    "h-11 w-full gap-2 rounded-none bg-[#24231F] text-[#FFFEF9] text-xs font-medium hover:bg-[#3A3933]";

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#24231F]/65 p-4 backdrop-blur-[3px] animate-in fade-in duration-200">
      <div className="relative flex max-h-[90vh] w-full max-w-lg flex-col overflow-hidden border border-[#DCD8CE] bg-[#FFFEF9] shadow-xl animate-in zoom-in-95 duration-200">
        {/* Editorial header */}
        <div className="flex items-start justify-between border-b border-[#E5E1D8] px-5 py-5 sm:px-7">
          <div className="flex items-start gap-3">
            <div className={`${iconBox} h-9 w-9 shrink-0`}>
              <Share2 className="h-4 w-4" />
            </div>

            <div className="space-y-1">
              <p className={labelStyle}>NextCV / Resume tools</p>
              <h3 className="font-serif text-xl leading-tight tracking-tight text-[#24231F] sm:text-2xl">
                Share your resume
              </h3>
              <p className="text-xs text-[#77746D]">
                {resume?.name || "Professional"} <span className="mx-1 text-[#B8B3A8]">/</span>
                Public profile
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="flex h-8 w-8 items-center justify-center text-[#77746D] transition-colors hover:bg-[#F5F3EC] hover:text-[#24231F]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Body */}
        <div className="overflow-y-auto px-5 py-6 sm:px-7">
          {initialLoading ? (
            <div className="flex flex-col items-center justify-center gap-3 py-12 text-center">
              <Loader2 className="h-6 w-6 animate-spin text-[#77746D]" />
              <p className="text-xs text-[#77746D]">Checking sharing status...</p>
            </div>
          ) : loading ? (
            <div className="flex flex-col items-center justify-center gap-3 py-12 text-center">
              <Loader2 className="h-6 w-6 animate-spin text-[#77746D]" />
              <p className="text-xs text-[#77746D]">Generating your public link...</p>
            </div>
          ) : error && !hasShareLink ? (
            <div className="border border-[#D9C8A7] bg-[#F8F1E5] p-4 text-[#5D492B]">
              <div className="flex items-start gap-3">
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />

                <div className="space-y-2">
                  <p className="font-serif text-base">Sharing unavailable</p>
                  <p className="text-xs leading-relaxed">{error}</p>

                  <Button
                    type="button"
                    onClick={() => setError("")}
                    variant="outline"
                    size="sm"
                    className="h-8 rounded-none border-[#CDBB9B] bg-transparent text-xs text-[#5D492B] hover:bg-[#F0E5D2]"
                  >
                    Dismiss
                  </Button>
                </div>
              </div>
            </div>
          ) : !hasShareLink ? (
            <div className="space-y-6 py-3">
              <div className="flex items-center gap-4">
                <div className={`${iconBox} h-14 w-14 shrink-0`}>
                  <Link2 className="h-6 w-6" />
                </div>

                <div>
                  <p className={labelStyle}>Your resume, online</p>
                  <h4 className="mt-1 font-serif text-xl leading-tight text-[#24231F]">
                    Create a public resume link
                  </h4>
                </div>
              </div>

              <p className="text-sm leading-6 text-[#66635C]">
                Let recruiters and others view your resume through a private, shareable URL—without
                asking them to sign in.
              </p>

              <div className="border-y border-[#E5E1D8] py-4">
                <div className="flex items-center gap-2">
                  <Sparkles className="h-4 w-4 text-[#77746D]" />
                  <p className="text-xs font-medium text-[#24231F]">You remain in control</p>
                </div>

                <p className="mt-2 text-xs leading-5 text-[#77746D]">
                  You can pause public access or delete the link whenever you need to.
                </p>
              </div>

              <Button
                type="button"
                onClick={handleGenerateLink}
                disabled={!resume?._id || loading}
                className={primaryButton}
              >
                <Share2 className="h-4 w-4" />
                Generate share link
              </Button>
            </div>
          ) : (
            <div className="space-y-5">
              {/* Link and status */}
              <div className="space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <label className="flex items-center gap-2 text-xs font-medium text-[#24231F]">
                    <Globe className="h-3.5 w-3.5 text-[#77746D]" />
                    Public view URL
                  </label>

                  {isPublic ? (
                    <span className="inline-flex items-center gap-1.5 border border-[#B8C9B6] bg-[#EDF2EA] px-2 py-1 font-mono text-[10px] uppercase tracking-wide text-[#405B3D]">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#66845F]" />
                      Live
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 border border-[#D9C8A7] bg-[#F8F1E5] px-2 py-1 font-mono text-[10px] uppercase tracking-wide text-[#765B32]">
                      <Pause className="h-3 w-3" />
                      Paused
                    </span>
                  )}
                </div>

                <div className="flex items-stretch gap-2">
                  <input
                    type="text"
                    readOnly
                    value={shareUrl}
                    aria-label="Public resume URL"
                    className="min-w-0 flex-1 border border-[#DCD8CE] bg-[#F5F3EC] px-3 py-2.5 font-mono text-[11px] text-[#55524B] outline-none focus:border-[#77746D] focus:ring-1 focus:ring-[#77746D]/20"
                  />

                  <Button
                    type="button"
                    onClick={handleManualCopy}
                    size="sm"
                    className="h-auto min-h-10 shrink-0 gap-1.5 rounded-none bg-[#24231F] px-3 text-xs text-[#FFFEF9] hover:bg-[#3A3933]"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>Copy</span>
                      </>
                    )}
                  </Button>
                </div>
              </div>

              {/* Paused notice */}
              {!isPublic && (
                <div className="flex items-start gap-2 border border-[#D9C8A7] bg-[#F8F1E5] p-3 text-xs leading-5 text-[#765B32]">
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                  <span>
                    Sharing is paused. Anyone visiting this link will see a private notice until you
                    resume sharing.
                  </span>
                </div>
              )}

              {/* Sharing controls */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-y border-[#E5E1D8] py-4">
                <Button
                  type="button"
                  onClick={handleTogglePause}
                  disabled={actionLoading}
                  variant="outline"
                  size="sm"
                  className="h-9 gap-2 rounded-none border-[#DCD8CE] bg-transparent px-3 text-xs text-[#24231F] hover:bg-[#F5F3EC]"
                >
                  {actionLoading ? (
                    <Loader2 className="h-3.5 w-3.5 animate-spin" />
                  ) : isPublic ? (
                    <>
                      <Pause className="h-3.5 w-3.5 text-[#8A6B38]" />
                      <span>Pause sharing</span>
                    </>
                  ) : (
                    <>
                      <Play className="h-3.5 w-3.5 text-[#587451]" />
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
                    className="h-9 gap-1.5 rounded-none px-2 text-xs text-[#9A5148] hover:bg-[#F7ECE9] hover:text-[#813D35]"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    Delete link
                  </Button>
                ) : (
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-[10px] uppercase tracking-wide text-[#9A5148]">
                      Delete link?
                    </span>

                    <Button
                      type="button"
                      onClick={handleDeleteSharedLink}
                      disabled={actionLoading}
                      size="sm"
                      className="h-8 rounded-none bg-[#9A5148] px-3 text-xs text-white hover:bg-[#813D35]"
                    >
                      {actionLoading ? <Loader2 className="h-3 w-3 animate-spin" /> : "Confirm"}
                    </Button>

                    <Button
                      type="button"
                      onClick={() => setConfirmDelete(false)}
                      disabled={actionLoading}
                      variant="outline"
                      size="sm"
                      className="h-8 rounded-none border-[#DCD8CE] px-3 text-xs text-[#55524B]"
                    >
                      Cancel
                    </Button>
                  </div>
                )}
              </div>

              {/* Information */}
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <Sparkles className="h-3.5 w-3.5 text-[#77746D]" />
                  <p className={labelStyle}>Public resume profile</p>
                </div>

                <p className="text-xs leading-5 text-[#77746D]">
                  Anyone with this link can view your resume and download it without requiring an
                  account.
                </p>
              </div>

              {error && (
                <p className="border-l-2 border-[#9A5148] pl-3 text-xs leading-5 text-[#9A5148]">
                  {error}
                </p>
              )}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between gap-3 border-t border-[#E5E1D8] bg-[#F5F3EC] px-5 py-4 sm:px-7">
          {hasShareLink && !error ? (
            <a
              href={shareUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-xs text-[#55524B] underline decoration-[#B8B3A8] underline-offset-4 transition-colors hover:text-[#24231F]"
            >
              <span>Preview public page</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          ) : (
            <span className="font-mono text-[10px] uppercase tracking-wide text-[#99958C]">
              NextCV / Resume sharing
            </span>
          )}

          <Button
            type="button"
            onClick={onClose}
            variant="outline"
            size="sm"
            className="h-9 rounded-none border-[#DCD8CE] bg-transparent px-4 text-xs text-[#24231F] hover:bg-[#FFFEF9]"
          >
            Close
          </Button>
        </div>
      </div>
    </div>
  );
}
