# 阶段 17-任务6.6-价格计算与优惠券功能

**对应子任务**：任务6.6 价格计算与优惠券功能
**阶段类型**：代码·扩展

## 本阶段状态

汇总区支持输入优惠码，折扣与应付总额实时联动。

## 相对上一阶段的变化

- cart.ts 增加优惠券 state/getter/action（discountAmount、finalTotal、applyCoupon）
- Cart.vue 优惠券输入区 + 折扣行 + 应付总额改用 finalTotal

## 运行

```bash
cd 17-任务6.6-价格计算与优惠券功能
npm run dev
```

> 完整演进说明见项目根目录《模块5-6项目代码递进式拆解.md》。
