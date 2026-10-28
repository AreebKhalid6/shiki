"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ChefHat,
  ExternalLink,
  Gift,
  ImageIcon,
  LayoutTemplate,
  LogOut,
  MapPin,
  Menu,
  Palette,
  Save,
  Sparkles,
  Store,
} from "lucide-react";
import {
  ImageField,
  SectionCard,
  TextArea,
  TextInput,
  Toggle,
} from "@/components/admin/fields";
import { createId, type CmsButton, type SiteContent } from "@/lib/cms/types";

type TabId =
  | "hero"
  | "experience"
  | "spaces"
  | "gallery"
  | "chef"
  | "gifts"
  | "restaurant"
  | "nav"
  | "branding";

const TABS: {
  id: TabId;
  label: string;
  description: string;
  icon: React.ComponentType<{ size?: number; className?: string }>;
}[] = [
  {
    id: "branding",
    label: "Branding",
    description: "Update light and dark logos used across the site.",
    icon: Palette,
  },
  {
    id: "hero",
    label: "Hero",
    description: "Homepage headline, background, and CTA buttons.",
    icon: Sparkles,
  },
  {
    id: "experience",
    label: "Experience",
    description: "Moments Worth Savoring cards and copy.",
    icon: LayoutTemplate,
  },
  {
    id: "spaces",
    label: "Spaces",
    description: "Dining rooms and space imagery.",
    icon: Store,
  },
  {
    id: "gallery",
    label: "Gallery",
    description: "Photo gallery images and captions.",
    icon: ImageIcon,
  },
  {
    id: "chef",
    label: "Chef",
    description: "Meet the Chef section content.",
    icon: ChefHat,
  },
  {
    id: "gifts",
    label: "Gift Cards",
    description: "Gift card copy and Toast purchase links.",
    icon: Gift,
  },
  {
    id: "restaurant",
    label: "Restaurant",
    description: "Address, hours, phone, and contact details.",
    icon: MapPin,
  },
  {
    id: "nav",
    label: "Navigation",
    description: "Header menu labels, links, and visibility.",
    icon: Menu,
  },
];

