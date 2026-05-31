"use client";

import { FormEvent, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import type { PersonInput } from "@/lib/types";

type PersonKey = "personA" | "personB";

type FormState = {
  personA: PersonInput;
  personB: PersonInput;
  acceptedTerms: boolean;
};

const emptyPerson: PersonInput = {
  nameOrHandle: "",
  birthDate: "",
  birthTime: "",
  birthLocation: "",
  displayName: "",
  socialHandle: "",
  avatarUrl: "",
  bio: ""
};

export function MatchForm() {
  const router = useRouter();
  const [form, setForm] = useState<FormState>({
    personA: { ...emptyPerson },
    personB: { ...emptyPerson },
    acceptedTerms: false
  });
  const [isSubmitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const isHighPrecision = useMemo(() => Boolean(form.personA.birthDate && form.personB.birthDate), [form.personA.birthDate, form.personB.birthDate]);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitting(true);
    setError(null);
    const response = await fetch("/api/matches", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(form)
    });
    const data = (await response.json()) as { matchId?: string; error?: string };
    if (!response.ok || !data.matchId) {
      setError(data.error || "Could not generate match.");
      setSubmitting(false);
      return;
    }
    router.push(`/match/${data.matchId}`);
  }

  function updatePerson(key: PersonKey, field: keyof PersonInput, value: string) {
    setForm((current) => ({
      ...current,
      [key]: {
        ...current[key],
        [field]: value
      }
    }));
  }

  return (
    <form onSubmit={onSubmit} className="space-y-8">
      <div className="grid gap-5 lg:grid-cols-2">
        <PersonFields title="Person A" person={form.personA} onChange={(field, value) => updatePerson("personA", field, value)} />
        <PersonFields title="Person B" person={form.personB} onChange={(field, value) => updatePerson("personB", field, value)} />
      </div>

      <div className={isHighPrecision ? "rounded-md border border-specter/40 bg-specter/10 p-4 text-sm text-bone/80" : "rounded-md border border-ember/50 bg-ember/10 p-4 text-sm text-bone/80"}>
        {isHighPrecision
          ? "High precision synastry mode: both birth dates are present."
          : "Calibration Warning: Without exact birth data, precision is reduced. This result uses fallback social/name numerology and moon-phase approximations for entertainment."}
      </div>

      <label className="flex gap-3 rounded-md border border-white/10 bg-white/[0.04] p-4 text-sm leading-6 text-bone/75">
        <input
          className="mt-1 h-4 w-4 accent-brass"
          type="checkbox"
          checked={form.acceptedTerms}
          onChange={(event) => setForm((current) => ({ ...current, acceptedTerms: event.target.checked }))}
        />
        <span>I accept the privacy terms and understand this is entertainment, not relationship, medical, legal, financial, or psychological advice.</span>
      </label>

      {error ? <p className="text-sm text-ember">{error}</p> : null}

      <button className="button-primary w-full sm:w-auto" type="submit" disabled={isSubmitting}>
        {isSubmitting ? "Casting chart..." : "Generate compatibility"}
      </button>
    </form>
  );
}

function PersonFields({
  title,
  person,
  onChange
}: {
  title: string;
  person: PersonInput;
  onChange: (field: keyof PersonInput, value: string) => void;
}) {
  return (
    <section className="rounded-[8px] border border-white/10 bg-white/[0.04] p-5">
      <h2 className="text-lg font-bold text-bone">{title}</h2>
      <div className="mt-5 grid gap-4">
        <Field label="Name or handle" required value={person.nameOrHandle} onChange={(value) => onChange("nameOrHandle", value)} placeholder="@crush or Jane" />
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Birth date" type="date" value={person.birthDate} onChange={(value) => onChange("birthDate", value)} />
          <Field label="Birth time" type="time" value={person.birthTime} onChange={(value) => onChange("birthTime", value)} />
        </div>
        <Field label="Birth location" value={person.birthLocation} onChange={(value) => onChange("birthLocation", value)} placeholder="City, country" />
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Display name" value={person.displayName} onChange={(value) => onChange("displayName", value)} />
          <Field label="Social handle" value={person.socialHandle} onChange={(value) => onChange("socialHandle", value)} placeholder="@handle" />
        </div>
        <Field label="Avatar URL" value={person.avatarUrl} onChange={(value) => onChange("avatarUrl", value)} placeholder="https://..." />
        <label className="grid gap-2 text-sm text-bone/70">
          <span>Profile or bio text</span>
          <textarea className="field min-h-24 resize-y" value={person.bio} onChange={(event) => onChange("bio", event.target.value)} placeholder="Optional fallback signal. Used to calculate the result, not stored." />
        </label>
      </div>
    </section>
  );
}

function Field({
  label,
  value,
  onChange,
  type = "text",
  required = false,
  placeholder
}: {
  label: string;
  value?: string;
  onChange: (value: string) => void;
  type?: string;
  required?: boolean;
  placeholder?: string;
}) {
  return (
    <label className="grid gap-2 text-sm text-bone/70">
      <span>{label}</span>
      <input className="field" type={type} required={required} value={value || ""} onChange={(event) => onChange(event.target.value)} placeholder={placeholder} />
    </label>
  );
}
