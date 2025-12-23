import { createClient } from '@/lib/supabase/server';
import { CategoriesClient } from '@/components/settings/categories-client';

export default async function CategoriesPage() {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  const { data: categories } = await supabase
    .from('categories')
    .select('*')
    .or(`user_id.is.null,user_id.eq.${user?.id}`)
    .order('name');

  const defaultCategories = categories?.filter((c) => !c.is_custom) || [];
  const customCategories = categories?.filter((c) => c.is_custom) || [];

  return (
    <CategoriesClient
      defaultCategories={defaultCategories}
      customCategories={customCategories}
    />
  );
}
