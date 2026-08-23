import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';
import type { Artwork, BlogPost, HeroSlide, Testimonial, StudioStat, SiteSettings, Service, HomeSection } from '@/data/content';

export function useArtworks() {
  const [artworks, setArtworks] = useState<Artwork[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchArtworks() {
      const { data, error } = await supabase
        .from('artworks')
        .select('*')
        .order('sort_order', { ascending: true });

      if (error) {
        setError(error.message);
        setLoading(false);
        return;
      }

      setArtworks((data ?? []) as Artwork[]);
      setLoading(false);
    }
    fetchArtworks();
  }, []);

  return { artworks, loading, error };
}

export function useBlogPosts() {
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchPosts() {
      const { data, error } = await supabase
        .from('blog_posts')
        .select('*')
        .eq('published', true)
        .order('created_at', { ascending: false });

      if (error) {
        setError(error.message);
        setLoading(false);
        return;
      }

      const mapped = (data ?? []).map((p: Record<string, unknown>) => ({
        ...p,
        content: Array.isArray(p.content) ? (p.content as string[]) : [],
        authorRole: (p.author_role as string) ?? '',
        readTime: (p.read_time as string) ?? '',
      })) as BlogPost[];

      setPosts(mapped);
      setLoading(false);
    }
    fetchPosts();
  }, []);

  return { posts, loading, error };
}

export function useBlogPost(slug: string | undefined) {
  const [post, setPost] = useState<BlogPost | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!slug) {
      setLoading(false);
      return;
    }

    async function fetchPost() {
      const { data, error } = await supabase
        .from('blog_posts')
        .select('*')
        .eq('slug', slug)
        .eq('published', true)
        .maybeSingle();

      if (error) {
        setError(error.message);
        setLoading(false);
        return;
      }

      if (!data) {
        setPost(null);
        setLoading(false);
        return;
      }

      const mapped = {
        ...data,
        content: Array.isArray(data.content) ? (data.content as string[]) : [],
        authorRole: (data as Record<string, unknown>).author_role as string ?? '',
        readTime: (data as Record<string, unknown>).read_time as string ?? '',
      } as BlogPost;

      setPost(mapped);
      setLoading(false);
    }
    fetchPost();
  }, [slug]);

  return { post, loading, error };
}

export function useHeroSlides() {
  const [slides, setSlides] = useState<HeroSlide[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchSlides() {
      const { data, error } = await supabase
        .from('hero_slides')
        .select('*')
        .order('sort_order', { ascending: true });

      if (error) {
        setError(error.message);
        setLoading(false);
        return;
      }

      setSlides((data ?? []) as HeroSlide[]);
      setLoading(false);
    }
    fetchSlides();
  }, []);

  return { slides, loading, error };
}

export function useTestimonials() {
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchTestimonials() {
      const { data, error } = await supabase
        .from('testimonials')
        .select('*')
        .order('sort_order', { ascending: true });

      if (error) {
        setError(error.message);
        setLoading(false);
        return;
      }

      setTestimonials((data ?? []) as Testimonial[]);
      setLoading(false);
    }
    fetchTestimonials();
  }, []);

  return { testimonials, loading, error };
}

export function useStudioStats() {
  const [stats, setStats] = useState<StudioStat[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchStats() {
      const { data, error } = await supabase
        .from('studio_stats')
        .select('*')
        .order('sort_order', { ascending: true });

      if (error) {
        setError(error.message);
        setLoading(false);
        return;
      }

      setStats((data ?? []) as StudioStat[]);
      setLoading(false);
    }
    fetchStats();
  }, []);

  return { stats, loading, error };
}

export function useSiteSettings() {
  const [settings, setSettings] = useState<SiteSettings | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchSettings() {
      const { data, error } = await supabase
        .from('site_settings')
        .select('*')
        .eq('id', 'singleton')
        .maybeSingle();

      if (error) {
        setError(error.message);
        setLoading(false);
        return;
      }

      setSettings(data as SiteSettings | null);
      setLoading(false);
    }
    fetchSettings();
  }, []);

  return { settings, loading, error };
}

export function useServices() {
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchServices() {
      const { data, error } = await supabase
        .from('services')
        .select('*')
        .order('sort_order', { ascending: true });

      if (error) {
        setError(error.message);
        setLoading(false);
        return;
      }

      const mapped = (data ?? []).map((s: Record<string, unknown>) => ({
        ...s,
        shortDescription: (s.short_description as string) ?? '',
        features: Array.isArray(s.features) ? (s.features as string[]) : [],
        process: Array.isArray(s.process) ? (s.process as { step: string; detail: string }[]) : [],
      })) as Service[];

      setServices(mapped);
      setLoading(false);
    }
    fetchServices();
  }, []);

  return { services, loading, error };
}

export function useHomeSection(id: string) {
  const [section, setSection] = useState<HomeSection | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchSection() {
      const { data, error } = await supabase
        .from('home_sections')
        .select('*')
        .eq('id', id)
        .maybeSingle();

      if (error) {
        setError(error.message);
        setLoading(false);
        return;
      }

      setSection(data as HomeSection | null);
      setLoading(false);
    }
    fetchSection();
  }, [id]);

  return { section, loading, error };
}
