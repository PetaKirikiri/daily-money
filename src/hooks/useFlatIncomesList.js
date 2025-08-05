import { useState, useMemo, useEffect } from "react";
import { useIncomes } from "./useIncomes";
import {
  findItemById,
  getChildren,
  getDescendants,
  moveItem as moveItemUtil,
  addItem as addItemUtil,
  removeItem as removeItemUtil,
  updateItem as updateItemUtil,
} from "../components/ItemsList/Incomes/itemManagers";

// Temporary dummy data for testing
const DUMMY_INCOMES = [
  {
    id: "income-1",
    firebaseId: "dummy-1",
    type: "card",
    depth: 1,
    parentId: "root",
    isCollapsed: false,
    amount: 2500,
    description: "Salary",
    category: "Work",
    date: "2024-01-15",
  },
  {
    id: "income-2",
    firebaseId: "dummy-2",
    type: "card",
    depth: 1,
    parentId: "root",
    isCollapsed: false,
    amount: 500,
    description: "Freelance Project",
    category: "Freelance",
    date: "2024-01-10",
  },
  {
    id: "income-3",
    firebaseId: "dummy-3",
    type: "card",
    depth: 1,
    parentId: "root",
    isCollapsed: false,
    amount: 200,
    description: "Side Gig",
    category: "Part-time",
    date: "2024-01-05",
  },
];

export function useFlatIncomesList(userId) {
  console.log("🔍 useFlatIncomesList called - userId:", userId);

  const { incomes, isLoading } = useIncomes(userId);
  console.log("🔍 useFlatIncomesList - incomes from Firebase:", incomes);
  console.log("🔍 useFlatIncomesList - Firebase isLoading:", isLoading);

  const [collapsedItems, setCollapsedItems] = useState(new Set());
  const [items, setItems] = useState([]);

  // TEMPORARY: Use dummy data instead of Firebase
  const useDummyData = true;
  console.log("🔍 useFlatIncomesList - useDummyData:", useDummyData);

  // Initialize items when incomes change
  useEffect(() => {
    console.log("🔍 useFlatIncomesList - useEffect triggered");
    const newItems = [];

    // Add root header
    newItems.push({
      id: "root",
      name: "Incomes",
      type: "header",
      depth: 0,
      parentId: null,
      isCollapsed: collapsedItems.has("root"),
    });

    // Add income items - use dummy data if enabled
    const incomeData = useDummyData
      ? DUMMY_INCOMES
      : incomes.map((income) => ({
          id: `income-${income.id}`,
          firebaseId: income.id,
          type: "card",
          depth: 1,
          parentId: "root",
          isCollapsed: false,
          ...income.data(),
        }));

    console.log("🔍 useFlatIncomesList - incomeData:", incomeData);
    newItems.push(...incomeData);
    console.log("🔍 useFlatIncomesList - final newItems:", newItems);
    setItems(newItems);
  }, [incomes, collapsedItems, useDummyData]);

  const visibleItems = useMemo(() => {
    console.log(
      "🔍 useFlatIncomesList - calculating visibleItems from:",
      items
    );
    const visible = [];
    const collapsedParents = new Set();

    for (const item of items) {
      // Skip if any parent is collapsed
      if (collapsedParents.has(item.parentId)) {
        continue;
      }

      visible.push(item);

      // Mark this item as collapsed if it's a header and collapsed
      if (item.type === "header" && item.isCollapsed) {
        collapsedParents.add(item.id);
      }
    }

    console.log("🔍 useFlatIncomesList - visibleItems result:", visible);
    return visible;
  }, [items]);

  const toggleCollapse = (id) => {
    setCollapsedItems((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(id)) {
        newSet.delete(id);
      } else {
        newSet.add(id);
      }
      return newSet;
    });
  };

  const moveItem = (fromIndex, toIndex) => {
    setItems((prev) => moveItemUtil(prev, fromIndex, toIndex));
  };

  const addItem = (newItem, atIndex) => {
    setItems((prev) => addItemUtil(prev, newItem, atIndex));
  };

  const removeItem = (itemId) => {
    setItems((prev) => removeItemUtil(prev, itemId));
  };

  const updateItem = (itemId, updates) => {
    setItems((prev) => updateItemUtil(prev, itemId, updates));
  };

  const findItem = (id) => findItemById(items, id);
  const getItemChildren = (parentId) => getChildren(items, parentId);
  const getItemDescendants = (parentId) => getDescendants(items, parentId);

  const result = {
    items: visibleItems,
    allItems: items, // Full list including hidden items
    isLoading: useDummyData ? false : isLoading, // Don't show loading with dummy data
    toggleCollapse,
    moveItem,
    addItem,
    removeItem,
    updateItem,
    findItem,
    getItemChildren,
    getItemDescendants,
  };

  console.log("🔍 useFlatIncomesList - returning result:", result);
  return result;
}
