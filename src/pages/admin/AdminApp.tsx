import React, { useEffect, useState } from "react";
import { supabase, isSupabaseConfigured } from "@/lib/supabase";
import { useContent } from "@/context/ContentContext";
import { optimizeImageToWebp } from "@/lib/imageOptimizer";
import {
  Check,
  Database,
  ExternalLink,
  Eye,
  Loader2,
  LogOut,
  MousePointerClick,
  Plus,
  Save,
  Trash2,
  Upload,
  X,
} from "lucide-react";

type PageView = "home" | "gallery" | "pricing" | "faq";
type SelectedTarget =
  | { type: "heroHeader" }
  | { type: "hero"; index: number }
  | { type: "seasonHeader" }
  | { type: "season"; index: number }
  | { type: "about" }
  | { type: "servicesHeader" }
  | { type: "service"; index: number }
  | { type: "ai" }
  | { type: "editorial" }
  | { type: "reviewsHeader" }
  | { type: "review"; index: number }
  | { type: "contact" }
  | { type: "footer" }
  | { type: "galleryHeader" }
  | { type: "gallery"; index: number }
  | { type: "pricingHeader" }
  | { type: "faqHeader" }
  | { type: "faq"; index: number }
  | { type: "settings" }
  | null;

function ImageField({
  label,
  src,
  onUpload,
}: {
  label: string;
  src: string;
  onUpload: (file: File) => Promise<void>;
}) {
  return (
    <div>
      <label className="block text-xs font-medium text-neutral-600">{label}</label>
      {src && <img src={src} alt={label} className="mt-1.5 h-32 w-full rounded-lg border border-neutral-200 object-cover" />}
      <label className="mt-2 flex cursor-pointer items-center justify-center gap-2 rounded-lg border border-neutral-300 bg-neutral-50 py-2 text-xs font-medium text-neutral-700 hover:bg-neutral-100">
        <Upload className="h-3.5 w-3.5" /> Upload / Replace Image
        <input
          type="file"
          accept="image/*"
          className="hidden"
          onChange={async (e) => {
            const f = e.target.files?.[0];
            if (f) await onUpload(f);
            e.target.value = "";
          }}
        />
      </label>
    </div>
  );
}

