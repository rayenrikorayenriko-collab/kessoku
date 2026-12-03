"use client";

import { useConfig } from "@/components/providers/ConfigProvider";
import { ListEditor } from "@/components/admin/ListEditor";
import { Grid2, PanelHeader, SectionBlock } from "@/components/admin/Panel";
import {
  MediaField,
  RangeField,
  SwitchField,
  TextAreaField,
  TextField
} from "@/components/admin/fields";
import { Icon } from "@/components/ui/Icon";
import { uid } from "@/lib/utils";
import { uploadMedia, deleteMedia } from "@/lib/store";
import { useState } from "react";

/* -------------------------------------------------------------------------- */
/* Identitas website & navigasi                                               */
/* -------------------------------------------------------------------------- */

export function IdentityTab() {
  const { config, update } = useConfig();
  const identity = config.identity;

  return (
    <div className="stack gap-5">
      <PanelHeader
        title="Identitas Website & Navigasi"
        description="Nama situs, tagline, dan daftar menu pada navigasi utama."
      />

      <SectionBlock title="Identitas">
        <Grid2>
          <TextField
            label="Nama situs"
            value={identity.siteName}
            onChange={(value) => update((d) => void (d.identity.siteName = value))}
          />
          <TextField
            label="Marka singkat"
            value={identity.brandMark}
            onChange={(value) => update((d) => void (d.identity.brandMark = value))}
          />
        </Grid2>
        <TextField
          label="Tagline"
          value={identity.tagline}
          onChange={(value) => update((d) => void (d.identity.tagline = value))}
        />
        <SwitchField
          label="Tampilkan navigasi"
          description="Matikan untuk menyembunyikan bar navigasi atas."
          checked={identity.showNav}
          onChange={(value) => update((d) => void (d.identity.showNav = value))}
        />
      </SectionBlock>

      <SectionBlock
        title="Menu navigasi"
        description="Urutkan, aktif/nonaktifkan, dan ubah tautan setiap menu."
      >
        <ListEditor
          items={identity.navItems}
          onChange={(items) => update((d) => void (d.identity.navItems = items))}
          createItem={() => ({
            id: uid("nav"),
            label: "Menu baru",
            href: "#hero",
            active: true
          })}
          itemTitle={(item) => item.label}
          addLabel="Tambah menu"
          renderItem={(item, patch) => (
            <>
              <Grid2>
                <TextField
                  label="Label"
                  value={item.label}
                  onChange={(value) => patch({ label: value })}
                />
                <TextField
                  label="Tautan"
                  value={item.href}
                  onChange={(value) => patch({ href: value })}
                  hint="Gunakan anchor, mis. #registrasi"
                />
              </Grid2>
              <SwitchField
                label="Aktif"
                checked={item.active}
                onChange={(value) => patch({ active: value })}
              />
            </>
          )}
        />
      </SectionBlock>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Semua judul, teks, deskripsi & tombol                                      */
/* -------------------------------------------------------------------------- */

export function TextsTab() {
  const { config, update } = useConfig();

  return (
    <div className="stack gap-5">
      <PanelHeader
        title="Judul, Teks, Deskripsi & Tombol"
        description="Semua teks yang tampil di halaman portofolio dapat diubah di sini."
      />

      <SectionBlock title="Hero">
        <Grid2>
          <TextField
            label="Label kecil (eyebrow)"
            value={config.hero.eyebrow}
            onChange={(value) => update((d) => void (d.hero.eyebrow = value))}
          />
          <TextField
            label="Judul utama"
            value={config.hero.title}
            onChange={(value) => update((d) => void (d.hero.title = value))}
          />
        </Grid2>
        <TextField
          label="Subjudul"
          value={config.hero.subtitle}
          onChange={(value) => update((d) => void (d.hero.subtitle = value))}
        />
        <TextAreaField
          label="Deskripsi"
          value={config.hero.description}
          onChange={(value) => update((d) => void (d.hero.description = value))}
        />
        <Grid2>
          <TextField
            label="Tombol utama — teks"
            value={config.hero.primaryButton.label}
            onChange={(value) => update((d) => void (d.hero.primaryButton.label = value))}
          />
          <TextField
            label="Tombol utama — tautan"
            value={config.hero.primaryButton.href}
            onChange={(value) => update((d) => void (d.hero.primaryButton.href = value))}
          />
          <TextField
            label="Tombol kedua — teks"
            value={config.hero.secondaryButton.label}
            onChange={(value) => update((d) => void (d.hero.secondaryButton.label = value))}
          />
          <TextField
            label="Tombol kedua — tautan"
            value={config.hero.secondaryButton.href}
            onChange={(value) => update((d) => void (d.hero.secondaryButton.href = value))}
          />
        </Grid2>
        <ListEditor
          items={config.hero.stats}
          onChange={(items) => update((d) => void (d.hero.stats = items))}
          createItem={() => ({ id: uid("stat"), label: "Label", value: "0" })}
          itemTitle={(item) => `${item.value} · ${item.label}`}
          addLabel="Tambah statistik"
          renderItem={(item, patch) => (
            <Grid2>
              <TextField label="Nilai" value={item.value} onChange={(v) => patch({ value: v })} />
              <TextField label="Label" value={item.label} onChange={(v) => patch({ label: v })} />
            </Grid2>
          )}
        />
      </SectionBlock>

      <SectionBlock title="Profil">
        <Grid2>
          <TextField
            label="Nama"
            value={config.profile.name}
            onChange={(value) => update((d) => void (d.profile.name = value))}
          />
          <TextField
            label="Peran"
            value={config.profile.role}
            onChange={(value) => update((d) => void (d.profile.role = value))}
          />
          <TextField
            label="Lokasi"
            value={config.profile.location}
            onChange={(value) => update((d) => void (d.profile.location = value))}
          />
        </Grid2>
        <TextAreaField
          label="Bio"
          value={config.profile.bio}
          onChange={(value) => update((d) => void (d.profile.bio = value))}
        />
        <ListEditor
          items={config.profile.socials}
          onChange={(items) => update((d) => void (d.profile.socials = items))}
          createItem={() => ({
            id: uid("soc"),
            label: "Sosial",
            href: "https://",
            icon: "link" as const
          })}
          itemTitle={(item) => item.label}
          addLabel="Tambah sosial"
          renderItem={(item, patch) => (
            <>
              <Grid2>
                <TextField label="Label" value={item.label} onChange={(v) => patch({ label: v })} />
                <TextField label="Tautan" value={item.href} onChange={(v) => patch({ href: v })} />
              </Grid2>
              <TextField
                label="Ikon"
                value={item.icon}
                onChange={(v) => patch({ icon: v as typeof item.icon })}
                hint="at · link · image · user · pin · layers · hash"
              />
            </>
          )}
        />
      </SectionBlock>

      <SectionBlock title="Tentang Kessoku">
        <Grid2>
          <TextField
            label="Judul"
            value={config.about.title}
            onChange={(value) => update((d) => void (d.about.title = value))}
          />
          <TextField
            label="Subjudul"
            value={config.about.subtitle}
            onChange={(value) => update((d) => void (d.about.subtitle = value))}
          />
        </Grid2>
        <TextAreaField
          label="Isi teks"
          rows={5}
          value={config.about.body}
          onChange={(value) => update((d) => void (d.about.body = value))}
        />
        <TextField
          label="Keterangan gambar"
          value={config.about.imageCaption}
          onChange={(value) => update((d) => void (d.about.imageCaption = value))}
        />
        <ListEditor
          items={config.about.highlights}
          onChange={(items) => update((d) => void (d.about.highlights = items))}
          createItem={() => ({ id: uid("hl"), label: "Label", value: "0" })}
          itemTitle={(item) => `${item.value} · ${item.label}`}
          addLabel="Tambah highlight"
          renderItem={(item, patch) => (
            <Grid2>
              <TextField label="Nilai" value={item.value} onChange={(v) => patch({ value: v })} />
              <TextField label="Label" value={item.label} onChange={(v) => patch({ label: v })} />
            </Grid2>
          )}
        />
      </SectionBlock>

      <SectionBlock title="Kalung interaktif">
        <Grid2>
          <TextField
            label="Judul"
            value={config.necklace.title}
            onChange={(value) => update((d) => void (d.necklace.title = value))}
          />
          <TextField
            label="Label kecil"
            value={config.necklace.subtitle}
            onChange={(value) => update((d) => void (d.necklace.subtitle = value))}
          />
        </Grid2>
        <TextAreaField
          label="Deskripsi"
          value={config.necklace.description}
          onChange={(value) => update((d) => void (d.necklace.description = value))}
        />
        <TextField
          label="Petunjuk penggunaan"
          value={config.necklace.hint}
          onChange={(value) => update((d) => void (d.necklace.hint = value))}
        />
        <Grid2>
          <TextField
            label="Label sisi depan"
            value={config.necklace.frontLabel}
            onChange={(value) => update((d) => void (d.necklace.frontLabel = value))}
          />
          <TextField
            label="Label sisi belakang"
            value={config.necklace.backLabel}
            onChange={(value) => update((d) => void (d.necklace.backLabel = value))}
          />
        </Grid2>
      </SectionBlock>

      <SectionBlock title="Pengalaman magang">
        <TextField
          label="Judul bagian"
          value={config.internships.title}
          onChange={(value) => update((d) => void (d.internships.title = value))}
        />
        <TextAreaField
          label="Deskripsi bagian"
          value={config.internships.description}
          onChange={(value) => update((d) => void (d.internships.description = value))}
        />
      </SectionBlock>

      <SectionBlock title="Sertifikasi">
        <TextField
          label="Judul bagian"
          value={config.certifications.title}
          onChange={(value) => update((d) => void (d.certifications.title = value))}
        />
        <TextAreaField
          label="Deskripsi bagian"
          value={config.certifications.description}
          onChange={(value) => update((d) => void (d.certifications.description = value))}
        />
      </SectionBlock>

      <SectionBlock title="Statistik hashtag — teks">
        <TextField
          label="Judul bagian"
          value={config.hashtags.title}
          onChange={(value) => update((d) => void (d.hashtags.title = value))}
        />
        <TextAreaField
          label="Deskripsi bagian"
          value={config.hashtags.description}
          onChange={(value) => update((d) => void (d.hashtags.description = value))}
        />
        <p className="text-[12px] text-ink-faint">
          Keterangan pembaruan dan jumlah pemakai diatur pada tab “Hashtag”.
        </p>
      </SectionBlock>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Background                                                                 */
/* -------------------------------------------------------------------------- */

export function TypographyTab() {
  const { config, update } = useConfig();
  const typography = {
    strongColor: "#171923", mutedColor: "#666B78", strongColorDark: "#FFFFFF", mutedColorDark: "#D1D5DB",
    strongShadowEnabled: true, strongShadowColor: "#000000", strongShadowIntensity: 42,
    mutedShadowEnabled: true, mutedShadowColor: "#000000", mutedShadowIntensity: 32,
    navShadowEnabled: true, navShadowColor: "#000000", navShadowIntensity: 24, navShadowBlur: 8, navShadowSpread: 0, navShadowX: 0, navShadowY: 2,
    backgroundShadowEnabled: true, backgroundShadowColor: "#000000", backgroundShadowIntensity: 32, backgroundShadowBlur: 10, backgroundShadowSpread: 0, backgroundShadowX: 0, backgroundShadowY: 2,
    ...(config.typography ?? {})
  };
  const patchTypography = (patch: Partial<typeof typography>) => update((d) => {
    d.typography = { ...typography, ...patch };
  });
  const ColorControl = ({ label, value, onChange, hint }: { label: string; value: string; onChange: (v: string) => void; hint?: string }) => {
    const valid = /^#[0-9a-fA-F]{6}$/.test(value);
    return (
      <label className="block">
        <span className="field-label">{label}</span>
        <span className="mt-1.5 flex items-center gap-3 rounded-xl border border-line bg-white/80 p-2.5">
          <input aria-label={`Pilih ${label}`} type="color" value={valid ? value : "#000000"} onChange={(e) => onChange(e.target.value.toUpperCase())} className="h-11 w-14 shrink-0 cursor-pointer rounded-lg border-0 bg-transparent p-0" />
          <input aria-label={`Kode warna ${label}`} type="text" value={value} onChange={(e) => onChange(e.target.value)} placeholder="#FFFFFF" spellCheck={false} className="min-w-0 flex-1 rounded-lg border border-line bg-white px-3 py-2 font-mono text-sm uppercase text-ink outline-none focus:border-accent" />
          <span className="h-8 w-8 shrink-0 rounded-lg border border-black/10" style={{ backgroundColor: valid ? value : "transparent" }} />
        </span>
        {hint ? <span className="mt-1.5 block text-[11.5px] text-ink-faint">{hint}</span> : null}
      </label>
    );
  };
  const ShadowControls = ({ title, enabled, color, intensity, onToggle, onColor, onIntensity }: {
    title: string; enabled: boolean; color: string; intensity: number;
    onToggle: (v: boolean) => void; onColor: (v: string) => void; onIntensity: (v: number) => void;
  }) => (
    <div className="rounded-2xl border border-line bg-white/60 p-4 stack gap-3">
      <SwitchField label={`Aktifkan shadow ${title}`} description="Bisa dimatikan tanpa mengubah warna teks." checked={enabled} onChange={onToggle} />
      <ColorControl label={`Warna shadow ${title}`} value={color} onChange={onColor} />
      <RangeField label={`Intensitas shadow ${title}`} value={intensity} min={0} max={100} step={1} suffix="%" onChange={onIntensity} />
      <p className="text-xs text-ink-muted">Pratinjau shadow {enabled && intensity > 0 ? "aktif" : "nonaktif"}.</p>
    </div>
  );
  return (
    <div className="stack gap-5">
      <PanelHeader title="Keterbacaan & Warna Teks" description="Pilih warna dengan kotak warna atau masukkan kode HEX. Atur shadow teks besar dan kecil secara terpisah." />
      <SectionBlock title="Warna teks berdasarkan lapisan" description="Kedua warna ini berdiri sendiri. Teks langsung di atas background tidak akan mengikuti warna teks di dalam bar/kartu kaca, begitu juga sebaliknya.">
        <div className="grid gap-4 sm:grid-cols-2">
          <ColorControl label="Warna teks langsung di background" value={typography.backgroundTextColor ?? "#FFFFFF"} onChange={(v) => patchTypography({ backgroundTextColor: v })} />
          <ColorControl label="Warna teks di dalam bar / kartu" value={typography.barTextColor ?? "#171923"} onChange={(v) => patchTypography({ barTextColor: v })} />
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          <div className="rounded-2xl p-4" style={{ background: "linear-gradient(135deg,#1687ed,#74c8ff)" }}>
            <p className="font-semibold" style={{ color: typography.backgroundTextColor ?? "#FFFFFF" }}>Contoh teks background</p>
            <p className="mt-1 text-sm" style={{ color: typography.backgroundTextColor ?? "#FFFFFF" }}>Warna ini hanya untuk teks langsung di background.</p>
          </div>
          <div className="glass rounded-2xl p-4">
            <p className="font-semibold" style={{ color: typography.barTextColor ?? "#171923" }}>Contoh teks bar</p>
            <p className="mt-1 text-sm" style={{ color: typography.barTextColor ?? "#171923" }}>Warna ini hanya untuk teks di bar/kartu.</p>
          </div>
        </div>
      </SectionBlock>
      <SectionBlock title="Warna teks website">
        <div className="grid gap-4 sm:grid-cols-2">
          <ColorControl label="Teks besar saat background terang" value={typography.strongColor} onChange={(v) => patchTypography({ strongColor: v })} />
          <ColorControl label="Teks kecil saat background terang" value={typography.mutedColor} onChange={(v) => patchTypography({ mutedColor: v })} />
          <ColorControl label="Teks besar saat background gelap" value={typography.strongColorDark} onChange={(v) => patchTypography({ strongColorDark: v })} />
          <ColorControl label="Teks kecil saat background gelap" value={typography.mutedColorDark} onChange={(v) => patchTypography({ mutedColorDark: v })} />
        </div>
        <div className="rounded-2xl border border-line bg-white/70 p-4">
          <p className="text-sm font-semibold" style={{ color: typography.strongColor, textShadow: typography.strongShadowEnabled && typography.strongShadowIntensity > 0 ? `0 2px 8px ${typography.strongShadowColor}${Math.round(typography.strongShadowIntensity * 2.55).toString(16).padStart(2, "0")}` : "none" }}>Contoh teks besar Kessoku Family</p>
          <p className="mt-1 text-xs" style={{ color: typography.mutedColor, textShadow: typography.mutedShadowEnabled && typography.mutedShadowIntensity > 0 ? `0 1px 6px ${typography.mutedShadowColor}${Math.round(typography.mutedShadowIntensity * 2.55).toString(16).padStart(2, "0")}` : "none" }}>Contoh teks kecil sebagai penjelasan.</p>
        </div>
      </SectionBlock>
      <SectionBlock title="Shadow teks besar / utama">
        <ShadowControls title="teks besar" enabled={typography.strongShadowEnabled} color={typography.strongShadowColor} intensity={typography.strongShadowIntensity} onToggle={(v) => patchTypography({ strongShadowEnabled: v })} onColor={(v) => patchTypography({ strongShadowColor: v })} onIntensity={(v) => patchTypography({ strongShadowIntensity: v })} />
      </SectionBlock>
      <SectionBlock title="Shadow teks kecil / penjelasan">
        <ShadowControls title="teks kecil" enabled={typography.mutedShadowEnabled} color={typography.mutedShadowColor} intensity={typography.mutedShadowIntensity} onToggle={(v) => patchTypography({ mutedShadowEnabled: v })} onColor={(v) => patchTypography({ mutedShadowColor: v })} onIntensity={(v) => patchTypography({ mutedShadowIntensity: v })} />
      </SectionBlock>
      <SectionBlock title="Shadow teks di bar navigasi" description="Pengaturan ini hanya memengaruhi tulisan pada bar menu atas. Nama setiap menu dapat diganti pada tab Identitas & Navigasi. Pengaturan shadow bar ini juga dipakai teks pada panel/kartu kaca dan footer.">
        <div className="rounded-2xl border border-line bg-white/60 p-4 stack gap-3">
          <SwitchField label="Aktifkan shadow teks bar" checked={typography.navShadowEnabled ?? true} onChange={(v) => patchTypography({ navShadowEnabled: v })} />
          <ColorControl label="Warna shadow bar" value={typography.navShadowColor ?? "#000000"} onChange={(v) => patchTypography({ navShadowColor: v })} />
          <RangeField label="Intensitas / opacity bar" value={typography.navShadowIntensity ?? 24} min={0} max={100} suffix="%" onChange={(v) => patchTypography({ navShadowIntensity: v })} />
          <RangeField label="Blur bar" value={typography.navShadowBlur ?? 8} min={0} max={40} suffix="px" onChange={(v) => patchTypography({ navShadowBlur: v })} />
          <RangeField label="Sebaran / spread bar" value={typography.navShadowSpread ?? 0} min={0} max={20} step={1} suffix="px" onChange={(v) => patchTypography({ navShadowSpread: v })} />
          <RangeField label="Kerapatan sebaran shadow bar" value={typography.navShadowDensity ?? 2} min={1} max={5} step={1} onChange={(v) => patchTypography({ navShadowDensity: v })} />
          <Grid2>
            <RangeField label="Posisi horizontal bar" value={typography.navShadowX ?? 0} min={-20} max={20} suffix="px" onChange={(v) => patchTypography({ navShadowX: v })} />
            <RangeField label="Posisi vertikal bar" value={typography.navShadowY ?? 2} min={-20} max={20} suffix="px" onChange={(v) => patchTypography({ navShadowY: v })} />
          </Grid2>
        </div>
      </SectionBlock>
      <SectionBlock title="Shadow teks langsung di background" description="Pengaturan terpisah untuk teks halaman yang berada langsung di atas foto/video background, tidak termasuk tulisan di bar navigasi.">
        <div className="rounded-2xl border border-line bg-white/60 p-4 stack gap-3">
          <SwitchField label="Aktifkan shadow teks background" checked={typography.backgroundShadowEnabled ?? true} onChange={(v) => patchTypography({ backgroundShadowEnabled: v })} />
          <ColorControl label="Warna shadow background" value={typography.backgroundShadowColor ?? "#000000"} onChange={(v) => patchTypography({ backgroundShadowColor: v })} />
          <RangeField label="Intensitas / opacity background" value={typography.backgroundShadowIntensity ?? 32} min={0} max={100} suffix="%" onChange={(v) => patchTypography({ backgroundShadowIntensity: v })} />
          <RangeField label="Blur background" value={typography.backgroundShadowBlur ?? 10} min={0} max={40} suffix="px" onChange={(v) => patchTypography({ backgroundShadowBlur: v })} />
          <RangeField label="Sebaran / spread background" value={typography.backgroundShadowSpread ?? 0} min={0} max={20} step={1} suffix="px" onChange={(v) => patchTypography({ backgroundShadowSpread: v })} />
          <RangeField label="Kerapatan sebaran shadow background" value={typography.backgroundShadowDensity ?? 2} min={1} max={5} step={1} onChange={(v) => patchTypography({ backgroundShadowDensity: v })} />
          <Grid2>
            <RangeField label="Posisi horizontal background" value={typography.backgroundShadowX ?? 0} min={-20} max={20} suffix="px" onChange={(v) => patchTypography({ backgroundShadowX: v })} />
            <RangeField label="Posisi vertikal background" value={typography.backgroundShadowY ?? 2} min={-20} max={20} suffix="px" onChange={(v) => patchTypography({ backgroundShadowY: v })} />
          </Grid2>
        </div>
      </SectionBlock>
    </div>
  );
}

export function BackgroundTab() {
  const { config, update } = useConfig();
  const bg = config.background;

  return (
    <div className="stack gap-5">
      <PanelHeader
        title="Background Foto / Video"
        description="Latar utama halaman. Pada perangkat mobile gunakan rasio 9:16 agar bagian bawah memudar halus ke putih."
      />

      <SectionBlock title="Latar utama">
        <div className="grid gap-2 sm:grid-cols-3">
          {(["plain", "image", "video"] as const).map((type) => (
            <button
              key={type}
              type="button"
              onClick={() => update((d) => void (d.background.type = type))}
              className={`flex items-center gap-3 rounded-2xl border px-4 py-3 text-left transition-colors ${
                bg.type === type
                  ? "border-accent bg-accent-tint"
                  : "border-line bg-white/70 hover:border-ink/20"
              }`}
            >
              <Icon
                name={type === "video" ? "video" : type === "image" ? "image" : "sun"}
                size={18}
              />
              <span className="text-[13.5px] font-medium capitalize">
                {type === "plain" ? "Warna polos" : type}
              </span>
            </button>
          ))}
        </div>

        {bg.type === "plain" ? (
          <TextField
            label="Warna latar (hex)"
            value={bg.color}
            onChange={(value) => update((d) => void (d.background.color = value))}
          />
        ) : (
          <>
            <MediaField
              label="Media desktop"
              value={bg.desktopUrl}
              accept={bg.type === "video" ? "video/*" : "image/*"}
              onChange={(value) => update((d) => void (d.background.desktopUrl = value))}
              hint="Rasio lebar (16:9) paling ideal."
            />
            <MediaField
              label="Media mobile (9:16)"
              value={bg.mobileUrl}
              accept={bg.type === "video" ? "video/*" : "image/*"}
              onChange={(value) => update((d) => void (d.background.mobileUrl = value))}
              hint="Rasio tegak 9:16 untuk perangkat mobile."
            />
          </>
        )}

        <SwitchField
          label="Pudarkan bagian bawah ke putih"
          description="Membuat transisi halus menuju konten."
          checked={bg.fadeBottom}
          onChange={(value) => update((d) => void (d.background.fadeBottom = value))}
        />
        <RangeField
          label="Intensitas lapisan putih"
          value={bg.overlayOpacity}
          min={0}
          max={1}
          step={0.02}
          onChange={(value) => update((d) => void (d.background.overlayOpacity = value))}
        />
        <RangeField
          label="Intensitas blur background"
          value={bg.blurPx ?? 0}
          min={0}
          max={20}
          step={1}
          suffix=" px"
          onChange={(value) => update((d) => void (d.background.blurPx = value))}
        />
        <RangeField
          label="Kecerahan background"
          value={bg.brightnessPercent ?? 100}
          min={50}
          max={150}
          step={1}
          suffix="%"
          onChange={(value) => update((d) => void (d.background.brightnessPercent = value))}
        />
      </SectionBlock>

      <SectionBlock
        title="Pilihan background untuk pengunjung"
        description="Preset ini muncul pada menu pengaturan di halaman portofolio."
      >
        <ListEditor
          items={bg.presets}
          onChange={(items) => update((d) => void (d.background.presets = items))}
          createItem={() => ({
            id: uid("bg"),
            label: "Preset baru",
            type: "image" as const,
            color: "#FFFFFF",
            desktopUrl: "",
            mobileUrl: ""
          })}
          itemTitle={(item) => item.label}
          addLabel="Tambah preset"
          renderItem={(item, patch) => (
            <>
              <Grid2>
                <TextField label="Nama preset" value={item.label} onChange={(v) => patch({ label: v })} />
                <TextField label="Warna dasar (hex)" value={item.color} onChange={(v) => patch({ color: v })} />
              </Grid2>
              <div className="grid gap-2 sm:grid-cols-3">
                {(["plain", "image", "video"] as const).map((type) => (
                  <button
                    key={type}
                    type="button"
                    onClick={() => patch({ type })}
                    className={`rounded-xl border px-3 py-2 text-[12.5px] font-medium capitalize ${
                      item.type === type
                        ? "border-accent bg-accent-tint"
                        : "border-line bg-white/70"
                    }`}
                  >
                    {type === "plain" ? "Warna polos" : type}
                  </button>
                ))}
              </div>
              {item.type !== "plain" ? (
                <>
                  <MediaField
                    label="Media desktop"
                    value={item.desktopUrl}
                    accept={item.type === "video" ? "video/*" : "image/*"}
                    onChange={(v) => patch({ desktopUrl: v })}
                  />
                  <MediaField
                    label="Media mobile"
                    value={item.mobileUrl}
                    accept={item.type === "video" ? "video/*" : "image/*"}
                    onChange={(v) => patch({ mobileUrl: v })}
                  />
                </>
              ) : null}
            </>
          )}
        />
      </SectionBlock>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Foto profil & kalung                                                       */
/* -------------------------------------------------------------------------- */

export function MediaTab() {
  const { config, update } = useConfig();

  return (
    <div className="stack gap-5">
      <PanelHeader
        title="Foto Profil & Kalung"
        description="Unggah langsung ke Supabase Storage atau tempel tautan gambar."
      />

      <SectionBlock title="Foto profil">
        <MediaField
          label="Foto profil (rasio 1:1)"
          value={config.profile.photoUrl}
          onChange={(value) => update((d) => void (d.profile.photoUrl = value))}
          hint="Gunakan foto persegi agar tidak gepeng."
        />
      </SectionBlock>

      <SectionBlock title="Foto Tentang Kessoku">
        <MediaField
          label="Foto bagian Tentang"
          value={config.about.imageUrl}
          onChange={(value) => update((d) => void (d.about.imageUrl = value))}
          hint="Disarankan rasio 4:5 (tegak)."
        />
      </SectionBlock>

      <SectionBlock title="Kalung interaktif">
        <MediaField
          label="Gambar sisi depan"
          value={config.necklace.frontImage}
          onChange={(value) => update((d) => void (d.necklace.frontImage = value))}
          hint="Gunakan PNG latar transparan / putih, rasio 1:1."
        />
        <MediaField
          label="Gambar sisi belakang"
          value={config.necklace.backImage}
          onChange={(value) => update((d) => void (d.necklace.backImage = value))}
          hint="Gunakan PNG latar transparan / putih, rasio 1:1."
        />
      </SectionBlock>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Animasi                                                                    */
/* -------------------------------------------------------------------------- */

export function AnimationTab() {
  const { config, update } = useConfig();
  const anim = config.animation;

  return (
    <div className="stack gap-5">
      <PanelHeader
        title="Animasi & Micro-interaction"
        description="Aktifkan atau nonaktifkan animasi agar tetap ringan di perangkat mobile."
      />

      <SectionBlock title="Sakelar animasi">
        <SwitchField
          label="Master animasi"
          description="Sakelar utama seluruh animasi halaman."
          checked={anim.enabled}
          onChange={(value) => update((d) => void (d.animation.enabled = value))}
        />
        <SwitchField
          label="Scroll reveal"
          description="Elemen muncul halus saat digulir."
          checked={anim.scrollReveal}
          onChange={(value) => update((d) => void (d.animation.scrollReveal = value))}
        />
        <SwitchField
          label="Efek hover"
          description="Micro-interaction pada kartu dan tombol."
          checked={anim.hoverEffects}
          onChange={(value) => update((d) => void (d.animation.hoverEffects = value))}
        />
        <SwitchField
          label="Efek shimmer"
          description="Gerakan cahaya lembut pada gambar."
          checked={anim.shimmer}
          onChange={(value) => update((d) => void (d.animation.shimmer = value))}
        />
        <SwitchField
          label="Gerak kalung"
          description="Kalung dapat digerakkan dengan kursor/sentuhan."
          checked={anim.necklaceMotion}
          onChange={(value) => update((d) => void (d.animation.necklaceMotion = value))}
        />
        <SwitchField
          label="Animasi coverflow sertifikat"
          description="Perpindahan 3D antar sertifikat."
          checked={anim.coverflowMotion}
          onChange={(value) => update((d) => void (d.animation.coverflowMotion = value))}
        />
      </SectionBlock>

      <SectionBlock title="Kecepatan">
        <RangeField
          label="Skala durasi"
          value={anim.durationScale}
          min={0.5}
          max={2}
          step={0.1}
          suffix="×"
          onChange={(value) => update((d) => void (d.animation.durationScale = value))}
        />
      </SectionBlock>
    </div>
  );
}


/* -------------------------------------------------------------------------- */
/* Musik background                                                          */
/* -------------------------------------------------------------------------- */
export function MusicTab() {
  const { config, update } = useConfig();
  const music = config.music ?? { enabled: false, url: "", fileName: "", volume: 0.35 };
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const onUpload = async (file?: File) => {
    if (!file) return;
    if (file.type !== "audio/mpeg" && !file.name.toLowerCase().endsWith(".mp3")) {
      setError("Pilih file MP3."); return;
    }
    setBusy(true); setError("");
    try {
      const url = await uploadMedia(file);
      update((d) => { d.music = { ...(d.music ?? music), url, fileName: file.name }; });
    } catch (e) { setError(e instanceof Error ? e.message : "Upload musik gagal."); }
    finally { setBusy(false); }
  };
  const remove = async () => {
    setBusy(true); setError("");
    try {
      await deleteMedia(music.url);
      update((d) => { d.music = { ...(d.music ?? music), enabled: false, url: "", fileName: "" }; });
    } catch (e) { setError(e instanceof Error ? e.message : "Penghapusan gagal."); }
    finally { setBusy(false); }
  };
  return <div className="stack gap-5">
    <PanelHeader title="Musik Background" description="Kelola musik MP3 untuk halaman publik. Browser dapat meminta interaksi pengunjung sebelum memutar audio." />
    <SectionBlock title="File musik">
      <div className="rounded-2xl border border-line bg-white/70 p-4">
        <p className="text-sm font-medium text-ink">{music.fileName || "Belum ada musik"}</p>
        <p className="mt-1 text-xs text-ink-muted">{music.url ? "File tersimpan pada media website." : "Unggah MP3 untuk mulai menggunakan musik background."}</p>
        <div className="mt-4 flex flex-wrap gap-2">
          <label className="btn btn-outline btn-sm cursor-pointer">
            {busy ? "Memproses…" : music.url ? "Ganti MP3" : "Upload MP3"}
            <input className="sr-only" type="file" accept="audio/mpeg,.mp3" disabled={busy} onChange={(e) => { void onUpload(e.target.files?.[0]); e.currentTarget.value = ""; }} />
          </label>
          {music.url ? <button className="btn btn-ghost btn-sm" type="button" disabled={busy} onClick={() => void remove()}>Hapus file</button> : null}
        </div>
        {error ? <p className="mt-3 text-xs text-accent">{error}</p> : null}
      </div>
    </SectionBlock>
    <SectionBlock title="Kontrol pemutaran">
      <SwitchField label="Aktifkan musik background" description="Diputar berulang setelah interaksi pertama pengunjung." checked={music.enabled} onChange={(v) => update((d) => { d.music = { ...(d.music ?? music), enabled: v }; })} />
      <RangeField label={`Volume · ${Math.round(music.volume * 100)}%`} value={music.volume} min={0} max={1} step={0.01} onChange={(v) => update((d) => { d.music = { ...(d.music ?? music), volume: v }; })} />
      {!music.url ? <p className="text-xs text-ink-muted">Upload file MP3 terlebih dahulu. Simpan perubahan melalui tombol di bagian bawah dashboard.</p> : null}
    </SectionBlock>
  </div>;
}
