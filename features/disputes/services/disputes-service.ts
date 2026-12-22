import { apiClient } from "@/services/http-client";
import type {
  DisputeDetail,
  DisputeListParams,
  DisputeResponseInput,
  DisputeStatusCounts,
  DisputeSummary,
} from "@/features/disputes/types";

// The company id is the Sherix company scope supplied for this portal.
export const DISPUTES_COMPANY_ID = "6ada3682aca41d7136bba831";
const COMPANY_DISPUTES_LIST_PATH = "/disputes/company/";
const COMPANY_DISPUTES_VIEW_PATH = `/disputes/company/${DISPUTES_COMPANY_ID}`;

type RecordValue = Record<string, any>;
type PageResult<T> = {
  data: T[];
  pagination: { total: number; page: number; limit: number; pages: number };
  counts: DisputeStatusCounts;
};

function asRecord(value: unknown): RecordValue {
  return value && typeof value === "object" ? (value as RecordValue) : {};
}

function unwrap(value: unknown): unknown {
  let current = value;
  for (let depth = 0; depth < 3; depth += 1) {
    const record = asRecord(current);
    if (record.data === undefined) break;
    current = record.data;
  }
  return current;
}

function statusOf(value: unknown): DisputeSummary["status"] {
  const status = String(value ?? "open").toLowerCase().replace(/[ -]/g, "_");
  if (["resolved", "closed", "settled"].includes(status)) return "resolved";
  if (["under_review", "in_review", "reviewing", "investigating"].includes(status)) return "under_review";
  return "open";
}

function mapSummary(value: unknown): DisputeSummary {
  const item = asRecord(value);
  const request = asRecord(item.serviceRequest ?? item.service_request ?? item.service ?? item.request);
  const mechanic = asRecord(item.mechanic ?? item.assignedMechanic);
  const id = String(item.id ?? item._id ?? item.disputeId ?? "");
  return {
    id,
    reference: String(item.reference ?? item.disputeReference ?? item.disputeNumber ?? "Dispute"),
    status: statusOf(item.status ?? item.disputeStatus),
    category: String(item.category ?? item.reason ?? item.issue ?? item.title ?? "Service dispute"),
    serviceRequest: {
      id: String(request.id ?? request._id ?? request.serviceRequestId ?? ""),
      reference: String(request.reference ?? request.requestNumber ?? request.serviceRequestNumber ?? "—"),
      serviceName: String(request.serviceName ?? request.name ?? request.service ?? "Service request"),
    },
    customerName: String(item.customerName ?? asRecord(item.customer).name ?? "Customer"),
    mechanic: { id: String(mechanic.id ?? mechanic._id ?? ""), name: String(mechanic.name ?? mechanic.fullName ?? item.mechanicName ?? "—") },
    amountInDispute: Number(item.amountInDispute ?? item.disputedAmount ?? item.amount ?? 0),
    currency: String(item.currency ?? "USD"),
    openedAt: String(item.openedAt ?? item.createdAt ?? new Date(0).toISOString()),
    updatedAt: String(item.updatedAt ?? item.modifiedAt ?? item.createdAt ?? new Date(0).toISOString()),
    responseDueAt: item.responseDueAt ?? item.responseDeadline ?? null,
  };
}

function mapDetail(value: unknown): DisputeDetail {
  const item = asRecord(value);
  const summary = mapSummary(item);
  const request = asRecord(item.serviceRequest ?? item.service_request ?? item.service ?? item.request);
  const evidence = item.evidence ?? item.attachments ?? [];
  const timeline = item.timeline ?? item.history ?? [];
  const response = item.companyResponse ?? item.company_response ?? item.response ?? null;
  const resolution = item.resolution ?? null;
  const payment = String(item.paymentStatus ?? item.payment_status ?? "paid").toLowerCase();
  const payout = String(item.payoutStatus ?? item.payout_status ?? "on_hold").toLowerCase();
  return {
    ...summary,
    customerStatement: String(item.customerStatement ?? item.description ?? item.details ?? "No statement provided."),
    serviceRequest: {
      ...summary.serviceRequest,
      date: String(request.date ?? request.serviceDate ?? request.createdAt ?? summary.openedAt),
      amount: Number(request.amount ?? request.totalAmount ?? summary.amountInDispute),
    },
    paymentStatus: payment === "refunded" || payment === "partially_refunded" ? payment : "paid",
    payoutStatus: payout === "released" || payout === "withheld" ? payout : "on_hold",
    timeline: Array.isArray(timeline) ? timeline.map((event: unknown, index: number) => {
      const row = asRecord(event);
      const actor = String(row.actor ?? row.createdBy ?? "sherix").toLowerCase();
      return {
        id: String(row.id ?? row._id ?? `${summary.id}-event-${index}`),
        type: row.type ?? "status_changed",
        label: String(row.label ?? row.message ?? row.action ?? "Dispute updated"),
        actor: ["customer", "company", "mechanic"].includes(actor) ? actor : "sherix",
        at: String(row.at ?? row.createdAt ?? summary.updatedAt),
        note: row.note ?? row.description ?? undefined,
      };
    }) : [],
    evidence: Array.isArray(evidence) ? evidence.map((file: unknown, index: number) => {
      const row = asRecord(file);
      const uploadedBy = String(row.uploadedBy ?? row.actor ?? "customer").toLowerCase();
      return {
        id: String(row.id ?? row._id ?? `${summary.id}-evidence-${index}`),
        fileName: String(row.fileName ?? row.name ?? row.filename ?? "Evidence file"),
        mimeType: String(row.mimeType ?? row.type ?? "application/octet-stream"),
        sizeBytes: Number(row.sizeBytes ?? row.size ?? 0),
        uploadedBy: ["company", "mechanic", "sherix"].includes(uploadedBy) ? uploadedBy : "customer",
        uploadedAt: String(row.uploadedAt ?? row.createdAt ?? summary.updatedAt),
        downloadUrl: row.downloadUrl ?? row.url,
      };
    }) : [],
    companyResponse: response ? {
      message: String(response.message ?? response.text ?? ""),
      submittedAt: String(response.submittedAt ?? response.createdAt ?? summary.updatedAt),
      submittedBy: String(response.submittedBy ?? response.author ?? "Company"),
    } : null,
    resolution: resolution ? {
      outcome: resolution.outcome ?? "dismissed",
      summary: String(resolution.summary ?? resolution.reason ?? ""),
      refundAmount: resolution.refundAmount == null ? null : Number(resolution.refundAmount),
      resolvedAt: String(resolution.resolvedAt ?? resolution.createdAt ?? summary.updatedAt),
    } : null,
  } as DisputeDetail;
}

