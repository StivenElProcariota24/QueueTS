import { Queue } from "./Queue";

const queue = new Queue<number>();

console.log("¿Está vacía?:", queue.isEmpty());

queue.enqueue(10);
queue.enqueue(20);
queue.enqueue(30);

queue.print();

console.log("Frente de la cola:", queue.peek());
console.log("Desencolando:", queue.dequeue());
console.log("Desencolando:", queue.dequeue());

queue.print();

console.log("Tamaño:", queue.getSize());
console.log("¿Está vacía?:", queue.isEmpty());