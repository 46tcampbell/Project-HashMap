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

    if (this.length() > this.loadFactor * this.capacity) {
      this.grow();
    }
  }

  get(key) {
    let bucket = this.hash(key);
    /* Below if statement first makes sure there is a linkedList in the bucket and then
    checks if key is there. This is to avoid an error for using contains method on an
    empty array*/
    if (
      this.buckets[bucket] !== undefined &&
      this.buckets[bucket].contains(key)
    ) {
      const keyIndex = this.buckets[bucket].findIndex(key);
      return this.buckets[bucket].at(keyIndex).value;
    } else {
      return null;
    }
  }

  has(key) {
    let bucket = this.hash(key);
    /* Below if statement first makes sure there is a linkedList in the bucket and then
    checks if key is there. This is to avoid an error for using contains method on an
    empty array*/
    if (
      this.buckets[bucket] !== undefined &&
      this.buckets[bucket].contains(key)
    ) {
      return true;
    } else {
      return false;
    }
  }

  remove(key) {
    if (this.has(key)) {
      let bucket = this.hash(key);
      const keyIndex = this.buckets[bucket].findIndex(key);
      this.buckets[bucket].removeAt(keyIndex);
      return true;
    } else {
      return false;
    }
  }

  length() {
    let count = 0;
    this.buckets.forEach((bucket) => {
      count += bucket.size();
    });
    return count;
  }

  clear() {
    this.buckets = new Array(this.capacity);
  }

  /* Below method required a new method (keys()) in LinkedList 
  class - added comments there as well */

  keys() {
    let array = [];
    this.buckets.forEach((bucket) => {
      /* Below if statement is needed to check if there is no LinkedList as well as no
      empty LinkedList. This arises if the only key under a LinkedList is removed*/
      if (bucket !== undefined && bucket.head !== null) {
        array.push(...bucket.keys());
      }
    });
    return array;
  }

  /* Below method is esstentially the same as above keys, but for values.
It also required a new method (values()) in LinkedList class - added comments 
there as well */
  values() {
    let array = [];
    this.buckets.forEach((bucket) => {
      if (bucket !== undefined && bucket.head !== null) {
        array.push(...bucket.values());
      }
    });
    return array;
  }

  entries() {
    let array = [];
    this.buckets.forEach((bucket) => {
      if (bucket !== undefined && bucket.head !== null) {
        array.push(...bucket.entries());
      }
    });
    const mappedArray = array.map((item) => {
      return [item.key, item.value];
    });
    return mappedArray;
  }

  grow() {
    const currentEntries = this.entries();
    // console.log('Current Entries Below:');
    // console.log(currentEntries);
    this.capacity = this.capacity * 2;
    // console.log(`Capacity: ${this.capacity}`);
    this.clear();
    // console.log(this.buckets);
    currentEntries.forEach((array) => {
      this.set(array[0], array[1]);
    });
    // console.log(this.buckets);
  }
}

// const hashMap = new HashMap();
// hashMap.set('apple', 'red');
// hashMap.set('banana', 'yellow');
// hashMap.set('carrot', 'orange');
// hashMap.set('dog', 'brown');
// hashMap.set('elephant', 'gray');
// hashMap.set('frog', 'green');
// hashMap.set('grape', 'purple');
// hashMap.set('hat', 'black');
// hashMap.set('ice cream', 'white');
// hashMap.set('jacket', 'blue');
// hashMap.set('kite', 'pink');
// // hashMap.set('lion', 'golden');
// console.log(hashMap);
// console.log(hashMap.buckets[12].head.nextNode);
// console.log(hashMap.get('banana'));
// console.log(hashMap.get('dog'));
// console.log(hashMap.get('lion'));
// console.log(hashMap.get('gopher'));
// console.log(hashMap.get('frog'));
// console.log(hashMap.has('banana'));
// console.log(hashMap.has('dog'));
// console.log(hashMap.has('lion'));
// console.log(hashMap.has('gopher'));
// console.log(hashMap.has('frog'));
// // console.log(hashMap.remove('lion'));
// console.log(hashMap.buckets[12]);
// console.log(hashMap.buckets[12].head.nextNode);
// // console.log(hashMap.has('lion'));
// console.log(hashMap.buckets.length);
// // hashMap.clear();
// // console.log(hashMap.buckets);
// // console.log(hashMap.buckets.length);
// console.log(hashMap.buckets);
// console.log(hashMap.keys());
// console.log(hashMap.length());
// console.log(hashMap.values());
// console.log(hashMap.entries());

// // console.log(hashMap.hash('hat'));
// // console.log(hashMap.buckets[11].head.nextNode);
// hashMap.set('fuck', 'you');
// hashMap.set('fuck2', 'you2');
// console.log(hashMap.length());
// hashMap.set('fuck3', 'you3');
// console.log(hashMap.length());
// console.log(hashMap.entries());
// hashMap.set('apple1', 'red');
// hashMap.set('banana1', 'yellow');
// hashMap.set('carrot1', 'orange');
// hashMap.set('dog1', 'brown');
// hashMap.set('elephant1', 'gray');
// hashMap.set('frog1', 'green');
// hashMap.set('grape1', 'purple');
// hashMap.set('hat1', 'black');
// hashMap.set('ice cream1', 'white');
// hashMap.set('jacket1', 'blue');
// hashMap.set('kite1', 'pink');
// console.log(hashMap.length());
// console.log(hashMap.keys());
// console.log(hashMap.values());
// console.log(hashMap.entries());

// hashMap.set('fuck2', 'you');