export default function AdminPanel({
  initialContent,
}: {
  initialContent: SiteContent;
}) {
  const [authenticated, setAuthenticated] = useState<boolean | null>(null);
  const [password, setPassword] = useState("");
  const [loginError, setLoginError] = useState("");
  const [content, setContent] = useState<SiteContent>(initialContent);
  const [tab, setTab] = useState<TabId>("hero");
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("/api/admin/me")
      .then((res) => res.json())
      .then((data: { authenticated?: boolean }) => {
        setAuthenticated(Boolean(data.authenticated));
      })
      .catch(() => setAuthenticated(false));
  }, []);

  useEffect(() => {
    if (!authenticated) return;
    fetch("/api/admin/content")
      .then((res) => res.json())
      .then((data: { content?: SiteContent }) => {
        if (data.content) setContent(data.content);
      })
      .catch(() => undefined);
  }, [authenticated]);

  const updatedLabel = useMemo(() => {
    if (!content.updatedAt) return "Not saved to MongoDB yet";
    return `Last saved: ${new Date(content.updatedAt).toLocaleString()}`;
  }, [content.updatedAt]);

  const login = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError("");
    const res = await fetch("/api/admin/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password }),
    });
    if (!res.ok) {
      setLoginError("Wrong password");
      return;
    }
    setAuthenticated(true);
    setPassword("");
  };

  const logout = async () => {
    await fetch("/api/admin/logout", { method: "POST" });
    setAuthenticated(false);
  };

  const save = async () => {
    setSaving(true);
    setMessage("");
    setError("");
    try {
      const res = await fetch("/api/admin/content", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ content }),
      });
      const data = (await res.json()) as {
        content?: SiteContent;
        error?: string;
      };
      if (!res.ok) throw new Error(data.error || "Save failed");
      if (data.content) setContent(data.content);
      setMessage("Saved successfully");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Save failed");
    } finally {
      setSaving(false);
    }
  };

  const activeTab = TABS.find((item) => item.id === tab) ?? TABS[0];

  if (authenticated === null) {
    return (
      <div className="relative flex min-h-svh items-center justify-center overflow-hidden bg-[#fff9f5]">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(233,117,139,0.18),transparent_40%),radial-gradient(circle_at_80%_70%,rgba(183,138,85,0.12),transparent_35%)]" />
        <div className="relative text-center">
          <Image
            src="/images/shiki-logo-dark.png"
            alt="Shiki"
            width={160}
            height={54}
            className="mx-auto h-10 w-auto"
          />
          <p className="mt-4 font-sans text-[12px] uppercase tracking-[0.22em] text-text-secondary">
            Loading CMS…
          </p>
        </div>
      </div>
    );
  }

  if (!authenticated) {
    return (
      <div className="relative flex min-h-svh items-center justify-center overflow-hidden bg-[#fff9f5] px-4">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_15%_10%,rgba(233,117,139,0.2),transparent_42%),radial-gradient(circle_at_85%_80%,rgba(183,138,85,0.14),transparent_38%)]" />

        <form
          onSubmit={login}
          className="relative w-full max-w-[420px] overflow-hidden rounded-[22px] border border-[#f0d7d4] bg-white p-7 shadow-[0_20px_60px_rgba(27,23,24,0.08)] sm:p-9"
        >
          <div className="mb-6 flex flex-col items-center text-center">
            <div className="rounded-[14px] border border-[#f0d7d4] bg-[#fff9f5] px-5 py-3">
              <Image
                src="/images/shiki-logo-dark.png"
                alt="Shiki"
                width={140}
                height={46}
                className="h-8 w-auto"
                priority
              />
            </div>
            <p className="mt-5 font-sans text-[11px] font-semibold uppercase tracking-[0.22em] text-pink-primary">
              Content Management
            </p>
            <h1 className="mt-2 font-serif text-[34px] font-medium text-text-primary">
              Admin Login
            </h1>
            <p className="mt-2 max-w-sm font-sans text-[13px] leading-relaxed text-text-secondary">
              Edit homepage text, images, logos, buttons, and section links.
            </p>
          </div>

          <TextInput
            label="Password"
            type="password"
            value={password}
            onChange={setPassword}
            placeholder="Enter admin password"
          />
          {loginError ? (
            <p className="mt-3 font-sans text-[13px] text-rose-deep">{loginError}</p>
          ) : null}
          <button
            type="submit"
            className="mt-5 inline-flex w-full items-center justify-center rounded-[12px] bg-pink-primary px-5 py-3.5 font-sans text-[12px] font-semibold uppercase tracking-[0.12em] text-white transition hover:bg-rose-deep"
          >
            Sign In to CMS
          </button>
          <p className="mt-4 text-center font-sans text-[12px] text-text-secondary">
            <Link href="/" className="text-gold transition hover:text-pink-primary">
              ← Back to website
            </Link>
          </p>
        </form>
      </div>
    );
  }

  return (
    <div className="min-h-svh bg-[linear-gradient(180deg,#fff9f5_0%,#fcedeb_45%,#fff9f5_100%)]">
      <header className="sticky top-0 z-20 border-b border-[#f0d7d4] bg-white/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-[1280px] flex-wrap items-center justify-between gap-4 px-4 py-3.5 sm:px-6">
          <div className="flex items-center gap-3 sm:gap-4">
            <div className="rounded-[12px] border border-[#f0d7d4] bg-[#fff9f5] px-3.5 py-2.5">
              <Image
                src="/images/shiki-logo-dark.png"
                alt="Shiki"
                width={120}
                height={40}
                className="h-7 w-auto"
                priority
              />
            </div>
            <div>
              <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.18em] text-pink-primary">
                Shiki CMS
              </p>
              <p className="font-sans text-[12px] text-text-secondary">{updatedLabel}</p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <Link
              href="/"
              target="_blank"
              className="inline-flex items-center gap-1.5 rounded-[12px] border border-[#f0d7d4] bg-white px-4 py-2.5 font-sans text-[11px] font-semibold uppercase tracking-[0.1em] text-text-primary transition hover:border-pink-primary hover:text-pink-primary"
            >
              View Site
              <ExternalLink size={13} />
            </Link>
            <button
              type="button"
              onClick={logout}
              className="inline-flex items-center gap-1.5 rounded-[12px] border border-[#f0d7d4] bg-white px-4 py-2.5 font-sans text-[11px] font-semibold uppercase tracking-[0.1em] text-text-primary transition hover:border-rose-deep hover:text-rose-deep"
            >
              <LogOut size={13} />
              Logout
            </button>
            <button
              type="button"
              onClick={save}
              disabled={saving}
              className="inline-flex items-center gap-1.5 rounded-[12px] bg-pink-primary px-5 py-2.5 font-sans text-[11px] font-semibold uppercase tracking-[0.1em] text-white shadow-[0_8px_20px_rgba(233,117,139,0.28)] transition hover:bg-rose-deep disabled:opacity-60"
            >
              <Save size={13} />
              {saving ? "Saving…" : "Save Changes"}
            </button>
          </div>
        </div>
      </header>

      <div className="mx-auto grid max-w-[1280px] gap-6 px-4 py-6 sm:px-6 lg:grid-cols-[260px_1fr] lg:py-8">
        <aside className="lg:sticky lg:top-[88px] lg:self-start">
          <div className="rounded-[18px] border border-[#f0d7d4] bg-white/90 p-3 shadow-[0_10px_30px_rgba(27,23,24,0.04)] backdrop-blur">
            <p className="px-3 pb-2 pt-1 font-sans text-[10px] font-semibold uppercase tracking-[0.18em] text-gold">
              Sections
            </p>
            <nav className="flex gap-2 overflow-x-auto pb-1 lg:flex-col lg:overflow-visible lg:pb-0">
              {TABS.map((item) => {
                const Icon = item.icon;
                const active = tab === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setTab(item.id)}
                    className={`flex shrink-0 items-center gap-2.5 rounded-[12px] px-3.5 py-3 text-left transition ${
                      active
                        ? "bg-dark text-white shadow-[0_8px_18px_rgba(11,10,10,0.18)]"
                        : "text-text-secondary hover:bg-[#fff7f4] hover:text-text-primary"
                    }`}
                  >
                    <Icon size={16} className={active ? "text-gold-soft" : "text-gold"} />
                    <span className="font-sans text-[12px] font-semibold uppercase tracking-[0.08em]">
                      {item.label}
                    </span>
                  </button>
                );
              })}
            </nav>
          </div>
        </aside>

        <div className="space-y-4">
          {message ? (
            <p className="rounded-[12px] border border-emerald-200 bg-emerald-50 px-4 py-3 font-sans text-[13px] text-emerald-800">
              {message}
            </p>
          ) : null}
          {error ? (
            <p className="rounded-[12px] border border-rose-200 bg-rose-50 px-4 py-3 font-sans text-[13px] text-rose-deep">
              {error}
            </p>
          ) : null}

          {tab === "branding" ? (
            <SectionCard title="Logos" description={activeTab.description}>
              <ImageField
                label="Light logo (hero / dark backgrounds)"
                value={content.branding.logoLight}
                onChange={(logoLight) =>
                  setContent({
                    ...content,
                    branding: { ...content.branding, logoLight },
                  })
                }
              />
              <ImageField
                label="Dark logo (light backgrounds)"
                value={content.branding.logoDark}
                onChange={(logoDark) =>
                  setContent({
                    ...content,
                    branding: { ...content.branding, logoDark },
                  })
                }
              />
            </SectionCard>
          ) : null}

          {tab === "hero" ? (
            <SectionCard title="Hero Section" description={activeTab.description}>
              <TextInput
                label="Eyebrow"
                value={content.hero.eyebrow}
                onChange={(eyebrow) =>
                  setContent({ ...content, hero: { ...content.hero, eyebrow } })
                }
              />
              <TextInput
                label="Title line 1"
                value={content.hero.titleLine1}
                onChange={(titleLine1) =>
                  setContent({
                    ...content,
                    hero: { ...content.hero, titleLine1 },
                  })
                }
              />
              <TextInput
                label="Title line 2"
                value={content.hero.titleLine2}
                onChange={(titleLine2) =>
                  setContent({
                    ...content,
                    hero: { ...content.hero, titleLine2 },
                  })
                }
              />
              <TextArea
                label="Body text"
                value={content.hero.body}
                onChange={(body) =>
                  setContent({ ...content, hero: { ...content.hero, body } })
                }
              />
              <ImageField
                label="Background image"
                value={content.hero.backgroundImage}
                onChange={(backgroundImage) =>
                  setContent({
                    ...content,
                    hero: { ...content.hero, backgroundImage },
                  })
                }
              />
              <ImageField
                label="Petals GIF"
                value={content.hero.petalsGif}
                onChange={(petalsGif) =>
                  setContent({
                    ...content,
                    hero: { ...content.hero, petalsGif },
                  })
                }
              />
              <TextInput
                label="Scroll label"
                value={content.hero.scrollLabel}
                onChange={(scrollLabel) =>
                  setContent({
                    ...content,
                    hero: { ...content.hero, scrollLabel },
                  })
                }
              />
              <TextInput
                label="Scroll link"
                value={content.hero.scrollHref}
                onChange={(scrollHref) =>
                  setContent({
                    ...content,
                    hero: { ...content.hero, scrollHref },
                  })
                }
              />

              <div className="border-t border-border-light pt-4">
                <div className="flex items-center justify-between gap-3">
                  <h3 className="font-sans text-[13px] font-semibold uppercase tracking-[0.12em] text-gold">
                    Buttons
                  </h3>
                  <button
                    type="button"
                    onClick={() => {
                      const button: CmsButton = {
                        id: createId("btn"),
                        label: "New Button",
                        href: "#",
                        style: "primary",
                        visible: true,
                      };
                      setContent({
                        ...content,
                        hero: {
                          ...content.hero,
                          buttons: [...content.hero.buttons, button],
                        },
                      });
                    }}
                    className="rounded-[8px] bg-dark px-3 py-2 font-sans text-[11px] font-semibold uppercase tracking-[0.08em] text-white"
                  >
                    Add Button
                  </button>
                </div>
                <div className="mt-4 space-y-4">
                  {content.hero.buttons.map((button, index) => (
                    <div
                      key={button.id}
                      className="rounded-[12px] border border-border-light bg-bg-main p-4"
                    >
                      <div className="grid gap-3 sm:grid-cols-2">
                        <TextInput
                          label="Label"
                          value={button.label}
                          onChange={(label) => {
                            const buttons = [...content.hero.buttons];
                            buttons[index] = { ...button, label };
                            setContent({
                              ...content,
                              hero: { ...content.hero, buttons },
                            });
                          }}
                        />
                        <TextInput
                          label="Link (href)"
                          value={button.href}
                          onChange={(href) => {
                            const buttons = [...content.hero.buttons];
                            buttons[index] = { ...button, href };
                            setContent({
                              ...content,
                              hero: { ...content.hero, buttons },
                            });
                          }}
                        />
                      </div>
                      <div className="mt-3 flex flex-wrap items-center gap-4">
                        <label className="font-sans text-[13px] text-text-primary">
                          Style{" "}
                          <select
                            value={button.style}
                            onChange={(e) => {
                              const buttons = [...content.hero.buttons];
                              buttons[index] = {
                                ...button,
                                style: e.target.value as CmsButton["style"],
                              };
                              setContent({
                                ...content,
                                hero: { ...content.hero, buttons },
                              });
                            }}
                            className="ml-2 rounded-[8px] border border-border-light bg-white px-2 py-1.5"
                          >
                            <option value="primary">Primary</option>
                            <option value="ghost">Ghost</option>
                          </select>
                        </label>
                        <Toggle
                          label="Visible"
                          checked={button.visible}
                          onChange={(visible) => {
                            const buttons = [...content.hero.buttons];
                            buttons[index] = { ...button, visible };
                            setContent({
                              ...content,
                              hero: { ...content.hero, buttons },
                            });
                          }}
                        />
                        <button
                          type="button"
                          onClick={() => {
                            setContent({
                              ...content,
                              hero: {
                                ...content.hero,
                                buttons: content.hero.buttons.filter(
                                  (b) => b.id !== button.id,
                                ),
                              },
                            });
                          }}
                          className="ml-auto font-sans text-[12px] text-rose-deep"
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  ))}
                  {content.hero.buttons.length === 0 ? (
                    <p className="font-sans text-[13px] text-text-secondary">
                      No buttons yet. Add Reserve / Menu / custom links here.
                    </p>
                  ) : null}
                </div>
              </div>
            </SectionCard>
          ) : null}

          {tab === "experience" ? (
            <SectionCard title="Moments Worth Savoring" description={activeTab.description}>
              <TextInput
                label="Heading"
                value={content.experience.heading}
                onChange={(heading) =>
                  setContent({
                    ...content,
                    experience: { ...content.experience, heading },
                  })
                }
              />
              <TextArea
                label="Intro"
                value={content.experience.intro}
                onChange={(intro) =>
                  setContent({
                    ...content,
                    experience: { ...content.experience, intro },
                  })
                }
              />
              {content.experience.items.map((item, index) => (
                <div
                  key={item.id}
                  className="rounded-[12px] border border-border-light bg-bg-main p-4"
                >
                  <p className="mb-3 font-sans text-[12px] font-semibold uppercase tracking-[0.12em] text-gold">
                    Card {index + 1}
                  </p>
                  <div className="space-y-3">
                    <TextInput
                      label="Title"
                      value={item.title}
                      onChange={(title) => {
                        const items = [...content.experience.items];
                        items[index] = { ...item, title };
                        setContent({
                          ...content,
                          experience: { ...content.experience, items },
                        });
                      }}
                    />
                    <TextArea
                      label="Description"
                      value={item.description}
                      onChange={(description) => {
                        const items = [...content.experience.items];
                        items[index] = { ...item, description };
                        setContent({
                          ...content,
                          experience: { ...content.experience, items },
                        });
                      }}
                    />
                    <ImageField
                      label="Image"
                      value={item.image}
                      onChange={(image) => {
                        const items = [...content.experience.items];
                        items[index] = { ...item, image };
                        setContent({
                          ...content,
                          experience: { ...content.experience, items },
                        });
                      }}
                    />
                    <TextInput
                      label="Alt text"
                      value={item.alt}
                      onChange={(alt) => {
                        const items = [...content.experience.items];
                        items[index] = { ...item, alt };
                        setContent({
                          ...content,
                          experience: { ...content.experience, items },
                        });
                      }}
                    />
                  </div>
                </div>
              ))}
            </SectionCard>
          ) : null}

          {tab === "spaces" ? (
            <SectionCard title="Spaces" description={activeTab.description}>
              <TextInput
                label="Eyebrow"
                value={content.spaces.eyebrow}
                onChange={(eyebrow) =>
                  setContent({
                    ...content,
                    spaces: { ...content.spaces, eyebrow },
                  })
                }
              />
              <TextInput
                label="Heading"
                value={content.spaces.heading}
                onChange={(heading) =>
                  setContent({
                    ...content,
                    spaces: { ...content.spaces, heading },
                  })
                }
              />
              <TextArea
                label="Intro"
                value={content.spaces.intro}
                onChange={(intro) =>
                  setContent({
                    ...content,
                    spaces: { ...content.spaces, intro },
                  })
                }
              />
              <ImageField
                label="Background image"
                value={content.spaces.backgroundImage}
                onChange={(backgroundImage) =>
                  setContent({
                    ...content,
                    spaces: { ...content.spaces, backgroundImage },
                  })
                }
              />
              {content.spaces.items.map((item, index) => (
                <div
                  key={item.id}
                  className="rounded-[12px] border border-border-light bg-bg-main p-4"
                >
                  <p className="mb-3 font-sans text-[12px] font-semibold uppercase tracking-[0.12em] text-gold">
                    Space {index + 1}
                  </p>
                  <div className="space-y-3">
                    <TextInput
                      label="Title"
                      value={item.title}
                      onChange={(title) => {
                        const items = [...content.spaces.items];
                        items[index] = { ...item, title };
                        setContent({
                          ...content,
                          spaces: { ...content.spaces, items },
                        });
                      }}
                    />
                    <TextArea
                      label="Description"
                      value={item.description}
                      onChange={(description) => {
                        const items = [...content.spaces.items];
                        items[index] = { ...item, description };
                        setContent({
                          ...content,
                          spaces: { ...content.spaces, items },
                        });
                      }}
                    />
                    <ImageField
                      label="Image"
                      value={item.image}
                      onChange={(image) => {
                        const items = [...content.spaces.items];
                        items[index] = { ...item, image };
                        setContent({
                          ...content,
                          spaces: { ...content.spaces, items },
                        });
                      }}
                    />
                  </div>
                </div>
              ))}
            </SectionCard>
          ) : null}

          {tab === "gallery" ? (
            <SectionCard title="Gallery" description={activeTab.description}>
              <TextInput
                label="Eyebrow"
                value={content.gallery.eyebrow}
                onChange={(eyebrow) =>
                  setContent({
                    ...content,
                    gallery: { ...content.gallery, eyebrow },
                  })
                }
              />
              <TextInput
                label="Heading"
                value={content.gallery.heading}
                onChange={(heading) =>
                  setContent({
                    ...content,
                    gallery: { ...content.gallery, heading },
                  })
                }
              />
              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={() =>
                    setContent({
                      ...content,
                      gallery: {
                        ...content.gallery,
                        items: [
                          ...content.gallery.items,
                          {
                            id: createId("gal"),
                            image: "/images/gallery-1.jpeg",
                            alt: "Gallery image",
                          },
                        ],
                      },
                    })
                  }
                  className="rounded-[8px] bg-dark px-3 py-2 font-sans text-[11px] font-semibold uppercase tracking-[0.08em] text-white"
                >
                  Add Image
                </button>
              </div>
              {content.gallery.items.map((item, index) => (
                <div
                  key={item.id}
                  className="rounded-[12px] border border-border-light bg-bg-main p-4"
                >
                  <ImageField
                    label={`Image ${index + 1}`}
                    value={item.image}
                    onChange={(image) => {
                      const items = [...content.gallery.items];
                      items[index] = { ...item, image };
                      setContent({
                        ...content,
                        gallery: { ...content.gallery, items },
                      });
                    }}
                  />
                  <div className="mt-3">
                    <TextInput
                      label="Alt text"
                      value={item.alt}
                      onChange={(alt) => {
                        const items = [...content.gallery.items];
                        items[index] = { ...item, alt };
                        setContent({
                          ...content,
                          gallery: { ...content.gallery, items },
                        });
                      }}
                    />
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      setContent({
                        ...content,
                        gallery: {
                          ...content.gallery,
                          items: content.gallery.items.filter(
                            (g) => g.id !== item.id,
                          ),
                        },
                      })
                    }
                    className="mt-3 font-sans text-[12px] text-rose-deep"
                  >
                    Remove
                  </button>
                </div>
              ))}
            </SectionCard>
          ) : null}

          {tab === "chef" ? (
            <SectionCard title="Meet the Chef" description={activeTab.description}>
              <TextInput
                label="Eyebrow"
                value={content.chef.eyebrow}
                onChange={(eyebrow) =>
                  setContent({ ...content, chef: { ...content.chef, eyebrow } })
                }
              />
              <TextInput
                label="Heading line 1"
                value={content.chef.headingLine1}
                onChange={(headingLine1) =>
                  setContent({
                    ...content,
                    chef: { ...content.chef, headingLine1 },
                  })
                }
              />
              <TextInput
                label="Heading line 2"
                value={content.chef.headingLine2}
                onChange={(headingLine2) =>
                  setContent({
                    ...content,
                    chef: { ...content.chef, headingLine2 },
                  })
                }
              />
              <TextArea
                label="Body"
                value={content.chef.body}
                onChange={(body) =>
                  setContent({ ...content, chef: { ...content.chef, body } })
                }
              />
              <TextInput
                label="Signature name"
                value={content.chef.signature}
                onChange={(signature) =>
                  setContent({
                    ...content,
                    chef: { ...content.chef, signature },
                  })
                }
              />
              <ImageField
                label="Background / chef image"
                value={content.chef.image}
                onChange={(image) =>
                  setContent({ ...content, chef: { ...content.chef, image } })
                }
              />
            </SectionCard>
          ) : null}

          {tab === "gifts" ? (
            <SectionCard title="Gift Cards" description={activeTab.description}>
              <TextInput
                label="Eyebrow"
                value={content.giftCards.eyebrow}
                onChange={(eyebrow) =>
                  setContent({
                    ...content,
                    giftCards: { ...content.giftCards, eyebrow },
                  })
                }
              />
              <TextInput
                label="Heading"
                value={content.giftCards.heading}
                onChange={(heading) =>
                  setContent({
                    ...content,
                    giftCards: { ...content.giftCards, heading },
                  })
                }
              />
              <TextArea
                label="Body"
                value={content.giftCards.body}
                onChange={(body) =>
                  setContent({
                    ...content,
                    giftCards: { ...content.giftCards, body },
                  })
                }
              />
              <TextInput
                label="Purchase URL"
                value={content.giftCards.purchaseUrl}
                onChange={(purchaseUrl) =>
                  setContent({
                    ...content,
                    giftCards: { ...content.giftCards, purchaseUrl },
                  })
                }
              />
              <TextInput
                label="Check balance URL"
                value={content.giftCards.balanceUrl}
                onChange={(balanceUrl) =>
                  setContent({
                    ...content,
                    giftCards: { ...content.giftCards, balanceUrl },
                  })
                }
              />
            </SectionCard>
          ) : null}

          {tab === "restaurant" ? (
            <SectionCard title="Restaurant / Footer Info" description={activeTab.description}>
              <TextInput
                label="Name"
                value={content.restaurant.name}
                onChange={(name) =>
                  setContent({
                    ...content,
                    restaurant: { ...content.restaurant, name },
                  })
                }
              />
              <TextArea
                label="Tagline"
                value={content.restaurant.tagline}
                onChange={(tagline) =>
                  setContent({
                    ...content,
                    restaurant: { ...content.restaurant, tagline },
                  })
                }
              />
              <TextInput
                label="Address line 1"
                value={content.restaurant.addressLine1}
                onChange={(addressLine1) =>
                  setContent({
                    ...content,
                    restaurant: { ...content.restaurant, addressLine1 },
                  })
                }
              />
              <TextInput
                label="Address line 2"
                value={content.restaurant.addressLine2}
                onChange={(addressLine2) =>
                  setContent({
                    ...content,
                    restaurant: { ...content.restaurant, addressLine2 },
                  })
                }
              />
              <TextInput
                label="Phone"
                value={content.restaurant.phone}
                onChange={(phone) =>
                  setContent({
                    ...content,
                    restaurant: { ...content.restaurant, phone },
                  })
                }
              />
              <TextInput
                label="Email"
                value={content.restaurant.email}
                onChange={(email) =>
                  setContent({
                    ...content,
                    restaurant: { ...content.restaurant, email },
                  })
                }
              />
              <TextInput
                label="Maps URL"
                value={content.restaurant.mapsHref}
                onChange={(mapsHref) =>
                  setContent({
                    ...content,
                    restaurant: { ...content.restaurant, mapsHref },
                  })
                }
              />
              <TextInput
                label="Menu URL"
                value={content.restaurant.menuUrl}
                onChange={(menuUrl) =>
                  setContent({
                    ...content,
                    restaurant: { ...content.restaurant, menuUrl },
                  })
                }
              />
              {content.restaurant.hours.map((row, index) => (
                <div key={row.id} className="grid gap-3 sm:grid-cols-2">
                  <TextInput
                    label="Days"
                    value={row.days}
                    onChange={(days) => {
                      const hours = [...content.restaurant.hours];
                      hours[index] = { ...row, days };
                      setContent({
                        ...content,
                        restaurant: { ...content.restaurant, hours },
                      });
                    }}
                  />
                  <TextInput
                    label="Time"
                    value={row.time}
                    onChange={(time) => {
                      const hours = [...content.restaurant.hours];
                      hours[index] = { ...row, time };
                      setContent({
                        ...content,
                        restaurant: { ...content.restaurant, hours },
                      });
                    }}
                  />
                </div>
              ))}
            </SectionCard>
          ) : null}

          {tab === "nav" ? (
            <SectionCard title="Header Navigation" description={activeTab.description}>
              <p className="font-sans text-[13px] text-text-secondary">
                Turn <strong>Linked</strong> on to show a nav item in the header.
              </p>
              {content.navLinks.map((item, index) => (
                <div
                  key={item.id}
                  className="rounded-[12px] border border-border-light bg-bg-main p-4"
                >
                  <div className="grid gap-3 sm:grid-cols-2">
                    <TextInput
                      label="Label"
                      value={item.label}
                      onChange={(label) => {
                        const navLinks = [...content.navLinks];
                        navLinks[index] = { ...item, label };
                        setContent({ ...content, navLinks });
                      }}
                    />
                    <TextInput
                      label="Link"
                      value={item.href}
                      onChange={(href) => {
                        const navLinks = [...content.navLinks];
                        navLinks[index] = { ...item, href };
                        setContent({ ...content, navLinks });
                      }}
                    />
                  </div>
                  <div className="mt-3">
                    <Toggle
                      label="Linked / visible"
                      checked={item.linked}
                      onChange={(linked) => {
                        const navLinks = [...content.navLinks];
                        navLinks[index] = { ...item, linked };
                        setContent({ ...content, navLinks });
                      }}
                    />
                  </div>
                </div>
              ))}
            </SectionCard>
          ) : null}
        </div>
      </div>
    </div>
  );
}
