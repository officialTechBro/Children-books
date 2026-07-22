"use client";

import { useId } from "react";

import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

export interface ChartDatum {
  label: string;
  value: number;
  secondaryLabel?: string;
}
export function ChartFrame({
  title,
  description,
  children,
  data,
  valueLabel = "Value",
}: {
  title: string;
  description: string;
  children: React.ReactNode;
  data: ChartDatum[];
  valueLabel?: string;
}) {
  const titleId = useId();
  const descriptionId = useId();
  return (
    <figure
      aria-labelledby={titleId}
      aria-describedby={descriptionId}
      className="rounded-lg border bg-surface p-4"
    >
      <figcaption>
        <h3 id={titleId} className="font-bold">
          {title}
        </h3>
        <p id={descriptionId} className="text-sm text-muted">
          {description}
        </p>
      </figcaption>
      <div className="mt-4 motion-reduce:[&_*]:!transition-none" aria-hidden="true">
        {children}
      </div>
      <ChartSummaryTable data={data} valueLabel={valueLabel} />
    </figure>
  );
}
export function ChartLegend({ items }: { items: Array<{ label: string; className: string }> }) {
  return (
    <ul aria-label="Chart legend" className="mt-3 flex flex-wrap gap-4 text-sm">
      {items.map((item) => (
        <li key={item.label} className="flex items-center gap-2">
          <span aria-hidden="true" className={`size-3 rounded-sm ${item.className}`} />
          {item.label}
        </li>
      ))}
    </ul>
  );
}
export function ChartTooltip({ label, value }: { label: string; value: string }) {
  return (
    <div role="status" className="rounded-md border bg-background p-2 text-sm shadow-sm">
      <strong>{label}</strong>
      <span className="ml-2">{value}</span>
    </div>
  );
}
export function ChartDateFilter({
  value,
  onChange,
}: {
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <div className="max-w-48">
      <Label htmlFor="chart-range">Date range</Label>
      <Select
        value={value}
        onValueChange={(nextValue) => {
          if (nextValue !== null) onChange(nextValue);
        }}
      >
        <SelectTrigger id="chart-range">
          <SelectValue placeholder="Choose a date range" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="7d">Last 7 days</SelectItem>
          <SelectItem value="30d">Last 30 days</SelectItem>
          <SelectItem value="90d">Last 90 days</SelectItem>
          <SelectItem value="12m">Last 12 months</SelectItem>
        </SelectContent>
      </Select>
    </div>
  );
}
export function ChartSummaryTable({
  data,
  valueLabel,
}: {
  data: ChartDatum[];
  valueLabel: string;
}) {
  return (
    <details className="mt-4">
      <summary className="cursor-pointer font-semibold">View data table</summary>
      <div className="mt-2 overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Period</TableHead>
              <TableHead>{valueLabel}</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {data.map((item) => (
              <TableRow key={item.label}>
                <TableCell>{item.label}</TableCell>
                <TableCell>{item.value.toLocaleString()}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </details>
  );
}
