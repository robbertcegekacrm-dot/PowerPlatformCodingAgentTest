import React, { useEffect, useMemo, useState } from "react";
import { GeneratedComponentProps } from "./RuntimeTypes";
import {
  Button,
  Input,
  Spinner,
  makeStyles,
} from "@fluentui/react-components";
import { SearchRegular, ArrowClockwiseRegular } from "@fluentui/react-icons";

// Simple styles using Fluent tokens where available — keep layout responsive and content-first
const useStyles = makeStyles({
  root: {
    display: "flex",
    flexDirection: "column",
    gap: "16px",
    padding: "16px",
    boxSizing: "border-box",
    width: "100%",
  },
  toolbar: {
    display: "flex",
    gap: "8px",
    alignItems: "center",
    flexWrap: "wrap",
  },
  search: {
    flex: "1 1 320px",
    minWidth: 220,
  },
  tableWrap: {
    overflowX: "auto",
  },
  table: {
    width: "100%",
    borderCollapse: "collapse",
  },
  th: {
    textAlign: "left",
    padding: "8px",
    borderBottom: "1px solid rgba(0,0,0,0.08)",
    cursor: "pointer",
  },
  td: {
    padding: "8px",
    borderBottom: "1px solid rgba(0,0,0,0.04)",
  },
  muted: {
    color: "rgba(0,0,0,0.6)",
  },
});

// cache entries stored in sessionStorage with this key
const CACHE_KEY = "inventory-overview-cache-v1";
const CACHE_TTL_MS = 5 * 60 * 1000; // 5 minutes