export default function AdminApp() {
  const {
    heroSlides,
    about,
    editorialStrip,
    extra,
    seasonLooks,
    services,
    gallery,
    reviews,
    faqs,
    included,
    houseAdditions,
    settings,
    refreshContent,
  } = useContent();

  const [session, setSession] = useState<any>(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [authError, setAuthError] = useState("");

  const [pageView, setPageView] = useState<PageView>("home");
  const [selected, setSelected] = useState<SelectedTarget>(null);
  const [statusMsg, setStatusMsg] = useState<{ type: "ok" | "err"; text: string } | null>(null);
  const [busy, setBusy] = useState(false);

  // Full editable state mirroring the entire website
  const [draftHero, setDraftHero] = useState(heroSlides);
  const [draftAbout, setDraftAbout] = useState(about);
  const [draftEditorial, setDraftEditorial] = useState(editorialStrip);
  const [draftExtra, setDraftExtra] = useState(extra);
  const [draftServices, setDraftServices] = useState(services);
  const [draftSeason, setDraftSeason] = useState(seasonLooks);
  const [draftGallery, setDraftGallery] = useState(gallery);
  const [draftReviews, setDraftReviews] = useState(reviews);
  const [draftFaqs, setDraftFaqs] = useState(faqs);
  const [draftIncluded, setDraftIncluded] = useState(included);
  const [draftSettings, setDraftSettings] = useState(settings);

  useEffect(() => {
    setDraftHero(heroSlides);
    setDraftAbout(about);
    setDraftEditorial(editorialStrip);
    setDraftExtra(extra);
    setDraftServices(services);
    setDraftSeason(seasonLooks);
    setDraftGallery(gallery);
    setDraftReviews(reviews);
    setDraftFaqs(faqs);
    setDraftIncluded(included);
    setDraftSettings(settings);
  }, [heroSlides, about, editorialStrip, extra, services, seasonLooks, gallery, reviews, faqs, included, settings]);

  useEffect(() => {
    if (!isSupabaseConfigured || !supabase) {
      setAuthLoading(false);
      return;
    }
    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session);
      setAuthLoading(false);
    });
    const { data: sub } = supabase.auth.onAuthStateChange((_event, sess) => {
      setSession(sess);
    });
    return () => sub.subscription.unsubscribe();
  }, []);

  const notify = (type: "ok" | "err", text: string) => {
    setStatusMsg({ type, text });
    setTimeout(() => setStatusMsg(null), 4500);
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!supabase) return;
    setAuthError("");
    setBusy(true);
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    setBusy(false);
    if (error) setAuthError(error.message);
  };

  const handleLogout = async () => {
    if (!supabase) return;
    await supabase.auth.signOut();
  };

  const formatBytes = (bytes: number) =>
    bytes < 1024 * 1024 ? `${Math.round(bytes / 1024)} KB` : `${(bytes / (1024 * 1024)).toFixed(2)} MB`;

  const deleteOldStorageImage = async (oldUrl?: string) => {
    if (!supabase || !oldUrl) return;
    const marker = "/storage/v1/object/public/site-media/";
    const idx = oldUrl.indexOf(marker);
    if (idx === -1) return;
    const oldPath = decodeURIComponent(oldUrl.slice(idx + marker.length).split("?")[0]);
    if (!oldPath) return;
    const { error: rmErr } = await supabase.storage.from("site-media").remove([oldPath]);
    if (rmErr) {
      notify("err", `Old image could not be deleted: ${rmErr.message}`);
      return;
    }
    await supabase.from("media_assets").delete().eq("storage_path", oldPath);
  };

  const uploadImage = async (file: File, oldUrl?: string): Promise<string | null> => {
    if (!supabase) return null;
    if (!file.type.startsWith("image/")) {
      notify("err", "Please select a valid image file.");
      return null;
    }
    if (file.size > 20 * 1024 * 1024) {
      notify("err", "Original image must be under 20MB.");
      return null;
    }
    setBusy(true);
    try {
      const { file: optimizedFile, originalSize, optimizedSize } = await optimizeImageToWebp(file, {
        maxDimension: 1920,
        quality: 0.82,
      });
      const path = `uploads/${Date.now()}-${optimizedFile.name.replace(/[^a-zA-Z0-9._-]/g, "_")}`;
      const { error } = await supabase.storage.from("site-media").upload(path, optimizedFile, {
        contentType: optimizedFile.type,
      });
      if (error) {
        notify("err", error.message);
        return null;
      }
      const { data } = supabase.storage.from("site-media").getPublicUrl(path);
      await supabase.from("media_assets").insert({
        file_name: optimizedFile.name,
        storage_path: path,
        public_url: data.publicUrl,
        mime_type: optimizedFile.type,
        file_size: optimizedSize,
      });
      await deleteOldStorageImage(oldUrl);
      notify(
        "ok",
        optimizedFile.type === "image/webp"
          ? `Converted to WebP & uploaded (${formatBytes(originalSize)} → ${formatBytes(optimizedSize)})`
          : "SVG uploaded!"
      );
      return data.publicUrl;
    } catch (err: any) {
      notify("err", err.message || "Image optimization failed.");
      return null;
    } finally {
      setBusy(false);
    }
  };

  const savePageSections = async (publish: boolean) => {
    if (!supabase) return;
    const now = new Date().toISOString();
    const extraPayload = { ...draftExtra, included: draftIncluded, houseAdditions };
    const rows = [
      { page_slug: "home", section_key: "hero_slides", draft_content: { slides: draftHero }, ...(publish ? { published_content: { slides: draftHero } } : {}), status: publish ? "published" : "draft", updated_at: now },
      { page_slug: "home", section_key: "about", draft_content: draftAbout, ...(publish ? { published_content: draftAbout } : {}), status: publish ? "published" : "draft", updated_at: now },
      { page_slug: "home", section_key: "editorial_strip", draft_content: draftEditorial, ...(publish ? { published_content: draftEditorial } : {}), status: publish ? "published" : "draft", updated_at: now },
      { page_slug: "home", section_key: "extra", draft_content: extraPayload, ...(publish ? { published_content: extraPayload } : {}), status: publish ? "published" : "draft", updated_at: now },
    ];
    const { error: secErr } = await supabase.from("page_sections").upsert(rows, { onConflict: "page_slug,section_key" });
    if (secErr) throw secErr;

    const { error: setErr } = await supabase.from("site_settings").upsert(
      {
        key: "global",
        draft_value: draftSettings,
        ...(publish ? { published_value: draftSettings } : {}),
        updated_at: now,
        updated_by: session?.user?.id,
      },
      { onConflict: "key" }
    );
    if (setErr) throw setErr;
  };

  const handleSaveDraft = async () => {
    if (!supabase) return;
    setBusy(true);
    try {
      await savePageSections(false);
      notify("ok", "Draft saved! Use Preview Draft to inspect before publishing.");
    } catch (err: any) {
      notify("err", err.message || "Failed to save draft.");
    } finally {
      setBusy(false);
    }
  };

  const handlePublish = async () => {
    if (!supabase) return;
    setBusy(true);
    try {
      await savePageSections(true);

      // Sync Services (replace cleanly)
      await supabase.from("services").delete().neq("id", "__never__");
      if (draftServices.length) {
        await supabase.from("services").insert(
          draftServices.map((s, idx) => ({
            id: s.id,
            number: s.number,
            name: s.name,
            category: s.category,
            subcategory: s.subcategory,
            image_url: s.image,
            description: s.description,
            services_list: s.services,
            price: s.price || null,
            price_note: s.priceNote || null,
            tag: s.tag || null,
            sort_order: idx,
            is_published: true,
          }))
        );
      }

      // Sync Season Looks (replace cleanly)
      await supabase.from("season_looks").delete().neq("index_label", "__never__");
      if (draftSeason.length) {
        await supabase.from("season_looks").insert(
          draftSeason.map((l, idx) => ({
            index_label: l.index || String(idx + 1).padStart(2, "0"),
            title: l.title,
            category: l.category,
            image_url: l.image,
            note: l.note,
            focal_point: l.focal || "50% 20%",
            sort_order: idx,
            is_published: true,
          }))
        );
      }

      // Sync Gallery Items (replace cleanly)
      await supabase.from("gallery_items").delete().neq("id", "__never__");
      if (draftGallery.length) {
        await supabase.from("gallery_items").insert(
          draftGallery.map((g, idx) => ({
            id: g.id,
            title: g.title,
            image_url: g.src,
            sort_order: idx,
            is_published: true,
          }))
        );
      }

      // Sync Reviews
      await supabase.from("reviews").delete().neq("author", "__never__");
      if (draftReviews.length) {
        await supabase.from("reviews").insert(
          draftReviews.map((r, idx) => ({
            author: r.name,
            role_or_event: r.type,
            location: r.location || "Calgary, AB",
            quote: r.quote,
            sort_order: idx,
            is_published: true,
          }))
        );
      }

      // Sync FAQs
      await supabase.from("faqs").delete().neq("question", "__never__");
      if (draftFaqs.length) {
        await supabase.from("faqs").insert(
          draftFaqs.map((f, idx) => ({
            category: f.category,
            question: f.question,
            answer: f.answer,
            sort_order: idx,
            is_published: true,
          }))
        );
      }

      await supabase.from("publication_logs").insert({
        published_by: session?.user?.id,
        summary: "Published full website updates",
        snapshot: { heroSlides: draftHero, about: draftAbout, editorialStrip: draftEditorial, extra: draftExtra, settings: draftSettings },
        status: "success",
      });

      await refreshContent();
      notify("ok", "All changes published live to your website!");
    } catch (err: any) {
      notify("err", err.message || "Publish failed.");
    } finally {
      setBusy(false);
    }
  };

  if (authLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-neutral-50 font-sans text-neutral-900">
        <Loader2 className="h-6 w-6 animate-spin" />
      </div>
    );
  }

  if (!isSupabaseConfigured) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-neutral-50 p-6 font-sans text-neutral-900">
        <div className="max-w-md rounded-xl border border-neutral-200 bg-white p-8 shadow-sm">
          <h1 className="text-xl font-semibold">Supabase Setup Required</h1>
          <p className="mt-2 text-sm text-neutral-600">
            Add <code className="rounded bg-neutral-100 px-1 py-0.5 text-xs">VITE_SUPABASE_URL</code> and{" "}
            <code className="rounded bg-neutral-100 px-1 py-0.5 text-xs">VITE_SUPABASE_ANON_KEY</code> to{" "}
            <code className="rounded bg-neutral-100 px-1 py-0.5 text-xs">.env</code>.
          </p>
        </div>
      </div>
    );
  }

  if (!session) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-neutral-50 p-6 font-sans text-neutral-900">
        <form onSubmit={handleLogin} className="w-full max-w-sm rounded-xl border border-neutral-200 bg-white p-8 shadow-sm">
          <p className="text-xs font-medium uppercase tracking-wider text-neutral-400">Abel Look CMS</p>
          <h1 className="mt-1 text-2xl font-semibold">Admin Sign In</h1>
          {authError && <p className="mt-4 rounded-lg bg-red-50 p-3 text-xs text-red-600">{authError}</p>}
          <div className="mt-6 space-y-4">
            <div>
              <label className="block text-xs font-medium text-neutral-600">Email</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="mt-1 w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm outline-none focus:border-neutral-900"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-neutral-600">Password</label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="mt-1 w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm outline-none focus:border-neutral-900"
              />
            </div>
            <button
              type="submit"
              disabled={busy}
              className="w-full rounded-lg bg-neutral-900 py-2.5 text-sm font-medium text-white hover:bg-neutral-800 disabled:opacity-50"
            >
              {busy ? "Signing in..." : "Sign In"}
            </button>
          </div>
        </form>
      </div>
    );
  }

  return (
    <div className="flex h-screen flex-col bg-neutral-100 font-sans text-neutral-900">
      {/* Top Bar */}
      <header className="flex h-14 shrink-0 items-center justify-between border-b border-neutral-200 bg-white px-4">
        <div className="flex items-center gap-3">
          <span className="text-sm font-semibold tracking-tight">Abel Look CMS</span>
          <div className="flex rounded-lg bg-neutral-100 p-1">
            {(["home", "gallery", "pricing", "faq"] as PageView[]).map((p) => (
              <button
                key={p}
                onClick={() => {
                  setPageView(p);
                  setSelected(null);
                }}
                className={`rounded-md px-3 py-1 text-xs font-medium capitalize transition ${
                  pageView === p ? "bg-white text-neutral-900 shadow-sm" : "text-neutral-500 hover:text-neutral-900"
                }`}
              >
                {p}
              </button>
            ))}
          </div>
          <button
            onClick={() => setSelected({ type: "settings" })}
            className="rounded-md border border-neutral-200 px-3 py-1 text-xs font-medium text-neutral-600 hover:bg-neutral-50"
          >
            Settings &amp; SEO
          </button>
        </div>

        <div className="flex items-center gap-2">
          {statusMsg && (
            <span
              className={`rounded-md px-3 py-1 text-xs font-medium ${
                statusMsg.type === "ok" ? "bg-emerald-50 text-emerald-700" : "bg-red-50 text-red-700"
              }`}
            >
              {statusMsg.text}
            </span>
          )}
          <button
            onClick={handleSaveDraft}
            disabled={busy}
            className="inline-flex items-center gap-1.5 rounded-lg border border-neutral-200 px-3 py-1.5 text-xs font-medium text-neutral-700 hover:bg-neutral-50"
          >
            <Save className="h-3.5 w-3.5" /> Save Draft
          </button>
          <a
            href="/?preview=true"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg border border-neutral-200 px-3 py-1.5 text-xs font-medium text-neutral-700 hover:bg-neutral-50"
          >
            <Eye className="h-3.5 w-3.5" /> Preview
          </a>
          <a
            href="/"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg border border-neutral-200 px-3 py-1.5 text-xs font-medium text-neutral-700 hover:bg-neutral-50"
          >
            <ExternalLink className="h-3.5 w-3.5" /> Live Site
          </a>
          <button
            onClick={handlePublish}
            disabled={busy}
            className="inline-flex items-center gap-1.5 rounded-lg bg-neutral-900 px-4 py-1.5 text-xs font-medium text-white hover:bg-neutral-800 disabled:opacity-50"
          >
            {busy ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Check className="h-3.5 w-3.5" />}
            Publish Live
          </button>
          <button
            onClick={handleLogout}
            className="rounded-lg p-1.5 text-neutral-400 hover:bg-neutral-100 hover:text-neutral-700"
            title="Logout"
          >
            <LogOut className="h-4 w-4" />
          </button>
        </div>
      </header>

      {/* Main Editor Canvas + Inspector */}
      <div className="flex flex-1 overflow-hidden">
        <div className="flex-1 overflow-y-auto p-6">
          <div className="mx-auto max-w-5xl overflow-hidden rounded-xl border border-neutral-200 bg-[#FAFAF8] shadow-sm">
            <div className="flex items-center justify-between border-b border-neutral-200 bg-neutral-50 px-4 py-2 text-xs text-neutral-500">
              <span className="flex items-center gap-1.5">
                <MousePointerClick className="h-3.5 w-3.5" /> Click any section, text, card, or image below to edit and upload replacements
              </span>
              <span className="font-medium capitalize text-neutral-700">{pageView} Page</span>
            </div>

            {pageView === "home" && (
              <div className="divide-y divide-neutral-200">
                {/* 1. HERO */}
                <div className="p-6">
                  <div className="mb-3 flex items-center justify-between">
                    <button
                      onClick={() => setSelected({ type: "heroHeader" })}
                      className="text-left text-[11px] font-semibold uppercase tracking-wider text-neutral-500 hover:text-blue-600"
                    >
                      1. Hero Section — Eyebrow: "{draftExtra.heroEyebrow}" (Click to edit)
                    </button>
                    <button
                      onClick={() => {
                        const next = [
                          ...draftHero,
                          {
                            image: draftHero[0]?.image || "",
                            alt: "New Hero Slide",
                            focal: "object-[center_25%]",
                            line1: "NEW HEADING",
                            italic: "SUBTITLE",
                          },
                        ];
                        setDraftHero(next);
                        setSelected({ type: "hero", index: next.length - 1 });
                      }}
                      className="inline-flex items-center gap-1 rounded-md border border-neutral-300 bg-white px-2.5 py-1 text-xs font-medium hover:bg-neutral-50"
                    >
                      <Plus className="h-3 w-3" /> Add Slide
                    </button>
                  </div>
                  <div className="grid gap-4 sm:grid-cols-3">
                    {draftHero.map((slide, idx) => (
                      <div
                        key={idx}
                        onClick={() => setSelected({ type: "hero", index: idx })}
                        className={`relative cursor-pointer overflow-hidden rounded-lg border-2 transition ${
                          selected?.type === "hero" && selected.index === idx ? "border-blue-600" : "border-transparent hover:border-blue-400"
                        }`}
                      >
                        <img src={slide.image} alt={slide.alt} className="h-44 w-full object-cover" />
                        <div className="absolute inset-0 flex flex-col justify-end bg-black/40 p-4 text-white">
                          <p className="text-xs uppercase tracking-widest opacity-85">{slide.line1}</p>
                          <p className="text-lg font-medium italic">{slide.italic}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* 2. PORTFOLIO GALLERY / SEASON LOOKS */}
                <div className="p-6">
                  <div className="mb-3 flex items-center justify-between">
                    <div onClick={() => setSelected({ type: "seasonHeader" })} className="cursor-pointer hover:text-blue-600">
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-neutral-500">
                        2. Portfolio Gallery Carousel (Click heading to edit text)
                      </p>
                      <h3 className="text-lg font-semibold">{draftExtra.seasonHeading}</h3>
                    </div>
                    <button
                      onClick={() => {
                        const next = [
                          ...draftSeason,
                          {
                            index: String(draftSeason.length + 1).padStart(2, "0"),
                            title: "New Signature Look",
                            category: "Bridal",
                            image: draftSeason[0]?.image || "",
                            note: "Editorial look",
                            focal: "50% 20%",
                          },
                        ];
                        setDraftSeason(next);
                        setSelected({ type: "season", index: next.length - 1 });
                      }}
                      className="inline-flex items-center gap-1 rounded-md border border-neutral-300 bg-white px-2.5 py-1 text-xs font-medium hover:bg-neutral-50"
                    >
                      <Plus className="h-3 w-3" /> Add Look
                    </button>
                  </div>
                  <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                    {draftSeason.map((look, idx) => (
                      <div
                        key={idx}
                        onClick={() => setSelected({ type: "season", index: idx })}
                        className={`cursor-pointer overflow-hidden rounded-lg border-2 bg-white transition ${
                          selected?.type === "season" && selected.index === idx ? "border-blue-600" : "border-neutral-200 hover:border-blue-400"
                        }`}
                      >
                        <img src={look.image} alt={look.title} className="h-36 w-full object-cover" />
                        <div className="p-2.5">
                          <p className="text-xs font-medium truncate">{look.title}</p>
                          <p className="text-[11px] text-neutral-500">{look.category}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* 3. ABOUT SECTION */}
                <div
                  onClick={() => setSelected({ type: "about" })}
                  className={`cursor-pointer p-6 transition ${
                    selected?.type === "about" ? "bg-blue-50/40 ring-2 ring-inset ring-blue-600" : "hover:bg-neutral-50"
                  }`}
                >
                  <p className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-neutral-500">
                    3. About Section (Click to edit text &amp; upload both images)
                  </p>
                  <div className="grid items-center gap-6 md:grid-cols-12">
                    <div className="space-y-2 md:col-span-7">
                      <p className="text-xs uppercase tracking-widest text-neutral-400">{draftAbout.eyebrow}</p>
                      <h2 className="text-2xl font-semibold">
                        {draftAbout.headingPrefix}
                        <span className="italic">{draftAbout.headingItalic}</span>
                        {draftAbout.headingSuffix}
                      </h2>
                      <p className="text-sm text-neutral-600 line-clamp-2">{draftAbout.para1}</p>
                      <p className="text-xs italic text-neutral-500">"{draftAbout.quote}"</p>
                    </div>
                    <div className="flex gap-3 md:col-span-5">
                      <img src={draftAbout.mainImage} alt="About Main" className="h-36 w-28 rounded-lg object-cover" />
                      <img src={draftAbout.smallImage} alt="About Detail" className="h-24 w-20 self-end rounded-lg object-cover" />
                    </div>
                  </div>
                </div>

                {/* 4. SERVICES & ARTISTRY */}
                <div className="p-6">
                  <div className="mb-3 flex items-center justify-between">
                    <div onClick={() => setSelected({ type: "servicesHeader" })} className="cursor-pointer hover:text-blue-600">
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-neutral-500">
                        4. Services &amp; Artistry (Click heading or any service card)
                      </p>
                      <h3 className="text-lg font-semibold">{draftExtra.servicesHeading}</h3>
                    </div>
                  </div>
                  <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    {draftServices.map((svc, idx) => (
                      <div
                        key={svc.id}
                        onClick={() => setSelected({ type: "service", index: idx })}
                        className={`cursor-pointer overflow-hidden rounded-lg border-2 bg-white transition ${
                          selected?.type === "service" && selected.index === idx ? "border-blue-600" : "border-neutral-200 hover:border-blue-400"
                        }`}
                      >
                        <img src={svc.image} alt={svc.name} className="h-32 w-full object-cover" />
                        <div className="p-3">
                          <p className="text-xs font-semibold truncate">{svc.name}</p>
                          <p className="text-[11px] text-neutral-500">{svc.price || "Custom"}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* 5. AI CONSULTANCY */}
                <div
                  onClick={() => setSelected({ type: "ai" })}
                  className={`cursor-pointer bg-[#F5F4F0] p-6 text-center transition ${
                    selected?.type === "ai" ? "ring-2 ring-inset ring-blue-600" : "hover:bg-neutral-100"
                  }`}
                >
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-neutral-500">
                    5. AI Atelier Concierge (Click to edit)
                  </p>
                  <h3 className="mt-1 text-xl font-semibold">
                    {draftExtra.aiHeadingPrefix}
                    <span className="italic">{draftExtra.aiHeadingItalic}</span>
                  </h3>
                  <p className="mt-1 text-xs text-neutral-500">{draftExtra.aiPlaceholder}</p>
                </div>

                {/* 6. BRIDAL BOOKING / EDITORIAL STRIP */}
                <div
                  onClick={() => setSelected({ type: "editorial" })}
                  className={`cursor-pointer bg-[#35292d] p-6 text-[#f2e4d4] transition ${
                    selected?.type === "editorial" ? "ring-4 ring-inset ring-blue-500" : "hover:opacity-95"
                  }`}
                >
                  <p className="text-[11px] font-semibold uppercase tracking-wider opacity-70">
                    6. Bridal Booking Strip (Click to edit text &amp; upload both images)
                  </p>
                  <div className="mt-3 grid items-center gap-6 md:grid-cols-12">
                    <div className="md:col-span-7">
                      <p className="text-[10px] uppercase tracking-widest opacity-60">{draftEditorial.eyebrow}</p>
                      <h2 className="mt-1 text-2xl font-semibold">
                        {draftEditorial.headingPrefix}
                        <span className="italic">{draftEditorial.headingItalic}</span>
                      </h2>
                      <p className="mt-2 text-sm opacity-80 line-clamp-2">{draftEditorial.description}</p>
                    </div>
                    <div className="flex gap-3 md:col-span-5">
                      <img src={draftEditorial.image1} alt="Editorial 1" className="h-32 w-24 rounded object-cover" />
                      <img src={draftEditorial.image2} alt="Editorial 2" className="h-32 w-24 rounded object-cover" />
                    </div>
                  </div>
                </div>

                {/* 7. REVIEWS */}
                <div className="p-6">
                  <div className="mb-3 flex items-center justify-between">
                    <div onClick={() => setSelected({ type: "reviewsHeader" })} className="cursor-pointer hover:text-blue-600">
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-neutral-500">
                        7. Client Reviews (Click heading or any card)
                      </p>
                      <h3 className="text-lg font-semibold">
                        {draftExtra.reviewsHeadingPrefix}
                        <span className="italic">{draftExtra.reviewsHeadingItalic}</span>
                      </h3>
                    </div>
                    <button
                      onClick={() => {
                        const next = [
                          ...draftReviews,
                          { name: "New Client", type: "Bridal Makeup", location: "Calgary, AB", quote: "Amazing experience!" },
                        ];
                        setDraftReviews(next);
                        setSelected({ type: "review", index: next.length - 1 });
                      }}
                      className="inline-flex items-center gap-1 rounded-md border border-neutral-300 bg-white px-2.5 py-1 text-xs font-medium hover:bg-neutral-50"
                    >
                      <Plus className="h-3 w-3" /> Add Review
                    </button>
                  </div>
                  <div className="grid gap-3 sm:grid-cols-3">
                    {draftReviews.map((rev, idx) => (
                      <div
                        key={idx}
                        onClick={() => setSelected({ type: "review", index: idx })}
                        className={`cursor-pointer rounded-lg border bg-white p-4 transition ${
                          selected?.type === "review" && selected.index === idx ? "border-blue-600" : "border-neutral-200 hover:border-blue-400"
                        }`}
                      >
                        <p className="text-xs italic text-neutral-600 line-clamp-3">"{rev.quote}"</p>
                        <p className="mt-2 text-xs font-semibold">{rev.name}</p>
                        <p className="text-[11px] text-neutral-400">{rev.type} · {rev.location}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* 8. CONTACT SECTION */}
                <div
                  onClick={() => setSelected({ type: "contact" })}
                  className={`cursor-pointer p-6 transition ${
                    selected?.type === "contact" ? "bg-blue-50/40 ring-2 ring-inset ring-blue-600" : "hover:bg-neutral-50"
                  }`}
                >
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-neutral-500">
                    8. Contact Section (Click to edit)
                  </p>
                  <h3 className="mt-1 text-xl font-semibold">
                    {draftExtra.contactHeadingPrefix}
                    <span className="italic">{draftExtra.contactHeadingItalic}</span>
                  </h3>
                  <p className="mt-1 text-xs text-neutral-600">{draftExtra.contactDescription}</p>
                </div>

                {/* 9. FOOTER CTA BANNER */}
                <div
                  onClick={() => setSelected({ type: "footer" })}
                  className={`relative cursor-pointer overflow-hidden bg-[#35292d] p-8 text-[#f2e4d4] transition ${
                    selected?.type === "footer" ? "ring-4 ring-inset ring-blue-500" : "hover:opacity-95"
                  }`}
                >
                  <img src={draftExtra.footerBgImage} alt="" className="absolute inset-0 h-full w-full object-cover opacity-35" />
                  <div className="relative z-10">
                    <p className="text-[11px] font-semibold uppercase tracking-wider opacity-75">
                      9. Footer CTA Banner (Click to edit text &amp; background image)
                    </p>
                    <p className="mt-2 text-xs uppercase tracking-widest opacity-60">{draftExtra.footerEyebrow}</p>
                    <h3 className="mt-1 text-2xl font-semibold">
                      {draftExtra.footerLine1} / {draftExtra.footerLine2}
                    </h3>
                  </div>
                </div>
              </div>
            )}

            {pageView === "gallery" && (
              <div className="p-6">
                <div className="mb-4 flex items-center justify-between">
                  <div onClick={() => setSelected({ type: "galleryHeader" })} className="cursor-pointer hover:text-blue-600">
                    <p className="text-xs font-semibold uppercase tracking-wider text-neutral-400">Gallery Page (Click to edit heading)</p>
                    <h2 className="text-xl font-semibold">{draftExtra.galleryHeading} ({draftGallery.length} looks)</h2>
                  </div>
                  <button
                    onClick={() => {
                      const next = [...draftGallery, { id: `look-${Date.now()}`, src: draftGallery[0]?.src || "", title: "New Look" }];
                      setDraftGallery(next);
                      setSelected({ type: "gallery", index: next.length - 1 });
                    }}
                    className="inline-flex items-center gap-1 rounded-lg bg-neutral-900 px-3 py-1.5 text-xs font-medium text-white"
                  >
                    <Plus className="h-3.5 w-3.5" /> Add Look
                  </button>
                </div>
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                  {draftGallery.map((item, idx) => (
                    <div
                      key={item.id}
                      onClick={() => setSelected({ type: "gallery", index: idx })}
                      className={`cursor-pointer overflow-hidden rounded-lg border-2 bg-white transition ${
                        selected?.type === "gallery" && selected.index === idx ? "border-blue-600" : "border-neutral-200 hover:border-blue-400"
                      }`}
                    >
                      <img src={item.src} alt={item.title} className="h-40 w-full object-cover" />
                      <p className="truncate p-2 text-xs font-medium">{item.title}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {pageView === "pricing" && (
              <div className="p-6 space-y-6">
                <div className="flex items-center justify-between">
                  <div onClick={() => setSelected({ type: "pricingHeader" })} className="cursor-pointer hover:text-blue-600">
                    <p className="text-xs font-semibold uppercase tracking-wider text-neutral-400">Pricing Page (Click to edit header &amp; badge)</p>
                    <h2 className="text-xl font-semibold">{draftExtra.pricingEyebrow} · {draftExtra.pricingBadge}</h2>
                  </div>
                  <button
                    onClick={() => {
                      const next = [
                        ...draftServices,
                        {
                          id: `service-${Date.now()}`,
                          number: String(draftServices.length + 1).padStart(2, "0"),
                          name: "New Service Package",
                          category: "Main Makeup" as const,
                          subcategory: "Bridal & Editorial",
                          image: draftServices[0]?.image || "",
                          description: "Describe this service package.",
                          services: ["Full consultation", "Custom styling"],
                          price: "from $250",
                          priceNote: "Atelier Session",
                        },
                      ];
                      setDraftServices(next);
                      setSelected({ type: "service", index: next.length - 1 });
                    }}
                    className="inline-flex items-center gap-1 rounded-lg bg-neutral-900 px-3 py-1.5 text-xs font-medium text-white"
                  >
                    <Plus className="h-3.5 w-3.5" /> Add Service
                  </button>
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  {draftServices.map((svc, idx) => (
                    <div
                      key={svc.id}
                      onClick={() => setSelected({ type: "service", index: idx })}
                      className={`flex cursor-pointer gap-4 rounded-lg border-2 bg-white p-4 transition ${
                        selected?.type === "service" && selected.index === idx ? "border-blue-600" : "border-neutral-200 hover:border-blue-400"
                      }`}
                    >
                      <img src={svc.image} alt={svc.name} className="h-24 w-24 shrink-0 rounded-md object-cover" />
                      <div>
                        <p className="text-sm font-semibold">{svc.name}</p>
                        <p className="text-xs text-neutral-500">{svc.price || "Custom"} · {svc.priceNote}</p>
                        <p className="mt-1 text-xs text-neutral-600 line-clamp-2">{svc.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {pageView === "faq" && (
              <div className="p-6 space-y-4">
                <div
                  onClick={() => setSelected({ type: "faqHeader" })}
                  className="cursor-pointer overflow-hidden rounded-lg border border-neutral-200 bg-white p-4 hover:border-blue-400"
                >
                  <p className="text-xs font-semibold uppercase tracking-wider text-neutral-400">
                    FAQ Header &amp; Hero Image (Click to edit &amp; upload image)
                  </p>
                  <div className="mt-2 flex items-center gap-4">
                    <img src={draftExtra.faqHeroImage} alt="FAQ Hero" className="h-20 w-36 rounded object-cover" />
                    <h2 className="text-2xl font-semibold">{draftExtra.faqTitle}</h2>
                  </div>
                </div>
                <div className="flex justify-end">
                  <button
                    onClick={() => {
                      const next = [...draftFaqs, { category: "Bridal Bookings" as const, question: "New Question?", answer: "Answer here." }];
                      setDraftFaqs(next);
                      setSelected({ type: "faq", index: next.length - 1 });
                    }}
                    className="inline-flex items-center gap-1 rounded-lg bg-neutral-900 px-3 py-1.5 text-xs font-medium text-white"
                  >
                    <Plus className="h-3.5 w-3.5" /> Add FAQ
                  </button>
                </div>
                {draftFaqs.map((f, idx) => (
                  <div
                    key={idx}
                    onClick={() => setSelected({ type: "faq", index: idx })}
                    className={`cursor-pointer rounded-lg border-2 bg-white p-4 transition ${
                      selected?.type === "faq" && selected.index === idx ? "border-blue-600" : "border-neutral-200 hover:border-blue-400"
                    }`}
                  >
                    <p className="text-[11px] font-medium uppercase text-neutral-400">{f.category}</p>
                    <p className="text-sm font-semibold">{f.question}</p>
                    <p className="mt-1 text-xs text-neutral-600">{f.answer}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Right Inspector Panel */}
        {selected && (
          <aside className="w-80 shrink-0 overflow-y-auto border-l border-neutral-200 bg-white p-5">
            <div className="flex items-center justify-between border-b border-neutral-100 pb-3">
              <h3 className="text-sm font-semibold capitalize">Edit {selected.type}</h3>
              <button onClick={() => setSelected(null)} className="rounded p-1 text-neutral-400 hover:bg-neutral-100">
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-4 space-y-4">
              {selected.type === "heroHeader" && (
                <div>
                  <label className="block text-xs font-medium text-neutral-600">Hero Eyebrow</label>
                  <input
                    value={draftExtra.heroEyebrow}
                    onChange={(e) => setDraftExtra({ ...draftExtra, heroEyebrow: e.target.value })}
                    className="mt-1 w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm"
                  />
                </div>
              )}

              {selected.type === "hero" && (() => {
                const slide = draftHero[selected.index];
                if (!slide) return null;
                return (
                  <>
                    <div>
                      <label className="block text-xs font-medium text-neutral-600">Line 1</label>
                      <input
                        value={slide.line1}
                        onChange={(e) => {
                          const next = [...draftHero];
                          next[selected.index] = { ...slide, line1: e.target.value };
                          setDraftHero(next);
                        }}
                        className="mt-1 w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-neutral-600">Italic Word</label>
                      <input
                        value={slide.italic}
                        onChange={(e) => {
                          const next = [...draftHero];
                          next[selected.index] = { ...slide, italic: e.target.value };
                          setDraftHero(next);
                        }}
                        className="mt-1 w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm"
                      />
                    </div>
                    <ImageField
                      label="Slide Image"
                      src={slide.image}
                      onUpload={async (f) => {
                        const url = await uploadImage(f, slide.image);
                        if (url) {
                          const next = [...draftHero];
                          next[selected.index] = { ...slide, image: url };
                          setDraftHero(next);
                        }
                      }}
                    />
                    {draftHero.length > 1 && (
                      <button
                        onClick={() => {
                          setDraftHero(draftHero.filter((_, i) => i !== selected.index));
                          setSelected(null);
                        }}
                        className="flex w-full items-center justify-center gap-1.5 rounded-lg bg-red-50 py-2 text-xs font-medium text-red-600 hover:bg-red-100"
                      >
                        <Trash2 className="h-3.5 w-3.5" /> Delete Slide
                      </button>
                    )}
                  </>
                );
              })()}

              {selected.type === "seasonHeader" && (
                <>
                  <div>
                    <label className="block text-xs font-medium text-neutral-600">Eyebrow</label>
                    <input
                      value={draftExtra.seasonEyebrow}
                      onChange={(e) => setDraftExtra({ ...draftExtra, seasonEyebrow: e.target.value })}
                      className="mt-1 w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-neutral-600">Heading</label>
                    <input
                      value={draftExtra.seasonHeading}
                      onChange={(e) => setDraftExtra({ ...draftExtra, seasonHeading: e.target.value })}
                      className="mt-1 w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-neutral-600">Description</label>
                    <textarea
                      rows={3}
                      value={draftExtra.seasonDescription}
                      onChange={(e) => setDraftExtra({ ...draftExtra, seasonDescription: e.target.value })}
                      className="mt-1 w-full rounded-lg border border-neutral-300 p-2.5 text-sm"
                    />
                  </div>
                </>
              )}

              {selected.type === "season" && (() => {
                const look = draftSeason[selected.index];
                if (!look) return null;
                return (
                  <>
                    <div>
                      <label className="block text-xs font-medium text-neutral-600">Title</label>
                      <input
                        value={look.title}
                        onChange={(e) => {
                          const next = [...draftSeason];
                          next[selected.index] = { ...look, title: e.target.value };
                          setDraftSeason(next);
                        }}
                        className="mt-1 w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-neutral-600">Category</label>
                      <input
                        value={look.category}
                        onChange={(e) => {
                          const next = [...draftSeason];
                          next[selected.index] = { ...look, category: e.target.value };
                          setDraftSeason(next);
                        }}
                        className="mt-1 w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-neutral-600">Note</label>
                      <input
                        value={look.note}
                        onChange={(e) => {
                          const next = [...draftSeason];
                          next[selected.index] = { ...look, note: e.target.value };
                          setDraftSeason(next);
                        }}
                        className="mt-1 w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm"
                      />
                    </div>
                    <ImageField
                      label="Look Image"
                      src={look.image}
                      onUpload={async (f) => {
                        const url = await uploadImage(f, look.image);
                        if (url) {
                          const next = [...draftSeason];
                          next[selected.index] = { ...look, image: url };
                          setDraftSeason(next);
                        }
                      }}
                    />
                    <button
                      onClick={() => {
                        setDraftSeason(draftSeason.filter((_, i) => i !== selected.index));
                        setSelected(null);
                      }}
                      className="flex w-full items-center justify-center gap-1.5 rounded-lg bg-red-50 py-2 text-xs font-medium text-red-600 hover:bg-red-100"
                    >
                      <Trash2 className="h-3.5 w-3.5" /> Delete Look
                    </button>
                  </>
                );
              })()}

              {selected.type === "about" && (
                <>
                  <div>
                    <label className="block text-xs font-medium text-neutral-600">Eyebrow</label>
                    <input
                      value={draftAbout.eyebrow}
                      onChange={(e) => setDraftAbout({ ...draftAbout, eyebrow: e.target.value })}
                      className="mt-1 w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-neutral-600">Heading Italic Word</label>
                    <input
                      value={draftAbout.headingItalic}
                      onChange={(e) => setDraftAbout({ ...draftAbout, headingItalic: e.target.value })}
                      className="mt-1 w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-neutral-600">Paragraph 1</label>
                    <textarea
                      rows={3}
                      value={draftAbout.para1}
                      onChange={(e) => setDraftAbout({ ...draftAbout, para1: e.target.value })}
                      className="mt-1 w-full rounded-lg border border-neutral-300 p-2 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-neutral-600">Paragraph 2</label>
                    <textarea
                      rows={3}
                      value={draftAbout.para2}
                      onChange={(e) => setDraftAbout({ ...draftAbout, para2: e.target.value })}
                      className="mt-1 w-full rounded-lg border border-neutral-300 p-2 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-neutral-600">Paragraph 3</label>
                    <textarea
                      rows={3}
                      value={draftAbout.para3}
                      onChange={(e) => setDraftAbout({ ...draftAbout, para3: e.target.value })}
                      className="mt-1 w-full rounded-lg border border-neutral-300 p-2 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-neutral-600">Quote</label>
                    <input
                      value={draftAbout.quote}
                      onChange={(e) => setDraftAbout({ ...draftAbout, quote: e.target.value })}
                      className="mt-1 w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm"
                    />
                  </div>
                  <ImageField
                    label="Main Portrait Image"
                    src={draftAbout.mainImage}
                    onUpload={async (f) => {
                      const url = await uploadImage(f, draftAbout.mainImage);
                      if (url) setDraftAbout({ ...draftAbout, mainImage: url });
                    }}
                  />
                  <ImageField
                    label="Small Detail Image"
                    src={draftAbout.smallImage}
                    onUpload={async (f) => {
                      const url = await uploadImage(f, draftAbout.smallImage);
                      if (url) setDraftAbout({ ...draftAbout, smallImage: url });
                    }}
                  />
                </>
              )}

              {selected.type === "servicesHeader" && (
                <>
                  <div>
                    <label className="block text-xs font-medium text-neutral-600">Eyebrow</label>
                    <input
                      value={draftExtra.servicesEyebrow}
                      onChange={(e) => setDraftExtra({ ...draftExtra, servicesEyebrow: e.target.value })}
                      className="mt-1 w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-neutral-600">Heading</label>
                    <input
                      value={draftExtra.servicesHeading}
                      onChange={(e) => setDraftExtra({ ...draftExtra, servicesHeading: e.target.value })}
                      className="mt-1 w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm"
                    />
                  </div>
                </>
              )}

              {selected.type === "service" && (() => {
                const svc = draftServices[selected.index];
                if (!svc) return null;
                return (
                  <>
                    <div>
                      <label className="block text-xs font-medium text-neutral-600">Service Name</label>
                      <input
                        value={svc.name}
                        onChange={(e) => {
                          const next = [...draftServices];
                          next[selected.index] = { ...svc, name: e.target.value };
                          setDraftServices(next);
                        }}
                        className="mt-1 w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-neutral-600">Price</label>
                      <input
                        value={svc.price || ""}
                        onChange={(e) => {
                          const next = [...draftServices];
                          next[selected.index] = { ...svc, price: e.target.value };
                          setDraftServices(next);
                        }}
                        className="mt-1 w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-neutral-600">Price Note</label>
                      <input
                        value={svc.priceNote || ""}
                        onChange={(e) => {
                          const next = [...draftServices];
                          next[selected.index] = { ...svc, priceNote: e.target.value };
                          setDraftServices(next);
                        }}
                        className="mt-1 w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-neutral-600">Description</label>
                      <textarea
                        rows={4}
                        value={svc.description}
                        onChange={(e) => {
                          const next = [...draftServices];
                          next[selected.index] = { ...svc, description: e.target.value };
                          setDraftServices(next);
                        }}
                        className="mt-1 w-full rounded-lg border border-neutral-300 p-2.5 text-sm"
                      />
                    </div>
                    <ImageField
                      label="Service Image"
                      src={svc.image}
                      onUpload={async (f) => {
                        const url = await uploadImage(f, svc.image);
                        if (url) {
                          const next = [...draftServices];
                          next[selected.index] = { ...svc, image: url };
                          setDraftServices(next);
                        }
                      }}
                    />
                    <button
                      onClick={() => {
                        setDraftServices(draftServices.filter((_, i) => i !== selected.index));
                        setSelected(null);
                      }}
                      className="flex w-full items-center justify-center gap-1.5 rounded-lg bg-red-50 py-2 text-xs font-medium text-red-600 hover:bg-red-100"
                    >
                      <Trash2 className="h-3.5 w-3.5" /> Delete Service
                    </button>
                  </>
                );
              })()}

              {selected.type === "ai" && (
                <>
                  <div>
                    <label className="block text-xs font-medium text-neutral-600">Eyebrow</label>
                    <input
                      value={draftExtra.aiEyebrow}
                      onChange={(e) => setDraftExtra({ ...draftExtra, aiEyebrow: e.target.value })}
                      className="mt-1 w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-neutral-600">Heading Italic</label>
                    <input
                      value={draftExtra.aiHeadingItalic}
                      onChange={(e) => setDraftExtra({ ...draftExtra, aiHeadingItalic: e.target.value })}
                      className="mt-1 w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-neutral-600">Input Placeholder</label>
                    <input
                      value={draftExtra.aiPlaceholder}
                      onChange={(e) => setDraftExtra({ ...draftExtra, aiPlaceholder: e.target.value })}
                      className="mt-1 w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm"
                    />
                  </div>
                </>
              )}

              {selected.type === "editorial" && (
                <>
                  <div>
                    <label className="block text-xs font-medium text-neutral-600">Eyebrow</label>
                    <input
                      value={draftEditorial.eyebrow}
                      onChange={(e) => setDraftEditorial({ ...draftEditorial, eyebrow: e.target.value })}
                      className="mt-1 w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-neutral-600">Description</label>
                    <textarea
                      rows={4}
                      value={draftEditorial.description}
                      onChange={(e) => setDraftEditorial({ ...draftEditorial, description: e.target.value })}
                      className="mt-1 w-full rounded-lg border border-neutral-300 p-2.5 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-neutral-600">Button Label</label>
                    <input
                      value={draftEditorial.ctaLabel}
                      onChange={(e) => setDraftEditorial({ ...draftEditorial, ctaLabel: e.target.value })}
                      className="mt-1 w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm"
                    />
                  </div>
                  <ImageField
                    label="Left Editorial Image"
                    src={draftEditorial.image1}
                    onUpload={async (f) => {
                      const url = await uploadImage(f, draftEditorial.image1);
                      if (url) setDraftEditorial({ ...draftEditorial, image1: url });
                    }}
                  />
                  <ImageField
                    label="Right Editorial Image"
                    src={draftEditorial.image2}
                    onUpload={async (f) => {
                      const url = await uploadImage(f, draftEditorial.image2);
                      if (url) setDraftEditorial({ ...draftEditorial, image2: url });
                    }}
                  />
                </>
              )}

              {selected.type === "reviewsHeader" && (
                <>
                  <div>
                    <label className="block text-xs font-medium text-neutral-600">Eyebrow</label>
                    <input
                      value={draftExtra.reviewsEyebrow}
                      onChange={(e) => setDraftExtra({ ...draftExtra, reviewsEyebrow: e.target.value })}
                      className="mt-1 w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-neutral-600">Subtitle</label>
                    <textarea
                      rows={3}
                      value={draftExtra.reviewsSubtitle}
                      onChange={(e) => setDraftExtra({ ...draftExtra, reviewsSubtitle: e.target.value })}
                      className="mt-1 w-full rounded-lg border border-neutral-300 p-2.5 text-sm"
                    />
                  </div>
                </>
              )}

              {selected.type === "review" && (() => {
                const rev = draftReviews[selected.index];
                if (!rev) return null;
                return (
                  <>
                    <div>
                      <label className="block text-xs font-medium text-neutral-600">Client Name</label>
                      <input
                        value={rev.name}
                        onChange={(e) => {
                          const next = [...draftReviews];
                          next[selected.index] = { ...rev, name: e.target.value };
                          setDraftReviews(next);
                        }}
                        className="mt-1 w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-neutral-600">Service / Event</label>
                      <input
                        value={rev.type}
                        onChange={(e) => {
                          const next = [...draftReviews];
                          next[selected.index] = { ...rev, type: e.target.value };
                          setDraftReviews(next);
                        }}
                        className="mt-1 w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-neutral-600">Location</label>
                      <input
                        value={rev.location}
                        onChange={(e) => {
                          const next = [...draftReviews];
                          next[selected.index] = { ...rev, location: e.target.value };
                          setDraftReviews(next);
                        }}
                        className="mt-1 w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-neutral-600">Quote</label>
                      <textarea
                        rows={4}
                        value={rev.quote}
                        onChange={(e) => {
                          const next = [...draftReviews];
                          next[selected.index] = { ...rev, quote: e.target.value };
                          setDraftReviews(next);
                        }}
                        className="mt-1 w-full rounded-lg border border-neutral-300 p-2.5 text-sm"
                      />
                    </div>
                    <button
                      onClick={() => {
                        setDraftReviews(draftReviews.filter((_, i) => i !== selected.index));
                        setSelected(null);
                      }}
                      className="flex w-full items-center justify-center gap-1.5 rounded-lg bg-red-50 py-2 text-xs font-medium text-red-600 hover:bg-red-100"
                    >
                      <Trash2 className="h-3.5 w-3.5" /> Delete Review
                    </button>
                  </>
                );
              })()}

              {selected.type === "contact" && (
                <>
                  <div>
                    <label className="block text-xs font-medium text-neutral-600">Eyebrow</label>
                    <input
                      value={draftExtra.contactEyebrow}
                      onChange={(e) => setDraftExtra({ ...draftExtra, contactEyebrow: e.target.value })}
                      className="mt-1 w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-neutral-600">Description</label>
                    <textarea
                      rows={4}
                      value={draftExtra.contactDescription}
                      onChange={(e) => setDraftExtra({ ...draftExtra, contactDescription: e.target.value })}
                      className="mt-1 w-full rounded-lg border border-neutral-300 p-2.5 text-sm"
                    />
                  </div>
                </>
              )}

              {selected.type === "footer" && (
                <>
                  <div>
                    <label className="block text-xs font-medium text-neutral-600">Eyebrow</label>
                    <input
                      value={draftExtra.footerEyebrow}
                      onChange={(e) => setDraftExtra({ ...draftExtra, footerEyebrow: e.target.value })}
                      className="mt-1 w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-neutral-600">Heading Line 1</label>
                    <input
                      value={draftExtra.footerLine1}
                      onChange={(e) => setDraftExtra({ ...draftExtra, footerLine1: e.target.value })}
                      className="mt-1 w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-neutral-600">Heading Line 2</label>
                    <input
                      value={draftExtra.footerLine2}
                      onChange={(e) => setDraftExtra({ ...draftExtra, footerLine2: e.target.value })}
                      className="mt-1 w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm"
                    />
                  </div>
                  <ImageField
                    label="Footer Background Image"
                    src={draftExtra.footerBgImage}
                    onUpload={async (f) => {
                      const url = await uploadImage(f, draftExtra.footerBgImage);
                      if (url) setDraftExtra({ ...draftExtra, footerBgImage: url });
                    }}
                  />
                </>
              )}

              {selected.type === "galleryHeader" && (
                <>
                  <div>
                    <label className="block text-xs font-medium text-neutral-600">Eyebrow</label>
                    <input
                      value={draftExtra.galleryEyebrow}
                      onChange={(e) => setDraftExtra({ ...draftExtra, galleryEyebrow: e.target.value })}
                      className="mt-1 w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-neutral-600">Heading</label>
                    <input
                      value={draftExtra.galleryHeading}
                      onChange={(e) => setDraftExtra({ ...draftExtra, galleryHeading: e.target.value })}
                      className="mt-1 w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm"
                    />
                  </div>
                </>
              )}

              {selected.type === "gallery" && (() => {
                const item = draftGallery[selected.index];
                if (!item) return null;
                return (
                  <>
                    <div>
                      <label className="block text-xs font-medium text-neutral-600">Title</label>
                      <input
                        value={item.title}
                        onChange={(e) => {
                          const next = [...draftGallery];
                          next[selected.index] = { ...item, title: e.target.value };
                          setDraftGallery(next);
                        }}
                        className="mt-1 w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm"
                      />
                    </div>
                    <ImageField
                      label="Gallery Photo"
                      src={item.src}
                      onUpload={async (f) => {
                        const url = await uploadImage(f, item.src);
                        if (url) {
                          const next = [...draftGallery];
                          next[selected.index] = { ...item, src: url };
                          setDraftGallery(next);
                        }
                      }}
                    />
                    <button
                      onClick={() => {
                        setDraftGallery(draftGallery.filter((_, i) => i !== selected.index));
                        setSelected(null);
                      }}
                      className="flex w-full items-center justify-center gap-1.5 rounded-lg bg-red-50 py-2 text-xs font-medium text-red-600 hover:bg-red-100"
                    >
                      <Trash2 className="h-3.5 w-3.5" /> Delete Look
                    </button>
                  </>
                );
              })()}

              {selected.type === "pricingHeader" && (
                <>
                  <div>
                    <label className="block text-xs font-medium text-neutral-600">Eyebrow</label>
                    <input
                      value={draftExtra.pricingEyebrow}
                      onChange={(e) => setDraftExtra({ ...draftExtra, pricingEyebrow: e.target.value })}
                      className="mt-1 w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-neutral-600">Season Badge</label>
                    <input
                      value={draftExtra.pricingBadge}
                      onChange={(e) => setDraftExtra({ ...draftExtra, pricingBadge: e.target.value })}
                      className="mt-1 w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm"
                    />
                  </div>
                </>
              )}

              {selected.type === "faqHeader" && (
                <>
                  <div>
                    <label className="block text-xs font-medium text-neutral-600">Page Title</label>
                    <input
                      value={draftExtra.faqTitle}
                      onChange={(e) => setDraftExtra({ ...draftExtra, faqTitle: e.target.value })}
                      className="mt-1 w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm"
                    />
                  </div>
                  <ImageField
                    label="FAQ Hero Image"
                    src={draftExtra.faqHeroImage}
                    onUpload={async (f) => {
                      const url = await uploadImage(f, draftExtra.faqHeroImage);
                      if (url) setDraftExtra({ ...draftExtra, faqHeroImage: url });
                    }}
                  />
                </>
              )}

              {selected.type === "faq" && (() => {
                const f = draftFaqs[selected.index];
                if (!f) return null;
                return (
                  <>
                    <div>
                      <label className="block text-xs font-medium text-neutral-600">Category</label>
                      <select
                        value={f.category}
                        onChange={(e) => {
                          const next = [...draftFaqs];
                          next[selected.index] = { ...f, category: e.target.value as any };
                          setDraftFaqs(next);
                        }}
                        className="mt-1 w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm"
                      >
                        <option value="Bridal Bookings">Bridal Bookings</option>
                        <option value="Travel & On-Location">Travel &amp; On-Location</option>
                        <option value="Habesha Traditional Styling">Habesha Traditional Styling</option>
                        <option value="Touch-ups & Trials">Touch-ups &amp; Trials</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-neutral-600">Question</label>
                      <input
                        value={f.question}
                        onChange={(e) => {
                          const next = [...draftFaqs];
                          next[selected.index] = { ...f, question: e.target.value };
                          setDraftFaqs(next);
                        }}
                        className="mt-1 w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-neutral-600">Answer</label>
                      <textarea
                        rows={4}
                        value={f.answer}
                        onChange={(e) => {
                          const next = [...draftFaqs];
                          next[selected.index] = { ...f, answer: e.target.value };
                          setDraftFaqs(next);
                        }}
                        className="mt-1 w-full rounded-lg border border-neutral-300 p-2.5 text-sm"
                      />
                    </div>
                    <button
                      onClick={() => {
                        setDraftFaqs(draftFaqs.filter((_, i) => i !== selected.index));
                        setSelected(null);
                      }}
                      className="flex w-full items-center justify-center gap-1.5 rounded-lg bg-red-50 py-2 text-xs font-medium text-red-600 hover:bg-red-100"
                    >
                      <Trash2 className="h-3.5 w-3.5" /> Delete FAQ
                    </button>
                  </>
                );
              })()}

              {selected.type === "settings" && (
                <>
                  <div>
                    <label className="block text-xs font-medium text-neutral-600">Instagram URL</label>
                    <input
                      value={draftSettings.instagram}
                      onChange={(e) => setDraftSettings({ ...draftSettings, instagram: e.target.value })}
                      className="mt-1 w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-neutral-600">Instagram DM URL</label>
                    <input
                      value={draftSettings.instagramDm}
                      onChange={(e) => setDraftSettings({ ...draftSettings, instagramDm: e.target.value })}
                      className="mt-1 w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-neutral-600">Contact Email</label>
                    <input
                      value={draftSettings.email}
                      onChange={(e) => setDraftSettings({ ...draftSettings, email: e.target.value })}
                      className="mt-1 w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-neutral-600">SEO Title</label>
                    <input
                      value={draftSettings.seoTitle}
                      onChange={(e) => setDraftSettings({ ...draftSettings, seoTitle: e.target.value })}
                      className="mt-1 w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-neutral-600">AI Chatbot Knowledge</label>
                    <textarea
                      rows={5}
                      value={draftSettings.chatbotKnowledge}
                      onChange={(e) => setDraftSettings({ ...draftSettings, chatbotKnowledge: e.target.value })}
                      className="mt-1 w-full rounded-lg border border-neutral-300 p-2.5 font-mono text-xs"
                    />
                  </div>
                </>
              )}
            </div>
          </aside>
        )}
      </div>
    </div>
  );
}
