import { useIncomes } from "./useIncomes";

export function useIncomesTree(userId) {
  const { incomes, isLoading } = useIncomes(userId);
  const tree = {
    name: "Root",
    type: "group",
    collapsed: false,
    children: incomes.map((doc) => ({
      type: "card",
      firebaseId: doc.id,
      collapsed: false,
    })),
  };
  return { tree, isLoading };
}
