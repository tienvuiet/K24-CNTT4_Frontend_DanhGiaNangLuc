import { useEffect, useState } from 'react';
import { useLocation, useNavigationType, useSearchParams } from 'react-router-dom';
import useDebounce from './useDebounce.js';

export default function useProductFilters() {
  const { key: locationKey } = useLocation();
  const navigationType = useNavigationType();
  const [searchParams, setSearchParams] = useSearchParams();
  const rawQuery = searchParams.get('q');
  const rawPage = searchParams.get('page');
  const q = rawQuery?.trim() ?? '';
  const category = searchParams.get('category') ?? '';
  const status = searchParams.get('status') ?? '';
  const pageNumber = Number(rawPage);
  const page = /^[1-9]\d*$/.test(rawPage ?? '') && Number.isSafeInteger(pageNumber) ? pageNumber : 1;

  const [input, setInput] = useState({ locationKey, q, draft: null });
  if (input.locationKey !== locationKey) {
    setInput({
      locationKey,
      q,
      // Back/Forward restores the URL. Changing a filter keeps any text still being typed.
      draft: navigationType === 'POP' || input.q !== q ? null : input.draft,
    });
  }

  const { draft } = input;
  const debouncedDraft = useDebounce(draft, 450);

  useEffect(() => {
    const invalidPage = rawPage !== null && rawPage !== String(page);
    const untrimmedQuery = rawQuery !== null && (rawQuery !== q || q === '');
    if (invalidPage || untrimmedQuery) {
      const next = new URLSearchParams(searchParams);
      if (invalidPage) next.set('page', String(page));
      if (q) next.set('q', q);
      else next.delete('q');
      setSearchParams(next, { replace: true });
      return;
    }

    if (!draft || draft !== debouncedDraft) return;
    const keyword = draft.value.trim();
    if (keyword === q) return;

    const next = new URLSearchParams(searchParams);
    if (keyword) next.set('q', keyword);
    else next.delete('q');
    next.set('page', '1');
    setSearchParams(next);
  }, [draft, debouncedDraft, q, rawQuery, rawPage, page, searchParams, setSearchParams]);

  function setSearchText(value) {
    setInput({ locationKey, q, draft: { value } });
  }

  function setFilter(name, value) {
    const next = new URLSearchParams(searchParams);
    if (value) next.set(name, value);
    else next.delete(name);
    next.set('page', '1');
    setSearchParams(next);
  }

  function setPage(value, options) {
    const next = new URLSearchParams(searchParams);
    next.set('page', String(value));
    setSearchParams(next, options);
  }

  return { q, category, status, page, searchText: draft?.value ?? q, setSearchText, setFilter, setPage };
}