export default function InventoryOverview(props: GeneratedComponentProps) {
  const styles = useStyles();
  const { dataApi } = props;

  const [loading, setLoading] = useState<boolean>(true);
  const [items, setItems] = useState<any[]>([]);
  const [error, setError] = useState<string | null>(null);

  // UI state
  const [search, setSearch] = useState<string>("");
  const [sortKey, setSortKey] = useState<string | null>(null);
  const [sortDir, setSortDir] = useState<"asc" | "desc">("asc");

  useEffect(() => {
    let mounted = true;

    async function load() {
      setLoading(true);
      setError(null);

      try {
        // Try cache first
        const raw = sessionStorage.getItem(CACHE_KEY);
        if (raw) {
          try {
            const parsed = JSON.parse(raw);
            if (parsed?.ts && Date.now() - parsed.ts < CACHE_TTL_MS && Array.isArray(parsed.data)) {
              setItems(parsed.data);
              setLoading(false);
              // still attempt background refresh
              refresh(false);
              return;
            }
          } catch (e) {
            // fall through to fetch
          }
        }

        // First fetch (no cache or stale)
        await refresh(true);
      } catch (e: any) {
        if (mounted) {
          setError(String(e?.message || e));
          setLoading(false);
        }
      }
    }

    load();
    return () => {
      mounted = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function refresh(showLoading = true) {
    if (showLoading) setLoading(true);
    setError(null);
    try {
      // dataApi.queryTable is the platform-provided helper to list entity rows
      // Query a modest page size; the page is an overview so avoid huge payloads
      const response = await (dataApi as any).queryTable?.("eh_equipment", { top: 500 });

      const rows = Array.isArray(response) ? response : response?.value ?? [];

      // normalise rows to plain objects so we can display them generically
      const normalized = rows.map((r: any) => {
        // if row has attributes or fields, prefer them; otherwise return as-is
        if (r && typeof r === "object") {
          // prefer r._fields or r.attributes or r.fields depending on host
          return r.fields ?? r.attributes ?? r._fields ?? r;
        }
        return r;
      });

      setItems(normalized);
      // persist cache
      try {
        sessionStorage.setItem(CACHE_KEY, JSON.stringify({ ts: Date.now(), data: normalized }));
      } catch (e) {
        // ignore quota errors
      }
    } catch (err: any) {
      setError(String(err?.message || err));
    } finally {
      setLoading(false);
    }
  }

  const columns = useMemo(() => {
    // derive a stable set of columns from the data (union of keys)
    const colSet = new Set<string>();
    for (const it of items) {
      if (it && typeof it === "object") {
        Object.keys(it).forEach((k) => colSet.add(k));
      }
    }
    // ensure common fields come first
    const preferred = ["eh_name", "name", "serialnumber", "eh_serial", "status", "statecode", "ownerid"];
    const cols = Array.from(colSet);
    cols.sort((a, b) => {
      const ai = preferred.indexOf(a.toLowerCase());
      const bi = preferred.indexOf(b.toLowerCase());
      if (ai >= 0 || bi >= 0) return ai - bi;
      return a.localeCompare(b);
    });
    return cols;
  }, [items]);

  // apply search + sort
  const viewItems = useMemo(() => {
    let list = items.slice();
    if (search.trim()) {
      const q = search.trim().toLowerCase();
      list = list.filter((it) => {
        if (!it || typeof it !== "object") return false;
        return Object.values(it).some((v) => String(v ?? "").toLowerCase().includes(q));
      });
    }

    if (sortKey) {
      list.sort((a, b) => {
        const av = a?.[sortKey];
        const bv = b?.[sortKey];
        if (av == null && bv == null) return 0;
        if (av == null) return sortDir === "asc" ? -1 : 1;
        if (bv == null) return sortDir === "asc" ? 1 : -1;
        const sa = String(av).toLowerCase();
        const sb = String(bv).toLowerCase();
        if (sa < sb) return sortDir === "asc" ? -1 : 1;
        if (sa > sb) return sortDir === "asc" ? 1 : -1;
        return 0;
      });
    }
    return list;
  }, [items, search, sortKey, sortDir]);

  function toggleSort(column: string) {
    if (sortKey === column) {
      setSortDir((d) => (d === "asc" ? "desc" : "asc"));
    } else {
      setSortKey(column);
      setSortDir("asc");
    }
  }

  return (
    <div className={styles.root} role="region" aria-label="Inventory Overview">
      <div>
        <h1>Inventory Overview</h1>
        <p className={styles.muted}>Summary of eh_equipment. Use search and sorting to find items quickly.</p>
      </div>

      <div className={styles.toolbar}>
        <div className={styles.search}>
          <Input
            placeholder="Search inventory"
            value={search}
            onChange={(e: any) => setSearch(e.target.value)}
            contentBefore={<SearchRegular />}
            aria-label="Search inventory"
          />
        </div>

        <Button onClick={() => refresh(true)} appearance="primary" aria-label="Refresh inventory">
          <ArrowClockwiseRegular />&nbsp;Refresh
        </Button>

        <div aria-live="polite" style={{ marginLeft: 8 }}>
          {loading ? <Spinner size={16} /> : <span className={styles.muted}>{viewItems.length} items</span>}
        </div>
      </div>

      <div className={styles.tableWrap}>
        {error ? (
          <div role="alert" style={{ color: "var(--paletteRedForeground1)" }}>
            Error loading inventory: {error}
          </div>
        ) : loading && items.length === 0 ? (
          <div aria-busy>Loading...</div>
        ) : (
          <table className={styles.table} role="table" aria-label="Inventory table">
            <thead>
              <tr>
                {columns.length === 0 ? (
                  <th className={styles.th}>No columns</th>
                ) : (
                  columns.map((c) => (
                    <th
                      key={c}
                      className={styles.th}
                      onClick={() => toggleSort(c)}
                      scope="col"
                      aria-sort={sortKey === c ? (sortDir === "asc" ? "ascending" : "descending") : "none"}
                    >
                      {c}
                      {sortKey === c ? (sortDir === "asc" ? " ▲" : " ▼") : null}
                    </th>
                  ))
                )}
              </tr>
            </thead>
            <tbody>
              {viewItems.length === 0 ? (
                <tr>
                  <td className={styles.td} colSpan={Math.max(1, columns.length)}>
                    No equipment found.
                  </td>
                </tr>
              ) : (
                viewItems.map((it: any, idx: number) => (
                  <tr key={it.id ?? it.eh_equipmentid ?? idx}>
                    {columns.map((col) => (
                      <td key={col} className={styles.td} data-label={col}>
                        {renderCell(it?.[col])}
                      </td>
                    ))}
                  </tr>
                ))
              )}
            </tbody>
          </table>
        )}
      </div>

      <footer style={{ marginTop: 12 }} className={styles.muted}>
        Data mode: Dataverse — cached for {Math.round(CACHE_TTL_MS / 60000)} minutes.
      </footer>
    </div>
  );
}

function renderCell(value: any) {
  if (value == null) return "";
  // handle common Dataverse lookup objects
  if (typeof value === "object") {
    // lookup fields often have 'name' or 'label' or 'id'
    if (value.name) return value.name;
    if (value.label) return value.label;
    if (value.id) return String(value.id);
    // arrays
    if (Array.isArray(value)) return value.join(", ");
    // fallback to JSON preview
    try {
      return JSON.stringify(value);
    } catch (e) {
      return String(value);
    }
  }
  return String(value);
}
