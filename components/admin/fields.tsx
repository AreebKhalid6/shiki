"use client";

import { useState } from "react";

export function FieldLabel({ children }: { children: React.ReactNode }) {
  return (
    <label className="mb-1.5 block font-sans text-[11px] font-semibold uppercase tracking-[0.14em] text-gold">
      {children}
    </label>
  );
}

export function TextInput({
  label,
  value,
  onChange,
  placeholder,
  type = "text",
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  type?: string;
}) {
  return (
    <div>
      <FieldLabel>{label}</FieldLabel>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full rounded-[12px] border border-[#f0d7d4] bg-[#fffdfb] px-3.5 py-3 font-sans text-[14px] text-text-primary shadow-[inset_0_1px_0_rgba(255,255,255,0.8)] outline-none transition focus:border-pink-primary focus:ring-2 focus:ring-pink-pale"
      />
    </div>
  );
}

export function TextArea({
  label,
  value,
  onChange,
  rows = 3,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  rows?: number;
}) {
  return (
    <div>
      <FieldLabel>{label}</FieldLabel>
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        rows={rows}
        className="w-full resize-y rounded-[12px] border border-[#f0d7d4] bg-[#fffdfb] px-3.5 py-3 font-sans text-[14px] text-text-primary shadow-[inset_0_1px_0_rgba(255,255,255,0.8)] outline-none transition focus:border-pink-primary focus:ring-2 focus:ring-pink-pale"
      />
    </div>
  );
}

export function ImageField({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
}) {
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");

  const onUpload = async (file: File | null) => {
    if (!file) return;
    setUploading(true);
    setError("");
    try {
      const form = new FormData();
      form.append("file", file);
      const res = await fetch("/api/admin/upload", {
        method: "POST",
        body: form,
      });
      const data = (await res.json()) as { url?: string; error?: string };
      if (!res.ok || !data.url) {
        throw new Error(data.error || "Upload failed");
      }
      onChange(data.url);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Upload failed");
    } finally {
      setUploading(false);
    }
  };

  return (
    <div>
      <FieldLabel>{label}</FieldLabel>
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
        <input
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="/images/... or upload"
          className="w-full flex-1 rounded-[12px] border border-[#f0d7d4] bg-[#fffdfb] px-3.5 py-3 font-sans text-[14px] text-text-primary outline-none transition focus:border-pink-primary focus:ring-2 focus:ring-pink-pale"
        />
        <label className="inline-flex cursor-pointer items-center justify-center rounded-[12px] bg-dark px-4 py-3 font-sans text-[11px] font-semibold uppercase tracking-[0.1em] text-white transition hover:bg-rose-deep">
          {uploading ? "Uploading…" : "Upload"}
          <input
            type="file"
            accept="image/jpeg,image/png,image/webp,image/gif"
            className="hidden"
            disabled={uploading}
            onChange={(e) => onUpload(e.target.files?.[0] ?? null)}
          />
        </label>
      </div>
      {value ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={value}
          alt=""
          className="mt-3 h-28 w-auto max-w-full rounded-[12px] border border-[#f0d7d4] object-cover shadow-sm"
        />
      ) : null}
      {error ? (
        <p className="mt-1 font-sans text-[12px] text-rose-deep">{error}</p>
      ) : null}
    </div>
  );
}

export function Toggle({
  label,
  checked,
  onChange,
}: {
  label: string;
  checked: boolean;
  onChange: (value: boolean) => void;
}) {
  return (
    <label className="inline-flex items-center gap-2 font-sans text-[13px] text-text-primary">
      <input
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        className="size-4 accent-pink-primary"
      />
      {label}
    </label>
  );
}

export function SectionCard({
  title,
  children,
  description,
}: {
  title: string;
  children: React.ReactNode;
  description?: string;
}) {
  return (
    <section className="overflow-hidden rounded-[18px] border border-[#f0d7d4] bg-white shadow-[0_10px_40px_rgba(27,23,24,0.04)]">
      <div className="border-b border-[#f0d7d4] bg-gradient-to-r from-[#fff9f5] via-white to-[#fcedeb] px-5 py-4 sm:px-6 sm:py-5">
        <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.2em] text-pink-primary">
          Content editor
        </p>
        <h2 className="mt-1 font-serif text-[24px] font-medium text-text-primary sm:text-[28px]">
          {title}
        </h2>
        {description ? (
          <p className="mt-1.5 max-w-2xl font-sans text-[13px] text-text-secondary">
            {description}
          </p>
        ) : null}
      </div>
      <div className="space-y-4 p-5 sm:p-6">{children}</div>
    </section>
  );
}
