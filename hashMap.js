export class HashMap {
  constructor(loadFactor = 0.75, capacity = 16) {
    this.loadFactor = loadFactor;
    this.capacity = capacity;
  }
}

const hashMap = new HashMap();
console.log(hashMap);
