import { Node } from './node.js';

export class LinkedList {
  constructor(head = null) {
    this.head = head;
  }
  append(value) {
    if (this.head == null) {
      this.prepend(value);
    } else {
      let tempNode = this.head;
      while (tempNode.nextNode != null) {
        tempNode = tempNode.nextNode;
      }
      tempNode.nextNode = new Node(value, null);
    }
  }

  prepend(value) {
    this.head = new Node(value, this.head);
  }

  size() {
    if (this.head == null) {
      return 0;
    } else {
      let count = 1;
      let tempNode = this.head;
      while (tempNode.nextNode != null) {
        tempNode = tempNode.nextNode;
        count++;
      }
      return count;
    }
  }
  // Added below function specifically for HashMap Keys method.
  keys() {
    let array = [];
    if (this.head == null) {
      return;
    } else {
      let tempNode = this.head;
      while (tempNode.nextNode != null) {
        // needed to add .key below for Project HashMap
        array.push(tempNode.value.key);
        tempNode = tempNode.nextNode;
      }
      array.push(tempNode.value.key);
      return array;
    }
  }

  // Added below function specifically for HashMap Keys method.
  values() {
    let array = [];
    if (this.head == null) {
      return;
    } else {
      let tempNode = this.head;
      while (tempNode.nextNode != null) {
        // needed to add .value below for Project HashMap
        array.push(tempNode.value.value);
        tempNode = tempNode.nextNode;
      }
      array.push(tempNode.value.value);
      return array;
    }
  }

  // Added below function specifically for HashMap Keys method.
  entries() {
    let array = [];
    if (this.head == null) {
      return;
    } else {
      let tempNode = this.head;
      while (tempNode.nextNode != null) {
        array.push(tempNode.value);
        tempNode = tempNode.nextNode;
      }
      array.push(tempNode.value);
      return array;
    }
  }

  headFunc() {
    if (this.head == null) {
      return undefined;
    } else {
      return this.head.value;
    }
  }

  tail() {
    if (this.head == null) {
      return undefined;
    } else {
      let tempNode = this.head;
      while (tempNode.nextNode != null) {
        tempNode = tempNode.nextNode;
      }
      return tempNode;
    }
  }

  at(index) {
    if (this.head == null || index < 0) {
      return undefined;
    } else if (index == 0) {
      return this.headFunc();
    } else {
      let tempNode = this.head;
      for (let i = 1; i <= index; i++) {
        if (!tempNode.nextNode) {
          return undefined;
        }
        tempNode = tempNode.nextNode;
      }
      if (tempNode) {
        return tempNode.value;
      } else {
        return undefined;
      }
    }
  }

  pop() {
    if (this.head == null) {
      return undefined;
    } else {
      let tempNode = this.head;
      this.head = this.head.nextNode;
      return tempNode.value;
    }
  }

  contains(value) {
    let tempNode = this.head;
    while (tempNode.nextNode != null) {
      // needed to add .key below for Project HashMap
      if (tempNode.value.key == value) {
        return true;
      }
      tempNode = tempNode.nextNode;
    }
    if (tempNode.value.key == value) {
      return true;
    } else {
      return false;
    }
  }

  findIndex(value) {
    let count = 0;
    let tempNode = this.head;
    while (tempNode.nextNode != null) {
      // needed to add .key below for Project HashMap
      if (tempNode.value.key == value) {
        return count;
      }
      tempNode = tempNode.nextNode;
      count++;
    }
    if (tempNode.value.key == value) {
      return count;
    } else {
      return -1;
    }
  }

  toString() {
    let string = '';
    if (this.head == null) {
      return string;
    } else {
      let tempNode = this.head;
      while (tempNode.nextNode != null) {
        string += `( ${tempNode.value} ) -> `;
        tempNode = tempNode.nextNode;
      }
      string += `( ${tempNode.value} ) -> null`;
      return string;
    }
  }

  insertAt(index, ...values) {
    let tempNode = this.head;
    if (index < 0) {
      throw new RangeError('Value must be above 0.');
    } else if (index == 0) {
      values.reverse();
      for (let i = 0; i < values.length; i++) {
        this.prepend(values[i]);
      }
    } else {
      for (let i = 1; i < index; i++) {
        if (!tempNode.nextNode) {
          throw new RangeError(`Value must be below last index: ${i}`);
        }
        tempNode = tempNode.nextNode;
      }
      let tempNextNode = tempNode.nextNode;
      for (let i = 0; i < values.length; i++) {
        const newNode = new Node(values[i]);
        tempNode.nextNode = newNode;
        tempNode = tempNode.nextNode;
        if (i === values.length - 1) {
          newNode.nextNode = tempNextNode;
        }
      }
    }
  }

  removeAt(index) {
    let prevTempNode;
    if (index < 0) {
      throw new RangeError('Value must be above 0.');
    } else if (index == 0) {
      this.pop();
    } else {
      let tempNode = this.head;
      for (let i = 1; i <= index; i++) {
        if (!tempNode.nextNode) {
          throw new RangeError(`Value must be below last index: ${i}`);
        }
        prevTempNode = tempNode;
        tempNode = tempNode.nextNode;
      }

      prevTempNode.nextNode = tempNode.nextNode;
    }
  }
}

// const node = new Node();
// console.log(node);
// const linkedList = new LinkedList();
// console.log('Empty List Below:');
// console.log(linkedList);
// linkedList.prepend('test');
// console.log('Single item prepended Below:');
// console.log(linkedList);
// linkedList.prepend('newTest');
// console.log('Second item prepended Below:');
// console.log(linkedList);
// linkedList.prepend('newestTest');
// console.log('Third item prepended Below:');
// console.log(linkedList);
// linkedList.append('lastItem');
// console.log('Single item appended below:');
// console.log(linkedList.head.nextNode.nextNode);
// console.log(linkedList.size());
// console.log(linkedList.headFunc());
// console.log(linkedList.tail());
// console.log(linkedList);
// console.log(linkedList.pop());
// console.log(linkedList);
// console.log(linkedList.contains('test'));
// console.log(linkedList.contains('newTest'));
// console.log(linkedList.contains('newestTest'));
// console.log(linkedList.contains('lastItem'));
// console.log(linkedList.contains('testdood'));
// console.log(linkedList);
// console.log(linkedList.findIndex('test'));
// console.log(linkedList.findIndex('newTest'));
// console.log(linkedList.findIndex('newestTest'));
// console.log(linkedList.findIndex('lastItem'));
// console.log(linkedList.findIndex('head'));
// console.log(linkedList.toString());
// linkedList.insertAt(3, 10, 11, 12, 13);
// console.log(linkedList.toString());
// console.log(linkedList.removeAt(2));
// linkedList.removeAt(6);
// linkedList.removeAt(0);
// console.log(linkedList.toString());
// console.log(linkedList.findIndex('fuckYou'));
// console.log(linkedList.at(0));
// console.log(linkedList.at(1));
// console.log(linkedList.at(2));
// console.log(linkedList.at(3));
// console.log(linkedList.at(4));
// console.log(linkedList.at(5));
// console.log(linkedList.at(-1));
// console.log(linkedList.at(-100));
// console.log(linkedList.at(100));
