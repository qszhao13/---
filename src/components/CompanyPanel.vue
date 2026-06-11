<script setup lang="ts">
import type { Company } from '../types/game'

const props = defineProps<{
  company: Company
}>()

const industryLabels: Record<string, string> = {
  tech: '科技/互联网',
  biotech: '生物科技',
  finance: '金融',
  realestate: '房地产',
  manufacturing: '制造业',
  media: '传媒',
  military: '军工',
  energy: '能源',
  pharma: '制药',
}

const stageLabels: Record<string, string> = {
  startup: '初创期',
  growing: '成长期',
  mature: '成熟期',
  listed: '上市公司',
  conglomerate: '企业集团',
}

const stageColors: Record<string, string> = {
  startup: 'text-orange-400',
  growing: 'text-blue-400',
  mature: 'text-green-400',
  listed: 'text-amber-300',
  conglomerate: 'text-purple-400',
}

function formatValuation(val: number): string {
  if (val >= 10000) return `${(val / 10000).toFixed(1)}万亿`
  if (val >= 1) return `${val.toFixed(1)}亿`
  return `${(val * 10000).toFixed(0)}万`
}

function formatEmployees(n: number): string {
  if (n >= 10000) return `${(n / 10000).toFixed(1)}万`
  if (n >= 1000) return `${(n / 1000).toFixed(1)}千`
  return `${n}`
}
</script>

<template>
  <div class="bg-[#1e293b] rounded-lg p-4 border border-[#334155]">
    <div class="flex items-center gap-2 mb-3">
      <span class="text-base">🏢</span>
      <span class="text-sm font-bold text-[#e2e8f0]">{{ company.name }}</span>
      <span
        class="text-xs px-1.5 py-0.5 rounded"
        :class="stageColors[company.stage]"
      >{{ stageLabels[company.stage] || company.stage }}</span>
    </div>
    <div class="grid grid-cols-2 gap-x-4 gap-y-1.5 text-xs">
      <div class="flex justify-between">
        <span class="text-[#64748b]">行业</span>
        <span class="text-[#94a3b8]">{{ industryLabels[company.industry] || company.industry }}</span>
      </div>
      <div class="flex justify-between">
        <span class="text-[#64748b]">估值</span>
        <span class="text-amber-300 font-bold">¥{{ formatValuation(company.valuation) }}</span>
      </div>
      <div class="flex justify-between">
        <span class="text-[#64748b]">营收</span>
        <span class="text-[#94a3b8]">¥{{ formatValuation(company.revenue) }}/年</span>
      </div>
      <div class="flex justify-between">
        <span class="text-[#64748b]">员工</span>
        <span class="text-[#94a3b8]">{{ formatEmployees(company.employees) }}人</span>
      </div>
      <div class="flex justify-between">
        <span class="text-[#64748b]">声誉</span>
        <span class="text-[#94a3b8]">{{ company.reputation }}/100</span>
      </div>
      <div class="flex justify-between">
        <span class="text-[#64748b]">技术</span>
        <span class="text-[#94a3b8]">{{ company.techLevel }}/100</span>
      </div>
    </div>
  </div>
</template>
