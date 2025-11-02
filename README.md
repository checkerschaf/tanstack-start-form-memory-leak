# Reproducer for Memory Leak in Tanstack Start with TanStack Form

## Setup the project
1. Run `npm install`
2. Run `npm run build`
3. Run `npm run start`

## How to get the heap snapshots

Open [http://localhost:3000/form](http://localhost:3000/form) to load the page once and get the base memory usage.

Then open [http://localhost:3000/heap-snapshot](http://localhost:3000/heap-snapshot) to get the heap snapshot.

Run the script to load the page 10000 times:
```bash
oha http://localhost:3000/form -n 10000 -c 100
```

Then open [http://localhost:3000/heap-snapshot](http://localhost:3000/heap-snapshot) to get the heap snapshot.

## How to analyze the heap snapshots

Open the heap snapshot in Chrome DevTools and click on the "Memory" tab.

Load both snapshots and compare the differences.

Sort by "Size Delta" to see the biggest differences first. Clicking on the row will show that there is still a reference to many objects that are not being garbage collected.

This is not happening on other routes like /posts.

![Heap Snapshot](./heap-snapshot.png)