<script>
  import { onDestroy } from "svelte";
  import { toast } from "$lib/stores/toast";
  import { fly } from "svelte/transition";
  import Icon from "@iconify/svelte";

  let showToast = false;

  const unsub = toast.subscribe((tst) => {
    if (tst.type !== undefined) {
      showToast = true;
      setTimeout(() => toast.set({ type: undefined, message: '' }), 3500);
    } else {
      showToast = false;
    }
  });

  onDestroy(unsub);
</script>

{#if showToast}
  <div class="fixed top-20 right-5 z-[1000]" in:fly={{ y: -20, duration: 300 }} out:fly={{ y: -20, duration: 300 }}>
    <div class="flex items-center gap-3 py-3 px-4 bg-white text-black text-sm shadow-xl">
      {#if $toast.type === "success"}
        <Icon icon="tabler:check" class="text-green-600" width="16" height="16" />
      {:else}
        <Icon icon="tabler:alert-triangle" class="text-red-600" width="16" height="16" />
      {/if}
      <span>{$toast.message}</span>
    </div>
  </div>
{/if}