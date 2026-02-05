const aEl = document.getElementById('a')
const bEl = document.getElementById('b')
const opEl = document.getElementById('op')
const computeBtn = document.getElementById('compute')
const clearBtn = document.getElementById('clear')
const resultValueEl = document.getElementById('result-value')
const resultErrorEl = document.getElementById('result-error')
const historyListEl = document.getElementById('history-list')

function toNumber(v) {
  if (typeof v !== 'string') return Number.NaN
  const t = v.trim().replace(/,/g, '')
  if (t.length === 0) return Number.NaN
  const n = Number(t)
  return Number.isFinite(n) ? n : Number.NaN
}

function compute(op, a, b) {
  switch (op) {
    case 'add': return a + b
    case 'sub': return a - b
    case 'mul': return a * b
    case 'div': return b === 0 ? undefined : a / b
    default: return undefined
  }
}

function fmt(n) {
  if (typeof n !== 'number' || !Number.isFinite(n)) return ''
  const fixed = Math.abs(n) < 1e-6 ? 0 : n
  return new Intl.NumberFormat(undefined, { maximumFractionDigits: 10 }).format(fixed)
}

function showResult(text) {
  resultValueEl.textContent = text
}

function showError(text) {
  resultErrorEl.textContent = text
}

function addHistory(a, op, b, res) {
  const li = document.createElement('li')
  const symbol = { add: '+', sub: '−', mul: '×', div: '÷' }[op] || '?'
  li.textContent = `${fmt(a)} ${symbol} ${fmt(b)} = ${fmt(res)}`
  historyListEl.prepend(li)
}

function handleCompute() {
  showError('')
  const a = toNumber(aEl.value)
  const b = toNumber(bEl.value)
  if (!Number.isFinite(a) || !Number.isFinite(b)) {
    showResult('')
    showError('Enter valid numbers')
    return
    }
  const op = opEl.value
  const res = compute(op, a, b)
  if (res === undefined) {
    showResult('')
    showError('Cannot divide by zero')
    return
  }
  const text = fmt(res)
  showResult(text)
  addHistory(a, op, b, res)
}

function handleClear() {
  aEl.value = ''
  bEl.value = ''
  showResult('')
  showError('')
  aEl.focus()
}

computeBtn.addEventListener('click', handleCompute)
clearBtn.addEventListener('click', handleClear)

document.getElementById('calc-form').addEventListener('keydown', e => {
  if (e.key === 'Enter') {
    e.preventDefault()
    handleCompute()
  }
})

function runQuickTests() {
  const cases = [
    ['add', 2, 3, 5],
    ['sub', 10, 4, 6],
    ['mul', 7, 6, 42],
    ['div', 8, 2, 4]
  ]
  let ok = 0
  for (const [op, a, b, expect] of cases) {
    const got = compute(op, a, b)
    if (got === expect) ok++
  }
  const banner = document.createElement('div')
  banner.className = 'tests-banner'
  banner.textContent = ok === cases.length ? 'Quick tests passed' : 'Quick tests failed'
  banner.setAttribute('aria-live', 'polite')
  document.body.appendChild(banner)
}

runQuickTests()
