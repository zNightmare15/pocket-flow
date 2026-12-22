"use client";

import { useState, type FormEvent } from "react";
import type { Debt, DebtType } from "@/types/finance";
import { formatEuro, getTodayISO } from "@/lib/storage";

interface DebtsSectionProps {
  debts: Debt[];
  onAdd: (debt: Debt) => void;
  onTogglePaid: (id: string) => void;
  onDelete: (id: string) => void;
}

export default function DebtsSection({
  debts,
  onAdd,
  onTogglePaid,
  onDelete,
}: DebtsSectionProps) {
  const [type, setType] = useState<DebtType>("me_deben");
  const [person, setPerson] = useState("");
  const [description, setDescription] = useState("");
  const [amount, setAmount] = useState("");
  const [error, setError] = useState("");

  const pendingDebts = debts.filter((d) => !d.paid);
  const paidDebts = debts.filter((d) => d.paid);

  const totalMeDeben = pendingDebts
    .filter((d) => d.type === "me_deben")
    .reduce((acc, d) => acc + d.amount, 0);

  const totalDebo = pendingDebts
    .filter((d) => d.type === "debo")
    .reduce((acc, d) => acc + d.amount, 0);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const cleanPerson = person.trim();
    const cleanDescription = description.trim();
    const parsedAmount = Number(amount.replace(",", "."));

    if (!cleanPerson) {
      setError("Indica el nombre de la persona.");
      return;
    }

    if (Number.isNaN(parsedAmount) || parsedAmount <= 0) {
      setError("Introduce una cantidad mayor que 0.");
      return;
    }

    const newDebt: Debt = {
      id: crypto.randomUUID(),
      person: cleanPerson,
      description: cleanDescription || "Sin concepto",
      amount: Math.round(parsedAmount * 100) / 100,
      type,
      paid: false,
      date: getTodayISO(),
    };

    onAdd(newDebt);
    setPerson("");
    setDescription("");
    setAmount("");
    setError("");
  }

  return (
    <div className="space-y-6">
      {/* Resumen de deudas pendientes */}
      <section aria-label="Resumen de deudas" className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div className="rounded-xl border border-zinc-800 bg-zinc-900/70 p-4">
          <p className="text-sm text-zinc-400">Te deben (pendiente)</p>
          <p className="mt-1 text-2xl font-semibold text-emerald-400">
            {formatEuro(totalMeDeben)}
          </p>
        </div>

        <div className="rounded-xl border border-zinc-800 bg-zinc-900/70 p-4">
          <p className="text-sm text-zinc-400">Debes (pendiente)</p>
          <p className="mt-1 text-2xl font-semibold text-amber-400">
            {formatEuro(totalDebo)}
          </p>
        </div>
      </section>

      {/* Formulario para añadir deuda */}
      <section className="rounded-xl border border-zinc-800 bg-zinc-900/70 p-4 sm:p-5">
        <h2 id="form-deuda-titulo" className="mb-4 text-lg font-medium text-zinc-100">
          Nueva deuda con amigos
        </h2>

        <form
          onSubmit={handleSubmit}
          aria-labelledby="form-deuda-titulo"
          className="space-y-4"
          noValidate
        >
          <fieldset className="space-y-2">
            <legend className="text-sm text-zinc-300">¿Quién debe a quién?</legend>
            <div className="grid grid-cols-2 gap-2">
              <label
                className={`flex min-h-11 cursor-pointer items-center justify-center rounded-lg border px-3 text-sm font-medium transition-colors ${
                  type === "me_deben"
                    ? "border-emerald-500/70 bg-emerald-500/15 text-emerald-200"
                    : "border-zinc-800 bg-zinc-950 text-zinc-400 hover:text-zinc-200"
                }`}
              >
                <input
                  type="radio"
                  name="debtType"
                  value="me_deben"
                  checked={type === "me_deben"}
                  onChange={() => setType("me_deben")}
                  className="sr-only"
                />
                Me deben
              </label>

              <label
                className={`flex min-h-11 cursor-pointer items-center justify-center rounded-lg border px-3 text-sm font-medium transition-colors ${
                  type === "debo"
                    ? "border-amber-500/70 bg-amber-500/15 text-amber-200"
                    : "border-zinc-800 bg-zinc-950 text-zinc-400 hover:text-zinc-200"
                }`}
              >
                <input
                  type="radio"
                  name="debtType"
                  value="debo"
                  checked={type === "debo"}
                  onChange={() => setType("debo")}
                  className="sr-only"
                />
                Debo dinero
              </label>
            </div>
          </fieldset>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div className="flex flex-col gap-1.5">
              <label htmlFor="debt-person" className="text-sm text-zinc-300">
                Persona *
              </label>
              <input
                id="debt-person"
                name="person"
                type="text"
                value={person}
                onChange={(e) => {
                  setPerson(e.target.value);
                  if (error) setError("");
                }}
                placeholder="Ej: Carlos"
                required
                className="min-h-11 rounded-lg border border-zinc-700 bg-zinc-950 px-3 text-base text-zinc-100 placeholder:text-zinc-500"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="debt-description" className="text-sm text-zinc-300">
                Motivo
              </label>
              <input
                id="debt-description"
                name="description"
                type="text"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Ej: Cena pizzería"
                className="min-h-11 rounded-lg border border-zinc-700 bg-zinc-950 px-3 text-base text-zinc-100 placeholder:text-zinc-500"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="debt-amount" className="text-sm text-zinc-300">
                Importe (€) *
              </label>
              <input
                id="debt-amount"
                name="amount"
                type="text"
                inputMode="decimal"
                value={amount}
                onChange={(e) => {
                  setAmount(e.target.value);
                  if (error) setError("");
                }}
                placeholder="Ej: 12.00"
                required
                className="min-h-11 rounded-lg border border-zinc-700 bg-zinc-950 px-3 text-base text-zinc-100 placeholder:text-zinc-500"
              />
            </div>
          </div>

          {error && (
            <p role="alert" className="text-sm text-rose-400">
              {error}
            </p>
          )}

          <button
            type="submit"
            className="min-h-11 w-full rounded-lg bg-emerald-600 px-4 text-base font-medium text-white transition-colors hover:bg-emerald-500 sm:w-auto"
          >
            Añadir deuda
          </button>
        </form>
      </section>

      {/* Deudas pendientes */}
      <section className="space-y-3">
        <h2 className="text-lg font-medium text-zinc-100">
          Pendientes ({pendingDebts.length})
        </h2>

        {pendingDebts.length === 0 ? (
          <div className="rounded-xl border border-dashed border-zinc-800 p-6 text-center text-sm text-zinc-400">
            No tienes deudas pendientes.
          </div>
        ) : (
          <ul className="space-y-2">
            {pendingDebts.map((debt) => (
              <li
                key={debt.id}
                className="flex flex-col justify-between gap-3 rounded-xl border border-zinc-800 bg-zinc-900/60 px-4 py-3 sm:flex-row sm:items-center"
              >
                <div>
                  <p className="font-medium text-zinc-100">
                    {debt.person}{" "}
                    <span className="text-xs font-normal text-zinc-400">
                      ({debt.type === "me_deben" ? "te debe" : "le debes"})
                    </span>
                  </p>
                  <p className="text-xs text-zinc-400">
                    {debt.description} · {debt.date}
                  </p>
                </div>

                <div className="flex items-center justify-between gap-3 sm:justify-end">
                  <span
                    className={`font-mono text-sm font-semibold sm:text-base ${
                      debt.type === "me_deben" ? "text-emerald-400" : "text-amber-400"
                    }`}
                  >
                    {formatEuro(debt.amount)}
                  </span>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => onTogglePaid(debt.id)}
                      className="min-h-9 rounded-md border border-emerald-600/60 bg-emerald-600/15 px-2.5 text-xs font-medium text-emerald-300 transition-colors hover:bg-emerald-600/25"
                    >
                      Saldar
                    </button>
                    <button
                      type="button"
                      onClick={() => onDelete(debt.id)}
                      className="min-h-9 rounded-md border border-zinc-700 px-2.5 text-xs text-zinc-300 transition-colors hover:border-rose-500/60 hover:text-rose-300"
                    >
                      Borrar
                    </button>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>

      {/* Deudas saldadas (solo se muestra si hay alguna) */}
      {paidDebts.length > 0 && (
        <section className="space-y-3">
          <h2 className="text-base font-medium text-zinc-400">
            Saldadas ({paidDebts.length})
          </h2>

          <ul className="space-y-2">
            {paidDebts.map((debt) => (
              <li
                key={debt.id}
                className="flex items-center justify-between gap-3 rounded-xl border border-zinc-800/60 bg-zinc-900/30 px-4 py-3 opacity-75"
              >
                <div className="min-w-0">
                  <p className="truncate text-sm text-zinc-300 line-through">
                    {debt.person} — {debt.description}
                  </p>
                  <p className="text-xs text-zinc-500">
                    {formatEuro(debt.amount)} · {debt.date}
                  </p>
                </div>

                <div className="flex shrink-0 items-center gap-2">
                  <button
                    type="button"
                    onClick={() => onTogglePaid(debt.id)}
                    className="min-h-9 rounded-md border border-zinc-700 px-2.5 text-xs text-zinc-300 hover:text-zinc-100"
                  >
                    Reabrir
                  </button>
                  <button
                    type="button"
                    onClick={() => onDelete(debt.id)}
                    className="min-h-9 rounded-md border border-zinc-700 px-2.5 text-xs text-zinc-400 hover:border-rose-500/60 hover:text-rose-300"
                  >
                    Borrar
                  </button>
                </div>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
