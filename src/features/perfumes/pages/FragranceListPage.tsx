import { useEffect, useMemo, useState } from "react";
import type {
  Perfume,
  PerfumePayload,
  PerfumeUpdatePayload,
} from "../../../services/perfumeService";
import {
  createPerfume,
  deletePerfume,
  getPerfumes,
  updatePerfume,
} from "../../../services/perfumeService";
import { toAbsoluteUrl } from "../../../utils/urls";

export default function FragranceListPage() {
  const [items, setItems] = useState<Perfume[]>([]);
  const [page, setPage] = useState(1);
  const [limit] = useState(9);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [sortBy, setSortBy] = useState<"lastUsedAt" | "usageCount">(
    "lastUsedAt"
  );
  const [sortOrder, setSortOrder] = useState<"ASC" | "DESC">("DESC");

  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState<Perfume | null>(null);

  const totalPages = useMemo(
    () => Math.max(1, Math.ceil(total / limit)),
    [total, limit]
  );

  const load = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await getPerfumes({ page, limit, sortBy, sortOrder });
      setItems(res.items);
      setTotal(res.total);
    } catch (e: any) {
      setError(e?.message ?? "Failed to load perfumes");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [page, sortBy, sortOrder]);

  const onCreate = async (payload: PerfumePayload) => {
    await createPerfume(payload);
    setShowForm(false);
    await load();
  };

  const onUpdate = async (id: number, updates: PerfumeUpdatePayload) => {
    await updatePerfume(id, updates);
    setEditing(null);
    await load();
  };

  const onDelete = async (id: number) => {
    if (!confirm("Delete this fragrance?")) return;
    await deletePerfume(id);
    await load();
  };

  return (
    <div className="fragrance-page">
      <header className="fragrance-header">
        <div className="brand">
          <span className="brand-mark">SniffSense</span>
          <span className="brand-sub">Your Fragrance Wardrobe</span>
        </div>
        <div className="fragrance-toolbar">
          <div className="sorts">
            <label>
              Sort by
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
              >
                <option value="lastUsedAt">Last used</option>
                <option value="usageCount">Usage count</option>
              </select>
            </label>
            <label>
              Order
              <select
                value={sortOrder}
                onChange={(e) => setSortOrder(e.target.value as any)}
              >
                <option value="DESC">Desc</option>
                <option value="ASC">Asc</option>
              </select>
            </label>
          </div>
          <button
            onClick={() => {
              setEditing(null);
              setShowForm(true);
            }}
          >
            + Add Fragrance
          </button>
        </div>
      </header>

      {error && <div className="error-banner">{error}</div>}

      <section className="fragrance-grid">
        {loading && <div className="loading">Loading…</div>}
        {!loading && items.length === 0 && (
          <div className="empty-state">
            <p>No fragrances yet. Add your first favorite!</p>
          </div>
        )}
        {items.map((p) => (
          <article key={p.id} className="fragrance-card">
            <div className="image-wrap">
              {p.imageUrl ? (
                <img
                  src={toAbsoluteUrl(p.imageUrl)}
                  alt={`${p.brand} ${p.name}`}
                />
              ) : (
                <div className="image-fallback">
                  {p.brand?.[0]}
                  {p.name?.[0]}
                </div>
              )}
            </div>
            <div className="card-body">
              <h3>{p.brand}</h3>
              <p className="name">{p.name}</p>
              <div className="tags">
                <span className="tag">{p.mlRemaining}ml</span>
                {p.usageCount != null && (
                  <span className="tag">Used {p.usageCount}</span>
                )}
              </div>
              <div className="chips">
                {p.occasionTags?.slice(0, 3).map((t, i) => (
                  <span key={i} className="chip">
                    {t}
                  </span>
                ))}
                {p.weatherTags?.slice(0, 2).map((t, i) => (
                  <span key={`w-${i}`} className="chip alt">
                    {t}
                  </span>
                ))}
              </div>
            </div>
            <div className="card-actions">
              <button
                className="ghost"
                onClick={() => {
                  setEditing(p);
                  setShowForm(true);
                }}
              >
                Edit
              </button>
              <button className="danger" onClick={() => onDelete(p.id)}>
                Delete
              </button>
            </div>
          </article>
        ))}
      </section>

      <footer className="pagination">
        <button
          disabled={page <= 1}
          onClick={() => setPage((p) => Math.max(1, p - 1))}
        >
          Prev
        </button>
        <span className="page-info">
          Page {page} / {totalPages}
        </span>
        <button
          disabled={page >= totalPages}
          onClick={() => setPage((p) => p + 1)}
        >
          Next
        </button>
      </footer>

      {showForm && (
        <FragranceFormModal
          onClose={() => {
            setShowForm(false);
            setEditing(null);
          }}
          onCreate={onCreate}
          onUpdate={onUpdate}
          editing={editing}
        />
      )}
    </div>
  );
}

