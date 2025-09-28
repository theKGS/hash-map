class HashMap {
    constructor() {
        this.loadFactor = 0.75;
        this.capacity = 8;
        this.total = 0;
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
            this.#insert(key, value, hashKey);
        }

        if (this.total > this.capacity * this.loadFactor) {
            this.capacity *= 2;
            let entries = this.entries();
            this.#bulkInsert(entries);
        }
    }

    #insert(key, value, hashKey) {
        this.buckets[hashKey].push([key, value]);
        this.total += 1;
    }

    #bulkInsert(inputs) {
        this.buckets = Array.apply(null, Array(this.capacity)).map(() => []);

        for (let i = 0; i < inputs.length; i++) {
            let nkey = inputs[i][0];
            let nval = inputs[i][1];
            let hashKey = this.hash(nkey);
            this.buckets[hashKey].push([nkey, nval]);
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
        this.total = 0;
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

module.exports = HashMap;