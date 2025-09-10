export class Node<T> {
    private value: T;
    private next: Node<T> | null;

    constructor(value: T) {
        this.value = value;
        this.next = null;
    }

    public getValue(): T {
        return this.value;
    }

    public setValue(value: T): void {
        this.value = value;
    }

    public getNext(): Node<T> | null {
        return this.next;
    }

    public setNext(next: Node<T> | null): void {
        this.next = next;
    }
}