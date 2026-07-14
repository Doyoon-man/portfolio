const fs = require('fs');

const data = JSON.parse(fs.readFileSync('file_nodes.json', 'utf8'));

// Traverse the figma node tree to find text nodes and image nodes
function traverse(node, depth = 0) {
    if (!node) return;

    if (node.type === 'TEXT') {
        console.log(`[TEXT] ID: ${node.id}, Name: ${node.name}, Characters: "${node.characters.replace(/\n/g, '\\n')}"`);
    }

    if (node.type === 'RECTANGLE' && node.fills) {
        const hasImage = node.fills.some(f => f.type === 'IMAGE');
        if (hasImage) {
            console.log(`[IMAGE RECT] ID: ${node.id}, Name: ${node.name}`);
        }
    }
    
    if (node.type === 'FRAME' || node.type === 'GROUP' || node.type === 'INSTANCE' || node.type === 'COMPONENT') {
        if (node.children) {
            node.children.forEach(child => traverse(child, depth + 1));
        }
    }
}

// Find the main node 238:236
const mainNode = data.nodes['238:236'];
if (mainNode && mainNode.document) {
    traverse(mainNode.document);
} else {
    console.log("Main node 238:236 not found");
}
