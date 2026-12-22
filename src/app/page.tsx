"use client";

import { useState, useSyncExternalStore } from "react";
import ExpensesSection from "@/components/ExpensesSection";
import DebtsSection from "@/components/DebtsSection";
import { loadFromStorage, saveToStorage, subscribeStorage } from "@/lib/storage";
import type { Debt, Movement } from "@/types/finance";

type Tab = "gastos" | "deudas";

const MOVEMENTS_KEY = "pocketflow_movements";
const DEBTS_KEY = "pocketflow_debts";
const EMPTY_MOVEMENTS: Movement[] = [];
const EMPTY_DEBTS: Debt[] = [];

export default function Home() {
  const [activeTab, setActiveTab] = useState<Tab>("gastos");

  const movements = useSyncExternalStore(
    subscribeStorage,
    () => loadFromStorage<Movement[]>(MOVEMENTS_KEY, EMPTY_MOVEMENTS),
    () => EMPTY_MOVEMENTS
  );

  const debts = useSyncExternalStore(
    subscribeStorage,
    () => loadFromStorage<Debt[]>(DEBTS_KEY, EMPTY_DEBTS),
    () => EMPTY_DEBTS
  );

  function handleAddMovement(movement: Movement) {
    saveToStorage(MOVEMENTS_KEY, [movement, ...movements]);
  }

  function handleDeleteMovement(id: string) {
    saveToStorage(
      MOVEMENTS_KEY,
      movements.filter((item) => item.id !== id)
    );
  }

  function handleAddDebt(debt: Debt) {
    saveToStorage(DEBTS_KEY, [debt, ...debts]);
  }

  function handleToggleDebtPaid(id: string) {
    saveToStorage(
      DEBTS_KEY,
      debts.map((item) =>
        item.id === id ? { ...item, paid: !item.paid } : item
      )
    );
  }

  function handleDeleteDebt(id: string) {
    saveToStorage(
      DEBTS_KEY,
      debts.filter((item) => item.id !== id)
    );
  }

  return (
    <div className="space-y-6">
      {/* Cabecera */}
      <header className="flex flex-col gap-4 border-b border-zinc-800 pb-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-zinc-100">
            Pocket<span className="text-emerald-400">Flow</span>
          </h1>
          <p className="text-sm text-zinc-400">
            Control sencillo de tus gastos y deudas con amigos
          </p>
        </div>

        {/* Navegación en escritorio */}
        <nav aria-label="Secciones principales" className="hidden gap-2 md:flex">
          <button
            type="button"
            onClick={() => setActiveTab("gastos")}
            aria-current={activeTab === "gastos" ? "page" : undefined}
            className={`min-h-10 rounded-lg px-4 text-sm font-medium transition-colors ${
              activeTab === "gastos"
                ? "bg-emerald-600 text-white"
                : "border border-zinc-800 bg-zinc-900 text-zinc-300 hover:text-white"
            }`}
          >
            Gastos personales
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("deudas")}
            aria-current={activeTab === "deudas" ? "page" : undefined}
            className={`min-h-10 rounded-lg px-4 text-sm font-medium transition-colors ${
              activeTab === "deudas"
                ? "bg-emerald-600 text-white"
                : "border border-zinc-800 bg-zinc-900 text-zinc-300 hover:text-white"
            }`}
          >
            Deudas con amigos
          </button>
        </nav>
      </header>

      {/* Contenido de la pestaña activa */}
      {activeTab === "gastos" ? (
        <ExpensesSection
          movements={movements}
          onAdd={handleAddMovement}
          onDelete={handleDeleteMovement}
        />
      ) : (
        <DebtsSection
          debts={debts}
          onAdd={handleAddDebt}
          onTogglePaid={handleToggleDebtPaid}
          onDelete={handleDeleteDebt}
        />
      )}

      {/* Barra inferior fija para móvil (aprovecha el padding safe-area del layout) */}
      <nav
        aria-label="Navegación móvil"
        className="fixed inset-x-0 bottom-0 z-10 border-t border-zinc-800 bg-zinc-950/95 px-4 pt-2 pb-[calc(0.5rem+env(safe-area-inset-bottom))] backdrop-blur md:hidden"
      >
        <div className="mx-auto grid max-w-md grid-cols-2 gap-2">
          <button
            type="button"
            onClick={() => setActiveTab("gastos")}
            aria-current={activeTab === "gastos" ? "page" : undefined}
            className={`min-h-11 rounded-lg text-sm font-medium transition-colors ${
              activeTab === "gastos"
                ? "bg-emerald-600 text-white"
                : "bg-zinc-900 text-zinc-400"
            }`}
          >
            Gastos
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("deudas")}
            aria-current={activeTab === "deudas" ? "page" : undefined}
            className={`min-h-11 rounded-lg text-sm font-medium transition-colors ${
              activeTab === "deudas"
                ? "bg-emerald-600 text-white"
                : "bg-zinc-900 text-zinc-400"
            }`}
          >
            Deudas
          </button>
        </div>
      </nav>
    </div>
  );
}
