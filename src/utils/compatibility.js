// 兼容性规则引擎（纯函数，独立于 UI，便于后续接入后端）
// 输入：已选配件对象 selected（key 为分类，value 为配件对象或 null）
// 输出：不兼容项列表 [{ id, level, title, detail, rule, suggestion, involved, alternatives }]
//   level: 'error'（硬性不兼容）/ 'warning'（建议性提醒）
//   rule：这条校验对应的规则名称（如"CPU 接口与主板插槽"）
//   suggestion：给用户的替代/解决建议（人话）
//   alternatives：自动推荐的替代件（同品类兼容件），数组，可能为空
//   involved: 涉及的分类 key 数组，用于在 UI 上标红对应步骤

import parts from '@/data/parts'

// —— 基础常量 ——
// 除 CPU/GPU 之外的主板、内存、硬盘、散热、机箱风扇等基础负载估算（W）
const BASE_POWER = 75
// 电源推荐余量系数：峰值功耗 × 1.35（留 35% 余量，兼顾未来升级与瞬时峰值）
const PSU_HEADROOM = 1.35

// 估算整机峰值功耗：CPU 满载(TDP) + GPU 满载(powerDraw) + 基础负载
export function estimatePower(selected) {
  const cpuTdp = selected.cpu?.tdp || 0
  const gpuDraw = selected.gpu?.powerDraw || 0
  return cpuTdp + gpuDraw + BASE_POWER
}

// 推荐电源瓦数（已含余量），返回向上取整到常见档位的推荐值
export function recommendPsuWattage(selected) {
  const peak = estimatePower(selected)
  const raw = Math.ceil(peak * PSU_HEADROOM)
  // 向上取整到 50 的倍数（电源常见档位：550/650/750/850…）
  return Math.ceil(raw / 50) * 50
}

// 电源推荐结论（含瓦数、档位、原因）
export function powerRecommendation(selected) {
  const peak = estimatePower(selected)
  const reco = recommendPsuWattage(selected)
  const eff = reco >= 850 ? '金牌/白金牌' : reco >= 650 ? '金牌' : reco >= 550 ? '铜牌/金牌' : '铜牌'
  return {
    peak, // 峰值功耗
    recommended: reco, // 推荐瓦数
    efficiency: eff, // 建议认证等级
    text: `整机峰值约 ${peak}W，建议配 ${reco}W ${eff} 电源（留 ${PSU_HEADROOM * 100 - 100}% 余量）`,
  }
}

