// utils/timer.js

export async function measureExecution(fn, input) {
  const start = process.hrtime.bigint();
  await fn(input);
  const end = process.hrtime.bigint();

  // Convert nanoseconds → seconds
  const duration = Number(end - start) / 1e9;
  return duration;
}
