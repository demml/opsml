<script lang="ts">
    import "../app.css";
    import favicon from "$lib/images/opsml-green.ico";
    import Navbar from "$lib/components/nav/Navbar.svelte";
    import { onMount } from 'svelte';
    import { afterNavigate } from '$app/navigation';
    import { ToastProvider } from '@skeletonlabs/skeleton-svelte';
    import { uiSettingsStore } from "$lib/components/settings/settings.svelte";
    import { themeStore } from "$lib/components/settings/theme.svelte";
    import { brandStore } from "$lib/components/settings/brand.svelte";
    import { devMockStore } from "$lib/components/settings/mockMode.svelte";

    let { data, children } = $props();
    let show = $state(false);

    // Initial sync: runs client-side only, after SSR hydration.
    onMount(() => {
        uiSettingsStore.initialize(data.settings);
        brandStore.initialize();
        themeStore.initialize(data.settings?.theme_preference, data.username);
        devMockStore.initialize(Boolean(data.devMockEnabled));
        setTimeout(() => {
          show = true;
        }, 50);
    });

    // Re-sync on every navigation: +layout.server.ts re-fetches settings
    // on each navigation, so data.settings always reflects latest state.
    afterNavigate(() => {
        uiSettingsStore.initialize(data.settings);
        devMockStore.initialize(Boolean(data.devMockEnabled));
    });


  </script>

  <svelte:head>
    <link rel="icon" type="image/x-icon" href={favicon}/>
    {#if themeStore.resolved === 'dark'}
      <link rel="stylesheet" href="/github-markdown-dark.css" />
    {:else}
      <link rel="stylesheet" href="/github-markdown-light.css" />
    {/if}
  </svelte:head>

{#if show}
  <div class="layout flex flex-col font-sans" id="page">
    <Navbar/>
      <ToastProvider
        messageBase="text-base"
        placement="top-end"
        stateError="bg-error-500 justify-center text-black border-2 border-black"
        stateSuccess="bg-secondary-500 text-black border-2 border-black">
        <div class="grid-background pt-14 min-h-screen">
          {@render children()}
        </div>
      </ToastProvider>
  </div>
{:else}
  <div class="flex items-center justify-center min-h-screen">
      <div class="animate-spin h-8 w-8 border-4 border-primary-500 rounded-full border-t-transparent"></div>
  </div>
{/if}


<style>
  .grid-background {
    background-color: var(--grid-bg, #E3DFF2);
    background-image:
      linear-gradient(to right, var(--grid-line, #CECBDB) 1px, transparent 1px),
      linear-gradient(to bottom, var(--grid-line, #CECBDB) 1px, transparent 1px);
    background-size: 60px 60px;
    background-attachment: fixed;
  }
</style>
