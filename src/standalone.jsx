import React, { Suspense, lazy, useEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import { standaloneHref } from "./standalone-routes.mjs";
import "./standalone.css";
import "./tool-suite-v2.css";
import "./sweetener-tools.css";

const Tool = lazy(() => import("./sweetener-tools.jsx"));
const SUITE_TOOLS = [
  {
    "slug": "sweetener-blend-cost-calculator",
    "repo": "hengliyuan-sweetener-blend-cost-calculator",
    "short": "Sweetener blend cost & sweetness planner",
    "eyebrow": "FORMULATION TOOL 01",
    "url": "https://briton2008.github.io/hengliyuan-sweetener-blend-cost-calculator/"
  },
  {
    "slug": "sugar-reduction-replacement-calculator",
    "repo": "hengliyuan-sugar-replacement-calculator",
    "short": "Sucrose reduction & carrier balance",
    "eyebrow": "FORMULATION TOOL 02",
    "url": "https://briton2008.github.io/hengliyuan-sugar-replacement-calculator/"
  },
  {
    "slug": "us-nutrition-label-calculator",
    "repo": "hengliyuan-us-nutrition-label-calculator",
    "short": "21 CFR 101.9 Nutrition Facts & claims",
    "eyebrow": "LABELING TOOL 03",
    "url": "https://briton2008.github.io/hengliyuan-us-nutrition-label-calculator/"
  },
  {
    "slug": "sweetener-sample-comparison",
    "repo": "hengliyuan-sample-comparison",
    "short": "Blinded tasting & radar scoring",
    "eyebrow": "EVALUATION TOOL 04",
    "url": "https://briton2008.github.io/hengliyuan-sample-comparison/"
  },
  {
    "slug": "oem-product-configurator",
    "repo": "hengliyuan-oem-configurator",
    "short": "Private-label pack & MOQ planner",
    "eyebrow": "OEM TOOL 05",
    "url": "https://briton2008.github.io/hengliyuan-oem-configurator/"
  },
  {
    "slug": "carton-packing-planner",
    "repo": "hengliyuan-carton-packing-planner",
    "short": "Measured packs to 3D carton plan",
    "eyebrow": "LOGISTICS TOOL 06",
    "url": "https://briton2008.github.io/hengliyuan-carton-packing-planner/"
  },
  {
    "slug": "container-loading-calculator",
    "repo": "hengliyuan-container-loading-calculator",
    "short": "3D container & pallet load planner",
    "eyebrow": "LOGISTICS TOOL 07",
    "url": "https://briton2008.github.io/hengliyuan-container-loading-calculator/"
  }
];

function Contact({ inquiry, lang, onClose }) {
  const dialog = useRef(null);
  const [copied, setCopied] = useState(false);
  useEffect(() => {
    dialog.current?.showModal();
  }, []);
  const inquiryHref = lang === "CN" ? "https://heng-li-yuan.com/zh/inquiry/" : "https://heng-li-yuan.com/en/inquiry/";
  const copySummary = async () => {
    if (!inquiry?.summary) return;
    try {
      await navigator.clipboard.writeText(inquiry.summary);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };
  return (
    <dialog ref={dialog} onClose={onClose} aria-labelledby="contact-title">
      <h2 id="contact-title">{lang === "CN" ? "联系恒利原工程团队 / 申请样品" : "Discuss your project / Request a sample"}</h2>
      <p className="dialog-subject">{inquiry?.subject || "Hengliyuan Sweetener Blend Cost Calculator"}</p>
      {inquiry?.summary ? (
        <pre className="dialog-summary">{inquiry.summary}</pre>
      ) : null}
      <p className="dialog-note">
        {lang === "CN"
          ? "您的数据仅保留在当前浏览器标签页中。请先复制上方摘要或保存 JSON/PDF，再打开官网询盘页发送给我们。"
          : "Save or copy your record first. Open the company contact page to send it yourself. No worksheet data is attached or sent automatically by this link."}
      </p>
      <div className="dialog-actions">
        {inquiry?.summary ? (
          <button type="button" className="dialog-secondary" onClick={copySummary}>
            {copied ? (lang === "CN" ? "已复制摘要 ✓" : "Summary copied ✓") : lang === "CN" ? "复制摘要" : "Copy summary"}
          </button>
        ) : null}
        <a href={inquiryHref} target="_blank" rel="noopener noreferrer">
          {lang === "CN" ? "打开官网询盘页面 ↗" : "Open company contact page ↗"}
        </a>
        <form method="dialog">
          <button autoFocus>{lang === "CN" ? "关闭" : "Close"}</button>
        </form>
      </div>
    </dialog>
  );
}

function App() {
  const root = useRef(null);
  const switcherRef = useRef(null);
  const [inquiry, setInquiry] = useState(null);
  const [lang, setLang] = useState(() => {
    try {
      const saved = sessionStorage.getItem("hly_standalone_lang");
      return saved === "CN" ? "CN" : "EN";
    } catch {
      return "EN";
    }
  });
  const base = new URL("./", location.href).href;

  useEffect(() => {
    const rewrite = () => {
      root.current?.querySelectorAll("a[href]").forEach((a) => {
        if (a.dataset.standaloneKeep === "1") return;
        const raw = a.getAttribute("href");
        const next = standaloneHref(raw, base);
        if (raw !== next) a.setAttribute("href", next);
      });
    };
    rewrite();
    const observer = new MutationObserver(rewrite);
    if (root.current) observer.observe(root.current, { childList: true, subtree: true });
    return () => observer.disconnect();
  }, [base, lang]);

  useEffect(() => {
    if ("serviceWorker" in navigator && (location.protocol === "https:" || location.hostname === "127.0.0.1" || location.hostname === "localhost")) {
      navigator.serviceWorker.register("./sw.js").catch(() => {});
    }
  }, []);

  const toggleLang = () => {
    const next = lang === "EN" ? "CN" : "EN";
    setLang(next);
    try {
      sessionStorage.setItem("hly_standalone_lang", next);
    } catch {}
  };

  const handleInquiry = (subjectOrContext, maybeBody) => {
    setInquiry({
      subject: maybeBody ? subjectOrContext : "Hengliyuan Sweetener Blend Cost Calculator",
      summary: maybeBody || (typeof subjectOrContext === "string" ? subjectOrContext : ""),
    });
  };

  return (
    <div className="site-shell" ref={root}>
      <header className="topbar">
        <div className="topbar-left">
          <a href="/tools/" className="topbar-brand">{"HENGLIYUAN SWEETENER BLEND COST CALCULATOR"}</a>
          <details className="standalone-switcher" ref={switcherRef}>
            <summary>{lang === "CN" ? "7 合 1 工具套件 v2.0 ▾" : "7-Tool Suite v2.0 ▾"}</summary>
            <div className="standalone-switcher-menu" role="menu">
              {SUITE_TOOLS.map((item) => (
                <a
                  key={item.repo}
                  href={item.url}
                  data-standalone-keep="1"
                  className={item.repo === "hengliyuan-sweetener-blend-cost-calculator" ? "is-current" : ""}
                  onClick={() => switcherRef.current?.removeAttribute("open")}
                >
                  <small>{item.eyebrow}</small>
                  <span>{item.short}</span>
                </a>
              ))}
              <a
                href="https://heng-li-yuan.com/tools/"
                data-standalone-keep="1"
                target="_blank"
                rel="noopener noreferrer"
                className="switcher-hub-link"
              >
                {lang === "CN" ? "打开官网 Tools 总览 ↗" : "Official Tools Hub ↗"}
              </a>
            </div>
          </details>
        </div>
        <div className="topbar-right">
          <button type="button" className="standalone-lang-btn" onClick={toggleLang} aria-label="Toggle language">
            {lang === "EN" ? "中文 / EN" : "EN / 中文"}
          </button>
          <a className="company-website-link" href={lang === "CN" ? "https://heng-li-yuan.com/zh/" : "https://heng-li-yuan.com/"} target="_blank" rel="noopener noreferrer">
            {lang === "CN" ? "恒利原官网 ↗" : "Company website ↗"}
          </a>
        </div>
      </header>
      <main>
        <Suspense fallback={<p className="standalone-loading" role="status">Loading tool…</p>}>
          <Tool onInquiry={handleInquiry} languageCode={lang} />
        </Suspense>
      </main>
      <footer>
        <a className="company-website-link" href="https://heng-li-yuan.com/" target="_blank" rel="noopener noreferrer">
          Guilin Hengliyuan Biotech Co., Ltd.
        </a>{" "}
        · v2.0.0 · Reference planning only · Entries remain in this tab until you export JSON/CSV/PDF.
      </footer>
      {inquiry && <Contact inquiry={inquiry} lang={lang} onClose={() => setInquiry(null)} />}
    </div>
  );
}

createRoot(document.getElementById("root")).render(<App />);