// —— 规则表（数据驱动）——
// 每条规则：id / severity / targets（涉及的分类）/ applies（是否启用）/ check / describe
// check(selected) 返回 truthy 表示"命中该冲突"，describe(selected) 生成详情
// 新增规则只需在此追加，无需改动主流程 checkCompatibility。
const RULES = [
  {
    id: 'socket-match',
    severity: 'error',
    rule: 'CPU 接口与主板插槽',
    applies: (s) => s.cpu && s.motherboard,
    check: (s) => s.cpu.socket !== s.motherboard.socket,
    detail: (s) =>
      `${s.cpu.name} 为 ${s.cpu.socket} 接口，所选主板 ${s.motherboard.name} 是 ${s.motherboard.socket} 插槽，两者无法安装。`,
    suggestion: (s) => `更换主板为 ${s.cpu.socket} 插槽，或更换 CPU 为 ${s.motherboard.socket} 接口。`,
    alternativeCategory: 'motherboard', // 推荐替代件时，优先替换哪个分类（主板跟着 CPU 走）
  },
  {
    id: 'memory-type',
    severity: 'error',
    rule: '内存类型与主板',
    applies: (s) => s.motherboard && s.ram,
    check: (s) => s.motherboard.memoryType !== s.ram.memoryType,
    detail: (s) =>
      `${s.motherboard.name} 仅支持 ${s.motherboard.memoryType}，无法使用 ${s.ram.memoryType} 内存。`,
    suggestion: (s) => `更换为 ${s.motherboard.memoryType} 内存，或更换支持 ${s.ram.memoryType} 的主板。`,
    alternativeCategory: 'ram', // 换内存成本更低，优先推荐同主板可用的内存
  },
  {
    id: 'gpu-length',
    severity: 'error',
    rule: '显卡长度与机箱限长',
    applies: (s) => s.gpu && s.case,
    check: (s) => s.gpu.length > s.case.maxGpuLength,
    detail: (s) =>
      `${s.gpu.name} 长 ${s.gpu.length}mm，超出 ${s.case.name} 的 ${s.case.maxGpuLength}mm 限长，装不进去。`,
    suggestion: (s) => `更换长度 ≤ ${s.case.maxGpuLength}mm 的显卡，或更换支持 ${s.gpu.length}mm 以上显卡的机箱。`,
    alternativeCategory: 'gpu',
  },
  {
    id: 'cooler-height',
    severity: 'error',
    rule: '散热器高度与机箱限高',
    applies: (s) => s.cooler && s.case && (s.cooler.coolerHeight || 0) > 60, // 仅风冷（AIO 冷头高度 <60mm 不参与）
    check: (s) => s.cooler.coolerHeight > s.case.maxCoolerHeight,
    detail: (s) =>
      `${s.cooler.name} 高 ${s.cooler.coolerHeight}mm，超出 ${s.case.name} 的 ${s.case.maxCoolerHeight}mm 限高。`,
    suggestion: (s) => `更换高度 ≤ ${s.case.maxCoolerHeight}mm 的散热器，或更换限高更大的机箱。`,
    alternativeCategory: 'cooler',
  },
  {
    id: 'psu-wattage',
    severity: 'error',
    rule: '电源功率与整机功耗',
    applies: (s) => s.psu && (s.cpu || s.gpu),
    check: (s) => s.psu.wattage < estimatePower(s),
    detail: (s) =>
      `整机峰值功耗约 ${estimatePower(s)}W，超出 ${s.psu.name}（${s.psu.wattage}W）的供电能力，可能点不亮或断电。`,
    suggestion: (s) => `更换为 ≥ ${recommendPsuWattage(s)}W 的电源（建议 ${powerRecommendation(s).efficiency}）。`,
    alternativeCategory: 'psu',
  },
  {
    id: 'cooler-capacity',
    severity: 'warning',
    rule: '散热解热能力与 CPU 功耗',
    applies: (s) => s.cpu && s.cooler && s.cooler.coolingCapacity,
    check: (s) => s.cpu.tdp > s.cooler.coolingCapacity,
    detail: (s) =>
      `${s.cpu.name} 满载 ${s.cpu.tdp}W，超出 ${s.cooler.name} 的 ${s.cooler.coolingCapacity}W 解热能力，高负载可能降频。`,
    suggestion: (s) => `更换解热 ≥ ${Math.ceil(s.cpu.tdp * 1.2)}W 的散热器，或升级更高规格散热。`,
    alternativeCategory: 'cooler',
  },
  {
    id: 'psu-headroom',
    severity: 'warning',
    rule: '电源余量',
    applies: (s) => s.psu && (s.cpu || s.gpu),
    check: (s) => {
      const peak = estimatePower(s)
      return s.psu.wattage >= peak && s.psu.wattage < peak * 1.2
    },
    detail: (s) =>
      `整机峰值约 ${estimatePower(s)}W，${s.psu.wattage}W 电源够用但余量不足 20%，日后升级显卡可能吃紧。`,
    suggestion: (s) => `建议留 ${recommendPsuWattage(s)}W 左右电源，为未来升级留空间。`,
    alternativeCategory: 'psu',
  },
]

// —— 替代件推荐 ——
// 根据命中的冲突，为 alternativeCategory 找同品类、且能装上当前配置的替代件
// 返回最多 3 个，按评分/价格排序
function findAlternatives(selected, category) {
  const s = selected
  const result = []
  for (const p of parts) {
    if (p.category !== category) continue
    if (p.id === s[category]?.id) continue // 跳过当前已选的那个
    // 用前置兼容判断：替换件必须能装上"其余已选配件"
    if (!isPartCompatible(s, p)) continue
    result.push(p)
  }
  // 按评分降序，评分相近时价格升序
  result.sort((a, b) => (b.rating || 0) - (a.rating || 0) || (a.price || 0) - (b.price || 0))
  return result.slice(0, 3)
}

// 主检查函数：遍历规则表，输出带原因+建议+替代件的结果
export function checkCompatibility(selected) {
  const issues = []
  for (const rule of RULES) {
    if (!rule.applies(selected)) continue
    if (!rule.check(selected)) continue
    const alternatives = rule.alternativeCategory
      ? findAlternatives(selected, rule.alternativeCategory)
      : []
    issues.push({
      id: rule.id,
      level: rule.severity,
      title: rule.rule,
      rule: rule.rule,
      detail: rule.detail(selected),
      suggestion: rule.suggestion(selected),
      involved: rule.alternativeCategory
        ? rule.targets || [rule.alternativeCategory]
        : rule.targets || [],
      alternatives,
    })
  }
  return issues
}

