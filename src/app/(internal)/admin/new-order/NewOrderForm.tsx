'use client';

import {
  Box,
  Button,
  FormControl,
  FormLabel,
  Input,
  SimpleGrid,
  Select,
  Textarea,
  useToast,
} from '@chakra-ui/react';
import { useEffect, useMemo, useState } from 'react';
import { addDropRecord, getDropRecords } from '@/actions/admin';

const TRI_STATE_OPTIONS = [
  { value: '', label: '—' },
  { value: 'yes', label: 'Yes' },
  { value: 'no', label: 'No' },
];

const EMPTY_FORM = {
  drop: '',
  date: '',
  item: '',
  size: '',
  revenue: '',
  shipping: '',
  cost: '',
  who: '',
  fulfilled: '',
  paidTo: '',
  fulfilledBy: '',
  inBank: '',
  notes: '',
};

type FormState = typeof EMPTY_FORM;

function parseMoney(raw: string): number | undefined {
  const trimmed = raw.trim();
  if (!trimmed) return undefined;
  const n = Number(trimmed);
  return Number.isFinite(n) ? n : undefined;
}

function parseStr(raw: string): string | undefined {
  const trimmed = raw.trim();
  return trimmed || undefined;
}

function parseTriState(raw: string): boolean | undefined {
  if (raw === 'yes') return true;
  if (raw === 'no') return false;
  return undefined;
}

export default function NewOrderForm() {
  const [form, setForm] = useState<FormState>(EMPTY_FORM);
  const [drops, setDrops] = useState<string[]>([]);
  const [submitting, setSubmitting] = useState(false);
  const toast = useToast();

  useEffect(() => {
    getDropRecords().then((records) => {
      setDrops(Array.from(new Set(records.map((r) => r.drop))).sort());
    });
  }, []);

  const set = useMemo(
    () => (field: keyof FormState) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
      setForm((prev) => ({ ...prev, [field]: e.target.value })),
    []
  );

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!form.drop.trim()) {
      toast({ title: 'Drop name is required', status: 'error' });
      return;
    }

    setSubmitting(true);
    const success = await addDropRecord({
      drop: form.drop.trim(),
      date: parseStr(form.date),
      item: parseStr(form.item),
      size: parseStr(form.size),
      revenue: parseMoney(form.revenue),
      shipping: parseMoney(form.shipping),
      cost: parseMoney(form.cost),
      who: parseStr(form.who),
      fulfilled: parseTriState(form.fulfilled),
      paidTo: parseStr(form.paidTo),
      fulfilledBy: parseStr(form.fulfilledBy),
      inBank: parseTriState(form.inBank),
      notes: parseStr(form.notes),
    });
    setSubmitting(false);

    if (success) {
      toast({ title: 'Order added', status: 'success' });
      setForm({ ...EMPTY_FORM, drop: form.drop });
    } else {
      toast({ title: 'Failed to add order', status: 'error' });
    }
  }

  return (
    <Box as="form" onSubmit={handleSubmit}>
      <datalist id="existing-drops">
        {drops.map((drop) => (
          <option key={drop} value={drop} />
        ))}
      </datalist>

      <SimpleGrid columns={{ base: 1, sm: 2 }} gap={4} mb={4}>
        <FormControl isRequired gridColumn={{ sm: 'span 2' }}>
          <FormLabel>Drop</FormLabel>
          <Input
            list="existing-drops"
            value={form.drop}
            onChange={set('drop')}
            placeholder="e.g. Heirs"
          />
        </FormControl>

        <FormControl>
          <FormLabel>Date</FormLabel>
          <Input type="date" value={form.date} onChange={set('date')} />
        </FormControl>

        <FormControl>
          <FormLabel>Who</FormLabel>
          <Input value={form.who} onChange={set('who')} />
        </FormControl>

        <FormControl>
          <FormLabel>Item</FormLabel>
          <Input value={form.item} onChange={set('item')} />
        </FormControl>

        <FormControl>
          <FormLabel>Size</FormLabel>
          <Input value={form.size} onChange={set('size')} />
        </FormControl>

        <FormControl>
          <FormLabel>Revenue</FormLabel>
          <Input type="number" step="0.01" value={form.revenue} onChange={set('revenue')} />
        </FormControl>

        <FormControl>
          <FormLabel>Shipping</FormLabel>
          <Input type="number" step="0.01" value={form.shipping} onChange={set('shipping')} />
        </FormControl>

        <FormControl>
          <FormLabel>Cost</FormLabel>
          <Input type="number" step="0.01" value={form.cost} onChange={set('cost')} />
        </FormControl>

        <FormControl>
          <FormLabel>Paid To</FormLabel>
          <Input value={form.paidTo} onChange={set('paidTo')} />
        </FormControl>

        <FormControl>
          <FormLabel>Fulfilled?</FormLabel>
          <Select value={form.fulfilled} onChange={set('fulfilled')}>
            {TRI_STATE_OPTIONS.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </Select>
        </FormControl>

        <FormControl>
          <FormLabel>Fulfilled By</FormLabel>
          <Input value={form.fulfilledBy} onChange={set('fulfilledBy')} />
        </FormControl>

        <FormControl>
          <FormLabel>In Bank</FormLabel>
          <Select value={form.inBank} onChange={set('inBank')}>
            {TRI_STATE_OPTIONS.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </Select>
        </FormControl>

        <FormControl gridColumn={{ sm: 'span 2' }}>
          <FormLabel>Notes</FormLabel>
          <Textarea value={form.notes} onChange={set('notes')} />
        </FormControl>
      </SimpleGrid>

      <Button type="submit" colorScheme="blue" isLoading={submitting}>
        Submit
      </Button>
    </Box>
  );
}
