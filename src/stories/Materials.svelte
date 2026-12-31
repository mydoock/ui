<script lang="ts">
  let { persian }: { persian: boolean } = $props()
</script>

<main class="grid w-80 max-w-full gap-4 text-foreground">
  <h1 class="text-heading font-semibold">
    {persian ? 'جنس سطوح' : 'Materials'}
  </h1>
  <div class="material-solid grid gap-2 rounded-card p-card">
    <strong>{persian ? 'یکدست' : 'Solid'}</strong>
    <div class="material-subtle rounded-control p-2">
      {persian ? 'ملایم' : 'Subtle'}
    </div>
  </div>
  {#each [true, false] as controlled}
    <section class="grid gap-2">
      <h2 class="font-semibold">
        {controlled
          ? persian
            ? 'پس‌زمینهٔ کنترل‌شده'
            : 'Controlled wallpaper'
          : persian
            ? 'جایگزین مات'
            : 'Opaque fallback'}
      </h2>
      <div class="wallpaper grid gap-3 rounded-dialog p-card">
        <div
          class="material-glass rounded-card p-card shadow-widget"
          data-backdrop={controlled ? 'controlled' : undefined}
        >
          {persian ? 'شیشه‌ای' : 'Glass'}
        </div>
        <div
          class="material-glass-elevated rounded-pill px-4 py-2 text-center shadow-raised"
          data-backdrop={controlled ? 'controlled' : undefined}
        >
          {persian ? 'شیشه‌ای برجسته' : 'Elevated glass'}
        </div>
      </div>
    </section>
  {/each}
  <section class="grid gap-2">
    <h2 class="font-semibold">{persian ? 'پوشش پس‌زمینه' : 'Scrim'}</h2>
    <div class="wallpaper overflow-hidden rounded-dialog">
      <div class="material-scrim p-6">
        <div class="material-elevated rounded-card p-card shadow-raised">
          {persian ? 'برجسته' : 'Elevated'}
        </div>
      </div>
    </div>
  </section>
</main>

<style>
  /* High-frequency detail and bright highlights stress both glass fills. */
  .wallpaper {
    background:
      repeating-radial-gradient(
        ellipse at 10% 110%,
        transparent 0 7px,
        #fff8 8px 9px
      ),
      linear-gradient(
        125deg,
        #112340 15%,
        #317d99 42%,
        #fff4bc 55%,
        #fb7739 78%,
        #682239
      );
  }
</style>
