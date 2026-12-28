// IDs in topic attempts are local to that topic. Mixed attempts store pairs.
function quizPool(mode, attempts = {}, history = []) {
  const all = Object.entries(window.quiz).flatMap(([topic, rows]) =>
    rows.map((_, id) => [Number(topic), id])
  )
  if (mode === 'mix') return all
  if (mode !== 'errors') throw new RangeError('Neznámý režim kvízu')

  const latest = new Map()
  function record(run, topic) {
    if (!Array.isArray(run.order) || !Array.isArray(run.picks) ||
        run.order.length !== run.picks.length || !Number.isFinite(run.when)) return

    run.order.forEach((item, index) => {
      const pair = topic === undefined ? item : [topic, item]
      if (!Array.isArray(pair)) return
      const key = pair.join(':')
      const pick = run.picks[index]
      if (![1, 2, 3, 4].includes(pick)) return
      const previous = latest.get(key)
      if (!previous || run.when >= previous.when) {
        latest.set(key, { when: run.when, wrong: pick !== 1 })
      }
    })
  }
  for (const [topic, runs] of Object.entries(attempts)) {
    for (const run of runs) record(run, topic)
  }
  for (const run of history) record(run)
  return all.filter(pair => latest.get(pair.join(':'))?.wrong)
}

function samplePool(pool, count) {
  if (!Number.isInteger(count) || count < 0 || count > pool.length) {
    throw new RangeError('Počet otázek je mimo rozsah')
  }
  const shuffled = pool.slice()
  for (let i = 0; i < count; i++) {
    const j = i + Math.floor(Math.random() * (shuffled.length - i))
    ;[shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]]
  }
  return shuffled.slice(0, count)
}
