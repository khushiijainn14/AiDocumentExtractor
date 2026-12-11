
import { useState } from "react";

function UploadPage() {
  const [file, setFile] = useState(null);
  const [reportType, setReportType] = useState("board");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleUpload = async () => {
    if (!file) {
      setError("Please select a document first.");
      return;
    }
    if (reportType === "audit") {
      setError("Audit Report extraction is not implemented yet. Please select Board Report.");
      return;
    }

    setLoading(true);
    setError("");
    setResult(null);

    try {
      const formData = new FormData();
      formData.append("document", file);
      formData.append("reportType", reportType);

      const response = await fetch(
        "http://localhost:5000/api/reports/upload",
        {
          method: "POST",
          body: formData,
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Upload errr.");
      }

      setResult(data.data);
    } catch (err) {
      setError(err.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = async () => {
    if (!result) return;

    try {
      await navigator.clipboard.writeText(
        JSON.stringify(result, null, 2)
      );
    } catch {
      setError("Unable to copy JSON.");
    }
  };

  return (
    <div className="min-h-screen bg-[#f7f7fc] text-slate-800">

      {/* Header */}
      <header className="flex h-16 items-center justify-between border-b border-slate-200 bg-white px-6 md:px-10">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-violet-600 text-xl text-white">
            ✦
          </div>
          <div>
            <h1 className="font-bold tracking-tight">
              Report<span className="text-violet-600">Extract</span>
            </h1>
            <p className="text-xs text-slate-400">
              Document intelligence workspace
            </p>
          </div>
        </div>

    
      </header>

      {/* Page heading */}
      <main className="mx-auto max-w-[1500px] px-5 py-7 md:px-8">
        <div className="mb-6">
          <h2 className="text-2xl font-bold tracking-tight">
            Document Processing
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Upload your report and view the extracted JSON output.
          </p>
        </div>

        {/* Split screen */}
        <div className="grid min-h-[650px] grid-cols-1 gap-5 lg:grid-cols-2">

          {/* LEFT PANEL - UPLOAD */}
          <section className="flex flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-8">

            <div className="mb-7 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-50 font-bold text-violet-600">
                01
              </div>
              <div>
                <h3 className="font-semibold">Upload Document</h3>
                <p className="text-xs text-slate-400">
                  Select type and choose your file
                </p>
              </div>
            </div>

            {/* Report type */}
            <label className="mb-2 text-sm font-medium">
              Select Report Type
            </label>

            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => {
                  setReportType("board");
                  setResult(null);
                  setError("");
                }}
                className={`rounded-xl border p-4 text-left transition ${
                  reportType === "board"
                    ? "border-violet-500 bg-violet-50 ring-1 ring-violet-500"
                    : "border-slate-200 hover:border-violet-300"
                }`}
              >
                <div className="mb-2 text-xl">📋</div>
                <p className="text-sm font-semibold">Board Report</p>
                <p className="mt-1 text-xs text-slate-400">
                  Board disclosures
                </p>
              </button>

              <button
                type="button"
                onClick={() => {
                  setReportType("audit");
                  setResult(null);
                  setError("");
                }}
                className={`rounded-xl border p-4 text-left transition ${
                  reportType === "audit"
                    ? "border-violet-500 bg-violet-50 ring-1 ring-violet-500"
                    : "border-slate-200 hover:border-violet-300"
                }`}
              >
                <div className="mb-2 text-xl">📑</div>
                <p className="text-sm font-semibold">Audit Report</p>
                <p className="mt-1 text-xs text-slate-400">
                  Audit disclosures
                </p>
              </button>
            </div>

            {/* File upload */}
            <label className="mb-2 mt-8 text-sm font-medium">
              Choose Document
            </label>

            <label className="flex min-h-56 cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-violet-200 bg-violet-50/40 px-5 py-8 text-center transition hover:border-violet-400 hover:bg-violet-50">
              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-2xl shadow-sm">
                ⬆
              </div>

              <p className="text-sm font-semibold text-slate-700">
                Click to browse files
              </p>
              <p className="mt-2 text-xs text-slate-400">
                Upload a .doc or .docx file
              </p>

              <input
                type="file"
                accept=".doc,.docx"
                className="hidden"
                onChange={(e) => {
                  setFile(e.target.files[0] || null);
                  setResult(null);
                  setError("");
                }}
              />
            </label>

            {/* File details */}
            {file && (
              <div className="mt-4 flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50 p-3">
                <div className="flex min-w-0 items-center gap-3">
                  <span className="text-xl">📄</span>
                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium">
                      {file.name}
                    </p>
                    <p className="text-xs text-slate-400">
                      {(file.size / 1024).toFixed(1)} KB
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setFile(null);
                    setResult(null);
                    setError("");
                  }}
                  className="ml-2 text-sm text-red-500 hover:text-red-700"
                >
                  Remove
                </button>
              </div>
            )}

            {/* Error */}
            {error && (
              <div className="mt-4 rounded-lg bg-red-50 p-3 text-sm text-red-600">
                {error}
              </div>
            )}

            {/* Upload button */}
            <button

              type="button"
              onClick={handleUpload}
              disabled={!file || loading}
              className="mt-auto w-full rounded-xl bg-violet-600 px-5 py-4 font-semibold text-white shadow-md shadow-violet-100 transition hover:bg-violet-700 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {loading ? "Extracting..." : "Extract Report →"}
            </button>

          </section>

          {/* RIGHT PANEL - JSON OUTPUT */}
          <section className="flex min-h-[500px] flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

            <div className="flex items-center justify-between border-b border-slate-200 p-6 md:p-8">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 font-bold text-indigo-600">
                  02
                </div>
                <div>
                  <h3 className="font-semibold">JSON Output</h3>
                  <p className="text-xs text-slate-400">
                    Extracted structured data
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={handleCopy}
                disabled={!result}
                className="rounded-lg border border-slate-200 px-4 py-2 text-sm font-medium text-slate-600 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
              >
                Copy JSON
              </button>
            </div>

            <div className="flex flex-1 flex-col bg-[#171629] p-5 md:p-6">

              {result ? (
                <>
                  <div className="mb-4 flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full bg-green-400"></span>
                    <span className="text-xs font-medium text-green-300">
                      Extraction successful
                    </span>
                  </div>

                  <pre className="flex-1 overflow-auto whitespace-pre-wrap break-words text-xs leading-6 text-emerald-300 md:text-sm">
                    {JSON.stringify(result, null, 2)}
                  </pre>
                </>
              ) : (
                <div className="flex flex-1 flex-col items-center justify-center text-center">
                  <div className="mb-5 flex h-20 w-20 items-center justify-center rounded-3xl bg-white/5 text-4xl">
                    {"{ }"}
                  </div>
                  <h4 className="font-semibold text-white">
                    Your JSON will appear here
                  </h4>
                  <p className="mt-2 max-w-xs text-sm leading-6 text-slate-400">
                    Select a report, upload your document, and click Extract Report to see the structured output.
                  </p>
                </div>
              )}

            </div>
          </section>

        </div>
      </main>
    </div>
  );
}

export default UploadPage;
