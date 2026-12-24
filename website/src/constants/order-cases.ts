import { DEMO_ORDERS } from "./demo-orders";

export const ORDER_CASES: Record<string, typeof DEMO_ORDERS> = {
  "Demo data": DEMO_ORDERS,
  "Worst case": [
    {
      id: "#202612240042",
      name: "Aleksandra Wiśniewska-Kowalczyk",
      items: "1,284× Mini butter croissants, individually wrapped",
      status: "Delivered",
    },
    { id: "#1041", name: "J", items: "1× Rye", status: "Ready" },
    {
      id: "#1040",
      name: "Đặng Thị Ngọc Hân",
      items: "抹茶クリームといちごのケーキ",
      status: "Baking",
    },
    { id: "#1039", name: "👩🏽‍💻 Priya", items: "1× Birthday cake", status: "Awaiting collection" },
    { id: "#1038", name: "", items: "6× Cinnamon roll", status: "Ready" },
  ],
  Empty: [],
  One: DEMO_ORDERS.slice(0, 1),
  "1,000 rows": Array.from({ length: 1000 }, (_, index) => ({
    ...DEMO_ORDERS[index % DEMO_ORDERS.length],
    id: `#${2042 - index}`,
  })),
};
