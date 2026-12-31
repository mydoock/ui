<script lang="ts">
  let { persian }: { persian: boolean } = $props()
</script>

<main class="grid w-80 max-w-full gap-6 bg-surface-canvas p-6 text-foreground">
  <h1 class="text-title font-semibold">
    {persian ? 'گردی گوشه‌ها و سایه‌ها' : 'Radius and elevation'}
  </h1>
  <section
    class="grid gap-controls rounded-card bg-surface-primary p-card shadow-widget"
  >
    <h2 class="font-semibold">{persian ? 'کارت · ۱۲' : 'Card · 12'}</h2>
    <div class="rounded-control bg-surface-secondary p-2">
      {persian ? 'کنترل · ۸' : 'Control · 8'}
    </div>
    <div class="w-fit rounded-pill bg-surface-secondary px-3 py-1">
      {persian ? 'کپسولی' : 'Pill'}
    </div>
  </section>
  <div class="rounded-card bg-surface-elevated p-card shadow-raised">
    {persian ? 'منوی شناور · ۱۲' : 'Floating menu · 12'}
  </div>
  <div class="rounded-dialog bg-surface-overlay p-card shadow-dialog">
    {persian ? 'پنجرهٔ محاوره‌ای · ۱۶' : 'Dialog · 16'}
  </div>
</main>
