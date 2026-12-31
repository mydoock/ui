<script lang="ts">
  import { Switch } from 'bits-ui'

  let {
    label,
    checked = $bindable(false),
  }: { label: string; checked?: boolean } = $props()
</script>

<Switch.Root
  bind:checked
  class="dook-control dook-quiet flex items-center justify-between gap-2 rounded-full px-4"
>
  {label}
  <span class="dook-track" aria-hidden="true">
    <Switch.Thumb class="dook-thumb" />
  </span>
</Switch.Root>
