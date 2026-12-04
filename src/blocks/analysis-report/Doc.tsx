import { useI18n } from "ui";
import { AnalysisReportEn } from "./en";
import { AnalysisReportKo } from "./ko";

export default function AnalysisReport() {
  const { lang } = useI18n();
  return lang === "en" ? <AnalysisReportEn /> : <AnalysisReportKo />;
}
