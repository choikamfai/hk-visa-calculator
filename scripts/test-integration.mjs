const WEB = process.env.WEB_URL ?? 'http://localhost:5173'
const CHECKOUT_URL = 'https://buy.stripe.com/test_28E5kvaxF8CO0Ldd7g8IU00'

let passed = 0
let failed = 0

async function test(name, fn) {
  try {
    await fn()
    console.log(`  ✓ ${name}`)
    passed++
  } catch (err) {
    console.log(`  ✗ ${name}`)
    console.log(`    ${err instanceof Error ? err.message : err}`)
    failed++
  }
}

function assert(cond, msg) {
  if (!cond) throw new Error(msg)
}

console.log('\n=== 3. 前端页面 ===')
await test('首页可访问', async () => {
  const r = await fetch(WEB)
  const html = await r.text()
  assert(r.ok, `status ${r.status}`)
  assert(html.includes('香港人才续签'), 'missing title content')
})

await test('/success 路由可访问', async () => {
  const r = await fetch(`${WEB}/success`)
  const html = await r.text()
  assert(r.ok, `status ${r.status}`)
  assert(html.includes('root'), 'missing react root')
})

console.log('\n=== 4. 构建产物 ===')
await test('包含 Stripe Payment Link', async () => {
  const { readFileSync, readdirSync } = await import('node:fs')
  const { join } = await import('node:path')
  const assetsDir = join(process.cwd(), 'dist', 'assets')
  const jsFile = readdirSync(assetsDir).find((f) => f.endsWith('.js'))
  assert(jsFile, 'no built js file')
  const content = readFileSync(join(assetsDir, jsFile), 'utf8')
  assert(content.includes(CHECKOUT_URL), 'checkout url not in bundle')
})

await test('包含成功页干货内容', async () => {
  const { readFileSync, readdirSync } = await import('node:fs')
  const { join } = await import('node:path')
  const assetsDir = join(process.cwd(), 'dist', 'assets')
  const jsFile = readdirSync(assetsDir).find((f) => f.endsWith('.js'))
  assert(jsFile, 'no built js file')
  const content = readFileSync(join(assetsDir, jsFile), 'utf8')
  assert(content.includes('LOQ-01'), 'missing LOQ content')
  assert(content.includes('支付成功'), 'missing success page text')
})

console.log(`\n集成测试: ${passed} 通过, ${failed} 失败`)
console.log(`\n首页: ${WEB}`)
console.log(`成功页: ${WEB}/success`)
console.log(`支付链接: ${CHECKOUT_URL}`)
console.log('\nStripe Payment Link 成功回调 URL 请设置为:')
console.log(`  本地: ${WEB}/success`)
console.log(`  生产: https://你的域名/success\n`)

process.exit(failed > 0 ? 1 : 0)
