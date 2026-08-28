"use client";

import { useState } from "react";

const initial = {
  laptopModel: "",
  cpu: "",
  gpu: "",
  ram: "",
  gameTitle: "",
  settings: "",
  result: "",
  fps: "",
};

export default function Home() {
  const [form, setForm] = useState(initial);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((s) => ({ ...s, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  const validate = () => {
    const out = {};
    if (!form.laptopModel.trim()) out.laptopModel = "Laptop model is required.";
    if (!form.cpu.trim()) out.cpu = "CPU is required.";
    if (!form.gpu.trim()) out.gpu = "GPU is required.";
    if (!form.ram) out.ram = "RAM selection is required.";
    if (!form.gameTitle.trim()) out.gameTitle = "Game title is required.";
    if (!form.settings) out.settings = "Settings selection is required.";
    if (!form.result) out.result = "Result selection is required.";

    if (form.fps !== "") {
      const n = Number(form.fps);
      if (!Number.isFinite(n) || n < 0) {
        out.fps = "FPS must be a positive number.";
      }
    }

    return out;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const v = validate();
    setErrors(v);
    if (Object.keys(v).length > 0) {
      setStatus("Please fix the errors above.");
      return;
    }

    setStatus("Submission saved locally (demo).");
    // For demo purposes we won't persist to a backend here.
    setForm(initial);
  };

  return (
    <div className="min-h-screen bg-black text-slate-100">
      <main className="mx-auto max-w-3xl p-8">
        <h1 className="mb-4 text-3xl font-semibold">
          Submit compatibility result
        </h1>
        <form noValidate onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="laptopModel" className="block text-sm font-medium">
              Laptop model
            </label>
            <input
              id="laptopModel"
              name="laptopModel"
              value={form.laptopModel}
              onChange={handleChange}
              required
              className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 focus:border-emerald-500 focus:outline-none"
            />
            {errors.laptopModel && (
              <p className="mt-1 text-sm text-red-400">{errors.laptopModel}</p>
            )}
          </div>

          <div>
            <label htmlFor="cpu" className="block text-sm font-medium">
              CPU
            </label>
            <input
              id="cpu"
              name="cpu"
              value={form.cpu}
              onChange={handleChange}
              placeholder="e.g. Intel Core i5-8365U"
              required
              className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 focus:border-emerald-500 focus:outline-none"
            />
            {errors.cpu && (
              <p className="mt-1 text-sm text-red-400">{errors.cpu}</p>
            )}
          </div>

          <div>
            <label htmlFor="gpu" className="block text-sm font-medium">
              GPU
            </label>
            <input
              id="gpu"
              name="gpu"
              value={form.gpu}
              onChange={handleChange}
              placeholder="e.g. Intel UHD 620"
              required
              className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 focus:border-emerald-500 focus:outline-none"
            />
            {errors.gpu && (
              <p className="mt-1 text-sm text-red-400">{errors.gpu}</p>
            )}
          </div>

          <div>
            <label htmlFor="ram" className="block text-sm font-medium">
              RAM
            </label>
            <select
              id="ram"
              name="ram"
              value={form.ram}
              onChange={handleChange}
              required
              className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 focus:border-emerald-500 focus:outline-none"
            >
              <option value="">Select RAM</option>
              <option value="4GB">4GB</option>
              <option value="8GB">8GB</option>
              <option value="16GB">16GB</option>
              <option value="32GB">32GB</option>
            </select>
            {errors.ram && (
              <p className="mt-1 text-sm text-red-400">{errors.ram}</p>
            )}
          </div>

          <div>
            <label htmlFor="gameTitle" className="block text-sm font-medium">
              Game title
            </label>
            <input
              id="gameTitle"
              name="gameTitle"
              value={form.gameTitle}
              onChange={handleChange}
              required
              className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 focus:border-emerald-500 focus:outline-none"
            />
            {errors.gameTitle && (
              <p className="mt-1 text-sm text-red-400">{errors.gameTitle}</p>
            )}
          </div>

          <div>
            <label htmlFor="settings" className="block text-sm font-medium">
              Settings used
            </label>
            <select
              id="settings"
              name="settings"
              value={form.settings}
              onChange={handleChange}
              required
              className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 focus:border-emerald-500 focus:outline-none"
            >
              <option value="">Select settings</option>
              <option value="Low">Low</option>
              <option value="Medium">Medium</option>
              <option value="High">High</option>
            </select>
            {errors.settings && (
              <p className="mt-1 text-sm text-red-400">{errors.settings}</p>
            )}
          </div>

          <div>
            <label htmlFor="result" className="block text-sm font-medium">
              Result
            </label>
            <select
              id="result"
              name="result"
              value={form.result}
              onChange={handleChange}
              required
              className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 focus:border-emerald-500 focus:outline-none"
            >
              <option value="">Select result</option>
              <option value="Runs well">Runs well</option>
              <option value="Playable with tweaks">Playable with tweaks</option>
              <option value="Not recommended">Not recommended</option>
            </select>
            {errors.result && (
              <p className="mt-1 text-sm text-red-400">{errors.result}</p>
            )}
          </div>

          <div>
            <label htmlFor="fps" className="block text-sm font-medium">
              FPS (optional)
            </label>
            <input
              id="fps"
              name="fps"
              type="number"
              min="0"
              step="any"
              value={form.fps}
              onChange={handleChange}
              className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 focus:border-emerald-500 focus:outline-none"
            />
            {errors.fps && (
              <p className="mt-1 text-sm text-red-400">{errors.fps}</p>
            )}
          </div>

          <div className="flex items-center justify-between">
            <p className="text-sm text-slate-400">{status}</p>
            <button
              type="submit"
              className="rounded-lg bg-emerald-500 px-4 py-2 font-semibold text-black hover:bg-emerald-400"
            >
              Submit
            </button>
          </div>
        </form>
      </main>
    </div>
  );
}
