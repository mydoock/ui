<script lang="ts">
  let { persian }: { persian: boolean } = $props()
</script>

<main class="grid max-w-md gap-4 p-4 text-foreground">
  <h1 class="text-heading font-semibold">
    {persian ? 'تایپوگرافی' : 'Typography'}
  </h1>
  <h2 class="text-section font-semibold">
    {persian ? 'فضای کار' : 'Workspace'}
  </h2>
  <h3 class="text-title font-semibold">
    {persian ? 'ذخیره‌های اخیر' : 'Recent saves'}
  </h3>
  <p class="text-input">{persian ? 'جست‌وجو در دوک' : 'Search Dook'}</p>
  <p class="text-body">
    {persian ? 'راهنمای طراحی' : 'Design guide'} ·
    <bdi lang={persian ? 'en' : 'fa'}>{persian ? 'Dook' : 'دوک'}</bdi>
  </p>
  <p class="text-caption text-foreground-secondary">
    {persian ? 'امروز، ساعت ۱۲' : 'Today at noon'}
  </p>
</main>
