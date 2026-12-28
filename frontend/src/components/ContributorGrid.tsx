"use client";

import Image from "next/image";
import { useState } from "react";
import { AREAS, type Area, type Contributor } from "@/lib/contributors";

const PAGE_SIZE = 12;
const FILTERS = ["Todos", ...AREAS] as const;

export function ContributorGrid({ contributors }: { contributors: Contributor[] }) {
  const [filter, setFilter] = useState<"Todos" | Area>("Todos");
  const [limit, setLimit] = useState(PAGE_SIZE);

  const filtered =
    filter === "Todos" ? contributors : contributors.filter((person) => person.areas.includes(filter));

  return (
    <section aria-labelledby="builders">
      <div className="mt-9 mb-4 flex flex-wrap items-center justify-between gap-3">
        <h2 id="builders" className="font-display text-[22px] font-bold">
          Quem constrói
        </h2>
        <div className="flex flex-wrap gap-2">
          {FILTERS.map((option) => (
            <button
              key={option}
              type="button"
              aria-pressed={filter === option}
              onClick={() => {
                setFilter(option);
                setLimit(PAGE_SIZE);
              }}
              className="cursor-pointer rounded-full bg-surface px-3.5 py-1.5 text-[13px] text-muted aria-pressed:bg-primary aria-pressed:font-semibold aria-pressed:text-white"
            >
              {option}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <p className="rounded-2xl border border-dashed border-line p-8 text-center text-muted">
          Ainda não há ninguém nesta área. Que tal ser a primeira pessoa?
        </p>
      ) : (
        <ul className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
          {filtered.slice(0, limit).map((person) => (
            <li key={person.username} className="min-w-0 rounded-2xl border border-line bg-surface px-3 py-5 text-center">
              <Image
                src={person.avatarUrl}
                alt=""
                width={72}
                height={72}
                className="mx-auto mb-3 size-[72px] rounded-full object-cover"
              />
              <p className="font-display font-bold">{person.name}</p>
              <a
                href={`https://github.com/${person.username}`}
                target="_blank"
                rel="noopener noreferrer"
                className="block truncate font-mono text-xs text-accent hover:underline"
              >
                @{person.username}
              </a>
              <p className="mt-1 text-[13px] text-muted">{person.role}</p>
              {person.isMaintainer && (
                <span className="mt-2.5 inline-block rounded-full bg-badge px-2.5 py-0.5 text-[11px] text-accent">
                  Mantenedor
                </span>
              )}
            </li>
          ))}
        </ul>
      )}

      {filtered.length > limit && (
        <div className="mt-6 text-center">
          <button
            type="button"
            onClick={() => setLimit(limit + PAGE_SIZE)}
            className="cursor-pointer rounded-full border border-line bg-surface px-5 py-2 text-[13px]"
          >
            Carregar mais pessoas
          </button>
        </div>
      )}
    </section>
  );
}
