import { NextRequest, NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase';
import { getAdminContext } from '@/lib/admin-auth';
import { validateCmsPublish } from '@/lib/cms-publish-validation';

export const dynamic = 'force-dynamic';

const LANGUAGES = ['fi', 'es', 'en'] as const;

type DestinationPayload = {
  slug: string;
  region: string;
  latitude?: number | null;
  longitude?: number | null;
  heroImageUrl?: string;
  mediaIds?: string[];
  publishAt?: string | null;
  seo?: Record<string, { title?: string; description?: string }>;
  status?: 'draft' | 'published' | 'archived';
  translations: Record<string, { name: string; shortDescription?: string; fullDescription?: string; highlights?: string; travelInformation?: string }>;
};

function validatePayload(body: DestinationPayload) {
  const errors: string[] = [];
  if (!body.slug?.trim() || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(body.slug.trim())) {
    errors.push('slug must contain lowercase letters, numbers and single hyphens');
  }
  if (!body.region?.trim()) errors.push('region is required');
  if (body.latitude != null && (!Number.isFinite(body.latitude) || body.latitude < -90 || body.latitude > 90)) errors.push('latitude must be between -90 and 90');
  if (body.longitude != null && (!Number.isFinite(body.longitude) || body.longitude < -180 || body.longitude > 180)) errors.push('longitude must be between -180 and 180');
  if (body.heroImageUrl && !/^https?:\/\//i.test(body.heroImageUrl.trim())) {
    errors.push('heroImageUrl must be an http(s) URL');
  }
  if (body.publishAt && Number.isNaN(Date.parse(body.publishAt))) {
    errors.push('publishAt must be a valid ISO date');
  }
  if (body.mediaIds && (!Array.isArray(body.mediaIds) || body.mediaIds.some((id) => typeof id !== 'string' || !id.trim()))) {
    errors.push('mediaIds must contain non-empty IDs');
  }
  for (const lang of LANGUAGES) {
    if (!body.translations?.[lang]?.name?.trim()) errors.push(`${lang} name is required`);
  }
  // Publish pre-check: complete descriptions and a non-broken hero image.
  errors.push(...validateCmsPublish({
    status: body.status,
    imageUrls: [body.heroImageUrl],
    hasMedia: Boolean(body.mediaIds?.length),
    translations: body.translations,
    requiredFields: ['name', 'shortDescription'],
  }).errors);
  return errors;
}

export async function GET() {
  try {
    const admin = await getAdminContext();
    if (!admin) return NextResponse.json({ error: 'UNAUTHORIZED' }, { status: 401 });
    if (!["SUPER_ADMIN", "ADMIN", "CONTENT_MANAGER", "EDITOR"].includes(admin.profile.role)) return NextResponse.json({ error: 'FORBIDDEN' }, { status: 403 });
    const { data, error } = await supabaseAdmin
      .from('destinations')
      .select('id, slug, region, latitude, longitude, hero_image_url, status, published_at, publish_at, seo_title_fi, seo_title_es, seo_title_en, seo_description_fi, seo_description_es, seo_description_en, created_at, updated_at, destination_media(sort_order,media(id,filename,url,alt_fi,alt_es,alt_en)), destination_translations(language_code, name, short_description, full_description, highlights, travel_information)')
      .is('deleted_at', null)
      .order('created_at', { ascending: false });
    if (error) return NextResponse.json({ error: error.message }, { status: 500 });
    return NextResponse.json({ destinations: data || [] }, { headers: { 'Cache-Control': 'no-store' } });
  } catch (error) {
    return NextResponse.json({ error: error instanceof Error ? error.message : 'Supabase is not configured' }, { status: 503 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const admin = await getAdminContext();
    if (!admin) return NextResponse.json({ error: 'UNAUTHORIZED' }, { status: 401 });
    if (!["SUPER_ADMIN", "ADMIN", "CONTENT_MANAGER", "EDITOR"].includes(admin.profile.role)) return NextResponse.json({ error: 'FORBIDDEN' }, { status: 403 });
    const body = (await req.json()) as DestinationPayload;
    if (admin.profile.role === "EDITOR" && body.status && body.status !== "draft") return NextResponse.json({ error: 'EDITOR_CAN_ONLY_SAVE_DRAFTS' }, { status: 403 });
    const errors = validatePayload(body);
    if (errors.length) return NextResponse.json({ error: 'Validation failed', details: errors }, { status: 400 });

    const status = body.status === 'published' ? 'published' : body.status === 'archived' ? 'archived' : 'draft';
    const { data: destination, error: destinationError } = await supabaseAdmin
      .from('destinations')
      .insert({ slug: body.slug.trim(), region: body.region.trim(), latitude: body.latitude ?? null, longitude: body.longitude ?? null, hero_image_url: body.heroImageUrl?.trim() || null, status, published_at: status === 'published' ? (body.publishAt || new Date().toISOString()) : null, publish_at: body.publishAt || null, seo_title_fi: body.seo?.fi?.title || null, seo_title_es: body.seo?.es?.title || null, seo_title_en: body.seo?.en?.title || null, seo_description_fi: body.seo?.fi?.description || null, seo_description_es: body.seo?.es?.description || null, seo_description_en: body.seo?.en?.description || null })
      .select('id, slug, region, hero_image_url, status, published_at')
      .single();
    if (destinationError) return NextResponse.json({ error: destinationError.message }, { status: 400 });

    const translations = LANGUAGES.map((language_code) => ({
      destination_id: destination.id,
      language_code,
      name: body.translations[language_code].name.trim(),
      short_description: body.translations[language_code].shortDescription?.trim() || null,
      full_description: body.translations[language_code].fullDescription?.trim() || null,
      highlights: body.translations[language_code].highlights?.trim() || null,
      travel_information: body.translations[language_code].travelInformation?.trim() || null,
    }));
    const { error: translationError } = await supabaseAdmin.from('destination_translations').insert(translations);
    if (translationError) {
      await supabaseAdmin.from('destinations').delete().eq('id', destination.id);
      return NextResponse.json({ error: translationError.message }, { status: 400 });
    }

    if (body.mediaIds?.length) {
      const { error: mediaError } = await supabaseAdmin
        .from('destination_media')
        .insert(body.mediaIds.map((media_id, sort_order) => ({ destination_id: destination.id, media_id, sort_order })));
      if (mediaError) {
        await supabaseAdmin.from('destinations').delete().eq('id', destination.id);
        return NextResponse.json({ error: mediaError.message }, { status: 400 });
      }
    }
    return NextResponse.json({ destination }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: error instanceof Error ? error.message : 'Invalid request' }, { status: 400 });
  }
}

export async function PATCH(req: NextRequest) {
  try {
    const admin = await getAdminContext();
    if (!admin) return NextResponse.json({ error: 'UNAUTHORIZED' }, { status: 401 });
    if (!["SUPER_ADMIN", "ADMIN", "CONTENT_MANAGER", "EDITOR"].includes(admin.profile.role)) return NextResponse.json({ error: 'FORBIDDEN' }, { status: 403 });
    const body = (await req.json()) as DestinationPayload & { id: number };
    if (admin.profile.role === "EDITOR" && body.status && body.status !== "draft") return NextResponse.json({ error: 'EDITOR_CAN_ONLY_SAVE_DRAFTS' }, { status: 403 });
    if (!body.id) return NextResponse.json({ error: 'id is required' }, { status: 400 });
    const errors = validatePayload(body);
    if (errors.length) return NextResponse.json({ error: 'Validation failed', details: errors }, { status: 400 });
    const status = body.status === 'published' ? 'published' : body.status === 'archived' ? 'archived' : 'draft';
    const { data: destination, error } = await supabaseAdmin.from('destinations').update({ slug: body.slug.trim(), region: body.region.trim(), latitude: body.latitude ?? null, longitude: body.longitude ?? null, hero_image_url: body.heroImageUrl?.trim() || null, status, published_at: status === 'published' ? (body.publishAt || new Date().toISOString()) : null, publish_at: body.publishAt || null, seo_title_fi: body.seo?.fi?.title || null, seo_title_es: body.seo?.es?.title || null, seo_title_en: body.seo?.en?.title || null, seo_description_fi: body.seo?.fi?.description || null, seo_description_es: body.seo?.es?.description || null, seo_description_en: body.seo?.en?.description || null, updated_at: new Date().toISOString() }).eq('id', body.id).select('id, slug, region, hero_image_url, status, published_at').single();
    if (error) return NextResponse.json({ error: error.message }, { status: 400 });
    for (const language_code of LANGUAGES) {
      const value = body.translations[language_code];
      const { error: translationError } = await supabaseAdmin.from('destination_translations').upsert({ destination_id: body.id, language_code, name: value.name.trim(), short_description: value.shortDescription?.trim() || null, full_description: value.fullDescription?.trim() || null, highlights: value.highlights?.trim() || null, travel_information: value.travelInformation?.trim() || null, updated_at: new Date().toISOString() }, { onConflict: 'destination_id,language_code' });
      if (translationError) return NextResponse.json({ error: translationError.message }, { status: 400 });
    }
    await supabaseAdmin.from('destination_media').delete().eq('destination_id', body.id);
    if (body.mediaIds?.length) {
      const { error: mediaError } = await supabaseAdmin
        .from('destination_media')
        .insert(body.mediaIds.map((media_id, sort_order) => ({ destination_id: body.id, media_id, sort_order })));
      if (mediaError) return NextResponse.json({ error: mediaError.message }, { status: 400 });
    }
    return NextResponse.json({ destination });
  } catch (error) {
    return NextResponse.json({ error: error instanceof Error ? error.message : 'Invalid request' }, { status: 400 });
  }
}

export async function DELETE(req: NextRequest) {
  try {
    const admin = await getAdminContext();
    if (!admin) return NextResponse.json({ error: 'UNAUTHORIZED' }, { status: 401 });
    if (!["SUPER_ADMIN", "ADMIN", "CONTENT_MANAGER"].includes(admin.profile.role)) return NextResponse.json({ error: 'FORBIDDEN' }, { status: 403 });
    const id = Number(new URL(req.url).searchParams.get('id'));
    if (!Number.isFinite(id)) return NextResponse.json({ error: 'id is required' }, { status: 400 });
    const { error } = await supabaseAdmin.from('destinations').update({ deleted_at: new Date().toISOString(), status: 'draft', updated_at: new Date().toISOString() }).eq('id', id);
    if (error) return NextResponse.json({ error: error.message }, { status: 400 });
    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ error: error instanceof Error ? error.message : 'Supabase is not configured' }, { status: 503 });
  }
}
