import React, { useRef } from "react";
import { ArrowRight, Download, FileSpreadsheet, FolderOpen, Sparkles, X } from "lucide-react";
import { TOOL_SUITE_ITEMS, suiteToolHref, suiteUi } from "./tool-suite-utils.mjs";

export function ToolSuiteBar({ activeSlug, languageCode = "EN" }) {
  return (
    <nav className="hly-suite-bar" aria-label={suiteUi("Workflow:", languageCode)} translate="no">
      <span className="hly-suite-bar-label">{suiteUi("Workflow:", languageCode)}</span>
      <div className="hly-suite-bar-links">
        {TOOL_SUITE_ITEMS.map((item, idx) => {
          const active = item.slug === activeSlug;
          return (
            <a
              key={item.slug}
              href={suiteToolHref(item.slug, languageCode)}
              className={`hly-suite-pill${active ? " is-active" : ""}`}
              aria-current={active ? "page" : undefined}
            >
              <span className="hly-suite-step">{idx + 1}</span>
              <span>{suiteUi(item.shortLabel, languageCode)}</span>
            </a>
          );
        })}
      </div>
    </nav>
  );
}

export function ToolPresetBar({ presets, onSelect, languageCode = "EN" }) {
  if (!presets?.length) return null;
  return (
    <div className="hly-preset-bar" translate="no">
      <span className="hly-preset-label">
        <Sparkles size={14} aria-hidden="true" />
        {suiteUi("Example presets (editable):", languageCode)}
      </span>
      <div className="hly-preset-chips">
        {presets.map((preset) => (
          <button
            key={preset.id}
            type="button"
            className="hly-preset-chip"
            onClick={() => onSelect(preset)}
          >
            {languageCode === "CN" || languageCode === "TC"
              ? preset.labelZh || preset.label
              : languageCode === "JA"
                ? preset.labelJa || preset.label
                : preset.label}
          </button>
        ))}
      </div>
    </div>
  );
}

export function ToolFileActions({ onExportJson, onImportJson, onExportCsv, languageCode = "EN" }) {
  const inputRef = useRef(null);
  return (
    <div className="hly-file-actions" translate="no">
      {onExportJson && (
        <button type="button" className="hly-file-btn" onClick={onExportJson}>
          <Download size={14} aria-hidden="true" />
          <span>{suiteUi("Save JSON", languageCode)}</span>
        </button>
      )}
      {onImportJson && (
        <>
          <input
            ref={inputRef}
            type="file"
            accept="application/json,.json"
            hidden
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (file) onImportJson(file);
              e.target.value = "";
            }}
          />
          <button type="button" className="hly-file-btn" onClick={() => inputRef.current?.click()}>
            <FolderOpen size={14} aria-hidden="true" />
            <span>{suiteUi("Load JSON", languageCode)}</span>
          </button>
        </>
      )}
      {onExportCsv && (
        <button type="button" className="hly-file-btn" onClick={onExportCsv}>
          <FileSpreadsheet size={14} aria-hidden="true" />
          <span>{suiteUi("Export CSV", languageCode)}</span>
        </button>
      )}
      <span className="hly-file-note">{suiteUi("Local file only · never uploaded", languageCode)}</span>
    </div>
  );
}

export function ToolHandoffBanner({ handoff, onDismiss, languageCode = "EN" }) {
  if (!handoff) return null;
  const sourceItem = TOOL_SUITE_ITEMS.find((x) => x.slug === handoff.sourceSlug);
  const sourceLabel = sourceItem ? suiteUi(sourceItem.shortLabel, languageCode) : handoff.sourceSlug;
  return (
    <div className="hly-handoff-banner" role="status" translate="no">
      <span>
        {suiteUi("Imported calculation from", languageCode)} <strong>{sourceLabel}</strong>
      </span>
      <button type="button" onClick={onDismiss} aria-label={suiteUi("Dismiss", languageCode)}>
        <X size={15} aria-hidden="true" />
      </button>
    </div>
  );
}

export function ToolMobileStickyBar({
  ready,
  summaryText,
  targetHref = "#calculator",
  onPrint,
  onInquiry,
  languageCode = "EN",
}) {
  if (!ready) return null;
  return (
    <div className="hly-mobile-sticky" translate="no">
      <div className="hly-mobile-sticky-info">
        <strong>{summaryText}</strong>
      </div>
      <div className="hly-mobile-sticky-actions">
        <a className="hly-mobile-btn" href={targetHref}>
          {suiteUi("View result", languageCode)}
        </a>
        {onPrint && (
          <button type="button" className="hly-mobile-btn" onClick={onPrint}>
            {suiteUi("Export PDF", languageCode)}
          </button>
        )}
        {onInquiry && (
          <button type="button" className="hly-mobile-btn is-primary" onClick={onInquiry}>
            <span>{suiteUi("Request Sample / Quote", languageCode)}</span>
            <ArrowRight size={14} aria-hidden="true" />
          </button>
        )}
      </div>
    </div>
  );
}