// 判断某分类是否被某个不兼容项"涉及"（用于标红）
export function isCategoryInvolved(issues, category) {
  return issues.some((it) => it.involved.includes(category))
}

// —— 装机小白模式：前置兼容过滤 ——
// 根据当前已选配件，判断某个候选配件是否与之兼容。
// 返回 true 表示该配件与已选配件"不冲突"（可以被选择）。
// 与后置 checkCompatibility 互补：这里做"提前把关"，让小白只能选到能装上的配件。
export function isPartCompatible(selected, part) {
  const s = selected

  // 按候选配件的分类，检查它与已选配件之间的硬性约束
  switch (part.category) {
    // 主板：必须匹配 CPU 插槽
    case 'motherboard':
      if (s.cpu && s.cpu.socket !== part.socket) return false
      return true

    // 内存：必须匹配主板内存类型
    case 'ram':
      if (s.motherboard && s.motherboard.memoryType !== part.memoryType) return false
      return true

    // 显卡：不能超过机箱限长
    case 'gpu':
      if (s.case && part.length > s.case.maxGpuLength) return false
      return true

    // 电源：瓦数要带得动当前 CPU+显卡
    case 'psu': {
      const cpuTdp = s.cpu?.tdp || 0
      const gpuDraw = s.gpu?.powerDraw || 0
      const need = cpuTdp + gpuDraw + BASE_POWER
      if (part.wattage < need) return false
      return true
    }

    // 散热器：风冷不能超过机箱限高；解热能力要压得住 CPU
    case 'cooler': {
      const isAIO = (part.coolerHeight || 0) <= 60
      if (s.case && !isAIO && part.coolerHeight > s.case.maxCoolerHeight) return false
      if (s.cpu && part.coolingCapacity && s.cpu.tdp > part.coolingCapacity) return false
      return true
    }

    // 机箱：要装得下已选显卡和风冷散热器
    case 'case': {
      if (s.gpu && s.gpu.length > part.maxGpuLength) return false
      if (s.cooler) {
        const isAIO = (s.cooler.coolerHeight || 0) <= 60
        if (!isAIO && s.cooler.coolerHeight > part.maxCoolerHeight) return false
      }
      return true
    }

    // CPU / 存储：无硬性前置约束（存储任意都兼容）
    default:
      return true
  }
}

// 过滤出与已选配件兼容的候选列表（小白模式用）。
// 返回 { compatible, incompatible }，incompatible 附带通俗的"为什么不能选"说明。
export function filterCompatibleParts(selected, category, allParts) {
  const compatible = []
  const incompatible = []
  for (const p of allParts) {
    if (p.category !== category) continue
    if (isPartCompatible(selected, p)) {
      compatible.push(p)
    } else {
      incompatible.push({ part: p, reason: incompatReason(selected, p) })
    }
  }
  return { compatible, incompatible }
}

// 生成通俗易懂的"不能选"原因（小白模式置灰提示）
function incompatReason(selected, part) {
  const s = selected
  switch (part.category) {
    case 'motherboard':
      return `与 ${s.cpu.name} 的插槽不符（需 ${s.cpu.socket}）`
    case 'ram':
      return `与 ${s.motherboard.name} 的内存类型不符（需 ${s.motherboard.memoryType}）`
    case 'gpu':
      return `长 ${part.length}mm，超出 ${s.case.name} 的 ${s.case.maxGpuLength}mm 限长`
    case 'psu': {
      const need = (s.cpu?.tdp || 0) + (s.gpu?.powerDraw || 0) + BASE_POWER
      return `${part.wattage}W 带不动整机（约需 ${need}W 以上）`
    }
    case 'cooler': {
      const isAIO = (part.coolerHeight || 0) <= 60
      if (s.case && !isAIO && part.coolerHeight > s.case.maxCoolerHeight)
        return `高 ${part.coolerHeight}mm，超出机箱 ${s.case.maxCoolerHeight}mm 限高`
      if (s.cpu && part.coolingCapacity && s.cpu.tdp > part.coolingCapacity)
        return `解热 ${part.coolingCapacity}W，压不住 ${s.cpu.name}（${s.cpu.tdp}W）`
      return '与当前配置不兼容'
    }
    case 'case': {
      if (s.gpu && s.gpu.length > part.maxGpuLength)
        return `装不下 ${s.gpu.name}（长 ${s.gpu.length}mm）`
      return '与当前配置不兼容'
    }
    default:
      return '与当前配置不兼容'
  }
}
