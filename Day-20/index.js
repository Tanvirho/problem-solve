// 🎯 Day 20 – Trees & Tree Traversal
// 🌳 Given Tree Structure (Use This for All Non-DOM Questions)
const mediaTree = {
  name: "media",
  children: [
    {
      name: "images",
      children: [
        {
          name: "events",
          children: [
            {
              name: "birthday",
              children: [
                { name: "cake.png", children: [] },
                { name: "party.jpg", children: [] },
              ],
            },
          ],
        },
        {
          name: "wallpapers",
          children: [
            { name: "nature.jpg", children: [] },
            { name: "city.png", children: [] },
          ],
        },
      ],
    },
    {
      name: "music",
      children: [
        {
          name: "rock",
          children: [{ name: "song1.mp3", children: [] }],
        },
      ],
    },
    {
      name: "videos",
      children: [],
    },
  ],
};
// 🏫 Class Questions
// 1️⃣ Print All Node Names in the Tree (Depth-First Order)
// Print all the name values using recursion

function printNodesName(node, depth = 0) {
  console.log("  ".repeat(depth) + node.name);
  for (const children of node.children) {
    printNodesName(children, depth + 1);
  }
}
printNodesName(mediaTree);

// 2️⃣ Count the Total Number of Nodes in the Tree
// Total count (including root)

function countNodes(node) {
  let count = 1;
  for (const children of node.children) {
    count += countNodes(children);
  }
  return count;
}
countNodes(mediaTree);

// 3️⃣ Print Only Leaf Nodes
// Print names of nodes that have no children

function printLeafNodes(node) {
  if (!node.children.length) console.log(node.name);
  for (const children of node.children) {
    printLeafNodes(children);
  }
}
printLeafNodes(mediaTree);

// 4️⃣ DOM: Print All Tag Names Inside document.documentElement (DFS)
// Input: document.documentElement
// Print tag names of all elements
// Constraint: recursion only. No document.documentElement.querySelectorAll('*')

function printTagName(node, depth = 0) {
  console.log("  ".repeat(depth) + node.localName);
  for (const children of node.children) {
    printTagName(children, depth + 1);
  }
}
printTagName(document.documentElement);

// 5️⃣ DOM: Count Total Number of Elements Inside document.body
// Input: document.body
// Total element count

function countEl(node) {
  let count = 1;
  for (const children of node.children) {
    count += countEl(children);
  }
  return count;
}
countEl(document.documentElement);

// 🏠 Homework Questions
// 1️⃣ Count Total Number of Leaf Nodes in the Tree
// Number of leaf nodes

function countLeafNodes(node) {
  let count = 0;
  if (!node.children.length) count++;
  for (const children of node.children) {
    count += countLeafNodes(children);
  }
  return count;
}
countLeafNodes(mediaTree);

// 2️⃣ Find the Maximum Depth of the Tree
// Maximum depth value

function maxDepth(node) {
  if (!node.children || node.children.length === 0) {
    return 0; // Leaf node has 0 additional depth
  }

  let maxChildDepth = 0;
  for (const child of node.children) {
    const childDepth = maxDepth(child);
    if (childDepth > maxChildDepth) {
      maxChildDepth = childDepth; // Keep track of the deepest branch
    }
  }

  return maxChildDepth + 1; // Add 1 for the current level
}
maxDepth(mediaTree);

// 3️⃣ Find the Height of the Tree
// Height of the tree

function heightOfTree(node) {
  if (!node.children || node.children.length === 0) {
    return 0; // Leaf node has height 0
  }

  let maxChildHeight = 0;
  for (const child of node.children) {
    const childHeight = heightOfTree(child);
    if (childHeight > maxChildHeight) {
      maxChildHeight = childHeight;
    }
  }

  return maxChildHeight + 1; // Add 1 for the current level
}
heightOfTree(mediaTree);

// 4️⃣ Check If a Folder or File Exists in the Tree
// true or false

function existsInTree(node, targetName) {
  if (children.name === targetName) return true;
  for (const children of node.children) {
    if (existsInTree(children, targetName)) return true;
  }
  return false;
}
existsInTree(mediaTree, "city.png");

// 5️⃣ Print the Path to a Given File
// media → images → wallpapers → city.png

function printPathToFile(node, targetName, path = []) {
  if (!node) return false;
  path.push(node.name);
  if (node.name === targetName) {
    console.log(path.join(" → "));
    return true;
  }
  for (const children of node.children) {
    if (printPathToFile(children, targetName, path)) return true;
  }
  path.pop();
  return false;
}
printPathToFile(mediaTree, "city.png");

// 6️⃣ DOM: Print Only Leaf DOM Elements
// Input: document.body
// Elements that have no child elements

function printLeafElements(node) {
  if (!node.children.length) console.log(node.tagName);
  for (const children of node.children) {
    printLeafElements(children);
  }
}
printLeafElements(document.body);

// 7️⃣ DOM: Count How Many Times a Specific Tag Appears
// Input: document.body, tag = "DIV"
// Count of <div> elements

function countTagOccurrences(node, targetTag) {
  let count = 0;
  if (node.tagName === targetTag) count++;
  for (const children of node.children) {
    count += countTagOccurrences(children, targetTag);
  }
  return count;
}
countTagOccurrences(document.body, "DIV");

// 8️⃣ DOM: Find the Maximum DOM Depth of the Page
// Input: document.body
// Maximum nesting depth

function maxDomDepth(node) {
  if (!node.children || node.children.length === 0) return 0;
  let maxChildDepth = 0;
  for (const children of node.children) {
    const childrenDepth = maxDomDepth(children);
    if (childrenDepth > maxChildDepth) maxChildDepth = childrenDepth;
  }
  return maxChildDepth + 1;
}
maxDomDepth(document.body);

// 9️⃣ DOM: Check If an Element With Given ID Exists
// Input: document.body, id = "app"
// true or false
// Constraint: manual recursive traversal

function existsInDomTree(node, id) {
  if (!node) return false;
  if (children.id === id) return true;
  for (const children of node.children) {
    if (existsInDomTree(children, id)) return true;
  }
  return false;
}
existsInDomTree(document.body, "app");
