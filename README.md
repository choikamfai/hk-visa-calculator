# 香港人才续签合规测算器

基于 React + Vite + TailwindCSS 的单页应用 MVP，用于测算高才/优才/IANG 续签合规风险指数。

## 快速开始

```bash
npm install
cp .env.example .env   # 填入 GA 衡量 ID（可选）
npm run dev
```

浏览器访问 `http://localhost:5173`

## 环境变量

| 变量 | 说明 |
|------|------|
| `VITE_GA_MEASUREMENT_ID` | Google Analytics 4 衡量 ID（格式 `G-XXXXXXXXXX`） |

## 支付（Stripe Payment Link）

1. Paywall 按钮在新标签页打开 Payment Link（配置见 `src/constants/payment.ts`）
2. 在 [Stripe Dashboard → Payment Links](https://dashboard.stripe.com/payment-links) 编辑链接
3. **After payment（支付成功后）** 设置为：
   - 本地：`http://localhost:5173/success`
   - 生产：`https://你的域名/success`

用户付完款后自动跳转到 `/success` 解锁页，可一键打印/导出 PDF。

## 路由

| 路径 | 说明 |
|------|------|
| `/` | 续签测算器主页 |
| `/success` | 支付成功解锁页（含 LOQ 模板、自雇指南、跨境解释信） |

## Google Analytics 4

已自动追踪：`app_open`、`assessment_submit`、`assessment_result_view`、`paywall_click`、`begin_checkout`

## 脚本

```bash
npm run dev      # 本地开发
npm run build    # 生产构建
npm run preview  # 预览构建产物
npm test         # 运行算法 + 集成测试
```

## 项目结构

```
src/
├── components/
│   ├── Paywall.tsx          # Stripe Payment Link 解锁
│   ├── ResultCard.tsx       # 红黄绿结果展示
│   └── AssessmentForm.tsx   # 表单输入
├── lib/
│   ├── analytics.ts         # GA4 封装
│   └── calculateRenewal.ts  # 核心测算逻辑
└── types/assessment.ts
```

## 核心算法

| 状态 | 触发条件 |
|------|----------|
| 🔴 红灯 | 月薪 < 20,000 HKD，或待业，或 MPF < 3 个月 |
| 🟢 绿灯 | 月薪 ≥ 30,000 HKD 且 MPF ≥ 6 个月 |
| 🟡 黄灯 | 月薪 20,000–30,000 HKD，或 MPF 3–5 个月 |
