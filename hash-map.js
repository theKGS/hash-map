class HashMap {
    constructor() {
        this.load_factor = 0.5;
        this.capacity = 4;
        this.buckets = Array.apply(null, Array(this.capacity)).map(() => []);
    }

    hash(key) {
        let hashCode = 0;
        const primeNumber = 31;
        for (let i = 0; i < key.length; i++) {
            hashCode = primeNumber * hashCode + key.charCodeAt(i);
            hashCode = hashCode % this.capacity;
        }

        return hashCode;
    }

    has(key) {
        let hashKey = this.hash(key);
        for (let i = 0; i < this.buckets[hashKey].length; i++) {
            if (this.buckets[hashKey][i][0] === key) {
                return true;
            }
        }

        return false;
    }

    set(key, value) {
        let hashKey = this.hash(key);

        if (this.has(key)) {
            for (let i = 0; i < this.buckets[hashKey].length; i++) {
                if (this.buckets[hashKey][i][0] === key) {
                    this.buckets[hashKey][i][1] = value;
                }
            }
        } else {
            this.buckets[hashKey].push([key, value]);
        }
    }

    get(key) {
        let hashKey = this.hash(key);
        for (let i = 0; i < this.buckets[hashKey].length; i++) {
            if (this.buckets[hashKey][i][0] === key) {
                return this.buckets[hashKey][i][1];
            }
        }

        return null;
    }

    entries() {
        let output = [];
        return output.concat(...this.buckets);
    }

    keys() {
        let ents = this.entries();
        return ents.map((x) => x[0]);
    }

    values() {
        let ents = this.entries();
        return ents.map((x) => x[1]);
    }

    clear() {
        this.buckets = Array.apply(null, Array(this.capacity)).map(() => []);
    }

    length() {
        let len = 0;
        for (let i = 0; i < this.buckets.length; i++) {
            len += this.buckets[i].length;
        }
        return len;
    }

    remove(key) {
        let hashKey = this.hash(key);
        let newBucket = [];
        for (let i = 0; i < this.buckets[hashKey].length; i++) {
            let entry = this.buckets[hashKey][i];
            if (this.buckets[hashKey][i][0] === key) {
            } else {
                newBucket.push(entry);
            }
        }

        this.buckets[hashKey] = newBucket;
    }
}

let p = new HashMap();
console.log(p.hash('heh'));
console.log(p.hash('bob'));
console.log(p.hash('g'));

p.buckets = [[], [['bob', 69]], [], [['heh', 666], ['g', 9000]]];

console.log(p.entries());

console.log(p.buckets[1]);
console.log("-------")
console.log(p.keys());
console.log(p.length());