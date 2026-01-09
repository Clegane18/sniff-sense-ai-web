import { api } from "./apiClient";

export type Perfume = {
  id: number;
  userId: number;
  brand: string;
  name: string;
  weatherTags: string[];
  occasionTags: string[];
  mlRemaining: number;
  lastUsedAt?: string | null;
  imageUrl?: string | null;
  usageCount?: number;
  createdAt?: string;
  updatedAt?: string;
};

export type PerfumePayload = {
  brand: string;
  name: string;
  weatherTags: string[];
  occasionTags: string[];
  mlRemaining: number;
  lastUsedAt?: string | null;
  imageUrl?: string | null;
  // optional local file for upload
  file?: File | null;
};

export type PerfumeUpdatePayload = Partial<PerfumePayload>;

export async function getPerfumes(params?: {
  page?: number;
  limit?: number;
  sortBy?: "lastUsedAt" | "usageCount";
  sortOrder?: "ASC" | "DESC";
}): Promise<{ items: Perfume[]; total: number; page: number; limit: number }> {
  const { data } = await api.get("/api/perfumes", { params });
  return data;
}

export async function getPerfumeById(
  id: number
): Promise<{ perfume: Perfume }> {
  const { data } = await api.get(`/api/perfumes/${id}`);
  return data;
}

export async function createPerfume(
  payload: PerfumePayload
): Promise<{ message: string; perfume: Perfume }> {
  // If there is a file, send multipart; otherwise JSON
  if (payload.file) {
    const fd = new FormData();
    fd.append("brand", payload.brand);
    fd.append("name", payload.name);
    fd.append("mlRemaining", String(payload.mlRemaining));
    fd.append("weatherTags", JSON.stringify(payload.weatherTags ?? []));
    fd.append("occasionTags", JSON.stringify(payload.occasionTags ?? []));
    if (payload.lastUsedAt != null)
      fd.append("lastUsedAt", String(payload.lastUsedAt));
    fd.append("image", payload.file);
    if (payload.imageUrl) fd.append("imageUrl", payload.imageUrl);
    const { data } = await api.post(`/api/perfumes`, fd);
    return data;
  }
  const body = {
    brand: payload.brand,
    name: payload.name,
    mlRemaining: payload.mlRemaining,
    weatherTags: payload.weatherTags,
    occasionTags: payload.occasionTags,
    lastUsedAt: payload.lastUsedAt ?? null,
    imageUrl: payload.imageUrl ?? null,
  };
  const { data } = await api.post(`/api/perfumes`, body);
  return data;
}

export async function updatePerfume(
  id: number,
  updates: PerfumeUpdatePayload
): Promise<{ message: string; perfume: Perfume }> {
  if (updates.file) {
    const fd = new FormData();
    if (updates.brand != null) fd.append("brand", updates.brand);
    if (updates.name != null) fd.append("name", updates.name);
    if (updates.mlRemaining != null)
      fd.append("mlRemaining", String(updates.mlRemaining));
    if (updates.weatherTags != null)
      fd.append("weatherTags", JSON.stringify(updates.weatherTags));
    if (updates.occasionTags != null)
      fd.append("occasionTags", JSON.stringify(updates.occasionTags));
    if (updates.lastUsedAt !== undefined)
      fd.append("lastUsedAt", String(updates.lastUsedAt));
    if (updates.imageUrl) fd.append("imageUrl", updates.imageUrl);
    fd.append("image", updates.file);
    const { data } = await api.put(`/api/perfumes/${id}`, fd);
    return data;
  }
  const { file, ...rest } = updates;
  const { data } = await api.put(`/api/perfumes/${id}`, rest);
  return data;
}

export async function deletePerfume(id: number): Promise<void> {
  await api.delete(`/api/perfumes/${id}`);
}
