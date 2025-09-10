import { Node } from "./Node";

export class Queue<T> {
    private head: Node<T> | null;
    private tail: Node<T> | null;
    private size: number;

    constructor() {
        this.head = null;
        this.tail = null;
        this.size = 0;
    }

    public isEmpty(): boolean {
        return this.size === 0;
    }

    public enqueue(value: T): void {
        const newNode = new Node<T>(value);
        if (this.isEmpty()) {
        this.head = newNode;
        this.tail = newNode;
        } else {
        this.tail!.setNext(newNode);
        this.tail = newNode;
        }
        this.size++;
    }

    public dequeue(): T | null {
        if (this.isEmpty()) return null;
        const value = this.head!.getValue();
        this.head = this.head!.getNext();
        if (!this.head) {
            this.tail = null;
        }
        this.size--;
        return value;
    }

    public peek(): T | null {
        return this.head ? this.head.getValue() : null;
    }

    public getSize(): number {
        return this.size;
    }

    public print(): void {
        let current = this.head;
        let elements: T[] = [];
        while (current) {
            elements.push(current.getValue());
            current = current.getNext();
        }
        console.log("Queue:", elements.join(" <- "));
    }
}