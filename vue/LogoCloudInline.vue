<script setup lang="ts">
import '../html/logo-cloud-inline.css';

interface InlineLogoItem {
  name: string;
  icon: string;
  weight?: string;
}

const props = withDefaults(
  defineProps<{
    title?: string;
    subtitle?: string;
  }>(),
  {
    title: "Powering the world's best product teams.",
    subtitle: 'From next-gen startups to established enterprises.',
  }
);

const emit = defineEmits<{ (e: 'logo-click', name: string): void }>();

const rowOne: InlineLogoItem[] = [
  { name: 'Google', icon: 'hi-google', weight: 'fw-semibold' },
  { name: 'Apple', icon: 'hi-apple', weight: 'fw-semibold' },
  { name: 'GitHub', icon: 'hi-github', weight: 'fw-bold' },
  { name: 'Stripe', icon: 'hi-stripe', weight: 'fw-bold' },
  { name: 'PayPal', icon: 'hi-paypal', weight: 'fw-bold' },
  { name: 'LinkedIn', icon: 'hi-linkedin', weight: 'fw-semibold' },
];

const rowTwo: InlineLogoItem[] = [
  { name: 'Meta', icon: 'hi-facebook', weight: 'fw-bold' },
  { name: 'Instagram', icon: 'hi-instagram', weight: 'fw-semibold' },
  { name: 'YouTube', icon: 'hi-youtube', weight: 'fw-bold' },
  { name: 'X', icon: 'hi-twitter-x', weight: 'fw-semibold' },
  { name: 'WhatsApp', icon: 'hi-whatsapp', weight: 'fw-semibold' },
  { name: 'Telegram', icon: 'hi-telegram', weight: 'fw-semibold' },
];
</script>

<template>
  <section class="boodoo-logo-inline py-3 d-flex flex-column gap-1" :aria-label="props.title">
    <div class="container text-center">
      <p class="fs-xl text-white fw-medium mb-0"><span>{{ props.title }}</span></p>
      <p class="fs-md text-muted mb-0"><span>{{ props.subtitle }}</span></p>
    </div>

    <div class="d-flex flex-column gap-1">
      <div class="boodoo-logo-inline__viewport">
        <div class="boodoo-logo-inline__track">
          <span
            v-for="(logo, idx) in [...rowOne, ...rowOne]"
            :key="`${logo.name}-${idx}`"
            :class="`boodoo-logo-inline__item d-inline-flex align-items-center gap-0.5 fs-xl ${logo.weight ?? 'fw-semibold'}`"
            :aria-hidden="idx >= rowOne.length"
            @click="emit('logo-click', logo.name)"
          >
            <i :class="logo.icon" aria-hidden="true"></i>
            <span>{{ logo.name }}</span>
          </span>
        </div>
      </div>

      <div class="boodoo-logo-inline__viewport">
        <div class="boodoo-logo-inline__track boodoo-logo-inline__track--reverse">
          <span
            v-for="(logo, idx) in [...rowTwo, ...rowTwo]"
            :key="`${logo.name}-${idx}`"
            :class="`boodoo-logo-inline__item d-inline-flex align-items-center gap-0.5 fs-xl ${logo.weight ?? 'fw-semibold'}`"
            :aria-hidden="idx >= rowTwo.length"
            @click="emit('logo-click', logo.name)"
          >
            <i :class="logo.icon" aria-hidden="true"></i>
            <span>{{ logo.name }}</span>
          </span>
        </div>
      </div>
    </div>
  </section>
</template>
