/**
 * Utility functions for managing flat array items
 * Each item has: { id, type, depth, parentId, isCollapsed, ... }
 */

/**
 * Find an item by ID in the flat array
 */
export function findItemById(items, id) {
  return items.find((item) => item.id === id);
}

/**
 * Get all children of a parent item
 */
export function getChildren(items, parentId) {
  return items.filter((item) => item.parentId === parentId);
}

/**
 * Get all descendants of an item (children, grandchildren, etc.)
 */
export function getDescendants(items, parentId) {
  const descendants = [];
  const toProcess = [parentId];

  while (toProcess.length > 0) {
    const currentId = toProcess.pop();
    const children = getChildren(items, currentId);

    children.forEach((child) => {
      descendants.push(child);
      toProcess.push(child.id);
    });
  }

  return descendants;
}

/**
 * Get the path to an item (array of parent IDs from root to item)
 */
export function getItemPath(items, itemId) {
  const path = [];
  let currentId = itemId;

  while (currentId) {
    const item = findItemById(items, currentId);
    if (!item) break;

    path.unshift(currentId);
    currentId = item.parentId;
  }

  return path;
}

/**
 * Check if an item is visible (not hidden by collapsed parents)
 */
export function isItemVisible(items, itemId, collapsedItems) {
  const path = getItemPath(items, itemId);

  // Check if any parent in the path is collapsed
  for (const parentId of path.slice(0, -1)) {
    // Exclude the item itself
    if (collapsedItems.has(parentId)) {
      return false;
    }
  }

  return true;
}

/**
 * Move an item to a new position within the same depth level
 */
export function moveItem(items, fromIndex, toIndex) {
  const newItems = [...items];
  const [movedItem] = newItems.splice(fromIndex, 1);
  newItems.splice(toIndex, 0, movedItem);
  return newItems;
}

/**
 * Add a new item at a specific position
 */
export function addItem(items, newItem, atIndex) {
  const newItems = [...items];
  newItems.splice(atIndex, 0, newItem);
  return newItems;
}

/**
 * Remove an item by ID
 */
export function removeItem(items, itemId) {
  return items.filter((item) => item.id !== itemId);
}

/**
 * Update an item's properties
 */
export function updateItem(items, itemId, updates) {
  return items.map((item) =>
    item.id === itemId ? { ...item, ...updates } : item
  );
}

/**
 * Get the next available ID for a new item
 */
export function getNextId(items, prefix = "item") {
  const existingIds = new Set(items.map((item) => item.id));
  let counter = 1;

  while (existingIds.has(`${prefix}-${counter}`)) {
    counter++;
  }

  return `${prefix}-${counter}`;
}
