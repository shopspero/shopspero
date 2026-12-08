'use client';

import {
  Box,
  Center,
  Flex,
  Select,
  Spinner,
  Stat,
  StatLabel,
  StatNumber,
  Tooltip,
} from '@chakra-ui/react';
import { useEffect, useMemo, useState } from 'react';
import { getDropRecords } from '@/actions/admin';
import type { DropRecord } from '@/lib/dropRecords';
import { DROP_TOTAL_UNITS } from '@/lib/dropInventory';
import { DROP_TOTAL_COST } from '@/lib/dropCosts';
import MoneyOverTimeChart from './MoneyOverTimeChart';

const currency = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
});
const percent = new Intl.NumberFormat('en-US', {
  style: 'percent',
  maximumFractionDigits: 0,
});
const marginPercent = new Intl.NumberFormat('en-US', {
  style: 'percent',
  maximumFractionDigits: 2,
});

function formatMoney(value: number): string {
  return currency.format(value);
}

function profitColor(value: number): string | undefined {
  if (value > 0) return 'green.600';
  if (value < 0) return 'red.600';
  return undefined;
}

export default function DashboardView() {
  const [records, setRecords] = useState<DropRecord[]>();
  const [selectedDrop, setSelectedDrop] = useState('');

  useEffect(() => {
    getDropRecords().then(setRecords);
  }, []);

  const drops = useMemo(
    () => Array.from(new Set((records ?? []).map((r) => r.drop))).sort(),
    [records]
  );

  const filtered = useMemo(
    () => (records ?? []).filter((r) => !selectedDrop || r.drop === selectedDrop),
    [records, selectedDrop]
  );

  // The sheet's "Cost" column is actually a second revenue component (extra charges), not an expense.
  const totals = useMemo(
    () =>
      filtered.reduce(
        (acc, r) => ({
          revenue: acc.revenue + (r.revenue ?? 0) + (r.cost ?? 0),
        }),
        { revenue: 0 }
      ),
    [filtered]
  );

  // Only exists for drops with a known total cost (dropCosts.ts); "All drops" sums just those.
  const profitMetrics = useMemo(() => {
    const all = records ?? [];
    const dropsToConsider = selectedDrop ? [selectedDrop] : Object.keys(DROP_TOTAL_COST);
    let revenue = 0;
    let grossProfit = 0;
    let netProfit = 0;
    let tracked = false;
    for (const drop of dropsToConsider) {
      const totalCost = DROP_TOTAL_COST[drop];
      const totalUnits = DROP_TOTAL_UNITS[drop];
      if (totalCost === undefined || totalUnits === undefined) continue;
      tracked = true;
      const dropRecords = all.filter((r) => r.drop === drop);
      const dropRevenue = dropRecords.reduce(
        (sum, r) => sum + (r.revenue ?? 0) + (r.cost ?? 0),
        0
      );
      revenue += dropRevenue;
      grossProfit += dropRevenue - dropRecords.length * (totalCost / totalUnits);
      netProfit += dropRevenue - totalCost;
    }
    if (!tracked) return undefined;
    return {
      grossProfit,
      netProfit,
      grossMargin: revenue !== 0 ? grossProfit / revenue : 0,
    };
  }, [records, selectedDrop]);

  // "All drops" aggregates only over drops with a known total (dropInventory.ts), not every drop.
  const sellThrough = useMemo(() => {
    const all = records ?? [];
    const dropsToConsider = selectedDrop ? [selectedDrop] : Object.keys(DROP_TOTAL_UNITS);
    let sold = 0;
    let total = 0;
    for (const drop of dropsToConsider) {
      const unitTotal = DROP_TOTAL_UNITS[drop];
      if (!unitTotal) continue;
      sold += all.filter((r) => r.drop === drop).length;
      total += unitTotal;
    }
    return total > 0 ? sold / total : undefined;
  }, [records, selectedDrop]);

  if (!records) {
    return (
      <Center p={10}>
        <Spinner />
      </Center>
    );
  }

  return (
    <Box>
      <Select
        maxW="300px"
        mb={8}
        placeholder="All drops"
        value={selectedDrop}
        onChange={(e) => setSelectedDrop(e.target.value)}
      >
        {drops.map((drop) => (
          <option key={drop} value={drop}>
            {drop}
          </option>
        ))}
      </Select>

      <Flex gap={{ base: 3, md: 8 }} mb={10} wrap="wrap">
        <Stat flex="1 1 100px" minW="100px">
          <StatLabel>Orders</StatLabel>
          <StatNumber whiteSpace="nowrap">{filtered.length}</StatNumber>
        </Stat>
        <Stat flex="1 1 120px" minW="120px">
          <StatLabel>Revenue</StatLabel>
          <StatNumber whiteSpace="nowrap">{formatMoney(totals.revenue)}</StatNumber>
        </Stat>
        <Tooltip
          label={
            profitMetrics === undefined
              ? 'Not tracked for this selection — no known production cost.'
              : undefined
          }
          isDisabled={profitMetrics !== undefined}
        >
          <Stat flex="1 1 120px" minW="120px">
            <StatLabel whiteSpace="nowrap">Gross Profit</StatLabel>
            <StatNumber
              whiteSpace="nowrap"
              color={profitMetrics && profitColor(profitMetrics.grossProfit)}
            >
              {profitMetrics === undefined ? '—' : formatMoney(profitMetrics.grossProfit)}
            </StatNumber>
          </Stat>
        </Tooltip>
        <Tooltip
          label={
            profitMetrics === undefined
              ? 'Not tracked for this selection — no known production cost.'
              : undefined
          }
          isDisabled={profitMetrics !== undefined}
        >
          <Stat flex="1 1 120px" minW="120px">
            <StatLabel whiteSpace="nowrap">Net Profit</StatLabel>
            <StatNumber
              whiteSpace="nowrap"
              color={profitMetrics && profitColor(profitMetrics.netProfit)}
            >
              {profitMetrics === undefined ? '—' : formatMoney(profitMetrics.netProfit)}
            </StatNumber>
          </Stat>
        </Tooltip>
        <Tooltip
          label={
            profitMetrics === undefined
              ? 'Not tracked for this selection — no known production cost.'
              : undefined
          }
          isDisabled={profitMetrics !== undefined}
        >
          <Stat flex="1 1 110px" minW="110px">
            <StatLabel whiteSpace="nowrap">Gross Margin</StatLabel>
            <StatNumber
              whiteSpace="nowrap"
              color={profitMetrics && profitColor(profitMetrics.grossMargin)}
            >
              {profitMetrics === undefined
                ? '—'
                : marginPercent.format(profitMetrics.grossMargin)}
            </StatNumber>
          </Stat>
        </Tooltip>
        <Tooltip
          label={
            sellThrough === undefined
              ? 'Not tracked for this selection — no known production total.'
              : undefined
          }
          isDisabled={sellThrough !== undefined}
        >
          <Stat flex="1 1 110px" minW="110px">
            <StatLabel whiteSpace="nowrap">Sell-Through</StatLabel>
            <StatNumber whiteSpace="nowrap">
              {sellThrough === undefined ? '—' : percent.format(sellThrough)}
            </StatNumber>
          </Stat>
        </Tooltip>
      </Flex>

      <Box fontSize="sm" fontWeight="semibold" color="gray.600" mb={3}>
        Money over time (cumulative)
      </Box>
      <MoneyOverTimeChart records={filtered} />
    </Box>
  );
}
