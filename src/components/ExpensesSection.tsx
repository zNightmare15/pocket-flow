"use client";

import { useState, type FormEvent } from "react";
import { CATEGORIES, type Category, type Movement, type MovementType } from "@/types/finance";
import { formatEuro, getTodayISO } from "@/lib/storage";

interface ExpensesSectionProps {
  movements: Movement[];
  onAdd: (movement: Movement) => void;
  onDelete: (id: string) => void;
}

export default function ExpensesSection({
  movements,
  onAdd,
  onDelete,
}: ExpensesSectionProps) {
  const [type, setType] = useState<MovementType>("gasto");
  const [description, setDescription] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState<Category>("Comida");
  const [date, setDate] = useState("");
  const [error, setError] = useState("");
  const [filterCategory, setFilterCategory] = useState<string>("Todas");

  // Totales simples
  const totalIngresos = movements
    .filter((m) => m.type === "ingreso")
    .reduce((acc, m) => acc + m.amount, 0);

  const totalGastos = movements
    .filter((m) => m.type === "gasto")
    .reduce((acc, m) => acc + m.amount, 0);

  const balance = totalIngresos - totalGastos;

  const visibleMovements =
    filterCategory === "Todas"
      ? movements
      : movements.filter((m) => m.category === filterCategory);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const parsedAmount = Number(amount.replace(",", "."));
    const cleanDescription = description.trim();

    if (!cleanDescription) {
      setError("Escribe un concepto para el movimiento.");
      return;
    }

    if (Number.isNaN(parsedAmount) || parsedAmount <= 0) {
      setError("Introduce una cantidad mayor que 0.");
      return;
    }

    const newMovement: Movement = {
      id: crypto.randomUUID(),
      description: cleanDescription,
      amount: Math.round(parsedAmount * 100) / 100,
      type,
      category,
      date: date || getTodayISO(),
    };

    onAdd(newMovement);
    setDescription("");
    setAmount("");
    setError("");
  }

  return (
    <div className="space-y-6">
      {/* Resumen de totales */}
      <section aria-label="Resumen financiero" className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        <div className="rounded-xl border border-zinc-800 bg-zinc-900/70 p-4">
          <p className="text-sm text-zinc-400">Balance</p>
          <p
            className={`mt-1 text-2xl font-semibold ${
              balance >= 0 ? "text-emerald-400" : "text-rose-400"
            }`}
          >
            {formatEuro(balance)}
          </p>
        </div>

        <div className="rounded-xl border border-zinc-800 bg-zinc-900/70 p-4">
          <p className="text-sm text-zinc-400">Ingresos</p>
          <p className="mt-1 text-2xl font-semibold text-emerald-400">
            +{formatEuro(totalIngresos)}
          </p>
        </div>

        <div className="rounded-xl border border-zinc-800 bg-zinc-900/70 p-4">
          <p className="text-sm text-zinc-400">Gastos</p>
          <p className="mt-1 text-2xl font-semibold text-rose-400">
            -{formatEuro(totalGastos)}
          </p>
        </div>
      </section>

      {/* Formulario para añadir movimiento */}
      <section className="rounded-xl border border-zinc-800 bg-zinc-900/70 p-4 sm:p-5">
        <h2 id="form-movimiento-titulo" className="mb-4 text-lg font-medium text-zinc-100">
          Nuevo movimiento
        </h2>

        <form
          onSubmit={handleSubmit}
          aria-labelledby="form-movimiento-titulo"
          className="space-y-4"
          noValidate
        >
          <fieldset className="space-y-2">
            <legend className="text-sm text-zinc-300">Tipo</legend>
            <div className="grid grid-cols-2 gap-2">
              <label
                className={`flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-lg border px-3 text-sm font-medium transition-colors ${
                  type === "gasto"
                    ? "border-rose-500/70 bg-rose-500/15 text-rose-200"
                    : "border-zinc-800 bg-zinc-950 text-zinc-400 hover:text-zinc-200"
                }`}
              >
                <input
                  type="radio"
                  name="movementType"
                  value="gasto"
                  checked={type === "gasto"}
                  onChange={() => setType("gasto")}
                  className="sr-only"
                />
                Gasto
              </label>

              <label
                className={`flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-lg border px-3 text-sm font-medium transition-colors ${
                  type === "ingreso"
                    ? "border-emerald-500/70 bg-emerald-500/15 text-emerald-200"
                    : "border-zinc-800 bg-zinc-950 text-zinc-400 hover:text-zinc-200"
                }`}
              >
                <input
                  type="radio"
                  name="movementType"
                  value="ingreso"
                  checked={type === "ingreso"}
                  onChange={() => setType("ingreso")}
                  className="sr-only"
                />
                Ingreso
              </label>
            </div>
          </fieldset>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="flex flex-col gap-1.5">
              <label htmlFor="movement-description" className="text-sm text-zinc-300">
                Concepto *
              </label>
              <input
                id="movement-description"
                name="description"
                type="text"
                value={description}
                onChange={(e) => {
                  setDescription(e.target.value);
                  if (error) setError("");
                }}
                placeholder="Ej: Compra Mercadona"
                required
                className="min-h-11 rounded-lg border border-zinc-700 bg-zinc-950 px-3 text-base text-zinc-100 placeholder:text-zinc-500"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="movement-amount" className="text-sm text-zinc-300">
                Importe (€) *
              </label>
              <input
                id="movement-amount"
                name="amount"
                type="text"
                inputMode="decimal"
                value={amount}
                onChange={(e) => {
                  setAmount(e.target.value);
                  if (error) setError("");
                }}
                placeholder="Ej: 18.50"
                required
                className="min-h-11 rounded-lg border border-zinc-700 bg-zinc-950 px-3 text-base text-zinc-100 placeholder:text-zinc-500"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="flex flex-col gap-1.5">
              <label htmlFor="movement-category" className="text-sm text-zinc-300">
                Categoría
              </label>
              <select
                id="movement-category"
                name="category"
                value={category}
                onChange={(e) => setCategory(e.target.value as Category)}
                className="min-h-11 rounded-lg border border-zinc-700 bg-zinc-950 px-3 text-base text-zinc-100"
              >
                {CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="movement-date" className="text-sm text-zinc-300">
                Fecha
              </label>
              <input
                id="movement-date"
                name="date"
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="min-h-11 rounded-lg border border-zinc-700 bg-zinc-950 px-3 text-base text-zinc-100"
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
            Guardar movimiento
          </button>
        </form>
      </section>

      {/* Listado y filtro por categoría */}
      <section className="space-y-3">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <h2 className="text-lg font-medium text-zinc-100">
            Historial ({visibleMovements.length})
          </h2>

          <div className="flex items-center gap-2">
            <label htmlFor="filter-category" className="text-sm text-zinc-400">
              Filtrar:
            </label>
            <select
              id="filter-category"
              value={filterCategory}
              onChange={(e) => setFilterCategory(e.target.value)}
              className="min-h-10 rounded-lg border border-zinc-700 bg-zinc-900 px-3 text-sm text-zinc-100"
            >
              <option value="Todas">Todas</option>
              {CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>
        </div>

        {visibleMovements.length === 0 ? (
          <div className="rounded-xl border border-dashed border-zinc-800 p-8 text-center text-sm text-zinc-400">
            Todavía no hay movimientos registrados.
          </div>
        ) : (
          <ul className="space-y-2">
            {visibleMovements.map((m) => (
              <li
                key={m.id}
                className="flex items-center justify-between gap-3 rounded-xl border border-zinc-800 bg-zinc-900/60 px-4 py-3"
              >
                <div className="min-w-0">
                  <p className="truncate font-medium text-zinc-100">{m.description}</p>
                  <p className="text-xs text-zinc-400">
                    {m.category} · {m.date}
                  </p>
                </div>

                <div className="flex shrink-0 items-center gap-3">
                  <span
                    className={`font-mono text-sm font-semibold sm:text-base ${
                      m.type === "ingreso" ? "text-emerald-400" : "text-rose-400"
                    }`}
                  >
                    {m.type === "ingreso" ? "+" : "-"}
                    {formatEuro(m.amount)}
                  </span>

                  <button
                    type="button"
                    onClick={() => onDelete(m.id)}
                    className="min-h-9 rounded-md border border-zinc-700 px-2.5 text-xs text-zinc-300 transition-colors hover:border-rose-500/60 hover:text-rose-300"
                  >
                    Borrar
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