function FragranceFormModal({
  onClose,
  onCreate,
  onUpdate,
  editing,
}: {
  onClose: () => void;
  onCreate: (payload: PerfumePayload) => Promise<void>;
  onUpdate: (id: number, updates: PerfumeUpdatePayload) => Promise<void>;
  editing: Perfume | null;
}) {
  const [brand, setBrand] = useState(editing?.brand ?? "");
  const [name, setName] = useState(editing?.name ?? "");
  const [mlRemaining, setMlRemaining] = useState<number>(
    editing?.mlRemaining ?? 50
  );
  const [occasionTags, setOccasionTags] = useState<string>(
    (editing?.occasionTags ?? []).join(", ")
  );
  const [weatherTags, setWeatherTags] = useState<string>(
    (editing?.weatherTags ?? []).join(", ")
  );
  const [imageUrl, setImageUrl] = useState<string>(editing?.imageUrl ?? "");
  const [file, setFile] = useState<File | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const parseCSV = (s: string) =>
    s
      .split(",")
      .map((v) => v.trim())
      .filter(Boolean);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    const payload: PerfumePayload = {
      brand,
      name,
      mlRemaining,
      occasionTags: parseCSV(occasionTags),
      weatherTags: parseCSV(weatherTags),
      lastUsedAt: editing?.lastUsedAt ?? null,
      imageUrl: imageUrl || undefined,
      file,
    };
    try {
      if (editing) await onUpdate(editing.id, payload);
      else await onCreate(payload);
    } catch (e: any) {
      setError(e?.message ?? "Failed to save");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="modal-backdrop">
      <div className="modal">
        <div className="modal-header">
          <h3>{editing ? "Edit Fragrance" : "Add Fragrance"}</h3>
          <button className="ghost" onClick={onClose}>
            Close
          </button>
        </div>
        {error && <div className="error-banner">{error}</div>}
        <form onSubmit={handleSubmit} className="form-grid">
          <label>
            Brand
            <input
              value={brand}
              onChange={(e) => setBrand(e.target.value)}
              placeholder="Dior"
              required
            />
          </label>
          <label>
            Name
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Sauvage"
              required
            />
          </label>
          <label>
            Milliliters remaining
            <input
              type="number"
              min={0}
              value={mlRemaining}
              onChange={(e) => setMlRemaining(Number(e.target.value))}
              placeholder="50"
            />
          </label>
          <label>
            Occasion tags (comma separated)
            <input
              value={occasionTags}
              onChange={(e) => setOccasionTags(e.target.value)}
              placeholder="work, formal"
            />
          </label>
          <label>
            Weather tags (comma separated)
            <input
              value={weatherTags}
              onChange={(e) => setWeatherTags(e.target.value)}
              placeholder="all_season, hot"
            />
          </label>
          <label>
            Image URL (optional)
            <input
              value={imageUrl}
              onChange={(e) => setImageUrl(e.target.value)}
              placeholder="https://..."
            />
          </label>
          <label>
            Or upload image (optional)
            <input
              type="file"
              accept="image/*"
              onChange={(e) => setFile(e.target.files?.[0] ?? null)}
            />
          </label>
          <div className="form-actions">
            <button type="submit" disabled={submitting}>
              {submitting ? "Saving…" : editing ? "Update" : "Create"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
