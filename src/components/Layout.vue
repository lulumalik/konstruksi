<template>
  <div class="flex flex-col bg-[#050510] md:flex-row min-h-screen overflow-hidden">
    <div class="md:fixed md:top-0 md:left-0 md:bottom-0 md:w-64">
      <slot name="sidebar" />
    </div>
    <main class="min-w-0 flex-1 min-h-screen overflow-y-auto pl-0 md:pl-64">
      <slot name="content" />
    </main>
  </div>
</template>
