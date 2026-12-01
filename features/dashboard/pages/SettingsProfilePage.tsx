"use client";

import {
  BriefcaseBusiness,
  CheckCircle2,
  FileText,
  Hash,
  LockKeyhole,
  Mail,
  ShieldCheck,
  UserRound,
  Users,
} from "lucide-react";
import { getServiceNames, normalizeServiceIds } from "../../../features/auth/service-utils";
import { PageHeader } from "@/features/dashboard/components/PageHeader";
import { DashboardShell } from "@/features/dashboard/layouts/DashboardShell";
import { useAuthStore } from "@/store/auth-store";
import { cn } from "@/utils/cn";

const settingsSections = [
  "My Profile",
  "Security",
];

function valueOrFallback(value: string | undefined, fallback: string) {
  return value?.trim() ? value : fallback;
}

function fileName(file: File | null | undefined, fallback: string) {
  return file?.name ?? fallback;
}

function EditButton() {
  return (
    <button className="flex h-9 items-center gap-2 rounded-lg border border-[var(--border-muted)] bg-white px-4 text-[12px] font-extrabold text-[var(--text-muted)] transition hover:border-brand-red hover:text-brand-red dark:border-white/10 dark:bg-white/5 dark:text-white/70">
      Edit
      <UserRound className="size-3.5" />
    </button>
  );
}

function DetailItem({
  label,
  value,
  icon,
}: {
  label: string;
  value: string;
  icon?: React.ReactNode;
}) {
  return (
    <div>
      <p className="mb-2 text-[10px] font-extrabold uppercase tracking-[0.1em] text-[var(--text-muted)]">
        {label}
      </p>
      <p className="flex min-h-5 items-center gap-2 text-[13px] font-extrabold leading-5 text-brand-dark dark:text-white">
        {icon ? <span className="text-brand-red">{icon}</span> : null}
        <span className="break-words">{value}</span>
      </p>
    </div>
  );
}

function ProfileSection({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="rounded-[8px] border border-[var(--border-muted)] bg-white p-5 shadow-card dark:border-white/10 dark:bg-black md:p-6">
      <div className="mb-6 flex items-center justify-between gap-4">
        <h2 className="text-[15px] font-extrabold text-brand-dark dark:text-white">{title}</h2>
        <EditButton />
      </div>
      {children}
    </section>
  );
}

export function SettingsProfilePage() {
  const { formData, files, user } = useAuthStore();

  const fullName = valueOrFallback(user?.name, "Sherix Admin");
  const personalEmail = valueOrFallback(
    user?.email,
    "admin@sherix.com",
  );
  const servicesOffered = normalizeServiceIds(formData.servicesOffered).length
    ? getServiceNames(formData.servicesOffered)
    : "Express Delivery, Heavy Cargo";
  const registrationNumber = valueOrFallback(formData.registrationNumber, "Not provided");
  const personnelCount = valueOrFallback(formData.personnelCount, "Not provided");

  return (
    <DashboardShell>
      <PageHeader
        title="Account Settings"
        description="Manage the primary admin profile, credentials, and onboarding documents."
      />

      <div className="mt-8 grid gap-6 lg:grid-cols-[220px_minmax(0,1fr)]">
        <aside className="rounded-[8px] border border-[var(--border-muted)] bg-white p-3 shadow-card dark:border-white/10 dark:bg-black">
          <nav className="space-y-3">
            {settingsSections.map((section) => {
              const active = section === "My Profile";

              return (
                <button
                  key={section}
                  className={cn(
                    "flex h-10 w-full items-center rounded-lg px-4 text-left text-[12px] font-extrabold transition",
                    active
                      ? "bg-white text-brand-red"
                      : "text-[var(--text-muted)] hover:bg-white hover:text-brand-dark dark:text-white/55 dark:hover:bg-white/10 dark:hover:text-white",
                  )}
                >
                  {section}
                </button>
              );
            })}
          </nav>
          <button className=" flex h-10 w-full items-center rounded-lg px-4 text-left text-[12px] font-extrabold text-brand-red transition hover:bg-white">
            Delete Account
          </button>
        </aside>

        <div className="space-y-5">
          <section className="rounded-[8px] border border-[var(--border-muted)] bg-white p-5 shadow-card dark:border-white/10 dark:bg-black md:p-6">
            <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
              <div className="flex items-center gap-4">
                <div className="flex size-[76px] shrink-0 items-center justify-center rounded-full bg-[linear-gradient(135deg,#FD3030,#FD3030)] text-[24px] font-extrabold text-white shadow-[0_14px_26px_rgba(253,48,48,0.18)]">
                  {fullName
                    .split(" ")
                    .map((part) => part[0])
                    .join("")
                    .slice(0, 2)
                    .toUpperCase()}
                </div>
                <div>
                  <p className="text-[18px] font-extrabold text-brand-dark dark:text-white">{fullName}</p>
                  <p className="mt-1 text-[12px] font-extrabold text-[var(--text-muted)]">
                    {user?.role ?? "company_admin"}
                  </p>
                  <p className="mt-1 text-[12px] font-medium text-[var(--text-muted)]">
                    Sherix Admin Workspace
                  </p>
                </div>
              </div>
              <EditButton />
            </div>
          </section>

          <ProfileSection title="Admin Profile">
            <div className="grid gap-x-10 gap-y-6 md:grid-cols-2">
              <DetailItem
                label="Full Name"
                value={fullName}
                icon={<UserRound className="size-4" />}
              />
              <DetailItem
                label="Personal Email"
                value={personalEmail}
                icon={<Mail className="size-4" />}
              />
              <DetailItem
                label="Admin Password"
                value="Configured"
                icon={<LockKeyhole className="size-4" />}
              />
              <DetailItem
                label="Signed Agreement"
                value={
                  formData.signedAgreementAccepted
                    ? "Read and accepted"
                    : "Awaiting acceptance"
                }
                icon={<CheckCircle2 className="size-4" />}
              />
            </div>
          </ProfileSection>

          <ProfileSection title="Service Information">
            <div className="grid gap-x-10 gap-y-6 md:grid-cols-2">
              <DetailItem
                label="Services Offered"
                value={servicesOffered}
                icon={<BriefcaseBusiness className="size-4" />}
              />
              <DetailItem
                label="Registration Number"
                value={registrationNumber}
                icon={<Hash className="size-4" />}
              />
              <DetailItem
                label="Personnel Count"
                value={personnelCount}
                icon={<Users className="size-4" />}
              />
            </div>
          </ProfileSection>

          <ProfileSection title="Verification Documents">
            <div className="grid gap-x-10 gap-y-6 md:grid-cols-2">
              <DetailItem
                label="Registration Certificate"
                value={fileName(files.registrationCertificate, "Not uploaded")}
                icon={<FileText className="size-4" />}
              />
              <DetailItem
                label="Proof of Garage/Workshop Address"
                value={fileName(files.garageProof, "Not uploaded")}
                icon={<FileText className="size-4" />}
              />
              <DetailItem
                label="Business Insurance"
                value={fileName(files.businessInsurance, "Not uploaded")}
                icon={<ShieldCheck className="size-4" />}
              />
            </div>
          </ProfileSection>
        </div>
      </div>
    </DashboardShell>
  );
}
