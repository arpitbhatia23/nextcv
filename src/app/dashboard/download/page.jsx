import { Suspense } from "react";
import { notFound, redirect } from "next/navigation";
import DownloadPageContent from "@/modules/resume/components/DownloadResume";
import Resume from "@/modules/resume/models/resume.model";
import { dbConnect, requiredAuth } from "@/shared";
import CoverLetter from "@/modules/cover-letter/model/cover-letter.model";
import { User } from "@/modules/auth";
export default async function Page({ searchParams }) {
  const session = await requiredAuth();
  if (!session) {
    redirect("/");
  }
  const userId = session.user?.id;
  const { resumeId, coverLetterId } = await searchParams;
  console.log(resumeId, coverLetterId);
  if (!(resumeId || coverLetterId)) {
    notFound();
  }
  await dbConnect();

  const isAdmin = session.user.role === "admin";

  if (resumeId) {
    const resume = await Resume.findById(resumeId).lean();

    if (!resume) {
      notFound();
    }
    const isPaid =
      resume.isPaid === true || resume.status === "paid" || resume.paymentStatus === "paid";
    const user = await User.findOne({
      _id: userId,
      resume: resumeId,
    });

    if (!isAdmin && !(isPaid || user)) {
      notFound();
    }

    return (
      <Suspense>
        <DownloadPageContent resumeId={resumeId} />
      </Suspense>
    );
  }

  const coverLetter = await CoverLetter.findById(coverLetterId).lean();

  if (!coverLetter) {
    notFound();
  }

  const isPaid =
    coverLetter.isPaid === true ||
    coverLetter.status === "paid" ||
    coverLetter.paymentStatus === "paid";
  const isOwner = userId === coverLetter.userId.toString();
  if (!isAdmin && !(isOwner && isPaid)) {
    notFound();
  }

  return (
    <Suspense>
      <DownloadPageContent coverLetterId={coverLetterId} />
    </Suspense>
  );
}
