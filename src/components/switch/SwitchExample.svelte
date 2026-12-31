<script lang="ts">
  import { Switch } from './index.js'

  let {
    persian,
    label,
    checked,
  }: { persian: boolean; label: string; checked: boolean } = $props()
</script>

<Switch label={label || (persian ? 'کاهش حرکت' : 'Reduce motion')} {checked} />
