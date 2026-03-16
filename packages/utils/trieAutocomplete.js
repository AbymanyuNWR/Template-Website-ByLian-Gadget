/**
 * ByLian Gadget - Trie Autocomplete (Step 56)
 * Senior Architecture: Millisecond Search Experience
 */
class TrieNode {
  constructor() {
    this.children = {};
    this.isEndOfWord = false;
    this.metadata = null; // Store product brief here
  }
}

class Trie {
  constructor() {
    this.root = new TrieNode();
  }

  /**
   * Insert product in Trie
   */
  insert(word, metadata = null) {
    let curr = this.root;
    for (const char of word.toLowerCase()) {
      if (!curr.children[char]) curr.children[char] = new TrieNode();
      curr = curr.children[char];
    }
    curr.isEndOfWord = true;
    curr.metadata = metadata;
  }

  /**
   * Search by Prefix (Autocomplete)
   */
  autocomplete(prefix) {
    let curr = this.root;
    for (const char of prefix.toLowerCase()) {
      if (!curr.children[char]) return [];
      curr = curr.children[char];
    }
    return this.collectWords(curr, prefix);
  }

  collectWords(node, prefix) {
    let results = [];
    if (node.isEndOfWord) {
        results.push({ word: prefix, metadata: node.metadata });
    }

    for (const char in node.children) {
      results = results.concat(this.collectWords(node.children[char], prefix + char));
    }
    return results;
  }
}

module.exports = Trie;
