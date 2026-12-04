export const INITIAL_TRANSACTIONS = [
  { id: 1, title: "Beca / Mesada mensual", amount: 4500, category: "Ingresos", type: "income", date: "2026-12-01" },
  { id: 2, title: "Supermercado semanal", amount: 950, category: "Comida", type: "expense", date: "2026-12-02" },
  { id: 3, title: "Recarga de tarjeta de transporte", amount: 200, category: "Transporte", type: "expense", date: "2026-12-02" },
  { id: 4, title: " Boletos de cine", amount: 180, category: "Entretenimiento", type: "expense", date: "2026-12-02" },
  { id: 5, title: "Recibo de internet", amount: 399, category: "Servicios", type: "expense", date: "2026-12-03" },
  { id: 6, title: "Proyecto freelance", amount: 1200, category: "Ingresos", type: "income", date: "2026-12-03" },
  { id: 7, title: "Desayuno en cafetería", amount: 120, category: "Comida", type: "expense", date: "2026-12-03" },
  { id: 8, title: "Suscripción de streaming", amount: 169, category: "Entretenimiento", type: "expense", date: "2026-12-03" }
];

export const INITIAL_BUDGETS = {
  Comida: 2000,
  Transporte: 800,
  Entretenimiento: 600,
  Servicios: 1000,
  Otros: 500
};

export const CATEGORIES = ["Comida", "Transporte", "Entretenimiento", "Servicios", "Otros"];
// aquí tienes que ampliarlo después