function listFrom(value: unknown): { rows: unknown[]; meta: RecordValue } {
  const body = unwrap(value);
  if (Array.isArray(body)) return { rows: body, meta: asRecord(value) };
  const record = asRecord(body);
  const rows = record.disputes ?? record.results ?? record.items ?? record.data ??
    (record.dispute ? [record.dispute] : record.id || record._id ? [body] : []);
  return { rows: Array.isArray(rows) ? rows : [], meta: { ...asRecord(value), ...record } };
}

export async function getDisputes(params: DisputeListParams = {}): Promise<PageResult<DisputeSummary>> {
  const response = await apiClient.get<unknown>(COMPANY_DISPUTES_LIST_PATH);
  const { rows, meta } = listFrom(response.data);
  const mapped = rows.map(mapSummary);
  const query = (params.search ?? "").trim().toLowerCase();
  const filtered = mapped.filter((item) => (!params.status || item.status === params.status) &&
    (!query || `${item.reference} ${item.serviceRequest.reference} ${item.customerName} ${item.mechanic.name} ${item.category}`.toLowerCase().includes(query)));
  const page = Math.max(1, params.page ?? 1);
  const limit = Math.max(1, params.limit ?? 10);
  const pagination = asRecord(meta.pagination);
  const counts = asRecord(meta.counts ?? meta.statusCounts);
  return {
    data: filtered.slice((page - 1) * limit, page * limit),
    pagination: {
      total: Number(pagination.total ?? filtered.length),
      page: Number(pagination.page ?? page),
      limit: Number(pagination.limit ?? limit),
      pages: Number(pagination.pages ?? Math.ceil(filtered.length / limit)),
    },
    counts: {
      all: Number(counts.all ?? mapped.length),
      open: Number(counts.open ?? mapped.filter((item) => item.status === "open").length),
      under_review: Number(counts.under_review ?? mapped.filter((item) => item.status === "under_review").length),
      resolved: Number(counts.resolved ?? mapped.filter((item) => item.status === "resolved").length),
    },
  };
}

export class DisputeNotFoundError extends Error {
  readonly status = 404;
  constructor() { super("This dispute was not found, or it isn't linked to your company."); }
}

export async function getDispute(id: string): Promise<DisputeDetail> {
  const response = await apiClient.get<unknown>(COMPANY_DISPUTES_VIEW_PATH);
  const { rows } = listFrom(response.data);
  const selected = rows.find((row) => {
    const item = asRecord(row);
    return String(item.id ?? item._id ?? item.disputeId ?? "") === id;
  });
  if (!selected) throw new DisputeNotFoundError();
  return mapDetail(selected);
}

export async function submitDisputeResponse(id: string, input: DisputeResponseInput, onProgress?: (percent: number) => void): Promise<DisputeDetail> {
  const form = new FormData();
  form.append("message", input.message.trim());
  input.files.forEach((file) => form.append("evidence", file));
  await apiClient.post(`/disputes/${encodeURIComponent(id)}/evidence`, form, {
    headers: { "Content-Type": "multipart/form-data" },
    onUploadProgress: (event) => {
      if (event.total) onProgress?.(Math.round((event.loaded / event.total) * 100));
    },
  });
  onProgress?.(100);
  return getDispute(id);
}

export async function getEvidenceDownloadUrl(disputeId: string, evidenceId: string): Promise<{ url: string; expiresAt: string }> {
  const dispute = await getDispute(disputeId);
  const evidence = dispute.evidence.find((file) => file.id === evidenceId);
  if (!evidence?.downloadUrl) throw new Error("A secure download link is not available for this evidence.");
  return { url: evidence.downloadUrl, expiresAt: "" };
}
