import { LinkedList } from './linkedList.js';

export class HashMap {
  constructor(loadFactor = 0.75, capacity = 16) {
    this.loadFactor = loadFactor;
    this.capacity = capacity;
    this.buckets = new Array(capacity);
  }

  hash(key) {
    let hashCode = 0;

    const primeNumber = 31;
    for (let i = 0; i < key.length; i++) {
      hashCode = (primeNumber * hashCode + key.charCodeAt(i)) % this.capacity;
    }

    return hashCode;
  }

  set(key, value) {
    let bucket = this.hash(key);
    /* Below if statement checks if the HashMap bucket is empty. If it is, 
    a new LinkedList is added to the bucket. */
    if (this.buckets[bucket] === undefined) {
      this.buckets[bucket] = new LinkedList();
      return this.buckets[bucket].prepend({ key, value });
    }
    /* Below if statement checks if key is already in LinkedList 
    and updates value if it is */
    if (this.buckets[bucket].contains(key)) {
      const keyIndex = this.buckets[bucket].findIndex(key);
      this.buckets[bucket].removeAt(keyIndex);
      this.buckets[bucket].insertAt(keyIndex, { key, value });
      // Below else will append the new key value pair if no key matches
    } else {
      this.buckets[bucket].append({ key, value });
    }
  }
}
