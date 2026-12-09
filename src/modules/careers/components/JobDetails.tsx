import { Calendar, MapPin } from "lucide-react";
import { RichTextBlocks } from "@/components/ui/RichTextBlocks";
import { formatDate } from "@/utils/format";
import type { JobItem } from "../types/careers.types";

export function JobDetails({ job }: { job: JobItem }) {
  return (
    <div className="space-y-8">
      <div className="rounded-xl border border-[#e2ded3] bg-[#f2f0ea] p-6">
        <div className="flex flex-wrap items-center gap-4 text-sm text-[#33403a]">
          <span className="font-semibold text-[#277957]">{job.department}</span>
          <span>•</span>
          <span>{job.employmentType}</span>
          <span>•</span>
          <span className="inline-flex items-center gap-1">
            <MapPin className="h-4 w-4 text-[#277957]" />
            {job.location}
          </span>
          {job.applicationDeadline ? (
            <>
              <span>•</span>
              <span className="inline-flex items-center gap-1">
                <Calendar className="h-4 w-4 text-[#277957]" />
                Deadline: {formatDate(job.applicationDeadline)}
              </span>
            </>
          ) : null}
        </div>
        <p className="mt-4 text-base leading-relaxed text-[#0f1412]">{job.summary}</p>
        <div className="mt-5">
          <a
            href="#apply-form"
            className="inline-flex items-center rounded-lg bg-[#0c291e] px-5 py-2.5 text-sm font-semibold text-[#faf9f6] transition hover:bg-[#133c2c]"
          >
            Apply Now
          </a>
        </div>
      </div>

      <div>
        <h2 className="font-display text-2xl font-bold text-[#0f1412]">
          Role Description
        </h2>
        <div className="mt-3">
          <RichTextBlocks content={job.description} />
        </div>
      </div>

      {job.responsibilities ? (
        <div>
          <h2 className="font-display text-2xl font-bold text-[#0f1412]">
            Key Responsibilities
          </h2>
          <div className="mt-3">
            <RichTextBlocks content={job.responsibilities} />
          </div>
        </div>
      ) : null}

      {job.requirements ? (
        <div>
          <h2 className="font-display text-2xl font-bold text-[#0f1412]">
            Requirements &amp; Qualifications
          </h2>
          <div className="mt-3">
            <RichTextBlocks content={job.requirements} />
          </div>
        </div>
      ) : null}
    </div>
  );
}
