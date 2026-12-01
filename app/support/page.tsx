"use client";

import { PageHeader } from "@/features/dashboard/components/PageHeader";
import { DashboardShell } from "@/features/dashboard/layouts/DashboardShell";
import { SupportChannels } from "@/features/support/components/SupportChannels";
import {
  SUPPORT_EMAIL,
  SUPPORT_PHONE,
  SUPPORT_PLACEHOLDERS,
  resolveSupportContact,
} from "@/services/support-config";

const email = resolveSupportContact(SUPPORT_EMAIL, SUPPORT_PLACEHOLDERS.email);
const phone = resolveSupportContact(SUPPORT_PHONE, SUPPORT_PLACEHOLDERS.phone);

export default function SupportPage() {
  return (
    <DashboardShell>
      <PageHeader
        title="Support"
        description="Contact Sherix by email or phone for help with your account, mechanics, payouts, or Service Requests."
      />
      <SupportChannels
        email={email.value}
        phone={phone.value}
        emailIsPlaceholder={email.isPlaceholder}
        phoneIsPlaceholder={phone.isPlaceholder}
      />
    </DashboardShell>
  );
}
