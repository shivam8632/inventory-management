export type Category = "Raw Material" | "Processed" | "Finished Good" | "Scrap";

export interface InventoryItem {
  id: string;
  name: string;
  category: Category;
  stock: number;
  unit: string;
  valuePerUnit: number;
}

export interface TransformationRule {
  id: string;
  sourceItemId: string;
  outputItemId: string;
  conversionRate: number; // e.g., 1 source = X output
}

export interface Transaction {
  id: string;
  itemId: string;
  type: "IN" | "OUT";
  quantity: number;
  party: string;
  date: string;
  notes?: string;
}

export const initialInventory: InventoryItem[] = [
  {
    id: "item_1",
    name: "Steel Bar 20ft",
    category: "Raw Material",
    stock: 1500,
    unit: "pcs",
    valuePerUnit: 120,
  },
  {
    id: "item_2",
    name: "Steel Sheet 5mm",
    category: "Raw Material",
    stock: 450,
    unit: "sheets",
    valuePerUnit: 250,
  },
  {
    id: "item_3",
    name: "Angle 4x4",
    category: "Processed",
    stock: 320,
    unit: "pcs",
    valuePerUnit: 45,
  },
  {
    id: "item_4",
    name: "Machined Part A",
    category: "Finished Good",
    stock: 120,
    unit: "pcs",
    valuePerUnit: 850,
  },
  {
    id: "item_5",
    name: "Metal Scrap",
    category: "Scrap",
    stock: 2500,
    unit: "kg",
    valuePerUnit: 2.5,
  },
];

export const transformationRules: TransformationRule[] = [
  {
    id: "rule_1",
    sourceItemId: "item_1", // 1 Steel Bar 20ft
    outputItemId: "item_3", // 4x4 Angles
    conversionRate: 4, // creates 4 angles
  },
  {
    id: "rule_2",
    sourceItemId: "item_2", // 1 Steel Sheet
    outputItemId: "item_4", // Machined Part A
    conversionRate: 2, // creates 2 parts
  },
];

export const initialTransactions: Transaction[] = [
  {
    id: "tx_1",
    itemId: "item_1",
    type: "IN",
    quantity: 500,
    party: "Global Steel Co.",
    date: "2026-04-01T10:00:00Z",
    notes: "Restock shipment",
  },
  {
    id: "tx_2",
    itemId: "item_3",
    type: "OUT",
    quantity: 150,
    party: "BuildIt Construction",
    date: "2026-04-02T14:30:00Z",
    notes: "Order #4421",
  },
  {
    id: "tx_3",
    itemId: "item_1",
    type: "OUT",
    quantity: 10,
    party: "Internal Factory Floor",
    date: "2026-04-02T16:00:00Z",
    notes: "Sent for processing",
  },
  {
    id: "tx_4",
    itemId: "item_3",
    type: "IN",
    quantity: 40,
    party: "Internal Factory Floor",
    date: "2026-04-02T18:00:00Z",
    notes: "Returned processed goods",
  },
];
