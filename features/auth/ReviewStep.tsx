"use client";

import { Building2, CheckCircle2, FileText, Info, UserRound } from "lucide-react";
import { getServiceNames } from "./service-utils";
import { useToast } from "@/hooks/use-toast";
import { submitSignup } from "@/services/auth-service";
import { getApiErrorDetails } from "@/services/api-error";
import { useAuthStore } from "@/store/auth-store";
import { useRouter } from "next/navigation";

function displayFile(file: File | null | undefined, fallback: string) {
  return file?.name ?? fallback;
}

function SummaryCard({
  title,
  icon,
  rows,
}: {
  title: string;
  icon: React.ReactNode;
  rows: { label: string; value: string; file?: boolean; checked?: boolean }[];
}) {
  return (
    <section className="overflow-hidden rounded-[8px] border border-[var(--border-muted)] bg-white shadow-card dark:border-white/10 dark:bg-black">
      <header className="flex h-[62px] items-center gap-3 border-b border-[var(--border-muted)] bg-white px-6 dark:border-white/10 dark:bg-white/[0.03]">
        <span className="flex size-9 items-center justify-center rounded-[8px] bg-white text-brand-red">
          {icon}
        </span>
        <h2 className="text-[15px] font-extrabold text-brand-dark dark:text-white">{title}</h2>
      </header>
      <div className="px-6 py-6">
        {rows.map((row) => (
          <div
            key={row.label}
            className="border-b border-[var(--border-muted)] py-3 first:pt-0 last:border-b-0 last:pb-0"
          >
            <p className="mb-1.5 text-[9px] font-extrabold uppercase tracking-[0.12em] text-[var(--text-muted)]">
              {row.label}
            </p>
            <p className="flex items-center gap-2 text-[13px] font-extrabold leading-5 text-brand-dark dark:text-white">
              {row.file ? <FileText className="size-3.5 shrink-0 text-brand-red" /> : null}
              {row.checked ? <CheckCircle2 className="size-3.5 shrink-0 text-brand-red" /> : null}
              <span className="truncate">{row.value || "Not provided"}</span>
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

export function ReviewStep() {
  const router = useRouter();
  const {
    formData,
    files,
    previousStep,
    loading,
    setLoading,
    setError,
    setSuccess,
  } = useAuthStore();
  const { toast } = useToast();

  const finalize = async () => {
    try {
      setLoading(true);
      setError(null);
      const { formData: latestFormData, files: latestFiles } = useAuthStore.getState();
      const response = await submitSignup(latestFormData, latestFiles);
      setSuccess(response.message ?? "Account created successfully.");
      toast({ type: "success", message: response.message ?? "Account created successfully." });
      router.replace(`/company-onboarding/verify-email?email=${encodeURIComponent(latestFormData.personalEmail.trim())}`);
    } catch (error) {
      // Axios's Error.message is usually just "Request failed with status code …".
      // Prefer the server's response message, which is what the user can act on.
      const message = getApiErrorDetails(error, "Unable to create account.").message;
      setError(message);
      toast({ type: "error", message });
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="mx-auto w-full max-w-[1040px] px-8 pb-16 pt-10">
      <div className="mb-9 mx-auto max-w-[720px]">
        <h1 className="text-center text-[30px] font-extrabold tracking-[-0.02em] text-brand-dark dark:text-white">
          Review Your Registration Summary
        </h1>
        <p className="mx-auto mt-3 max-w-[560px] text-center text-[14px] font-medium leading-6 text-[var(--text-muted)] dark:text-white/55">
          Confirm the details entered in the company and admin profile steps.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <SummaryCard
          title="Company Information"
          icon={<Building2 className="size-5" />}
          rows={[
            { label: "Company Name", value: formData.companyName },
            { label: "Registration Number", value: formData.registrationNumber },
            { label: "Coverage Area", value: formData.coverage_area },
            { label: "Personnel Count", value: formData.personnelCount },
            {
              label: "Registration Certificate",
              value: displayFile(files.registrationCertificate, "Uploaded"),
              file: true,
            },
            {
              label: "Proof of Garage/Workshop Address",
              value: displayFile(files.garageProof, "Uploaded"),
              file: true,
            },
            {
              label: "Business Insurance",
              value: files.businessInsurance ? displayFile(files.businessInsurance, "Uploaded") : "Not uploaded",
              file: Boolean(files.businessInsurance),
            },
          ]}
        />

        <SummaryCard
          title="Admin Profile"
          icon={<UserRound className="size-5" />}
          rows={[
            { label: "Full Name", value: formData.fullName },
            { label: "Personal Email", value: formData.personalEmail },
            { label: "Services", value: getServiceNames(formData.servicesOffered) },
            {
              label: "Signed Agreement",
              value: formData.signedAgreementAccepted ? "Read and accepted" : "Not accepted",
              checked: formData.signedAgreementAccepted,
            },
          ]}
        />
      </div>

      <section className="mt-8 rounded-[8px] border border-[var(--border-muted)] bg-white px-6 py-7 dark:border-white/10 dark:bg-white/[0.03]">
        <div className="mx-auto flex max-w-[680px] items-start gap-4 text-[13px] font-medium leading-6 text-[var(--text-muted)] dark:text-white/60">
          <Info className="mt-1 size-4 shrink-0 text-brand-dark dark:text-white" />
          <p>
            By confirming, you acknowledge that the information shown above is accurate.
          </p>
        </div>
        <div className="mt-6 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <button
            onClick={previousStep}
            className="h-[48px] w-[180px] rounded-[8px] border border-[var(--border-muted)] bg-white text-[13px] font-extrabold text-brand-dark dark:border-white/10 dark:bg-transparent dark:text-white"
          >
            Previous Step
          </button>
          <button
            onClick={finalize}
            disabled={loading}
            className="flex h-[48px] w-[300px] max-w-full items-center justify-center gap-3 rounded-[8px] bg-brand-dark text-[13px] font-extrabold text-white shadow-card hover:bg-black disabled:cursor-not-allowed disabled:opacity-70"
          >
            {loading ? <span className="size-4 animate-spin rounded-full border-2 border-white/40 border-t-white" /> : null}
            Finalize & Create Account <span className="text-[18px] leading-none">&rsaquo;</span>
          </button>
        </div>
      </section>
    </main>
  );
}

