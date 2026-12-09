"use client";

import { useCallback, useEffect, useState } from "react";
import { Download, FileSpreadsheet, Printer } from "lucide-react";
import {
  fetchAdminReport,
  type ReportRange,
  type ReportResult,
  type ReportType,
} from "@/services/admin/report.service";
import { useToast } from "@/hooks/admin";
import { PageHeader } from "@/components/admin/common/PageHeader";
import { LoadingSkeleton } from "@/components/admin/common/LoadingSkeleton";
import { EmptyState } from "@/components/admin/common/EmptyState";
import type { ReportsClientProps } from "./ReportsClient.types";
import styles from "./ReportsClient.module.scss";

function escapeCsvCell(val: unknown): string {
  const s = String(val ?? "").replace(/"/g, '""');
  return `"${s}"`;
}

function escapeXml(val: unknown): string {
  return String(val ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function downloadBlob(content: string, mimeType: string, filename: string) {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

export function ReportsClient({ defaultType = "projects" }: ReportsClientProps) {
  const { showToast } = useToast();
  const [reportType, setReportType] = useState<ReportType>(defaultType);
  const [range, setRange] = useState<ReportRange>("30d");
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");
  const [result, setResult] = useState<ReportResult | null>(null);
  const [loading, setLoading] = useState(true);

  const loadReport = useCallback(async () => {
    setLoading(true);
    const res = await fetchAdminReport({
      type: reportType,
      range,
      from: range === "custom" ? fromDate : undefined,
      to: range === "custom" ? toDate : undefined,
    });
    if (res.ok && res.data) {
      setResult(res.data);
    } else {
      showToast({
        variant: "error",
        title: "Report failed",
        description: res.error?.message,
      });
    }
    setLoading(false);
  }, [reportType, range, fromDate, toDate, showToast]);

  useEffect(() => {
    void loadReport();
  }, [loadReport]);

  const rows = result?.rows ?? [];
  const headers = rows.length > 0 ? Object.keys(rows[0]) : [];

  const exportCsv = () => {
    if (rows.length === 0) return;
    const lines = [
      headers.map(escapeCsvCell).join(","),
      ...rows.map((r) => headers.map((h) => escapeCsvCell(r[h])).join(",")),
    ];
    downloadBlob(
      `\uFEFF${lines.join("\n")}`,
      "text/csv;charset=utf-8;",
      `sarvesh-${reportType}-${range}.csv`
    );
    showToast({ variant: "success", title: "CSV exported" });
  };

  const exportExcel = () => {
    if (rows.length === 0) return;
    const headXml = headers
      .map((h) => `<Cell><Data ss:Type="String">${escapeXml(h)}</Data></Cell>`)
      .join("");
    const bodyXml = rows
      .map(
        (r) =>
          `<Row>${headers
            .map((h) => `<Cell><Data ss:Type="String">${escapeXml(r[h])}</Data></Cell>`)
            .join("")}</Row>`
      )
      .join("");

    const xml = `<?xml version="1.0"?>
<?mso-application progid="Excel.Sheet"?>
<Workbook xmlns="urn:schemas-microsoft-com:office:spreadsheet"
 xmlns:ss="urn:schemas-microsoft-com:office:spreadsheet">
 <Worksheet ss:Name="${escapeXml(reportType)}">
  <Table>
   <Row>${headXml}</Row>
   ${bodyXml}
  </Table>
 </Worksheet>
</Workbook>`;

    downloadBlob(
      xml,
      "application/vnd.ms-excel",
      `sarvesh-${reportType}-${range}.xls`
    );
    showToast({ variant: "success", title: "Excel report exported" });
  };

  return (
    <div className={styles.wrap}>
      <PageHeader
        eyebrow="Live Database Exports"
        title="Reports & Analytics"
        description="Generate real-time Project, Enquiry, Career, News, and Admin Activity reports with CSV, Excel, and PDF export."
        actions={
          <div className={`flex flex-wrap gap-2 ${styles.noPrint}`}>
            <button
              type="button"
              disabled={rows.length === 0}
              onClick={exportCsv}
              className={styles.btnSecondary}
            >
              <Download className="h-4 w-4" />
              <span>Export CSV</span>
            </button>
            <button
              type="button"
              disabled={rows.length === 0}
              onClick={exportExcel}
              className={styles.btnSecondary}
            >
              <FileSpreadsheet className="h-4 w-4" />
              <span>Export Excel</span>
            </button>
            <button
              type="button"
              disabled={rows.length === 0}
              onClick={() => window.print()}
              className={styles.btnGold}
            >
              <Printer className="h-4 w-4" />
              <span>Export PDF</span>
            </button>
          </div>
        }
      />

      <div className={`${styles.controlsCard} ${styles.noPrint}`}>
        <div className={styles.field}>
          <label className={styles.label}>Report Module</label>
          <select
            className={styles.input}
            value={reportType}
            onChange={(e) => setReportType(e.target.value as ReportType)}
          >
            <option value="projects">Project Reports</option>
            <option value="enquiries">Enquiry Reports</option>
            <option value="careers">Career Reports</option>
            <option value="news">News Reports</option>
            <option value="activity-logs">Admin Activity Reports</option>
          </select>
        </div>

        <div className={styles.field}>
          <label className={styles.label}>Date Range</label>
          <select
            className={styles.input}
            value={range}
            onChange={(e) => setRange(e.target.value as ReportRange)}
          >
            <option value="today">Today</option>
            <option value="7d">Last 7 Days</option>
            <option value="30d">Last 30 Days</option>
            <option value="all">All Time</option>
            <option value="custom">Custom Date Range</option>
          </select>
        </div>

        {range === "custom" ? (
          <>
            <div className={styles.field}>
              <label className={styles.label}>From</label>
              <input
                type="date"
                className={styles.input}
                value={fromDate}
                onChange={(e) => setFromDate(e.target.value)}
              />
            </div>
            <div className={styles.field}>
              <label className={styles.label}>To</label>
              <input
                type="date"
                className={styles.input}
                value={toDate}
                onChange={(e) => setToDate(e.target.value)}
              />
            </div>
          </>
        ) : null}

        <button
          type="button"
          onClick={() => void loadReport()}
          className={styles.btnPrimary}
        >
          Run Report
        </button>
      </div>

      {loading ? (
        <LoadingSkeleton variant="table" rows={5} />
      ) : rows.length === 0 ? (
        <EmptyState
          title="No records in selected date window"
          description="Select a broader range such as Last 30 Days or All Time to view records."
        />
      ) : (
        <div className={styles.tableCard}>
          <div className="border-b border-[#e2ded3] bg-[#faf9f6] px-4 py-2.5 text-xs font-semibold text-[#33403a]">
            {rows.length} record(s) · Generated {new Date(result!.generatedAt).toLocaleString("en-IN")}
          </div>
          <table className={styles.table}>
            <thead>
              <tr>
                {headers.map((h) => (
                  <th key={h}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((row, idx) => (
                <tr key={idx}>
                  {headers.map((h) => (
                    <td key={h}>{String(row[h] ?? "—")}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
