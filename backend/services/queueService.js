/**
 * ── In-Memory Concurrency-Controlled Task Queue ─────────────────────────────
 * This queue manages execution requests to ensure the server's CPU is not overloaded
 * by running too many compilations concurrently, and to control requests sent to
 * third-party compiler APIs.
 * 
 * It runs entirely in-memory, requiring no external broker (like Redis or RabbitMQ).
 * ─────────────────────────────────────────────────────────────────────────────
 */
class TaskQueue {
    constructor(concurrency = 2) {
        this.concurrency = concurrency;
        this.running = 0;
        this.queue = [];
    }

    /**
     * Pushes a task function to the queue. Returns a Promise that resolves
     * when the task completes execution.
     * 
     * @param {Function} taskFn - An asynchronous function () => Promise<any>
     * @returns {Promise<any>}
     */
    push(taskFn) {
        return new Promise((resolve, reject) => {
            this.queue.push({ taskFn, resolve, reject });
            console.log(`[Queue] Job queued. Position: ${this.queue.length}. Currently running: ${this.running}/${this.concurrency}`);
            this.next();
        });
    }

    /**
     * Executes the next task in the queue if concurrency limit allows.
     */
    next() {
        // Stop if running tasks match or exceed concurrency limit, or queue is empty
        if (this.running >= this.concurrency || this.queue.length === 0) {
            return;
        }

        const { taskFn, resolve, reject } = this.queue.shift();
        this.running++;
        console.log(`[Queue] Starting job. Running: ${this.running}/${this.concurrency}. Queued remaining: ${this.queue.length}`);

        taskFn()
            .then((result) => {
                resolve(result);
            })
            .catch((error) => {
                reject(error);
            })
            .finally(() => {
                this.running--;
                console.log(`[Queue] Job finished. Running: ${this.running}/${this.concurrency}`);
                this.next(); // Try to run the next task
            });
    }

    getStats() {
        return {
            queued: this.queue.length,
            running: this.running,
            concurrencyLimit: this.concurrency
        };
    }
}

// Read concurrency limit from env, default to 2
const queueConcurrency = parseInt(process.env.QUEUE_CONCURRENCY || "2", 10);
const submissionQueue = new TaskQueue(queueConcurrency);

console.log(`[Queue] Task queue initialized with concurrency limit: ${queueConcurrency}`);

module.exports = submissionQueue;
