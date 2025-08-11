import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';

export function useListings() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState(null);

  useEffect(() => {
    let ignore = false;
    async function load() {
      setLoading(true);
      setErr(null);
      // 1) тянем все объявления
      const { data: listings, error } = await supabase
        .from('listings')
        .select('id,title,address,price_usd,published_at,tags,heating,description')
        .order('published_at', { ascending: false });

      if (error) { setErr(error); setLoading(false); return; }

      // 2) подтягиваем фото одним запросом
      const ids = listings.map(l => l.id);
      const { data: photos, error: photoErr } = await supabase
        .from('listing_photos')
        .select('listing_id,image_url,sort_order')
        .in('listing_id', ids)
        .order('sort_order', { ascending: true });

      if (photoErr) { setErr(photoErr); setLoading(false); return; }

      const byListing = {};
      for (const p of photos || []) {
        (byListing[p.listing_id] ||= []).push(p.image_url);
      }
      const withPhotos = listings.map(l => ({ ...l, images: byListing[l.id] || [] }));

      if (!ignore) setData(withPhotos);
      setLoading(false);
    }
    load();
    return () => { ignore = true; };
  }, []);

  return { data, loading, err };
}
