<script setup lang="ts">
import { BarChart3, Home, Swords, Wrench } from 'lucide-vue-next'

const { t } = useI18n()
const route = useRoute()

const navItems = computed(() => [
  { title: t('nav.dashboard'), url: '/', icon: Home },
  { title: t('nav.usage'), url: '/pokemon', icon: BarChart3 },
  { title: t('nav.teams'), url: '/teams', icon: Swords },
  { title: t('nav.builder'), url: '/teams/builder', icon: Wrench },
])

function isActive(url: string) {
  if (url === '/') return route.path === '/'
  return route.path.startsWith(url)
}
</script>

<template>
  <Sidebar>
    <SidebarHeader class="p-4">
      <NuxtLink to="/" class="flex items-center gap-2 font-bold text-lg">
        Ivy Cudgel VGC
      </NuxtLink>
    </SidebarHeader>
    <SidebarContent>
      <SidebarGroup>
        <SidebarGroupContent>
          <SidebarMenu>
            <SidebarMenuItem v-for="item in navItems" :key="item.url">
              <SidebarMenuButton as-child :is-active="isActive(item.url)">
                <NuxtLink :to="item.url">
                  <component :is="item.icon" aria-hidden="true" />
                  <span>{{ item.title }}</span>
                </NuxtLink>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarGroupContent>
      </SidebarGroup>
    </SidebarContent>
  </Sidebar>
</template>
