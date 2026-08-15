import { useMutation } from '@tanstack/react-query';
import { supabase } from '../lib/supabaseClient';
import { useAuth } from './useAuth';

type Bucket = 'avatars' | 'trade-screenshots';

export function useImageUpload(bucket: Bucket) {
  const { user } = useAuth();

  return useMutation({
    mutationFn: async (file: File) => {
      const extension = file.name.split('.').pop() ?? 'jpg';
      const path = `${user!.id}/${crypto.randomUUID()}.${extension}`;

      const { error } = await supabase.storage.from(bucket).upload(path, file, {
        cacheControl: '3600',
        upsert: false,
      });
      if (error) throw error;

      if (bucket === 'avatars') {
        const { data } = supabase.storage.from(bucket).getPublicUrl(path);
        return data.publicUrl;
      }

      return path;
    },
  });
}
