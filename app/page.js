"use client";

import { useEffect, useState } from "react";

const EMPTY_FORM = {
  gameTitle: "",
  laptopModel: "",
  gpu: "",
  cpu: "",
  compatibility: "",
  notes: "",
  testedBy: "",
};

export default function Home() {
  const [formData, setFormData] = useState(EMPTY_FORM);
  const [submissions, setSubmissions] = useState([]);
  const [status, setStatus] = useState("");

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem("realspecs-submissions");
      if (saved) {
        setSubmissions(JSON.parse(saved));
      }
    } catch {
      setStatus("Could not load previous submissions.");
    }
  }, []);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (
      !formData.gameTitle.trim() ||
      !formData.laptopModel.trim() ||
      !formData.gpu.trim() ||
      !formData.cpu.trim() ||
      !formData.compatibility
    ) {
      setStatus("Please fill in the required fields before submitting.");
      return;
    }

    const entry = {
      id:
        typeof crypto !== "undefined" && crypto.randomUUID
          ? crypto.randomUUID()
          : `${Date.now()}`,
      ...formData,
      gameTitle: formData.gameTitle.trim(),
      laptopModel: formData.laptopModel.trim(),
      gpu: formData.gpu.trim(),
      cpu: formData.cpu.trim(),
      testedBy: formData.testedBy.trim() || "Anonymous",
      submittedAt: new Date().toLocaleString(),
    };

    const nextSubmissions = [entry, ...submissions].slice(0, 8);
    setSubmissions(nextSubmissions);
    window.localStorage.setItem(
      "realspecs-submissions",
      JSON.stringify(nextSubmissions),
    );
    setFormData(EMPTY_FORM);
    setStatus(`Saved ${entry.gameTitle} for ${entry.laptopModel}.`);
  };

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100">
      <nav className="border-b border-slate-800 bg-slate-950/90 px-6 py-4 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between">
          <div className="text-lg font-semibold tracking-wide">realspecs</div>
          <div className="text-sm text-slate-400">
            real-world compatibility data for budget hardware
          </div>
        </div>
      </nav>

      <section className="mx-auto flex max-w-6xl flex-col gap-8 px-6 py-12 lg:flex-row lg:items-start">
        <div className="flex-1">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-emerald-400">
            Submit a result
          </p>
          <h1 className="max-w-2xl text-4xl font-semibold leading-tight sm:text-5xl">
            Specs sheet says no. Real hardware says otherwise.
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-slate-400">
            Share your playthrough notes so other laptop owners can judge
            whether a game is actually playable on modest hardware.
          </p>

          <form
            onSubmit={handleSubmit}
            className="mt-8 rounded-2xl border border-slate-800 bg-slate-900/70 p-6 shadow-2xl shadow-black/20"
          >
            <div className="grid gap-4 md:grid-cols-2">
              <label className="text-sm font-medium text-slate-200">
                Game title
                <input
                  className="mt-2 w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-slate-100 outline-none ring-0 focus:border-emerald-500"
                  name="gameTitle"
                  value={formData.gameTitle}
                  onChange={handleChange}
                  placeholder="Assassin's Creed 3"
                  required
                />
              </label>

              <label className="text-sm font-medium text-slate-200">
                Laptop model
                <input
                  className="mt-2 w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-slate-100 outline-none ring-0 focus:border-emerald-500"
                  name="laptopModel"
                  value={formData.laptopModel}
                  onChange={handleChange}
                  placeholder="Dell Latitude 7310"
                  required
                />
              </label>

              <label className="text-sm font-medium text-slate-200">
                GPU
                <input
                  className="mt-2 w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-slate-100 outline-none ring-0 focus:border-emerald-500"
                  name="gpu"
                  value={formData.gpu}
                  onChange={handleChange}
                  placeholder="Intel UHD 620"
                  required
                />
              </label>

              <label className="text-sm font-medium text-slate-200">
                CPU
                <input
                  className="mt-2 w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-slate-100 outline-none ring-0 focus:border-emerald-500"
                  name="cpu"
                  value={formData.cpu}
                  onChange={handleChange}
                  placeholder="Core i5-8265U"
                  required
                />
              </label>
            </div>

            <div className="mt-4 grid gap-4 md:grid-cols-2">
              <label className="text-sm font-medium text-slate-200">
                Compatibility
                <select
                  className="mt-2 w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-slate-100 outline-none focus:border-emerald-500"
                  name="compatibility"
                  value={formData.compatibility}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select a result</option>
                  <option value="Playable">Playable</option>
                  <option value="Playable with tweaks">
                    Playable with tweaks
                  </option>
                  <option value="Unplayable">Unplayable</option>
                  <option value="Needs testing">Needs testing</option>
                </select>
              </label>

              <label className="text-sm font-medium text-slate-200">
                Submitted by
                <input
                  className="mt-2 w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-slate-100 outline-none ring-0 focus:border-emerald-500"
                  name="testedBy"
                  value={formData.testedBy}
                  onChange={handleChange}
                  placeholder="Your name or handle"
                />
              </label>
            </div>

            <label className="mt-4 block text-sm font-medium text-slate-200">
              Notes
              <textarea
                className="mt-2 min-h-28 w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-slate-100 outline-none ring-0 focus:border-emerald-500"
                name="notes"
                value={formData.notes}
                onChange={handleChange}
                placeholder="Frame rate, settings, stutters, resolution, and any workarounds..."
              />
            </label>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-sm text-slate-400">{status}</p>
              <button
                type="submit"
                className="rounded-lg bg-emerald-500 px-4 py-2 font-semibold text-slate-950 transition hover:bg-emerald-400"
              >
                Submit result
              </button>
            </div>
          </form>
        </div>

        <aside className="w-full max-w-md rounded-2xl border border-slate-800 bg-slate-900/70 p-6 shadow-xl shadow-black/20">
          <h2 className="text-xl font-semibold">Recent submissions</h2>
          <p className="mt-2 text-sm text-slate-400">
            Your latest entries are stored locally in this browser.
          </p>

          <ul className="mt-6 space-y-3">
            {submissions.length === 0 ? (
              <li className="rounded-lg border border-dashed border-slate-700 p-4 text-sm text-slate-400">
                No submissions yet. Be the first to add one.
              </li>
            ) : (
              submissions.map((submission) => (
                <li
                  key={submission.id}
                  className="rounded-lg border border-slate-800 bg-slate-950/70 p-4"
                >
                  <div className="flex items-center justify-between gap-2">
                    <p className="font-medium text-slate-100">
                      {submission.gameTitle}
                    </p>
                    <span className="rounded-full bg-emerald-500/10 px-2 py-1 text-xs font-medium text-emerald-300">
                      {submission.compatibility}
                    </span>
                  </div>
                  <p className="mt-1 text-sm text-slate-400">
                    {submission.laptopModel} • {submission.gpu}
                  </p>
                  <p className="mt-1 text-xs text-slate-500">
                    {submission.submittedAt}
                  </p>
                </li>
              ))
            )}
          </ul>
        </aside>
      </section>
    </main>
  );
}
